import hashlib
import os
import socket
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from typing import Callable, ParamSpec, TypeVar

import boto3
import botocore.config
import pytest
from botocore.exceptions import ClientError
from mypy_boto3_s3 import S3Client

from hs5_fixture import DATA_SYNC_DELAY_MS, Hs5Runner, hs5_data_sync_delay

DELAY_S = DATA_SYNC_DELAY_MS / 1000
# Larger than the WAL data threshold of the fixture, so the data is in the data file
OBJ_SIZE = 64 * 1024

P = ParamSpec("P")
T = TypeVar("T")


@pytest.fixture(autouse=True)
def skip_manual_commit(hs5_data_sync_delay: Hs5Runner) -> None:
    # The data sync thread is not used with manual commit
    if hs5_data_sync_delay.manual_commit:
        pytest.skip("No data sync thread with manual commit")
    if os.environ.get("DATA_SYNC_THREAD") == "0":
        pytest.skip("Data sync thread disabled")


def s3(hs5: Hs5Runner) -> S3Client:
    # Without retries, so a hanging or failed request is not hidden by a retry
    return boto3.client(
        "s3",
        endpoint_url=hs5.get_url(),
        aws_access_key_id=hs5.get_root_user(),
        aws_secret_access_key=hs5.get_root_key(),
        config=botocore.config.Config(
            signature_version="s3v4",
            retries={"max_attempts": 1, "mode": "standard"},
            connect_timeout=2,
            read_timeout=10,
        ),
    )


def timed(f: Callable[P, T], *args: P.args, **kwargs: P.kwargs) -> tuple[T, float]:
    start = time.monotonic()
    res = f(*args, **kwargs)
    return res, time.monotonic() - start


def head_exists(s3_client: S3Client, bucket: str, key: str) -> bool:
    try:
        s3_client.head_object(Bucket=bucket, Key=key)
        return True
    except ClientError as e:
        assert e.response.get("Error", {}).get("Code") in ("404", "NoSuchKey")
        return False


def list_keys(s3_client: S3Client, bucket: str) -> list[str]:
    resp = s3_client.list_objects_v2(Bucket=bucket)
    return [o.get("Key", "") for o in resp.get("Contents", [])]


def test_put_waits_for_data_sync(hs5_data_sync_delay: Hs5Runner):
    hs5 = hs5_data_sync_delay
    s3_client = s3(hs5)
    bucket = hs5.testbucketname()
    data = os.urandom(OBJ_SIZE)

    _, dur = timed(s3_client.put_object, Bucket=bucket, Key="obj", Body=data)
    # The PUT is answered only after its data was synced and it was committed
    assert dur >= DELAY_S * 0.8

    # Visible right after the PUT returned
    assert s3_client.get_object(Bucket=bucket, Key="obj")["Body"].read() == data
    assert list_keys(s3_client, bucket) == ["obj"]

    s3_client.delete_object(Bucket=bucket, Key="obj")
    assert not head_exists(s3_client, bucket, "obj")
    assert list_keys(s3_client, bucket) == []


def test_reads_during_data_sync(hs5_data_sync_delay: Hs5Runner):
    """Reads of a key whose overwrite waits for the data sync wait for it and return the new object"""
    hs5 = hs5_data_sync_delay
    s3_client = s3(hs5)
    bucket = hs5.testbucketname()
    data1 = os.urandom(OBJ_SIZE)
    data2 = os.urandom(OBJ_SIZE)

    s3_client.put_object(Bucket=bucket, Key="obj", Body=data1)

    with ThreadPoolExecutor(1) as executor:
        put_fut = executor.submit(
            s3(hs5).put_object, Bucket=bucket, Key="obj", Body=data2
        )
        # Wait for the PUT to be staged
        time.sleep(DELAY_S * 0.3)
        assert not put_fut.done()

        resp, dur = timed(s3_client.get_object, Bucket=bucket, Key="obj")
        assert resp["Body"].read() == data2
        assert dur >= DELAY_S * 0.4
        assert (
            s3_client.head_object(Bucket=bucket, Key="obj")["ContentLength"] == OBJ_SIZE
        )

        put_fut.result()

    assert s3_client.get_object(Bucket=bucket, Key="obj")["Body"].read() == data2


def test_versioned_read_newest_during_staged_put(hs5_data_sync_delay: Hs5Runner):
    """Reads of the newest version (searching) see a version waiting for the data sync"""
    hs5 = hs5_data_sync_delay
    s3_client = s3(hs5)
    bucket = hs5.testbucketname()
    s3_client.put_bucket_versioning(
        Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
    )
    data1 = os.urandom(OBJ_SIZE)
    data2 = os.urandom(OBJ_SIZE)

    s3_client.put_object(Bucket=bucket, Key="obj", Body=data1)

    with ThreadPoolExecutor(1) as executor:
        put_fut = executor.submit(
            s3(hs5).put_object, Bucket=bucket, Key="obj", Body=data2
        )
        time.sleep(DELAY_S * 0.3)
        assert not put_fut.done()

        assert s3_client.get_object(Bucket=bucket, Key="obj")["Body"].read() == data2

        put_version = put_fut.result()["VersionId"]

    assert s3_client.head_object(Bucket=bucket, Key="obj")["VersionId"] == put_version


def test_list_during_staged_put(hs5_data_sync_delay: Hs5Runner):
    """Listings see an object waiting for the data sync"""
    hs5 = hs5_data_sync_delay
    s3_client = s3(hs5)
    bucket = hs5.testbucketname()

    with ThreadPoolExecutor(1) as executor:
        put_fut = executor.submit(
            s3(hs5).put_object, Bucket=bucket, Key="obj", Body=os.urandom(OBJ_SIZE)
        )
        time.sleep(DELAY_S * 0.3)
        assert not put_fut.done()

        assert list_keys(s3_client, bucket) == ["obj"]

        put_fut.result()


def test_delete_during_staged_put(hs5_data_sync_delay: Hs5Runner):
    """A DELETE of the key of a PUT waiting for the data sync does not wait for the data sync. The PUT is applied
    after it (both were concurrent)"""
    hs5 = hs5_data_sync_delay
    s3_client = s3(hs5)
    bucket = hs5.testbucketname()
    data1 = os.urandom(OBJ_SIZE)
    data2 = os.urandom(OBJ_SIZE)

    s3_client.put_object(Bucket=bucket, Key="obj", Body=data1)

    with ThreadPoolExecutor(1) as executor:
        put_fut = executor.submit(
            s3(hs5).put_object, Bucket=bucket, Key="obj", Body=data2
        )
        # Wait for the PUT to be staged
        time.sleep(DELAY_S * 0.3)
        assert not put_fut.done()

        _, dur = timed(s3_client.delete_object, Bucket=bucket, Key="obj")
        assert dur < DELAY_S * 0.6
        assert not put_fut.done()

        put_fut.result()

    assert s3_client.get_object(Bucket=bucket, Key="obj")["Body"].read() == data2
    assert list_keys(s3_client, bucket) == ["obj"]

    s3_client.delete_object(Bucket=bucket, Key="obj")
    assert not head_exists(s3_client, bucket, "obj")
    assert list_keys(s3_client, bucket) == []


def test_staged_puts_same_key_in_order(hs5_data_sync_delay: Hs5Runner):
    """Concurrent PUTs waiting for the data sync are applied in the order they were finalized"""
    hs5 = hs5_data_sync_delay
    s3_client = s3(hs5)
    bucket = hs5.testbucketname()
    datas = [os.urandom(OBJ_SIZE) for _ in range(3)]

    with ThreadPoolExecutor(len(datas)) as executor:
        futs = []
        for data in datas:
            futs.append(
                executor.submit(s3(hs5).put_object, Bucket=bucket, Key="obj", Body=data)
            )
            time.sleep(DELAY_S * 0.1)
        for fut in futs:
            fut.result()

    assert s3_client.get_object(Bucket=bucket, Key="obj")["Body"].read() == datas[-1]


def test_delete_other_key_during_staged_puts(hs5_data_sync_delay: Hs5Runner):
    """DELETEs and HEADs do not wait for the data sync of concurrent PUTs"""
    hs5 = hs5_data_sync_delay
    s3_client = s3(hs5)
    bucket = hs5.testbucketname()

    s3_client.put_object(Bucket=bucket, Key="other", Body=os.urandom(OBJ_SIZE))

    with ThreadPoolExecutor(4) as executor:
        futs = [
            executor.submit(
                s3(hs5).put_object,
                Bucket=bucket,
                Key=f"obj{i}",
                Body=os.urandom(OBJ_SIZE),
            )
            for i in range(4)
        ]
        time.sleep(DELAY_S * 0.3)

        _, dur = timed(s3_client.head_object, Bucket=bucket, Key="other")
        assert dur < DELAY_S * 0.6
        _, dur = timed(s3_client.delete_object, Bucket=bucket, Key="other")
        assert dur < DELAY_S * 0.6
        assert not any(fut.done() for fut in futs)

        for fut in futs:
            fut.result()

    assert sorted(list_keys(s3_client, bucket)) == [f"obj{i}" for i in range(4)]


def test_multipart_upload_staged(hs5_data_sync_delay: Hs5Runner):
    hs5 = hs5_data_sync_delay
    s3_client = s3(hs5)
    bucket = hs5.testbucketname()
    parts_data = [os.urandom(5 * 1024 * 1024), os.urandom(OBJ_SIZE)]

    upload_id = s3_client.create_multipart_upload(Bucket=bucket, Key="mp")["UploadId"]

    def upload_part(part_num: int) -> str:
        return s3(hs5).upload_part(
            Bucket=bucket,
            Key="mp",
            UploadId=upload_id,
            PartNumber=part_num,
            Body=parts_data[part_num - 1],
        )["ETag"]

    with ThreadPoolExecutor(len(parts_data)) as executor:
        etags = list(executor.map(upload_part, range(1, len(parts_data) + 1)))

    # The parts are listed right after the upload returned
    parts = s3_client.list_parts(Bucket=bucket, Key="mp", UploadId=upload_id)["Parts"]
    assert [p.get("ETag") for p in parts] == etags

    s3_client.complete_multipart_upload(
        Bucket=bucket,
        Key="mp",
        UploadId=upload_id,
        MultipartUpload={
            "Parts": [
                {"ETag": etag, "PartNumber": i + 1} for i, etag in enumerate(etags)
            ]
        },
    )

    assert s3_client.get_object(Bucket=bucket, Key="mp")["Body"].read() == b"".join(
        parts_data
    )


def test_versioned_delete_marker_during_staged_put(hs5_data_sync_delay: Hs5Runner):
    """A delete marker created while a PUT waits for the data sync has the newer version, so it stays the newest
    version after the PUT is applied"""
    hs5 = hs5_data_sync_delay
    s3_client = s3(hs5)
    bucket = hs5.testbucketname()
    s3_client.put_bucket_versioning(
        Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
    )
    data = os.urandom(OBJ_SIZE)

    with ThreadPoolExecutor(1) as executor:
        put_fut = executor.submit(
            s3(hs5).put_object, Bucket=bucket, Key="obj", Body=data
        )
        time.sleep(DELAY_S * 0.3)
        assert not put_fut.done()

        resp = s3_client.delete_object(Bucket=bucket, Key="obj")
        assert resp["DeleteMarker"]
        marker_version = resp["VersionId"]

        put_version = put_fut.result()["VersionId"]

    assert not head_exists(s3_client, bucket, "obj")

    versions = s3_client.list_object_versions(Bucket=bucket)
    assert [
        (v.get("VersionId"), v.get("IsLatest")) for v in versions.get("Versions", [])
    ] == [(put_version, False)]
    assert [
        (m.get("VersionId"), m.get("IsLatest"))
        for m in versions.get("DeleteMarkers", [])
    ] == [(marker_version, True)]
    assert (
        s3_client.get_object(Bucket=bucket, Key="obj", VersionId=put_version)[
            "Body"
        ].read()
        == data
    )


def test_kill_during_staged_puts(hs5_data_sync_delay: Hs5Runner):
    """Every acknowledged PUT/DELETE survives a kill while PUTs wait for the data sync (WAL replay)"""
    hs5 = hs5_data_sync_delay
    bucket = hs5.testbucketname()
    acked: dict[str, str] = {}
    deleted: set[str] = set()
    acked_lock = threading.Lock()
    stop = threading.Event()

    def worker(worker_id: int) -> None:
        # Without retries, so no request is sent to the restarted server
        client = s3(hs5)
        i = 0
        while not stop.is_set():
            key = f"w{worker_id}-{i}"
            i += 1
            data = os.urandom(OBJ_SIZE)
            try:
                client.put_object(Bucket=bucket, Key=key, Body=data)
            except Exception:
                return
            with acked_lock:
                acked[key] = hashlib.md5(data).hexdigest()

            if i % 3 == 0:
                del_key = f"w{worker_id}-{i - 2}"
                with acked_lock:
                    acked.pop(del_key, None)
                try:
                    client.delete_object(Bucket=bucket, Key=del_key)
                except Exception:
                    return
                with acked_lock:
                    deleted.add(del_key)

    threads = [threading.Thread(target=worker, args=(i,)) for i in range(8)]
    for t in threads:
        t.start()

    # A PUT waits for up to two data syncs, so wait for the DELETEs instead of a fixed time
    deadline = time.monotonic() + 30
    while time.monotonic() < deadline:
        with acked_lock:
            if len(deleted) >= 2:
                break
        time.sleep(0.05)
    # Kill while PUTs wait for the data sync
    time.sleep(DELAY_S * 0.5)
    stop.set()
    # Kills the server with PUTs waiting for the data sync
    hs5.restart()

    for t in threads:
        t.join()

    assert len(acked) > 0
    assert len(deleted) > 0

    s3_client = s3(hs5)
    for key, md5 in acked.items():
        body = s3_client.get_object(Bucket=bucket, Key=key)["Body"].read()
        assert hashlib.md5(body).hexdigest() == md5, key
    for key in deleted:
        assert not head_exists(s3_client, bucket, key), key


def interrupted_put(hs5: Hs5Runner, size: int) -> None:
    """Upload that is cut off after sending half of its data"""
    url = hs5.get_s3_client().generate_presigned_url(
        "put_object", Params={"Bucket": hs5.testbucketname(), "Key": "interrupted"}
    )
    path = url[len(hs5.get_url()) :]
    with socket.create_connection(("127.0.0.1", hs5._port)) as sock:
        sock.sendall(
            f"PUT {path} HTTP/1.1\r\nHost: 127.0.0.1:{hs5._port}\r\n"
            f"Content-Length: {size}\r\n\r\n".encode()
        )
        sock.sendall(os.urandom(size // 2))
        time.sleep(0.3)
    time.sleep(0.7)


@pytest.mark.parametrize("reuse_free_space", [False, True])
def test_kill_after_interrupted_put(
    hs5_data_sync_delay: Hs5Runner, reuse_free_space: bool
):
    """The space of an interrupted upload is freed. After a crash before the next commit it must not be both free and
    used for new objects (checked on startup)"""
    hs5 = hs5_data_sync_delay
    s3 = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    data = os.urandom(3 * 1024 * 1024)
    s3.put_object(Bucket=bucket, Key="a", Body=data)
    if reuse_free_space:
        # Larger than the allocation chunks (10MiB), so the following one gets a new extent
        for _ in range(4):
            interrupted_put(hs5, 9 * 1024 * 1024)
    interrupted_put(hs5, 5 * 1024 * 1024)
    hs5.restart()

    objs = {f"b{i}": os.urandom(4 * 1024 * 1024) for i in range(6)}
    for key, val in objs.items():
        s3.put_object(Bucket=bucket, Key=key, Body=val)
    hs5.restart()
    for key, val in {"a": data, **objs}.items():
        assert s3.get_object(Bucket=bucket, Key=key)["Body"].read() == val


def test_used_after_interrupted_put(hs5_data_sync_delay: Hs5Runner):
    """The freed space of an interrupted upload is not subtracted from the used space of other objects, even though
    the end of it was never written"""
    hs5 = hs5_data_sync_delay
    mib = 1024 * 1024
    hs5.get_s3_client().put_object(
        Bucket=hs5.testbucketname(), Key="a", Body=os.urandom(3 * mib)
    )
    interrupted_put(hs5, 5 * mib)
    hs5.wait_for_used(3 * mib)
    assert hs5.get_datafile_size() < 8 * mib

    # Without crash recovery
    hs5.stop(cleanup=False, kill=False)
    hs5.start()
    hs5._login_admin()
    hs5.wait_for_used(3 * mib)


def test_kill_after_reusing_freed_space(hs5_data_sync_delay: Hs5Runner):
    """Replaying the free of an interrupted upload must not skip the unused rest of its space, if the space is being
    reused already (checked on startup)"""
    hs5 = hs5_data_sync_delay
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    mib = 1024 * 1024
    objs: dict[str, bytes] = {}

    def put(key: str, size: int) -> None:
        objs[key] = os.urandom(size)
        s3_client.put_object(Bucket=bucket, Key=key, Body=objs[key])

    put("a", 3 * mib)
    # Uses up the rest of the first allocation chunk (10MiB)
    interrupted_put(hs5, 7 * mib)
    # Freed space can be reused after a commit
    put("inline1", 10)
    put("b", mib)
    # The data file ends within the reused space, as the end of the interrupted upload was not written
    hs5.wait_for_used(4 * mib)
    assert hs5.get_datafile_size() <= 10 * mib
    hs5.restart()

    # Commits the write position after the replay, which is used after the second kill
    put("inline2", 10)
    hs5.restart()
    hs5.wait_for_used(4 * mib)

    # Fits exactly into the rest of the freed space
    for i in range(3):
        put(f"c{i}", 2 * mib)
    assert hs5.get_datafile_size() == 10 * mib

    for key, val in objs.items():
        assert s3_client.get_object(Bucket=bucket, Key=key)["Body"].read() == val
