# Copyright Martin Raiber. All Rights Reserved.
# SPDX-License-Identifier: LGPL-3.0-or-later
import base64
from concurrent.futures import thread
from dataclasses import dataclass
import datetime
import json
import logging
from pathlib import Path
import random
import re
from typing import AnyStr, Optional, Union
from unittest.mock import patch
from uuid import uuid4
import boto3
import botocore.auth
import botocore.config
from botocore.awsrequest import AWSRequest
from botocore.credentials import Credentials
from botocore.exceptions import ClientError
import os
from hs5_api.models.set_bucket_public_params import SetBucketPublicParams
from hs5_fixture import (
    Hs5Runner,
    hs5,
    hs5_large,
    hs5_large_small_alloc_chunksize,
    hs5_no_precheck,
    hs5_no_md5_etag,
    hs5_modify_delay,
    hs5_protected_check_delay,
)
import pytest
import threading
import binascii
from boto3.s3.transfer import TransferConfig
import time
import filecmp
import io
import itertools
import requests
import hashlib
import http.client
import socket
from urllib.parse import urlsplit
from hs5_commit import Hs5Commit, Hs5RestartError
from awsgosdktest import UploadAwsSdkGo, goawssdk_test_fixture
from miniosdktest import UploadMinioGo, miniosdk_test_fixture
from mypy_boto3_s3.type_defs import (
    CORSConfigurationTypeDef,
    CORSRuleTypeDef,
    PartTypeDef,
)


def create_random_file(fn: Path, size: int) -> int:
    with open(fn, "wb") as f:
        csize = 0
        crc = 0
        while csize < size:
            towrite = min(size - csize, 512 * 1024)
            data = os.urandom(towrite)
            # data = bytearray(towrite)
            f.write(data)
            crc = binascii.crc32(data, crc)
            csize += towrite

    return crc


def test_head_bucket(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    hb = s3_client.head_bucket(Bucket=hs5.testbucketname())
    assert hb["ResponseMetadata"]["HTTPStatusCode"] == 200

    with pytest.raises(ClientError):
        s3_client.head_bucket(Bucket=hs5.testbucketname() + "-nonexistent")


def test_put_get_del_list(tmp_path: Path, hs5: Hs5Runner):

    hs5.wait_for_used(0)

    fdata = os.urandom(29 * 1024 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    fdata_md5 = hashlib.md5(fdata).hexdigest()

    s3_client = hs5.get_s3_client()
    with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
        res = s3_client.put_object(
            Bucket=hs5.testbucketname(),
            Key="upload.txt",
            Body=upload_file,
            ContentType="text/markdown",
            Metadata={"test": "foo"},
        )
        assert res["ETag"].strip('"').lower() == fdata_md5.lower()

    obj_info = s3_client.head_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    assert obj_info["ContentLength"] == len(fdata)
    assert obj_info["LastModified"].year >= 2025
    assert obj_info["ContentType"] == "text/markdown"
    assert "test" in obj_info["Metadata"] and obj_info["Metadata"]["test"] == "foo"

    obj_range = s3_client.get_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", Range="bytes=0-9"
    )
    assert obj_range["ContentType"] == "text/markdown"
    assert "test" in obj_range["Metadata"] and obj_range["Metadata"]["test"] == "foo"
    assert obj_range["LastModified"].year >= 2025
    assert obj_range["ContentRange"] == f"bytes 0-9/{len(fdata)}"
    bdata = obj_range["Body"].read()
    assert len(bdata) == 10
    assert bdata == fdata[:10]

    obj_range = s3_client.get_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", Range="bytes=-10"
    )
    assert (
        obj_range["ContentRange"]
        == f"bytes {len(fdata)-10}-{len(fdata)-1}/{len(fdata)}"
    )
    bdata = obj_range["Body"].read()
    assert len(bdata) == 10
    assert bdata == fdata[-10:]

    hs5.wait_for_used(len(fdata))

    obj_range = s3_client.get_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", Range="bytes=10-19"
    )
    assert obj_range["ContentType"] == "text/markdown"
    assert "test" in obj_range["Metadata"] and obj_range["Metadata"]["test"] == "foo"
    assert obj_range["ContentRange"] == f"bytes 10-19/{len(fdata)}"
    assert obj_range["Body"].read() == fdata[10:20]

    obj_range = s3_client.get_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Range=f"bytes=0-{len(fdata)-1}",
    )
    assert obj_range["ResponseMetadata"]["HTTPStatusCode"] == 206
    assert obj_range["ContentRange"] == f"bytes 0-{len(fdata)-1}/{len(fdata)}"
    assert obj_range["Body"].read() == fdata

    with pytest.raises(ClientError, match="Range Not Satisfiable"):
        obj_range = s3_client.get_object(
            Bucket=hs5.testbucketname(),
            Key="upload.txt",
            Range=f"bytes={100*1024*1024}-{100*1024*1024 +9}",
        )

    dl_path = tmp_path / "download.txt"
    s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))
    assert os.stat(dl_path).st_size == len(fdata)

    with open(dl_path, "rb") as f:
        rdata = f.read()
        assert len(rdata) == len(fdata)
        assert rdata == fdata

    hs5.commit_storage(s3_client)

    list_resp = s3_client.list_objects(Bucket=hs5.testbucketname())

    assert not list_resp["IsTruncated"]
    assert "Contents" in list_resp
    objs = list_resp["Contents"]
    assert len(objs) == 1
    assert "LastModified" in objs[0]
    lm = objs[0]["LastModified"]
    now = datetime.datetime.now(tz=lm.tzinfo)
    diff = now - lm
    assert diff.total_seconds() < 60
    assert "Key" in objs[0] and objs[0]["Key"] == "upload.txt"
    assert "Size" in objs[0] and objs[0]["Size"] == len(fdata)
    assert "ETag" in objs[0] and objs[0]["ETag"].strip('"').lower() == fdata_md5.lower()

    s3_client.delete_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    s3_client.delete_object(Bucket=hs5.testbucketname(), Key="upload_nonexistent.txt")
    with pytest.raises(ClientError):
        s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))

    hs5.commit_storage(s3_client)

    list_resp = s3_client.list_objects(Bucket=hs5.testbucketname())
    assert not list_resp["IsTruncated"]
    assert "Contents" not in list_resp

    hs5.wait_for_used(0)


def test_put_get_commit_context(tmp_path: Path, hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    fdata = os.urandom(1 * 1024 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    with Hs5Commit(s3_client, hs5.testbucketname()) as commit:
        with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
            s3_client.put_object(
                Bucket=hs5.testbucketname(), Key="upload.txt", Body=upload_file
            )

    hs5.restart()

    dl_path = tmp_path / "download.txt"
    s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))
    assert os.stat(dl_path).st_size == len(fdata)


def test_put_get_commit_context_restart_fail(tmp_path: Path, hs5: Hs5Runner):
    if not hs5.manual_commit:
        pytest.skip("Skip test in manual commit disabled mode")

    s3_client = hs5.get_s3_client()

    fdata = os.urandom(1 * 1024 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    with pytest.raises(Hs5RestartError):
        with Hs5Commit(s3_client, hs5.testbucketname()) as commit:
            with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
                s3_client.put_object(
                    Bucket=hs5.testbucketname(), Key="upload.txt", Body=upload_file
                )

            hs5.restart()

    with pytest.raises(ClientError):
        dl_path = tmp_path / "download.txt"
        s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))


def test_get_commit_obj(tmp_path: Path, hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    fpath = tmp_path / "commit_uuid.txt"
    try:
        s3_client.download_file(
            hs5.testbucketname(), "a711e93e-93b4-4a9e-8a0b-688797470002", str(fpath)
        )
    except ClientError as e:
        if (
            "Error" not in e.response
            or "Code" not in e.response["Error"]
            or e.response["Error"]["Code"] != "404"
        ):
            raise
        assert not hs5.manual_commit
        return

    with open(fpath, "r") as f:
        assert len(f.read()) > 5


def add_objects(
    tmp_path: Path,
    hs5: Hs5Runner,
    num_objects: int = 210,
    object_data=b"abc",
    bucketname=None,
    prefix="",
) -> set[str]:
    if bucketname is None:
        bucketname = hs5.testbucketname()

    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(object_data)

    s3_client = hs5.get_s3_client()
    ul_files = set[str]()
    for i in range(0, num_objects):
        s3name = f"{prefix}{i}.txt"
        s3_client.upload_file(upload_file.name, bucketname, s3name)
        ul_files.add(s3name)

    hs5.commit_storage(s3_client)

    return ul_files


def delete_all_objects(hs5: Hs5Runner, bucket: str):
    s3_client = hs5.get_s3_client()
    res = s3_client.list_objects(Bucket=bucket)
    assert not res["IsTruncated"]
    # TODO: Use multi-page listing
    if "Contents" in res:
        for obj in res["Contents"]:
            assert "Key" in obj
            s3_client.delete_object(Bucket=bucket, Key=obj["Key"])

    hs5.commit_storage(s3_client)

    hs5.wait_for_used(0)


def test_put_empty(tmp_path: Path, hs5: Hs5Runner):
    fdata = ""
    with open(tmp_path / "upload.txt", "w") as upload_file:
        upload_file.write(fdata)

    s3_client = hs5.get_s3_client()
    with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
        s3_client.put_object(
            Bucket=hs5.testbucketname(), Key="upload.txt", Body=upload_file
        )

    obj_info = s3_client.head_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    assert obj_info["ContentLength"] == len(fdata)
    assert obj_info["ContentType"] == "binary/octet-stream"

    dl_path = tmp_path / "download.txt"
    s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))
    assert os.stat(dl_path).st_size == len(fdata)


def test_put_if_match_no_precheck(tmp_path: Path, hs5_no_precheck: Hs5Runner):
    put_if_match_test(
        tmp_path,
        hs5_no_precheck,
        expected_error="ConditionalRequestConflict",
        expected_http_error=409,
    )


def test_put_if_match2(tmp_path: Path, hs5: Hs5Runner):
    put_if_match_test(
        tmp_path, hs5, expected_error="PreconditionFailed", expected_http_error=412
    )


def test_put_no_md5_etag(hs5_no_md5_etag: Hs5Runner):
    hs5 = hs5_no_md5_etag
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    fdata = os.urandom(1024)
    md5_etag = f'"{hashlib.md5(fdata).hexdigest()}"'

    put_res = s3_client.put_object(Bucket=bucket, Key="upload.txt", Body=fdata)
    etag = put_res["ETag"]
    assert etag != md5_etag
    assert re.fullmatch(r'"[0-9a-f]{32}"', etag)

    obj_info = s3_client.head_object(Bucket=bucket, Key="upload.txt")
    assert obj_info["ETag"] == etag
    get_res = s3_client.get_object(Bucket=bucket, Key="upload.txt")
    assert get_res["ETag"] == etag
    assert get_res["Body"].read() == fdata

    # Same content gets a different ETag
    put_res2 = s3_client.put_object(
        Bucket=bucket, Key="upload.txt", Body=fdata, IfMatch=etag
    )
    assert put_res2["ETag"] != etag

    with pytest.raises(ClientError):
        s3_client.put_object(Bucket=bucket, Key="upload.txt", Body=fdata, IfMatch=etag)

    # Content-MD5 is still verified
    s3_client.put_object(
        Bucket=bucket,
        Key="upload.txt",
        Body=fdata,
        ContentMD5=base64.b64encode(hashlib.md5(fdata).digest()).decode(),
    )
    with pytest.raises(ClientError) as exc_info:
        s3_client.put_object(
            Bucket=bucket,
            Key="upload.txt",
            Body=fdata,
            ContentMD5=base64.b64encode(hashlib.md5(b"other").digest()).decode(),
        )
    assert exc_info.value.response["Error"]["Code"] == "BadDigest"

    copy_res = s3_client.copy_object(
        Bucket=bucket,
        Key="copy.txt",
        CopySource={"Bucket": bucket, "Key": "upload.txt"},
    )
    copy_etag = copy_res["CopyObjectResult"]["ETag"]
    assert copy_etag != md5_etag
    assert s3_client.head_object(Bucket=bucket, Key="copy.txt")["ETag"] == copy_etag

    upload = s3_client.create_multipart_upload(Bucket=bucket, Key="multipart.txt")
    part_data = os.urandom(5 * 1024 * 1024)
    part_res = s3_client.upload_part(
        Bucket=bucket,
        Key="multipart.txt",
        UploadId=upload["UploadId"],
        PartNumber=1,
        Body=part_data,
    )
    assert part_res["ETag"] != f'"{hashlib.md5(part_data).hexdigest()}"'
    complete_res = s3_client.complete_multipart_upload(
        Bucket=bucket,
        Key="multipart.txt",
        UploadId=upload["UploadId"],
        MultipartUpload={"Parts": [{"ETag": part_res["ETag"], "PartNumber": 1}]},
    )
    obj_info = s3_client.head_object(Bucket=bucket, Key="multipart.txt")
    assert obj_info["ETag"] == complete_res["ETag"]
    get_res = s3_client.get_object(Bucket=bucket, Key="multipart.txt")
    assert get_res["Body"].read() == part_data


def put_if_match_test(
    tmp_path: Path, hs5: Hs5Runner, expected_error: str, expected_http_error: int
):
    hs5.wait_for_used(0)

    fdata = os.urandom(1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    s3_client = hs5.get_s3_client()
    with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
        s3_client.put_object(
            Bucket=hs5.testbucketname(), Key="upload.txt", Body=upload_file
        )

    obj_info = s3_client.head_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    assert obj_info["ContentLength"] == len(fdata)

    # Test if-match with correct ETag
    # etag = obj_info["ETag"].strip('"')
    obj_info = s3_client.put_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Body=b"new data",
        IfMatch=obj_info["ETag"],
    )

    # Test if-match with incorrect ETag
    with pytest.raises(ClientError) as exc_info:
        s3_client.put_object(
            Bucket=hs5.testbucketname(),
            Key="upload.txt",
            Body=b"new data",
            IfMatch="invalid-etag",
        )
    assert "Error" in exc_info.value.response
    assert "Code" in exc_info.value.response["Error"]
    assert "ResponseMetadata" in exc_info.value.response
    assert "HTTPStatusCode" in exc_info.value.response["ResponseMetadata"]
    assert (
        exc_info.value.response["ResponseMetadata"]["HTTPStatusCode"]
        == expected_http_error
    )
    assert exc_info.value.response["Error"]["Code"] == expected_error

    with pytest.raises(ClientError):
        s3_client.put_object(
            Bucket=hs5.testbucketname(),
            Key="upload.txt",
            Body=b"new data2",
            IfNoneMatch=obj_info["ETag"],
        )

    s3_client.put_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Body=b"new data2",
        IfNoneMatch="foobar",
    )

    with pytest.raises(ClientError):
        s3_client.put_object(
            Bucket=hs5.testbucketname(),
            Key="upload2.txt",
            Body=b"new data3",
            IfMatch="*",
        )

    s3_client.put_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", Body=b"new data3", IfMatch="*"
    )

    with pytest.raises(ClientError):
        s3_client.put_object(
            Bucket=hs5.testbucketname(),
            Key="upload.txt",
            Body=b"new data3",
            IfNoneMatch="*",
        )

    s3_client.put_object(
        Bucket=hs5.testbucketname(),
        Key="upload3.txt",
        Body=b"new data3",
        IfNoneMatch="*",
    )

    s3_client.delete_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    s3_client.delete_object(Bucket=hs5.testbucketname(), Key="upload3.txt")

    hs5.wait_for_used(0)


def test_complete_multipart_restart(hs5: Hs5Runner):
    # Completing removes the upload, also after a restart (WAL replay)
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    upload_id = s3_client.create_multipart_upload(Bucket=bucket, Key="mp")["UploadId"]
    etag = s3_client.upload_part(
        Bucket=bucket, Key="mp", PartNumber=1, UploadId=upload_id, Body=b"data"
    )["ETag"]
    s3_client.complete_multipart_upload(
        Bucket=bucket,
        Key="mp",
        UploadId=upload_id,
        MultipartUpload={"Parts": [{"PartNumber": 1, "ETag": etag}]},
    )
    hs5.commit_storage(s3_client)

    hs5.restart()
    s3_client = hs5.get_s3_client()

    assert s3_client.get_object(Bucket=bucket, Key="mp")["Body"].read() == b"data"
    assert "Uploads" not in s3_client.list_multipart_uploads(Bucket=bucket)


def test_put_if_match_multipart_no_precheck(tmp_path: Path, hs5_no_precheck: Hs5Runner):
    put_if_match_multipart(
        tmp_path,
        hs5_no_precheck,
        expected_error="ConditionalRequestConflict",
        expected_http_error=409,
    )


def test_put_if_match_multipart2(tmp_path: Path, hs5: Hs5Runner):
    put_if_match_multipart(
        tmp_path, hs5, expected_error="PreconditionFailed", expected_http_error=412
    )


def put_if_match_multipart(
    tmp_path: Path, hs5: Hs5Runner, expected_error: str, expected_http_error: int
):
    fdata = os.urandom(10 * 1024 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    s3_client = hs5.get_s3_client()
    config = TransferConfig(multipart_chunksize=5 * 1024 * 1024)
    s3_client.upload_file(
        upload_file.name, hs5.testbucketname(), "upload.txt", Config=config
    )

    obj_info = s3_client.head_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    assert obj_info["ContentLength"] == len(fdata)

    # Test if-match with correct ETag
    def upload_multipart(ifmatch: str):
        upl = s3_client.create_multipart_upload(
            Bucket=hs5.testbucketname(), Key="upload.txt"
        )
        with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
            part1 = s3_client.upload_part(
                Bucket=hs5.testbucketname(),
                Key="upload.txt",
                PartNumber=1,
                UploadId=upl["UploadId"],
                Body=upload_file.read(5 * 1024 * 1024),
            )
            part2 = s3_client.upload_part(
                Bucket=hs5.testbucketname(),
                Key="upload.txt",
                PartNumber=2,
                UploadId=upl["UploadId"],
                Body=upload_file.read(5 * 1024 * 1024),
            )

        try:
            s3_client.complete_multipart_upload(
                Bucket=hs5.testbucketname(),
                Key="upload.txt",
                UploadId=upl["UploadId"],
                MultipartUpload={
                    "Parts": [
                        {"ETag": part1["ETag"], "PartNumber": 1},
                        {"ETag": part2["ETag"], "PartNumber": 2},
                    ]
                },
                IfMatch=ifmatch,
            )
        except:
            s3_client.abort_multipart_upload(
                Bucket=hs5.testbucketname(), Key="upload.txt", UploadId=upl["UploadId"]
            )
            raise

    upload_multipart(obj_info["ETag"])

    # Test if-match with incorrect ETag
    with pytest.raises(ClientError) as exc_info:
        upload_multipart("invalid-etag")

    assert "Error" in exc_info.value.response
    assert "Code" in exc_info.value.response["Error"]
    assert "ResponseMetadata" in exc_info.value.response
    assert "HTTPStatusCode" in exc_info.value.response["ResponseMetadata"]
    assert (
        exc_info.value.response["ResponseMetadata"]["HTTPStatusCode"]
        == expected_http_error
    )
    assert exc_info.value.response["Error"]["Code"] == expected_error

    s3_client.download_file(
        hs5.testbucketname(), "upload.txt", str(tmp_path / "download.txt")
    )
    assert filecmp.cmp(tmp_path / "upload.txt", tmp_path / "download.txt")

    s3_client.delete_object(Bucket=hs5.testbucketname(), Key="upload.txt")

    hs5.wait_for_used(0)


def test_get_if_match(tmp_path: Path, hs5: Hs5Runner):
    fdata = os.urandom(1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    s3_client = hs5.get_s3_client()
    with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
        s3_client.put_object(
            Bucket=hs5.testbucketname(), Key="upload.txt", Body=upload_file
        )

    obj_info = s3_client.head_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    assert obj_info["ContentLength"] == len(fdata)

    # Test if-match with correct ETag
    obj_range = s3_client.get_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Range="bytes=0-9",
        IfMatch=obj_info["ETag"],
    )
    bdata = obj_range["Body"].read()
    assert len(bdata) == 10
    assert bdata == fdata[:10]

    # Test if-match with incorrect ETag
    with pytest.raises(ClientError) as exc_info:
        s3_client.get_object(
            Bucket=hs5.testbucketname(),
            Key="upload.txt",
            Range="bytes=0-9",
            IfMatch="invalid-etag",
        )
    assert "Error" in exc_info.value.response
    assert "Code" in exc_info.value.response["Error"]
    assert "ResponseMetadata" in exc_info.value.response
    assert "HTTPStatusCode" in exc_info.value.response["ResponseMetadata"]
    assert exc_info.value.response["ResponseMetadata"]["HTTPStatusCode"] == 412
    assert exc_info.value.response["Error"]["Code"] == "PreconditionFailed"


def test_get_conditional_status(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    s3_client.put_object(Bucket=bucket, Key="cond.txt", Body=b"data")
    obj_info = s3_client.head_object(Bucket=bucket, Key="cond.txt")
    etag = obj_info["ETag"]
    last_modified: datetime.datetime = obj_info["LastModified"]
    before = last_modified - datetime.timedelta(days=1)
    after = last_modified + datetime.timedelta(days=1)

    def status(method, **kwargs) -> int:
        try:
            resp = method(Bucket=bucket, Key="cond.txt", **kwargs)
            if "Body" in resp:
                assert resp["Body"].read() == b"data"
            return resp["ResponseMetadata"]["HTTPStatusCode"]
        except ClientError as e:
            return e.response["ResponseMetadata"]["HTTPStatusCode"]

    for method in (s3_client.get_object, s3_client.head_object):
        assert status(method, IfNoneMatch=etag) == 304
        assert status(method, IfNoneMatch="*") == 304
        assert status(method, IfNoneMatch='"other"') == 200
        assert status(method, IfModifiedSince=last_modified) == 304
        assert status(method, IfModifiedSince=after) == 304
        assert status(method, IfModifiedSince=before) == 200
        assert status(method, IfMatch='"other"') == 412
        assert status(method, IfUnmodifiedSince=before) == 412
        assert status(method, IfUnmodifiedSince=last_modified) == 200
        # If-None-Match false and If-Modified-Since true -> 304
        assert status(method, IfNoneMatch=etag, IfModifiedSince=before) == 304
        # If-Match true and If-Unmodified-Since false -> 200
        assert status(method, IfMatch=etag, IfUnmodifiedSince=before) == 200
        # If-Match false takes precedence over If-Modified-Since
        assert status(method, IfMatch='"other"', IfModifiedSince=before) == 412
        assert status(method, IfMatch='"other"', IfNoneMatch=etag) == 412
        # If-None-Match uses the weak comparison (RFC 9110 13.1.2), e.g. a
        # gzip-enabled reverse proxy turns the ETag into W/"..."
        assert status(method, IfNoneMatch="W/" + etag) == 304
        assert status(method, IfNoneMatch='W/"other"') == 200
        assert status(method, IfNoneMatch=f'"other", W/{etag}') == 304
        assert status(method, IfNoneMatch=f'W/"other", {etag}') == 304
        assert status(method, IfNoneMatch='"other", W/"other2"') == 200
        # If-Match uses the strong comparison: a weak ETag never matches
        assert status(method, IfMatch="W/" + etag) == 412
        assert status(method, IfMatch=f'"other", {etag}') == 200
        assert status(method, IfMatch=f'"other", W/{etag}') == 412


def test_static_file_if_none_match(hs5: Hs5Runner):
    url = hs5.get_url() + "/index.html"
    resp = requests.get(url)
    assert resp.status_code == 200
    # Same validator for gzip and identity coding, so it must be weak (RFC 9110 8.8.1)
    weak_etag = resp.headers["ETag"]
    assert weak_etag.startswith('W/"')
    etag = weak_etag[2:]

    def status(inm: str) -> int:
        return requests.get(url, headers={"If-None-Match": inm}).status_code

    assert status(weak_etag) == 304
    assert status(etag) == 304
    assert status("*") == 304
    assert status(f'"other", {etag}') == 304
    assert status(f'"other",{weak_etag}') == 304
    assert status('"other"') == 200
    assert status('W/"other"') == 200


def test_conditional_unquoted_etag(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    etag = s3_client.put_object(Bucket=bucket, Key="obj", Body=b"d1")["ETag"]
    bare = etag.strip('"')
    assert bare != etag

    def status(method, **kwargs) -> int:
        try:
            resp = method(Bucket=bucket, **kwargs)
            return resp["ResponseMetadata"]["HTTPStatusCode"]
        except ClientError as e:
            return e.response["ResponseMetadata"]["HTTPStatusCode"]

    assert status(s3_client.get_object, Key="obj", IfMatch=bare) == 200
    assert status(s3_client.get_object, Key="obj", IfNoneMatch=bare) == 304
    assert (
        status(
            s3_client.copy_object,
            Key="copy",
            CopySource={"Bucket": bucket, "Key": "obj"},
            CopySourceIfMatch=bare,
        )
        == 200
    )
    assert status(s3_client.put_object, Key="obj", Body=b"d", IfNoneMatch=bare) == 412
    assert status(s3_client.put_object, Key="obj", Body=b"d2", IfMatch=bare) == 200
    # The old ETag no longer matches
    assert status(s3_client.put_object, Key="obj", Body=b"d3", IfMatch=bare) == 412

    etag = s3_client.head_object(Bucket=bucket, Key="obj")["ETag"]
    assert status(s3_client.delete_object, Key="obj", IfMatch=etag.strip('"')) == 204


def test_copy_source_conditional(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    src_etag = s3_client.put_object(Bucket=bucket, Key="src.txt", Body=b"src")["ETag"]
    last_modified: datetime.datetime = s3_client.head_object(
        Bucket=bucket, Key="src.txt"
    )["LastModified"]
    before = last_modified - datetime.timedelta(days=1)
    after = last_modified + datetime.timedelta(days=1)
    copy_source = {"Bucket": bucket, "Key": "src.txt"}

    def copy_status(**kwargs) -> int:
        try:
            resp = s3_client.copy_object(
                Bucket=bucket, Key="dst.txt", CopySource=copy_source, **kwargs
            )
            return resp["ResponseMetadata"]["HTTPStatusCode"]
        except ClientError as e:
            return e.response["ResponseMetadata"]["HTTPStatusCode"]

    assert copy_status(CopySourceIfMatch=src_etag) == 200
    assert copy_status(CopySourceIfMatch='"other"') == 412
    assert copy_status(CopySourceIfNoneMatch='"other"') == 200
    assert copy_status(CopySourceIfNoneMatch=src_etag) == 412
    assert copy_status(CopySourceIfModifiedSince=before) == 200
    assert copy_status(CopySourceIfModifiedSince=after) == 412
    assert copy_status(CopySourceIfUnmodifiedSince=after) == 200
    assert copy_status(CopySourceIfUnmodifiedSince=before) == 412
    # if-match true and if-unmodified-since false -> copy
    assert (
        copy_status(CopySourceIfMatch=src_etag, CopySourceIfUnmodifiedSince=before)
        == 200
    )
    # if-none-match false and if-modified-since true -> 412
    assert (
        copy_status(CopySourceIfNoneMatch=src_etag, CopySourceIfModifiedSince=before)
        == 412
    )

    # Destination If-Match is checked against the destination, not the source
    s3_client.put_object(Bucket=bucket, Key="dst.txt", Body=b"dst")
    dst_etag = s3_client.head_object(Bucket=bucket, Key="dst.txt")["ETag"]
    assert copy_status(IfMatch=src_etag) == 412
    assert copy_status(IfMatch=dst_etag) == 200

    upload_id = s3_client.create_multipart_upload(Bucket=bucket, Key="mp.txt")[
        "UploadId"
    ]

    def part_copy_status(**kwargs) -> int:
        try:
            resp = s3_client.upload_part_copy(
                Bucket=bucket,
                Key="mp.txt",
                UploadId=upload_id,
                PartNumber=1,
                CopySource=copy_source,
                **kwargs,
            )
            return resp["ResponseMetadata"]["HTTPStatusCode"]
        except ClientError as e:
            return e.response["ResponseMetadata"]["HTTPStatusCode"]

    assert part_copy_status(CopySourceIfMatch='"other"') == 412
    assert part_copy_status(CopySourceIfNoneMatch=src_etag) == 412
    assert part_copy_status(CopySourceIfMatch=src_etag) == 200
    s3_client.abort_multipart_upload(Bucket=bucket, Key="mp.txt", UploadId=upload_id)


def test_del_if_match(tmp_path: Path, hs5: Hs5Runner):
    fdata = os.urandom(1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    s3_client = hs5.get_s3_client()
    with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
        s3_client.put_object(
            Bucket=hs5.testbucketname(), Key="upload.txt", Body=upload_file
        )

    obj_info = s3_client.head_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    assert obj_info["ContentLength"] == len(fdata)

    # Test if-match with correct ETag
    s3_client.delete_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", IfMatch=obj_info["ETag"]
    )

    with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
        obj_info = s3_client.put_object(
            Bucket=hs5.testbucketname(), Key="upload.txt", Body=upload_file
        )

    # Test if-match with incorrect ETag
    with pytest.raises(ClientError) as exc_info:
        s3_client.delete_object(
            Bucket=hs5.testbucketname(), Key="upload.txt", IfMatch="invalid-etag"
        )
    assert "Error" in exc_info.value.response
    assert "Code" in exc_info.value.response["Error"]
    assert "ResponseMetadata" in exc_info.value.response
    assert "HTTPStatusCode" in exc_info.value.response["ResponseMetadata"]
    assert exc_info.value.response["ResponseMetadata"]["HTTPStatusCode"] == 412
    assert exc_info.value.response["Error"]["Code"] == "PreconditionFailed"


@pytest.mark.parametrize("versioned", [False, True])
def test_del_if_match_versioning(hs5: Hs5Runner, versioned: bool):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    if versioned:
        s3_client.put_bucket_versioning(
            Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
        )

    def status(**kwargs) -> int:
        try:
            resp = s3_client.delete_object(Bucket=bucket, Key="obj", **kwargs)
            return resp["ResponseMetadata"]["HTTPStatusCode"]
        except ClientError as e:
            return e.response["ResponseMetadata"]["HTTPStatusCode"]

    # No object
    assert status(IfMatch="*") == 412
    assert status(IfMatch='"other"') == 412

    etag1 = s3_client.put_object(Bucket=bucket, Key="obj", Body=b"1")["ETag"]
    res2 = s3_client.put_object(Bucket=bucket, Key="obj", Body=b"2")
    etag2 = res2["ETag"]

    # Only the current version is checked
    assert status(IfMatch=etag1) == 412
    assert status(IfMatch='"other"') == 412
    assert status(IfMatch=etag2) == 204

    # Deleted (delete marker as current version if versioned)
    assert status(IfMatch="*") == 412
    assert status(IfMatch=etag2) == 412

    if versioned:
        versions = s3_client.list_object_versions(Bucket=bucket)
        assert len(versions["Versions"]) == 2
        assert len(versions["DeleteMarkers"]) == 1
        assert status(VersionId=res2["VersionId"], IfMatch=etag1) == 412
        assert status(VersionId=res2["VersionId"], IfMatch=etag2) == 204


@pytest.mark.parametrize("versioned", [False, True])
def test_delete_objects_if_match(hs5: Hs5Runner, versioned: bool):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    if versioned:
        s3_client.put_bucket_versioning(
            Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
        )

    def delete(objects):
        resp = s3_client.delete_objects(Bucket=bucket, Delete={"Objects": objects})
        errors = {e["Key"]: e["Code"] for e in resp.get("Errors", [])}
        deleted = [d["Key"] for d in resp.get("Deleted", [])]
        return deleted, errors

    def exists(key: str) -> bool:
        try:
            s3_client.head_object(Bucket=bucket, Key=key)
            return True
        except ClientError:
            return False

    old_etag = s3_client.put_object(Bucket=bucket, Key="a", Body=b"1")["ETag"]
    etag_a = s3_client.put_object(Bucket=bucket, Key="a", Body=b"2")["ETag"]
    etag_b = s3_client.put_object(Bucket=bucket, Key="b", Body=b"b")["ETag"]
    s3_client.put_object(Bucket=bucket, Key="c", Body=b"c")

    assert delete([{"Key": "a", "ETag": '"other"'}]) == (
        [],
        {"a": "PreconditionFailed"},
    )
    assert delete([{"Key": "a", "ETag": old_etag}]) == (
        [],
        {"a": "PreconditionFailed"},
    )
    assert exists("a")

    # Mixed batch: matching (unquoted) ETag, wrong ETag, wildcard, missing key
    deleted, errors = delete(
        [
            {"Key": "a", "ETag": etag_a.strip('"')},
            {"Key": "b", "ETag": '"other"'},
            {"Key": "c", "ETag": "*"},
            {"Key": "missing", "ETag": "*"},
        ]
    )
    assert sorted(deleted) == ["a", "c"]
    assert errors == {"b": "PreconditionFailed", "missing": "NoSuchKey"}
    assert not exists("a")
    assert exists("b")
    assert not exists("c")

    assert delete([{"Key": "b", "ETag": etag_b}]) == (["b"], {})
    assert not exists("b")

    # Without ETag, deleting a missing key still succeeds
    assert delete([{"Key": "missing"}]) == (["missing"], {})


def test_delete_marker_reporting(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    # Unversioned: no version or delete marker info
    s3_client.put_object(Bucket=bucket, Key="obj", Body=b"1")
    resp = s3_client.delete_object(Bucket=bucket, Key="obj")
    assert "DeleteMarker" not in resp
    assert "VersionId" not in resp
    s3_client.put_object(Bucket=bucket, Key="obj", Body=b"1")
    resp = s3_client.delete_objects(Bucket=bucket, Delete={"Objects": [{"Key": "obj"}]})
    assert resp["Deleted"] == [{"Key": "obj"}]

    s3_client.put_bucket_versioning(
        Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
    )

    # DeleteObject creating a delete marker
    v1 = s3_client.put_object(Bucket=bucket, Key="obj", Body=b"1")["VersionId"]
    resp = s3_client.delete_object(Bucket=bucket, Key="obj")
    assert resp["DeleteMarker"]
    marker1 = resp["VersionId"]
    markers = s3_client.list_object_versions(Bucket=bucket)["DeleteMarkers"]
    assert [m["VersionId"] for m in markers] == [marker1]

    # DeleteObject of a specific delete marker version
    resp = s3_client.delete_object(Bucket=bucket, Key="obj", VersionId=marker1)
    assert resp["DeleteMarker"]
    assert resp["VersionId"] == marker1

    # DeleteObject of a specific object version
    resp = s3_client.delete_object(Bucket=bucket, Key="obj", VersionId=v1)
    assert "DeleteMarker" not in resp
    assert resp["VersionId"] == v1

    # DeleteObjects creating a delete marker
    v2 = s3_client.put_object(Bucket=bucket, Key="obj", Body=b"2")["VersionId"]
    resp = s3_client.delete_objects(Bucket=bucket, Delete={"Objects": [{"Key": "obj"}]})
    deleted = resp["Deleted"][0]
    assert deleted["Key"] == "obj"
    assert deleted["DeleteMarker"]
    marker2 = deleted["DeleteMarkerVersionId"]
    markers = s3_client.list_object_versions(Bucket=bucket)["DeleteMarkers"]
    assert [m["VersionId"] for m in markers] == [marker2]

    # DeleteObjects of a delete marker version and an object version
    resp = s3_client.delete_objects(
        Bucket=bucket,
        Delete={
            "Objects": [
                {"Key": "obj", "VersionId": marker2},
                {"Key": "obj", "VersionId": v2},
            ]
        },
    )
    assert resp["Deleted"] == [
        {
            "Key": "obj",
            "VersionId": marker2,
            "DeleteMarker": True,
            "DeleteMarkerVersionId": marker2,
        },
        {"Key": "obj", "VersionId": v2},
    ]
    versions = s3_client.list_object_versions(Bucket=bucket)
    assert "Versions" not in versions
    assert "DeleteMarkers" not in versions

    # Deleting already deleted versions without conditions still succeeds
    resp = s3_client.delete_object(Bucket=bucket, Key="obj", VersionId=v2)
    assert resp["ResponseMetadata"]["HTTPStatusCode"] == 204
    assert "DeleteMarker" not in resp
    resp = s3_client.delete_objects(
        Bucket=bucket, Delete={"Objects": [{"Key": "obj", "VersionId": marker2}]}
    )
    assert "Errors" not in resp
    assert resp["Deleted"] == [{"Key": "obj", "VersionId": marker2}]


def test_delete_marker_reporting_object_lock(hs5: Hs5Runner):
    # With object lock, match info is used to report delete markers
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    v1 = s3_client.put_object(Bucket=bucket, Key="obj", Body=b"1")["VersionId"]
    marker1 = s3_client.delete_object(Bucket=bucket, Key="obj")["VersionId"]
    marker2 = s3_client.delete_objects(
        Bucket=bucket, Delete={"Objects": [{"Key": "obj"}]}
    )["Deleted"][0]["DeleteMarkerVersionId"]

    resp = s3_client.delete_object(Bucket=bucket, Key="obj", VersionId=marker1)
    assert resp["DeleteMarker"]
    assert resp["VersionId"] == marker1

    resp = s3_client.delete_objects(
        Bucket=bucket,
        Delete={
            "Objects": [
                {"Key": "obj", "VersionId": marker2},
                {"Key": "obj", "VersionId": v1},
            ]
        },
    )
    assert resp["Deleted"] == [
        {
            "Key": "obj",
            "VersionId": marker2,
            "DeleteMarker": True,
            "DeleteMarkerVersionId": marker2,
        },
        {"Key": "obj", "VersionId": v1},
    ]


def test_list_buckets(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    buckets = s3_client.list_buckets()
    assert "Buckets" in buckets
    bucket_names = [b["Name"] for b in buckets["Buckets"]]
    assert hs5.testbucketname() in bucket_names


def test_multipage_list(tmp_path: Path, hs5: Hs5Runner):

    ul_files = add_objects(tmp_path, hs5)

    s3_client = hs5.get_s3_client()

    marker: Optional[str] = None
    while True:
        if marker:
            res = s3_client.list_objects(
                Bucket=hs5.testbucketname(), Marker=marker, MaxKeys=100
            )
        else:
            res = s3_client.list_objects(Bucket=hs5.testbucketname(), MaxKeys=100)

        objs = res["Contents"]
        assert len(objs) <= 100
        for obj in objs:
            assert "Key" in obj
            assert obj["Key"] in ul_files
            assert "Size" in obj and obj["Size"] == 3
            ul_files.remove(obj["Key"])
            s3_client.delete_object(Bucket=hs5.testbucketname(), Key=obj["Key"])
            marker = obj["Key"]

        if not res["IsTruncated"]:
            break

    assert not ul_files

    hs5.commit_storage(s3_client)

    res = s3_client.list_objects(Bucket=hs5.testbucketname(), MaxKeys=100)
    assert "Contents" not in res


@pytest.mark.parametrize("with_prefix", [False, True])
def test_multipage_list_v2(tmp_path: Path, hs5: Hs5Runner, with_prefix: bool):

    prefix = "v2/" if with_prefix else ""
    ul_files = add_objects(tmp_path, hs5, prefix=prefix)

    s3_client = hs5.get_s3_client()

    with open(tmp_path / "upload_extra.txt", "w") as upload_file:
        upload_file.write("abc")

    if with_prefix:
        s3_client.upload_file(
            str(tmp_path / "upload_extra.txt"),
            hs5.testbucketname(),
            "v1/upload_extra.txt",
        )

    if with_prefix:
        res = s3_client.list_objects_v2(Bucket=hs5.testbucketname(), Prefix="v1/")
        assert "Contents" in res
        assert len(res["Contents"]) == 1

    continuation_token: Optional[str] = None
    while True:
        if with_prefix:
            if continuation_token:
                res = s3_client.list_objects_v2(
                    Bucket=hs5.testbucketname(),
                    ContinuationToken=continuation_token,
                    Prefix=prefix,
                    MaxKeys=100,
                )
            else:
                res = s3_client.list_objects_v2(
                    Bucket=hs5.testbucketname(), Prefix=prefix, MaxKeys=100
                )

        elif continuation_token:
            res = s3_client.list_objects_v2(
                Bucket=hs5.testbucketname(),
                ContinuationToken=continuation_token,
                MaxKeys=100,
            )
        else:
            res = s3_client.list_objects_v2(Bucket=hs5.testbucketname(), MaxKeys=100)

        assert "Contents" in res
        objs = res["Contents"]
        assert len(objs) <= 100
        for obj in objs:
            assert "Key" in obj
            assert obj["Key"] in ul_files
            assert "Size" in obj and obj["Size"] == 3
            ul_files.remove(obj["Key"])
            s3_client.delete_object(Bucket=hs5.testbucketname(), Key=obj["Key"])

        if not res["IsTruncated"]:
            break

        continuation_token = res["NextContinuationToken"]

    assert not ul_files

    if with_prefix:
        s3_client.delete_object(Bucket=hs5.testbucketname(), Key="v1/upload_extra.txt")

    hs5.commit_storage(s3_client)

    res = s3_client.list_objects(Bucket=hs5.testbucketname(), MaxKeys=100)
    assert "Contents" not in res


def test_list_v2_empty(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    res = s3_client.list_objects_v2(Bucket=hs5.testbucketname(), MaxKeys=100)
    assert not res["IsTruncated"]
    assert "Contents" not in res

    # Test with a prefix
    res = s3_client.list_objects_v2(
        Bucket=hs5.testbucketname(), Prefix="nonexistent", MaxKeys=100
    )
    assert not res["IsTruncated"]
    assert "Contents" not in res


def test_list_prefix(tmp_path: Path, hs5: Hs5Runner):
    with open(tmp_path / "upload.txt", "w") as upload_file:
        upload_file.write("abc")

    s3_client = hs5.get_s3_client()

    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "1.txt")
    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "a/2.txt")
    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "b/3.txt")

    hs5.commit_storage(s3_client)

    res = s3_client.list_objects(Bucket=hs5.testbucketname(), Prefix="a/")

    assert not res["IsTruncated"]
    assert "Contents" in res
    objs = res["Contents"]
    assert objs is not None
    assert len(objs) == 1
    assert "Key" in objs[0]
    assert objs[0]["Key"] == "a/2.txt"

    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "a/b/1.txt")

    res = s3_client.list_objects(
        Bucket=hs5.testbucketname(), Prefix="a/", Delimiter="/", MaxKeys=1
    )
    assert res["IsTruncated"] == True
    assert "Contents" in res
    objs = res["Contents"]
    assert objs is not None
    assert len(objs) == 1
    assert "Key" in objs[0]
    assert objs[0]["Key"] == "a/2.txt"


def test_list_delim(tmp_path: Path, hs5: Hs5Runner):
    with open(tmp_path / "upload.txt", "w") as upload_file:
        upload_file.write("abc")

    s3_client = hs5.get_s3_client()

    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "1.txt")
    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "a/2.txt")
    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "b/3.txt")
    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "b/c/3.txt")
    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "b/d/3.txt")

    hs5.commit_storage(s3_client)

    res = s3_client.list_objects(Bucket=hs5.testbucketname(), Delimiter="/")

    assert "Contents" in res
    objs = res["Contents"]
    assert objs is not None
    assert len(objs) == 1
    assert "Key" in objs[0]
    assert objs[0]["Key"] == "1.txt"

    assert "CommonPrefixes" in res
    common_prefixes = res["CommonPrefixes"]
    prefixes = list[str]()
    for pre in common_prefixes:
        assert "Prefix" in pre
        prefixes.append(pre["Prefix"])

    assert len(prefixes) == 2
    assert "a/" in prefixes
    assert "b/" in prefixes

    res = s3_client.list_objects_v2(
        Bucket=hs5.testbucketname(), Prefix="b/", Delimiter="/", MaxKeys=2
    )
    assert "Contents" in res
    objs = res["Contents"]
    assert objs is not None
    assert len(objs) == 1
    assert "Key" in objs[0]
    assert objs[0]["Key"] == "b/3.txt"

    assert "CommonPrefixes" in res
    common_prefixes = res["CommonPrefixes"]
    prefixes = list[str]()
    for pre in common_prefixes:
        assert "Prefix" in pre
        prefixes.append(pre["Prefix"])

    assert len(prefixes) == 1
    assert "b/c/" in prefixes

    assert "KeyCount" in res
    assert res["KeyCount"] == len(prefixes) + len(objs)

    res2 = s3_client.list_objects_v2(
        Bucket=hs5.testbucketname(),
        Prefix="b/",
        Delimiter="/",
        MaxKeys=2,
        ContinuationToken=res["NextContinuationToken"],
    )
    assert "CommonPrefixes" in res2
    common_prefixes = res2["CommonPrefixes"]
    prefixes = list[str]()
    for pre in common_prefixes:
        assert "Prefix" in pre
        prefixes.append(pre["Prefix"])
    assert len(prefixes) == 1
    assert "b/d/" in prefixes

    res3 = s3_client.list_objects(
        Bucket=hs5.testbucketname(), Delimiter="/", MaxKeys=1, Marker="a/"
    )
    assert res3["IsTruncated"] == False
    assert "CommonPrefixes" in res3
    common_prefixes = res3["CommonPrefixes"]
    assert common_prefixes is not None
    assert len(common_prefixes) == 1
    assert "Prefix" in common_prefixes[0]
    assert common_prefixes[0]["Prefix"] == "b/"


def test_list_one(tmp_path: Path, hs5: Hs5Runner):
    with open(tmp_path / "upload.txt", "w") as upload_file:
        upload_file.write("abc")

    s3_client = hs5.get_s3_client()

    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "one")
    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "two")
    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "three")

    hs5.commit_storage(s3_client)

    keys = list[str]()

    cont = True
    contToken: str | None = None
    while cont:
        args = {}
        if contToken:
            args["ContinuationToken"] = contToken
        res = s3_client.list_objects_v2(Bucket=hs5.testbucketname(), MaxKeys=1, **args)

        assert "Contents" in res
        objs = res["Contents"]
        assert objs is not None
        assert len(objs) == 1
        assert "Key" in objs[0]
        keys.append(objs[0]["Key"])
        cont = res["IsTruncated"]
        contToken = res.get("NextContinuationToken")

    assert keys == ["one", "three", "two"]

    res = s3_client.list_objects(Bucket=hs5.testbucketname(), MaxKeys=2, Marker="three")
    assert not res["IsTruncated"]
    assert "Contents" in res
    objs = res["Contents"]
    assert objs is not None
    assert len(objs) == 1
    assert "Key" in objs[0]
    assert objs[0]["Key"] == "two"


def test_list_one_common(tmp_path: Path, hs5: Hs5Runner):
    with open(tmp_path / "upload.txt", "w") as upload_file:
        upload_file.write("abc")

    s3_client = hs5.get_s3_client()

    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "a/one")
    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "a/two")
    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "a/three")

    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "b/one")
    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "b/two")
    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "b/three")

    hs5.commit_storage(s3_client)

    keys = list[str]()

    cont = True
    contToken: str | None = None
    while cont:
        args = {}
        if contToken:
            args["ContinuationToken"] = contToken
        res = s3_client.list_objects_v2(
            Bucket=hs5.testbucketname(), MaxKeys=1, Delimiter="/", **args
        )

        assert "CommonPrefixes" in res
        common_prefixes = res["CommonPrefixes"]
        assert common_prefixes is not None
        assert len(common_prefixes) == 1
        assert "Prefix" in common_prefixes[0]
        keys.append(common_prefixes[0]["Prefix"])
        cont = res["IsTruncated"]
        contToken = res.get("NextContinuationToken")

    assert keys == ["a/", "b/"]


def test_list_start_after(tmp_path: Path, hs5: Hs5Runner):
    with open(tmp_path / "upload.txt", "w") as upload_file:
        upload_file.write("abc")

    s3_client = hs5.get_s3_client()

    for fn in ["a", "b", "c", "d"]:
        s3_client.upload_file(upload_file.name, hs5.testbucketname(), fn)

    objs = s3_client.list_objects_v2(Bucket=hs5.testbucketname(), StartAfter="b")
    assert "Contents" in objs
    assert len(objs["Contents"]) == 2

    assert "Key" in objs["Contents"][0]
    assert objs["Contents"][0]["Key"] == "c"

    s3_client.upload_file(upload_file.name, hs5.testbucketname(), "b/1.txt")
    objs = s3_client.list_objects_v2(
        Bucket=hs5.testbucketname(), StartAfter="a", Prefix="b/"
    )
    assert "Contents" in objs
    assert len(objs["Contents"]) == 1
    assert "Key" in objs["Contents"][0]
    assert objs["Contents"][0]["Key"] == "b/1.txt"


@pytest.mark.parametrize("restart_during_download", [True, False])
def test_put_multipart(tmp_path: Path, hs5: Hs5Runner, restart_during_download: bool):

    hs5.wait_for_used(0)

    ul_size = 50 * 1024 * 1024

    fhash = hashlib.md5()

    with open(tmp_path / "upload_multipart.dat", "wb") as upload_file:
        size = ul_size
        while size > 0:
            buf = os.urandom(512 * 1024)
            fhash.update(buf)
            upload_file.write(buf)
            size -= len(buf)

    md5sum_full_file = fhash.hexdigest()

    s3_client = hs5.get_s3_client()

    MB = 1024 * 1024
    config = TransferConfig(multipart_chunksize=8 * MB)

    s3_client.upload_file(
        upload_file.name,
        hs5.testbucketname(),
        "upload.txt",
        Config=config,
        ExtraArgs={"Metadata": {"foo": "bar"}, "ContentType": "text/plain"},
    )

    hs5.commit_storage(s3_client)

    hs5.wait_for_used(ul_size)

    dl_path = tmp_path / "download.dat"
    s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))

    assert filecmp.cmp(upload_file.name, dl_path)

    obj_range = s3_client.get_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", Range="bytes=0-9"
    )
    assert obj_range["ContentType"] == "text/plain"
    assert "foo" in obj_range["Metadata"] and obj_range["Metadata"]["foo"] == "bar"
    bdata = obj_range["Body"].read()
    assert len(bdata) == 10

    obj_etag = obj_range["ETag"]
    obj_range = s3_client.get_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Range="bytes=0-9",
        IfMatch=obj_etag,
    )
    assert obj_range["ContentType"] == "text/plain"
    assert "foo" in obj_range["Metadata"] and obj_range["Metadata"]["foo"] == "bar"
    bdata = obj_range["Body"].read()
    assert len(bdata) == 10

    with pytest.raises(ClientError):
        s3_client.get_object(
            Bucket=hs5.testbucketname(),
            Key="upload.txt",
            Range="bytes=0-9",
            IfMatch="invalid-etag",
        )

    obj_range = s3_client.get_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", Range="bytes=10-19"
    )
    bdata = obj_range["Body"].read()
    assert len(bdata) == 10

    off = 20 * 1024 * 1024
    obj_range = s3_client.get_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", Range=f"bytes={off}-{off+9}"
    )
    bdata = obj_range["Body"].read()
    assert len(bdata) == 10

    off = 20 * 1024 * 1024
    size = off
    obj_range = s3_client.get_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Range=f"bytes={off}-{off+size -1}",
    )
    bdata = obj_range["Body"].read()
    assert len(bdata) == size

    obj_range = s3_client.get_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", PartNumber=1
    )
    assert obj_range["ResponseMetadata"]["HTTPStatusCode"] == 206
    assert obj_range["ContentRange"] == f"bytes 0-{8 * MB - 1}/{ul_size}"
    assert obj_range["PartsCount"] == (ul_size + 8 * MB - 1) // (8 * MB)
    bdata = obj_range["Body"].read()
    md5sum = hashlib.md5(bdata).hexdigest()
    assert len(bdata) == 8 * MB
    with open(upload_file.name, "rb") as f:
        assert bdata == f.read(8 * MB)
    assert obj_range["ETag"].strip('"').lower() == md5sum.lower()

    obj_range = s3_client.get_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", PartNumber=2
    )
    assert obj_range["ResponseMetadata"]["HTTPStatusCode"] == 206
    assert obj_range["ContentRange"] == f"bytes {8 * MB}-{16 * MB - 1}/{ul_size}"
    bdata = obj_range["Body"].read()
    md5sum = hashlib.md5(bdata).hexdigest()
    assert len(bdata) == 8 * MB
    with open(upload_file.name, "rb") as f:
        f.seek(8 * MB)
        assert bdata == f.read(8 * MB)
    assert obj_range["ETag"].strip('"').lower() == md5sum.lower()

    obj = s3_client.head_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    assert obj["ContentLength"] == ul_size
    assert "PartsCount" not in obj

    obj = s3_client.head_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", PartNumber=2
    )
    assert obj["ContentLength"] == 8 * MB
    assert obj["ETag"].strip('"').lower() == md5sum.lower()
    assert obj["PartsCount"] == (ul_size + 8 * MB - 1) // (8 * MB)

    with pytest.raises(ClientError):
        s3_client.head_object(
            Bucket=hs5.testbucketname(),
            Key="upload.txt",
            PartNumber=(70 * MB) // (8 * MB),
        )

    with pytest.raises(ClientError):
        s3_client.head_object(
            Bucket=hs5.testbucketname(), Key="upload.txt", PartNumber=0
        )

    with pytest.raises(ClientError):
        s3_client.get_object(
            Bucket=hs5.testbucketname(), Key="upload.txt", PartNumber=100
        )

    objs = s3_client.list_objects(Bucket=hs5.testbucketname())
    assert "Contents" in objs
    assert len(objs["Contents"]) == 1
    assert "Key" in objs["Contents"][0]
    assert objs["Contents"][0]["Key"] == "upload.txt"
    assert "Size" in objs["Contents"][0]
    assert objs["Contents"][0]["Size"] == ul_size

    dl_md5sum: str = ""
    download_started = threading.Event()
    object_deleted = threading.Event()

    def dl_thread():
        fhash = hashlib.md5()
        obj = s3_client.get_object(Bucket=hs5.testbucketname(), Key="upload.txt")
        while True:
            download_started.set()
            data = obj["Body"].read(128 * 1024)
            if data:
                fhash.update(data)

                if restart_during_download and object_deleted.is_set():
                    hs5.restart()
                    return
            else:
                break

        nonlocal dl_md5sum
        dl_md5sum = fhash.hexdigest()

    t = threading.Thread(target=dl_thread)
    t.start()

    download_started.wait()

    s3_client.delete_object(Bucket=hs5.testbucketname(), Key="upload.txt")

    object_deleted.set()

    hs5.commit_storage(s3_client)

    t.join()

    if not restart_during_download:
        assert dl_md5sum == md5sum_full_file

    # Delete being async after reading is expected
    hs5.wait_for_used(0)


def test_list_partial_uploads(tmp_path: Path, hs5: Hs5Runner):

    hs5.wait_for_used(0)

    s3_client = hs5.get_s3_client()

    key = "partial_upload.dat"
    part_path = tmp_path / "multipart_part.bin"
    with open(part_path, "wb") as part_file:
        part_file.write(os.urandom(6 * 1024 * 1024))

    create_resp = s3_client.create_multipart_upload(
        Bucket=hs5.testbucketname(), Key=key
    )
    upload_id = create_resp["UploadId"]

    with open(part_path, "rb") as part_file:
        s3_client.upload_part(
            Bucket=hs5.testbucketname(),
            Key=key,
            PartNumber=1,
            UploadId=upload_id,
            Body=part_file,
        )

    hs5.commit_storage(s3_client)

    list_resp = s3_client.list_multipart_uploads(Bucket=hs5.testbucketname())
    assert not list_resp["IsTruncated"]
    assert "Uploads" in list_resp
    uploads = list_resp["Uploads"]
    assert len(uploads) == 1
    assert "Key" in uploads[0] and uploads[0]["Key"] == key
    assert "UploadId" in uploads[0] and uploads[0]["UploadId"] == upload_id

    s3_client.abort_multipart_upload(
        Bucket=hs5.testbucketname(), Key=key, UploadId=upload_id
    )

    hs5.commit_storage(s3_client)

    list_resp = s3_client.list_multipart_uploads(Bucket=hs5.testbucketname())
    assert not list_resp["IsTruncated"]
    assert "Uploads" not in list_resp

    hs5.wait_for_used(0)


def test_list_partial_uploads_after_create(hs5: Hs5Runner):
    """
    A created multipart upload without any parts must be listed immediately
    (Docker registry looks up its upload with ListMultipartUploads)
    """
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    keys = [f"uploads/upload{i}/data" for i in range(3)]
    upload_ids = {
        key: s3_client.create_multipart_upload(Bucket=bucket, Key=key)["UploadId"]
        for key in keys
    }

    list_resp = s3_client.list_multipart_uploads(Bucket=bucket)
    assert [(u["Key"], u["UploadId"]) for u in list_resp.get("Uploads", [])] == [
        (key, upload_ids[key]) for key in keys
    ]

    for key in keys:
        list_resp = s3_client.list_multipart_uploads(Bucket=bucket, Prefix=key)
        assert [(u["Key"], u["UploadId"]) for u in list_resp.get("Uploads", [])] == [
            (key, upload_ids[key])
        ]

    for key in keys:
        s3_client.abort_multipart_upload(
            Bucket=bucket, Key=key, UploadId=upload_ids[key]
        )


@pytest.mark.parametrize(
    "case", ["missing_key", "missing_bucket", "precondition_failed"]
)
def test_head_error_no_body(hs5: Hs5Runner, case: str):
    """
    Error responses to HEAD must not have a body. Otherwise a client reusing the
    connection reads it as the start of the next response (breaks Docker registry)
    """
    import socket
    from urllib.parse import urlsplit

    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    s3_client.put_object(Bucket=bucket, Key="exists", Body=b"data")

    head_headers = {}
    if case == "missing_key":
        head_params = {"Bucket": bucket, "Key": "missing"}
        expected_status = [404]
    elif case == "missing_bucket":
        head_params = {"Bucket": "nosuchbucket", "Key": "missing"}
        expected_status = [403, 404]
    else:
        head_params = {"Bucket": bucket, "Key": "exists"}
        head_headers = {"If-Match": '"00000000000000000000000000000000"'}
        expected_status = [412]

    head_url = urlsplit(
        s3_client.generate_presigned_url("head_object", Params=head_params)
    )
    get_url = urlsplit(
        s3_client.generate_presigned_url(
            "get_object", Params={"Bucket": bucket, "Key": "exists"}
        )
    )

    # Raw socket, as http.client discards unread bytes after a HEAD response
    def raw_request(method: str, url, headers: dict[str, str]) -> bytes:
        lines = [f"{method} {url.path}?{url.query} HTTP/1.1", f"Host: {url.netloc}"]
        lines += [f"{k}: {v}" for k, v in headers.items()]
        return ("\r\n".join(lines) + "\r\n\r\n").encode()

    with socket.create_connection((head_url.hostname, head_url.port), timeout=10) as s:
        s.sendall(raw_request("HEAD", head_url, head_headers))

        data = b""
        while b"\r\n\r\n" not in data:
            chunk = s.recv(65536)
            assert chunk, "connection closed"
            data += chunk
        head_resp, _, rest = data.partition(b"\r\n\r\n")
        status = int(head_resp.split(b" ", 2)[1])
        assert status in expected_status

        # Same connection: the next bytes must be the response to this request,
        # not a body sent with the HEAD response
        s.sendall(raw_request("GET", get_url, {}))
        while len(rest) < len(b"HTTP/1.1 200"):
            chunk = s.recv(65536)
            assert chunk, "connection closed"
            rest += chunk
        assert rest.startswith(b"HTTP/1.1 200"), rest[:100]


def test_list_after_write_in_range(hs5: Hs5Runner):
    """
    Writes must be listed directly, also after listings of other
    unmodified ranges and with a start key sorting before the prefix.
    """
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    def keys(**kwargs) -> list[str]:
        resp = s3_client.list_objects_v2(Bucket=bucket, **kwargs)
        return [o["Key"] for o in resp.get("Contents", [])]

    s3_client.put_object(Bucket=bucket, Key="c/1", Body=b"c")
    assert keys(Prefix="c/") == ["c/1"]

    for i in range(1, 4):
        s3_client.put_object(Bucket=bucket, Key=f"a/{i}", Body=b"a")
        s3_client.put_object(Bucket=bucket, Key=f"b/{i}", Body=b"b")
        # Unmodified range
        assert keys(Prefix="c/") == ["c/1"]
        # Start key sorts before the prefix and there is a modified item in between
        assert keys(Prefix="b/", StartAfter="a") == [f"b/{j}" for j in range(1, i + 1)]
        assert keys(Prefix="a/") == [f"a/{j}" for j in range(1, i + 1)]

    resp = s3_client.list_objects(Bucket=bucket, Prefix="b/", Marker="a")
    assert [o["Key"] for o in resp.get("Contents", [])] == ["b/1", "b/2", "b/3"]

    s3_client.put_object(Bucket=bucket, Key="b/4", Body=b"b")
    assert keys(StartAfter="b/1") == ["b/2", "b/3", "b/4", "c/1"]

    s3_client.delete_object(Bucket=bucket, Key="b/2")
    assert keys(Prefix="b/") == ["b/1", "b/3", "b/4"]
    assert keys() == ["a/1", "a/2", "a/3", "b/1", "b/3", "b/4", "c/1"]


def test_list_parts(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    key = "list_parts.dat"

    upload_id = s3_client.create_multipart_upload(Bucket=bucket, Key=key)["UploadId"]

    part_data = {
        1: os.urandom(1000),
        2: os.urandom(2000),
        3: os.urandom(3000),
        5: os.urandom(500),
    }
    etags: dict[int, str] = {}
    for part_number in [3, 1, 5, 2]:
        etags[part_number] = s3_client.upload_part(
            Bucket=bucket,
            Key=key,
            PartNumber=part_number,
            UploadId=upload_id,
            Body=part_data[part_number],
        )["ETag"]

    # Re-upload part 2 with different data and size
    part_data[2] = os.urandom(2500)
    etags[2] = s3_client.upload_part(
        Bucket=bucket, Key=key, PartNumber=2, UploadId=upload_id, Body=part_data[2]
    )["ETag"]

    def check_parts(parts: list[PartTypeDef], part_numbers: list[int]):
        assert [p.get("PartNumber") for p in parts] == part_numbers
        for p in parts:
            part_number = p.get("PartNumber")
            assert part_number is not None
            assert p.get("ETag") == etags[part_number]
            assert (
                p.get("ETag")
                == '"' + hashlib.md5(part_data[part_number]).hexdigest() + '"'
            )
            assert p.get("Size") == len(part_data[part_number])
            assert "LastModified" in p

    resp = s3_client.list_parts(Bucket=bucket, Key=key, UploadId=upload_id)
    assert resp["Bucket"] == bucket
    assert resp["Key"] == key
    assert resp["UploadId"] == upload_id
    assert not resp["IsTruncated"]
    check_parts(resp["Parts"], [1, 2, 3, 5])

    # Pagination
    resp = s3_client.list_parts(Bucket=bucket, Key=key, UploadId=upload_id, MaxParts=2)
    assert resp["IsTruncated"]
    assert resp["MaxParts"] == 2
    assert resp["NextPartNumberMarker"] == 2
    check_parts(resp["Parts"], [1, 2])

    resp = s3_client.list_parts(
        Bucket=bucket, Key=key, UploadId=upload_id, MaxParts=2, PartNumberMarker=2
    )
    assert not resp["IsTruncated"]
    assert resp["PartNumberMarker"] == 2
    check_parts(resp["Parts"], [3, 5])

    resp = s3_client.list_parts(
        Bucket=bucket, Key=key, UploadId=upload_id, PartNumberMarker=5
    )
    assert not resp["IsTruncated"]
    assert "Parts" not in resp

    # Paginator
    paginator = s3_client.get_paginator("list_parts")
    all_parts: list[PartTypeDef] = []
    for page in paginator.paginate(
        Bucket=bucket, Key=key, UploadId=upload_id, PaginationConfig={"PageSize": 1}
    ):
        all_parts.extend(page.get("Parts", []))
    check_parts(all_parts, [1, 2, 3, 5])

    # Upload id of a different key
    with pytest.raises(ClientError) as exc:
        s3_client.list_parts(Bucket=bucket, Key="other_key", UploadId=upload_id)
    assert exc.value.response.get("Error", {}).get("Code") == "NoSuchUpload"

    # Invalid upload id
    with pytest.raises(ClientError) as exc:
        s3_client.list_parts(Bucket=bucket, Key=key, UploadId="invalid")
    assert exc.value.response.get("Error", {}).get("Code") == "NoSuchUpload"

    s3_client.abort_multipart_upload(Bucket=bucket, Key=key, UploadId=upload_id)

    with pytest.raises(ClientError) as exc:
        s3_client.list_parts(Bucket=bucket, Key=key, UploadId=upload_id)
    assert exc.value.response.get("Error", {}).get("Code") == "NoSuchUpload"


def test_list_parts_reupload(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    key = "list_parts_reupload.dat"

    upload_id = s3_client.create_multipart_upload(Bucket=bucket, Key=key)["UploadId"]

    # Parts 1-4 with the same size end up in one range, re-uploading parts splits it
    sizes = {1: 1000, 2: 1000, 3: 1000, 4: 1000}
    for part_number in [1, 2, 3, 4]:
        s3_client.upload_part(
            Bucket=bucket,
            Key=key,
            PartNumber=part_number,
            UploadId=upload_id,
            Body=os.urandom(sizes[part_number]),
        )

    for part_number, size in [(2, 1500), (1, 700), (4, 1000), (3, 1500)]:
        sizes[part_number] = size
        s3_client.upload_part(
            Bucket=bucket,
            Key=key,
            PartNumber=part_number,
            UploadId=upload_id,
            Body=os.urandom(size),
        )

        resp = s3_client.list_parts(Bucket=bucket, Key=key, UploadId=upload_id)
        assert [(p.get("PartNumber"), p.get("Size")) for p in resp["Parts"]] == sorted(
            sizes.items()
        )

    s3_client.abort_multipart_upload(Bucket=bucket, Key=key, UploadId=upload_id)

    hs5.commit_storage(s3_client)
    hs5.wait_for_used(0)


@pytest.mark.parametrize(
    "sizes,resizes",
    [
        ([100, 100, 100, 100], [200, 200, 200, 200]),
        ([100, 200, 100, 200], [100, 100, 100, 100]),
        ([100, 100, 200, 200], [200, 100, 100, 200]),
        ([100, 200, 300, 400], [100, 200, 300, 400]),
    ],
)
def test_list_parts_permutations(hs5: Hs5Runner, sizes: list[int], resizes: list[int]):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    key = "list_parts_perm.dat"

    for order in itertools.permutations(range(1, len(sizes) + 1)):
        upload_id = s3_client.create_multipart_upload(Bucket=bucket, Key=key)[
            "UploadId"
        ]

        expected: dict[int, int] = {}
        # Upload all parts in order, then upload them again with different sizes
        for part_number, size in [(p, sizes[p - 1]) for p in order] + [
            (p, resizes[p - 1]) for p in order
        ]:
            s3_client.upload_part(
                Bucket=bucket,
                Key=key,
                PartNumber=part_number,
                UploadId=upload_id,
                Body=os.urandom(size),
            )
            expected[part_number] = size

            resp = s3_client.list_parts(Bucket=bucket, Key=key, UploadId=upload_id)
            assert [
                (p.get("PartNumber"), p.get("Size")) for p in resp["Parts"]
            ] == sorted(expected.items()), f"order {order}"

        s3_client.abort_multipart_upload(Bucket=bucket, Key=key, UploadId=upload_id)

    hs5.commit_storage(s3_client)
    hs5.wait_for_used(0)


def test_list_parts_checksum(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    key = "list_parts_checksum.dat"

    from awscrt.checksums import crc32c

    upload_id = s3_client.create_multipart_upload(
        Bucket=bucket, Key=key, ChecksumAlgorithm="CRC32C"
    )["UploadId"]

    checksums: dict[int, str] = {}
    for part_number in [1, 2]:
        data = os.urandom(1000 * part_number)
        checksums[part_number] = base64.b64encode(
            crc32c(data).to_bytes(4, byteorder="big")
        ).decode()
        s3_client.upload_part(
            Bucket=bucket,
            Key=key,
            PartNumber=part_number,
            UploadId=upload_id,
            Body=data,
            ChecksumAlgorithm="CRC32C",
            ChecksumCRC32C=checksums[part_number],
        )

    resp = s3_client.list_parts(Bucket=bucket, Key=key, UploadId=upload_id)
    assert resp["ChecksumAlgorithm"] == "CRC32C"
    assert resp["ChecksumType"] == "COMPOSITE"
    assert [p.get("PartNumber") for p in resp["Parts"]] == [1, 2]
    assert {
        p.get("PartNumber"): p.get("ChecksumCRC32C") for p in resp["Parts"]
    } == checksums

    s3_client.abort_multipart_upload(Bucket=bucket, Key=key, UploadId=upload_id)


@pytest.mark.slow
def test_put_large(hs5_large: Hs5Runner, tmp_path: Path):
    testfilesize = 1 * 1024 * 1024 * 1024

    tmpfile = tmp_path / "ulfile.dat"
    with open(tmpfile, "wb") as f:
        fsize = 0
        while fsize < testfilesize:
            f.write(os.urandom(512 * 1024))
            fsize += 512 * 1024

    s3_client = hs5_large.get_s3_client()
    with open(tmpfile, "rb") as f:
        s3_client.put_object(
            Bucket=hs5_large.testbucketname(), Key="upload.dat", Body=f
        )

    dl_path = tmp_path / "download.dat"
    s3_client.download_file(hs5_large.testbucketname(), "upload.dat", str(dl_path))

    assert filecmp.cmp(tmpfile, dl_path)

    s3_client.delete_object(Bucket=hs5_large.testbucketname(), Key="upload.dat")

    hs5_large.commit_storage(s3_client)

    starttime = time.monotonic()
    while time.monotonic() - starttime < 5:
        if hs5_large.get_stats().size_full < testfilesize / 10:
            break
        time.sleep(0.1)

    hs5_large.wait_for_used(0)
    stats = hs5_large.get_stats()
    assert stats.size_full < testfilesize / 10


@pytest.mark.parametrize("objsize", [10, 20 * 1024 * 1024 + 12])
def test_copy_object(hs5_large: Hs5Runner, tmp_path: Path, objsize: int):

    tmpfile = tmp_path / "ulfile.dat"
    with open(tmpfile, "wb") as f:
        fsize = 0
        while fsize < objsize:
            towrite = min(512 * 1024, objsize - fsize)
            f.write(os.urandom(towrite))
            fsize += towrite

    s3_client = hs5_large.get_s3_client()
    s3_client.upload_file(
        str(tmpfile),
        hs5_large.testbucketname(),
        "upload.dat",
        ExtraArgs={"Metadata": {"foo": "bar"}},
    )

    s3_client.copy_object(
        Bucket=hs5_large.testbucketname(),
        Key="upload_copy.dat",
        CopySource={"Bucket": hs5_large.testbucketname(), "Key": "upload.dat"},
    )

    if objsize < 100:
        s3_client.copy_object(
            Bucket=hs5_large.testbucketname(),
            Key="upload_copy2.dat",
            CopySource={"Bucket": hs5_large.testbucketname(), "Key": "upload.dat"},
            MetadataDirective="REPLACE",
            Metadata={"foo2": "bar2"},
        )

        obj_info = s3_client.head_object(
            Bucket=hs5_large.testbucketname(), Key="upload_copy2.dat"
        )
        assert (
            "Metadata" in obj_info
            and "foo2" in obj_info["Metadata"]
            and obj_info["Metadata"]["foo2"] == "bar2"
        )

    dl_path = tmp_path / "download.dat"
    s3_client.download_file(hs5_large.testbucketname(), "upload_copy.dat", str(dl_path))

    assert filecmp.cmp(tmpfile, dl_path)

    src_etag = s3_client.head_object(
        Bucket=hs5_large.testbucketname(), Key="upload.dat"
    )["ETag"]
    obj_info = s3_client.head_object(
        Bucket=hs5_large.testbucketname(), Key="upload_copy.dat"
    )
    assert (
        "Metadata" in obj_info
        and "foo" in obj_info["Metadata"]
        and obj_info["Metadata"]["foo"] == "bar"
    )
    copy_etag = obj_info["ETag"]
    if objsize < 5 * 1024 * 1024:
        assert src_etag == copy_etag
    else:
        assert src_etag != copy_etag

    if objsize > 5 * 1024 * 1024:

        mup = s3_client.create_multipart_upload(
            Bucket=hs5_large.testbucketname(), Key="upload_copy2.dat"
        )
        assert "UploadId" in mup
        offs = 0
        partnum = 1
        uls = []
        while offs < objsize:
            tocopy = min(5 * 1024 * 1024, objsize - offs)
            ul = s3_client.upload_part_copy(
                Bucket=hs5_large.testbucketname(),
                Key="upload_copy2.dat",
                PartNumber=partnum,
                UploadId=mup["UploadId"],
                CopySourceRange=f"bytes={offs}-{offs+tocopy-1}",
                CopySource={"Bucket": hs5_large.testbucketname(), "Key": "upload.dat"},
            )
            uls.append(ul)

            offs += tocopy
            partnum += 1

        s3_client.complete_multipart_upload(
            Bucket=hs5_large.testbucketname(),
            Key="upload_copy2.dat",
            UploadId=mup["UploadId"],
            MultipartUpload={
                "Parts": [
                    {"ETag": ul["CopyPartResult"]["ETag"], "PartNumber": i + 1}
                    for i, ul in enumerate(uls)
                ]
            },
        )

        dl_path = tmp_path / "download2.dat"
        s3_client.download_file(
            hs5_large.testbucketname(), "upload_copy2.dat", str(dl_path)
        )
        assert filecmp.cmp(tmpfile, dl_path)


def test_copy_object_missing_source(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    with pytest.raises(ClientError) as e:
        s3_client.copy_object(
            Bucket=hs5.testbucketname(),
            Key="copy.dat",
            CopySource={"Bucket": hs5.testbucketname(), "Key": "missing.dat"},
        )
    assert e.value.response["Error"]["Code"] == "NoSuchKey"

    with pytest.raises(ClientError):
        s3_client.head_object(Bucket=hs5.testbucketname(), Key="copy.dat")


def test_copy_object_version(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    s3_client.put_bucket_versioning(
        Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
    )

    v1 = s3_client.put_object(Bucket=bucket, Key="src", Body=b"one").get("VersionId")
    v2 = s3_client.put_object(Bucket=bucket, Key="src", Body=b"two").get("VersionId")
    assert v1 is not None and v2 is not None

    res = s3_client.copy_object(
        Bucket=bucket,
        Key="copy1",
        CopySource={"Bucket": bucket, "Key": "src", "VersionId": v1},
    )
    assert res.get("CopySourceVersionId") == v1
    assert s3_client.get_object(Bucket=bucket, Key="copy1")["Body"].read() == b"one"

    # Without version id the latest version is copied
    res = s3_client.copy_object(
        Bucket=bucket, Key="copy-latest", CopySource={"Bucket": bucket, "Key": "src"}
    )
    assert res.get("CopySourceVersionId") == v2

    # Versions stay copyable while the latest version is a delete marker
    marker = s3_client.delete_object(Bucket=bucket, Key="src").get("VersionId")
    assert marker is not None
    with pytest.raises(ClientError) as exc_info:
        s3_client.copy_object(
            Bucket=bucket, Key="copy2", CopySource={"Bucket": bucket, "Key": "src"}
        )
    assert exc_info.value.response.get("Error", {}).get("Code") == "NoSuchKey"

    # A delete marker cannot be copied by version id
    with pytest.raises(ClientError) as exc_info:
        s3_client.copy_object(
            Bucket=bucket,
            Key="copy2",
            CopySource={"Bucket": bucket, "Key": "src", "VersionId": marker},
        )
    assert exc_info.value.response.get("Error", {}).get("Code") == "InvalidRequest"

    marker_upl = s3_client.create_multipart_upload(Bucket=bucket, Key="copy2")
    with pytest.raises(ClientError) as exc_info:
        s3_client.upload_part_copy(
            Bucket=bucket,
            Key="copy2",
            UploadId=marker_upl["UploadId"],
            PartNumber=1,
            CopySource={"Bucket": bucket, "Key": "src", "VersionId": marker},
        )
    assert exc_info.value.response.get("Error", {}).get("Code") == "InvalidRequest"
    s3_client.abort_multipart_upload(
        Bucket=bucket, Key="copy2", UploadId=marker_upl["UploadId"]
    )

    s3_client.copy_object(
        Bucket=bucket,
        Key="copy2",
        CopySource={"Bucket": bucket, "Key": "src", "VersionId": v2},
    )
    assert s3_client.get_object(Bucket=bucket, Key="copy2")["Body"].read() == b"two"

    upl = s3_client.create_multipart_upload(Bucket=bucket, Key="copy3")
    etags: list[str] = []
    for i, vid in enumerate((v1, v2)):
        part_res = s3_client.upload_part_copy(
            Bucket=bucket,
            Key="copy3",
            UploadId=upl["UploadId"],
            PartNumber=i + 1,
            CopySource={"Bucket": bucket, "Key": "src", "VersionId": vid},
        )
        assert part_res.get("CopySourceVersionId") == vid
        etag = part_res.get("CopyPartResult", {}).get("ETag")
        assert etag is not None
        etags.append(etag)
    s3_client.complete_multipart_upload(
        Bucket=bucket,
        Key="copy3",
        UploadId=upl["UploadId"],
        MultipartUpload={
            "Parts": [
                {"ETag": etag, "PartNumber": i + 1} for i, etag in enumerate(etags)
            ]
        },
    )
    assert s3_client.get_object(Bucket=bucket, Key="copy3")["Body"].read() == b"onetwo"

    for invalid_vid in ("null", "A" * 22, "!!!"):
        with pytest.raises(ClientError) as exc_info:
            s3_client.copy_object(
                Bucket=bucket,
                Key="copy4",
                CopySource={"Bucket": bucket, "Key": "src", "VersionId": invalid_vid},
            )
        assert exc_info.value.response.get("Error", {}).get("Code") == "InvalidArgument"


def test_copy_object_encoded_source_key(hs5: Hs5Runner):
    # The copy source is URL encoded
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    for key in ("foo?bar", "a b", "per%cent", "ünïcode", "dir/sub/key", "plus+sign"):
        s3_client.put_object(Bucket=bucket, Key=key, Body=key.encode())
        s3_client.copy_object(
            Bucket=bucket, Key=f"copy-{key}", CopySource={"Bucket": bucket, "Key": key}
        )
        assert (
            s3_client.get_object(Bucket=bucket, Key=f"copy-{key}")["Body"].read()
            == key.encode()
        )

    # Source in a bucket without versioning has no version
    res = s3_client.copy_object(
        Bucket=bucket,
        Key="copy-unversioned",
        CopySource={"Bucket": bucket, "Key": "a b"},
    )
    assert "CopySourceVersionId" not in res


@pytest.mark.slow
@pytest.mark.parametrize(
    "size", [512 * 1024, 5 * 1024 * 1024 + 12, 101, 51 * 1024 * 1024]
)
@pytest.mark.parametrize(
    "checksum_algorithm", ["CRC32", "CRC32C", "SHA1", "SHA256", "CRC64NVME"]
)
def test_put_chunked(
    hs5_large: Hs5Runner, tmp_path: Path, size: int, checksum_algorithm: str
):

    tmpfile = tmp_path / f"ulfile_{size}.dat"
    with open(tmpfile, "wb") as f:
        f.write(os.urandom(size))

    import botocore.httpchecksum

    def resolve_override(request, operation_model, params):
        botocore.httpchecksum.resolve_request_checksum_algorithm(
            request, operation_model, params
        )
        botocore.httpchecksum.resolve_response_checksum_algorithms(
            request, operation_model, params
        )
        if operation_model.name == "PutObject":
            checksum_context = request["context"]["checksum"]
            checksum_context["request_algorithm"]["in"] = "trailer"

    with patch(
        "botocore.httpchecksum.DEFAULT_CHECKSUM_ALGORITHM", new=checksum_algorithm
    ):
        with patch("botocore.client.resolve_checksum_context", new=resolve_override):
            s3_client = hs5_large.get_s3_client()

            tmpfile = tmp_path / f"ulfile_{size}.dat"
            with open(tmpfile, "rb") as f:
                s3_client.put_object(
                    Bucket=hs5_large.testbucketname(), Key=f"upload_{size}.dat", Body=f
                )

            dl_path = tmp_path / f"download_{size}.dat"
            s3_client.download_file(
                hs5_large.testbucketname(), f"upload_{size}.dat", str(dl_path)
            )

            assert filecmp.cmp(tmpfile, dl_path)


@pytest.mark.parametrize(
    "trailer_value,expected_status",
    [
        # Rejected while decoding the aws-chunked body (HTTP thread)
        ("!!not-base64!!", 400),
        # Valid base64, but not the size of a CRC32 (rejected when applied on the body thread)
        (base64.b64encode(b"abc").decode("ascii"), 400),
        # Valid CRC32 size, but wrong value
        (base64.b64encode(b"\0\0\0\0").decode("ascii"), 400),
    ],
)
@pytest.mark.parametrize("size", [101, 5 * 1024 * 1024 + 12])
def test_put_chunked_invalid_trailer(
    hs5: Hs5Runner, size: int, trailer_value: str, expected_status: int
):
    import botocore.httpchecksum

    def resolve_override(request, operation_model, params):
        botocore.httpchecksum.resolve_request_checksum_algorithm(
            request, operation_model, params
        )
        botocore.httpchecksum.resolve_response_checksum_algorithms(
            request, operation_model, params
        )
        if operation_model.name == "PutObject":
            checksum_context = request["context"]["checksum"]
            checksum_context["request_algorithm"]["in"] = "trailer"

    key = f"invalid_trailer_{size}.dat"

    with patch("botocore.httpchecksum.DEFAULT_CHECKSUM_ALGORITHM", new="CRC32"):
        with patch("botocore.client.resolve_checksum_context", new=resolve_override):
            # The trailer value is the (corrupted) checksum digest
            with patch.object(
                botocore.httpchecksum.BaseChecksum,
                "b64digest",
                lambda _self: trailer_value,
            ):
                s3_client = hs5.get_s3_client()

                with pytest.raises(ClientError) as e:
                    s3_client.put_object(
                        Bucket=hs5.testbucketname(),
                        Key=key,
                        Body=io.BytesIO(os.urandom(size)),
                    )

                assert (
                    e.value.response.get("ResponseMetadata", {}).get("HTTPStatusCode")
                    == expected_status
                )

    s3_client = hs5.get_s3_client()
    with pytest.raises(ClientError) as e:
        s3_client.head_object(Bucket=hs5.testbucketname(), Key=key)
    assert e.value.response.get("ResponseMetadata", {}).get("HTTPStatusCode") == 404


@pytest.mark.slow
def test_put_get_del_stress(tmp_path: Path, hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    failures = 0

    @dataclass
    class DlInfo:
        allow_throttle = True
        running_downloads = 0

    def put_get_del_wrap(n: int, obj_size: int, throttle: bool, dl_info: DlInfo):
        nonlocal failures
        try:
            put_get_del(n, obj_size, throttle, dl_info)
        except:
            failures += 1
            raise

    def put_get_del(n: int, obj_size: int, throttle: bool, dl_info: DlInfo):
        for i in range(0, n):
            fname = uuid4().hex + ".dat"
            fpath = tmp_path / fname
            ul_crc = create_random_file(fpath, obj_size)

            config = TransferConfig(multipart_threshold=5 * 1024 * 1024 * 1024)

            s3_client.upload_file(
                str(fpath), hs5.testbucketname(), fname, Config=config
            )

            def del_thread(fpath):
                s3_client.delete_object(Bucket=hs5.testbucketname(), Key=fname)

            t = threading.Thread(target=del_thread, args=(fpath,))

            resp = s3_client.get_object(Bucket=hs5.testbucketname(), Key=fname)
            crc = 0
            body = resp["Body"]
            cl = resp["ContentLength"]
            assert cl == obj_size
            cl -= 1
            b1 = body.read(1)
            crc = binascii.crc32(b1, crc)

            dl_info.running_downloads += 1

            t.start()

            if throttle:
                while cl > 0:
                    b2 = body.read(min(4096, cl))
                    crc = binascii.crc32(b2, crc)
                    if dl_info.allow_throttle:
                        time.sleep(0.01)
                    cl -= len(b2)
            else:
                b2 = body.read()
                crc = binascii.crc32(b2, crc)

            assert crc == ul_crc

            t.join()

            dl_info.running_downloads -= 1

    dl_info = DlInfo()

    t0 = threading.Thread(target=put_get_del, args=(1, 90 * 1024 * 1024, True, dl_info))
    t0.start()

    while dl_info.running_downloads == 0:
        time.sleep(0.1)

    threads: list[threading.Thread] = []
    for i in range(0, 1):
        t = threading.Thread(
            target=put_get_del, args=(100, 1 * 1024 * 1024, False, dl_info)
        )
        t.start()
        threads.append(t)

    for t in threads:
        t.join()

    dl_info.allow_throttle = False

    t0.join()

    assert failures == 0

    hs5.commit_storage(s3_client)

    # Wait for trimming

    max_test_size = 10 * 1024 * 1024

    starttime = time.monotonic()
    while time.monotonic() - starttime < 20:
        if hs5.get_stats().size_full < max_test_size:
            break
        time.sleep(0.1)

    hs5.wait_for_used(0)
    stats = hs5.get_stats()
    assert stats.size_full < max_test_size


@pytest.mark.parametrize("sig_v2", [True, False])
def test_download_presigned(tmp_path: Path, hs5: Hs5Runner, sig_v2: bool):

    fdata = os.urandom(29 * 1024 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    s3_client = hs5.get_s3_client(sig_v2=sig_v2)
    with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
        s3_client.put_object(
            Bucket=hs5.testbucketname(), Key="upload.txt", Body=upload_file
        )

    # get presigned donwload URL
    presigned_url = s3_client.generate_presigned_url(
        "get_object",
        Params={"Bucket": hs5.testbucketname(), "Key": "upload.txt"},
        ExpiresIn=3600,
    )

    response = requests.get(presigned_url)
    response.raise_for_status()
    assert response.content == fdata


@pytest.mark.parametrize("sig_v2", [True, False])
def test_upload_presigned(tmp_path: Path, hs5: Hs5Runner, sig_v2: bool):
    fdata = os.urandom(29 * 1024 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    s3_client = hs5.get_s3_client(sig_v2=sig_v2)

    # get presigned upload URL
    presigned_url = s3_client.generate_presigned_url(
        "put_object",
        Params={"Bucket": hs5.testbucketname(), "Key": "upload.txt"},
        ExpiresIn=3600,
    )

    response = requests.put(presigned_url, data=fdata)
    response.raise_for_status()

    obj_info = s3_client.head_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    assert obj_info["ContentLength"] == len(fdata)

    dl_path = tmp_path / "download.txt"
    s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))
    assert filecmp.cmp(tmp_path / "upload.txt", dl_path)


@pytest.mark.parametrize("sig_v2", [True, False])
def test_upload_presigned_multipart(tmp_path: Path, hs5: Hs5Runner, sig_v2: bool):

    fdata = os.urandom(10 * 1024 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    s3_client = hs5.get_s3_client(sig_v2=sig_v2)

    upl = s3_client.create_multipart_upload(
        Bucket=hs5.testbucketname(), Key="upload.txt"
    )
    with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
        part1_url = s3_client.generate_presigned_url(
            "upload_part",
            Params={
                "Bucket": hs5.testbucketname(),
                "Key": "upload.txt",
                "UploadId": upl["UploadId"],
                "PartNumber": 1,
            },
            ExpiresIn=3600,
        )

        part2_url = s3_client.generate_presigned_url(
            "upload_part",
            Params={
                "Bucket": hs5.testbucketname(),
                "Key": "upload.txt",
                "UploadId": upl["UploadId"],
                "PartNumber": 2,
            },
            ExpiresIn=3600,
        )

        response1 = requests.put(part1_url, data=upload_file.read(5 * 1024 * 1024))
        response1.raise_for_status()

        response2 = requests.put(part2_url, data=upload_file.read(5 * 1024 * 1024))
        response2.raise_for_status()

    try:
        s3_client.complete_multipart_upload(
            Bucket=hs5.testbucketname(),
            Key="upload.txt",
            UploadId=upl["UploadId"],
            MultipartUpload={
                "Parts": [
                    {"ETag": response1.headers["ETag"], "PartNumber": 1},
                    {"ETag": response2.headers["ETag"], "PartNumber": 2},
                ]
            },
        )
    except:
        s3_client.abort_multipart_upload(
            Bucket=hs5.testbucketname(), Key="upload.txt", UploadId=upl["UploadId"]
        )
        raise

    dl_path = tmp_path / "download.txt"
    s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))
    assert filecmp.cmp(tmp_path / "upload.txt", dl_path)


def _put_raw(url: str, headers: list[tuple[str, str]], data: bytes) -> int:
    """PUT with headers sent exactly as given (allows repeated headers)"""
    u = urlsplit(url)
    assert u.hostname is not None
    conn = http.client.HTTPConnection(u.hostname, u.port, timeout=30)
    try:
        conn.putrequest("PUT", f"{u.path}?{u.query}", skip_accept_encoding=True)
        for name, value in headers:
            conn.putheader(name, value)
        conn.putheader("Content-Length", str(len(data)))
        conn.endheaders()
        conn.send(data)
        resp = conn.getresponse()
        resp.read()
        return resp.status
    finally:
        conn.close()


@pytest.mark.parametrize("sig_v2", [True, False])
def test_upload_presigned_copy_source_injection(hs5: Hs5Runner, sig_v2: bool):
    """A presigned upload URL must not be turned into CopyObject/UploadPartCopy
    by adding an unsigned x-amz-copy-source header"""
    s3_client = hs5.get_s3_client(sig_v2=sig_v2)
    bucket = hs5.testbucketname()
    secret_src = f"/{bucket}/private/secret.csv"

    secret = b"secret data " + os.urandom(64)
    s3_client.put_object(Bucket=bucket, Key="private/secret.csv", Body=secret)

    upload_data = b"attacker upload"

    def assert_not_secret(key: str):
        try:
            obj = s3_client.get_object(Bucket=bucket, Key=key)
        except ClientError as e:
            assert e.response.get("Error", {}).get("Code") in ("NoSuchKey", "404")
            return
        assert obj["Body"].read() != secret

    put_url = s3_client.generate_presigned_url(
        "put_object", Params={"Bucket": bucket, "Key": "upload.bin"}, ExpiresIn=3600
    )

    for copy_source in (secret_src, secret_src[1:]):
        status = _put_raw(put_url, [("x-amz-copy-source", copy_source)], upload_data)
        assert status == 403, copy_source
        assert_not_secret("upload.bin")

    # Repeated header must not be interpreted as copy either
    status = _put_raw(
        put_url,
        [("x-amz-copy-source", secret_src), ("x-amz-copy-source", secret_src)],
        upload_data,
    )
    if status == 200:
        obj = s3_client.get_object(Bucket=bucket, Key="upload.bin")
        assert obj["Body"].read() == upload_data
    else:
        assert status in (400, 403)
        assert_not_secret("upload.bin")

    # Swift-style copy header is not supported -> plain upload
    status = _put_raw(put_url, [("X-Copy-From", secret_src)], upload_data)
    assert status == 200
    obj = s3_client.get_object(Bucket=bucket, Key="upload.bin")
    assert obj["Body"].read() == upload_data

    # Presigned UploadPart must not become UploadPartCopy
    upl = s3_client.create_multipart_upload(Bucket=bucket, Key="mpu.bin")
    try:
        part_url = s3_client.generate_presigned_url(
            "upload_part",
            Params={
                "Bucket": bucket,
                "Key": "mpu.bin",
                "UploadId": upl["UploadId"],
                "PartNumber": 1,
            },
            ExpiresIn=3600,
        )
        status = _put_raw(part_url, [("x-amz-copy-source", secret_src)], upload_data)
        assert status == 403

        parts = s3_client.list_parts(
            Bucket=bucket, Key="mpu.bin", UploadId=upl["UploadId"]
        )
        assert not parts.get("Parts")
    finally:
        s3_client.abort_multipart_upload(
            Bucket=bucket, Key="mpu.bin", UploadId=upl["UploadId"]
        )

    # Sanity: the presigned URLs work without injected headers
    assert _put_raw(put_url, [], upload_data) == 200


@pytest.mark.parametrize("sig_v2", [True, False])
def test_upload_presigned_unsigned_amz_headers(hs5: Hs5Runner, sig_v2: bool):
    """Like S3, presigned requests with unsigned x-amz-* headers are rejected"""
    s3_client = hs5.get_s3_client(sig_v2=sig_v2)
    bucket = hs5.testbucketname()
    data = b"upload data"

    put_url = s3_client.generate_presigned_url(
        "put_object", Params={"Bucket": bucket, "Key": "upload.bin"}, ExpiresIn=3600
    )

    for hdr in (
        ("x-amz-meta-foo", "bar"),
        ("X-Amz-Object-Lock-Legal-Hold", "ON"),
        ("x-amz-object-lock-mode", "COMPLIANCE"),
        ("x-amz-tagging", "a=b"),
    ):
        assert _put_raw(put_url, [hdr], data) == 403, hdr

    with pytest.raises(ClientError):
        s3_client.head_object(Bucket=bucket, Key="upload.bin")

    # x-amz-content-sha256 must be signed as well
    assert (
        _put_raw(put_url, [("x-amz-content-sha256", "UNSIGNED-PAYLOAD")], data) == 403
    )

    # Signed x-amz-* headers are accepted, additional unsigned ones are not
    meta_url = s3_client.generate_presigned_url(
        "put_object",
        Params={"Bucket": bucket, "Key": "meta.bin", "Metadata": {"foo": "bar"}},
        ExpiresIn=3600,
    )
    assert (
        _put_raw(meta_url, [("x-amz-meta-foo", "bar"), ("x-amz-meta-other", "x")], data)
        == 403
    )
    assert _put_raw(meta_url, [("x-amz-meta-foo", "bar")], data) == 200
    obj_info = s3_client.head_object(Bucket=bucket, Key="meta.bin")
    assert obj_info["Metadata"] == {"foo": "bar"}


@pytest.mark.parametrize("sig_v2", [True, False])
def test_unsigned_amz_header_after_signing(hs5: Hs5Runner, sig_v2: bool):
    """Like S3, x-amz-* headers added after signing (e.g. to a replayed request)
    are rejected for header-signed requests as well"""
    s3_client = hs5.get_s3_client(sig_v2=sig_v2)
    bucket = hs5.testbucketname()

    s3_client.put_object(Bucket=bucket, Key="private/secret.csv", Body=b"secret")

    extra_headers: dict[str, str] = {}

    def add_headers(request, **kwargs):
        for k, v in extra_headers.items():
            request.headers[k] = v

    s3_client.meta.events.register("before-send.s3.PutObject", add_headers)

    for hdr in (
        {"x-amz-copy-source": f"/{bucket}/private/secret.csv"},
        {"x-amz-meta-foo": "bar"},
        {"X-Amz-Object-Lock-Legal-Hold": "ON"},
    ):
        extra_headers.clear()
        extra_headers.update(hdr)
        with pytest.raises(ClientError) as e:
            s3_client.put_object(Bucket=bucket, Key="upload.bin", Body=b"data")
        status = e.value.response.get("ResponseMetadata", {}).get("HTTPStatusCode")
        assert status == 403, hdr

    with pytest.raises(ClientError):
        s3_client.head_object(Bucket=bucket, Key="upload.bin")

    extra_headers.clear()
    s3_client.put_object(Bucket=bucket, Key="upload.bin", Body=b"data")
    obj = s3_client.get_object(Bucket=bucket, Key="upload.bin")
    assert obj["Body"].read() == b"data"


class _S3SigV4AuthNoHost(botocore.auth.S3SigV4Auth):
    def headers_to_sign(self, request: AWSRequest):
        headers = super().headers_to_sign(request)
        del headers["host"]
        return headers


class _S3SigV4QueryAuthNoHost(botocore.auth.S3SigV4QueryAuth):
    def headers_to_sign(self, request: AWSRequest):
        headers = super().headers_to_sign(request)
        del headers["host"]
        return headers


@pytest.mark.parametrize("presigned", [True, False])
def test_sigv4_host_must_be_signed(hs5: Hs5Runner, presigned: bool):
    """SigV4 requests where host is not in SignedHeaders are rejected"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    s3_client.put_object(Bucket=bucket, Key="obj.bin", Body=b"data")

    creds = Credentials("root", hs5.get_root_key())
    region = s3_client.meta.region_name
    url = f"{hs5.get_url()}/{bucket}/obj.bin"

    def send(sign_host: bool) -> int:
        auth: botocore.auth.SigV4Auth
        if presigned:
            query_cls = (
                botocore.auth.S3SigV4QueryAuth if sign_host else _S3SigV4QueryAuthNoHost
            )
            auth = query_cls(creds, "s3", region, expires=3600)
        else:
            header_cls = botocore.auth.S3SigV4Auth if sign_host else _S3SigV4AuthNoHost
            auth = header_cls(creds, "s3", region)

        req = AWSRequest(method="GET", url=url)
        auth.add_auth(req)
        prepared = req.prepare()
        return requests.get(prepared.url, headers=dict(prepared.headers)).status_code

    assert send(sign_host=True) == 200
    assert send(sign_host=False) == 403


def test_create_bucket(hs5: Hs5Runner, tmp_path: Path):

    s3_client = hs5.get_s3_client()

    bucketname = "testbucket-created"

    s3_client.create_bucket(Bucket=bucketname)
    with pytest.raises(ClientError):
        s3_client.create_bucket(Bucket=bucketname)

    with pytest.raises(ClientError):
        s3_client.create_bucket(Bucket="INVALID")

    fdata = os.urandom(2 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
        s3_client.put_object(Bucket=bucketname, Key="upload.txt", Body=upload_file)

    obj_info = s3_client.head_object(Bucket=bucketname, Key="upload.txt")
    assert obj_info["ContentLength"] == len(fdata)

    with pytest.raises(ClientError):
        s3_client.delete_bucket(Bucket=bucketname)

    s3_client.delete_object(Bucket=bucketname, Key="upload.txt")

    s3_client.delete_bucket(Bucket=bucketname)


def test_upload_long_key(hs5: Hs5Runner, tmp_path: Path):
    s3_client = hs5.get_s3_client()

    key = "a" * 1024
    with open(tmp_path / "upload.txt", "w") as upload_file:
        upload_file.write("abc")

    s3_client.upload_file(upload_file.name, hs5.testbucketname(), key)

    with pytest.raises(ClientError) as exc_info:
        with io.FileIO(tmp_path / "upload.txt", "rb") as upload_file:
            s3_client.put_object(
                Bucket=hs5.testbucketname(), Key="a" * 1025, Body=upload_file
            )
    assert exc_info.value.response["Error"]["Code"] == "KeyTooLongError"
    assert exc_info.value.response["ResponseMetadata"]["HTTPStatusCode"] == 400

    dl_path = tmp_path / "download.txt"
    s3_client.download_file(hs5.testbucketname(), key, str(dl_path))
    assert os.stat(dl_path).st_size == 3

    list = s3_client.list_objects(Bucket=hs5.testbucketname())
    assert not list["IsTruncated"]
    assert "Contents" in list
    objs = list["Contents"]
    assert len(objs) == 1
    assert "Key" in objs[0] and objs[0]["Key"] == key

    s3_client.delete_object(Bucket=hs5.testbucketname(), Key=key)

    list = s3_client.list_objects(Bucket=hs5.testbucketname())
    assert not list["IsTruncated"]
    assert "Contents" not in list


@pytest.mark.skipif(
    os.environ.get("ENABLE_WAL") == "1"
    and os.environ.get("ENABLE_WAL_WRITE_META") != "0",
    reason="With metadata WAL, space reuse is delayed to WAL commit",
)
def test_datafile_space_reused(hs5_large_small_alloc_chunksize: Hs5Runner):
    """
    Make sure that the datafile space is reused after a delete
    """
    hs5 = hs5_large_small_alloc_chunksize

    def wait_for_trim():
        # Freed space that is still queued for trimming (hole punching) is not
        # reused, so wait until the deleted data has been punched out
        starttime = time.monotonic()
        while (
            hs5.get_datafile_allocated_size() > 10 * 1024 * 1024
            and time.monotonic() - starttime < 60
        ):
            time.sleep(0.1)

    def add_remove():
        mb_data = os.urandom(1024 * 1024)

        add_objects(hs5._workdir, hs5, 100, mb_data)
        hs5_large_small_alloc_chunksize.commit_storage(hs5.get_s3_client())
        delete_all_objects(hs5, hs5.testbucketname())
        hs5_large_small_alloc_chunksize.commit_storage(hs5.get_s3_client())
        wait_for_trim()

    for _ in range(0, 2):
        add_remove()

    assert hs5.get_datafile_size() < 120 * 1024 * 1024


def test_delete_multiple_objects(tmp_path: Path, hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    # Create multiple objects
    for i in range(5):
        with open(tmp_path / f"upload_{i}.txt", "w") as upload_file:
            upload_file.write(f"Content of file {i}")
        s3_client.upload_file(
            str(tmp_path / f"upload_{i}.txt"), "testbucket", f"upload_{i}.txt"
        )

    hs5.commit_storage(s3_client)

    # Delete objects
    objects_to_delete = [{"Key": f"upload_{i}.txt"} for i in range(5)]
    response = s3_client.delete_objects(
        Bucket="testbucket", Delete={"Objects": objects_to_delete}
    )

    # Check if all objects were deleted
    assert response["ResponseMetadata"]["HTTPStatusCode"] == 200
    assert "Deleted" in response and len(response["Deleted"]) == 5

    # Verify deletion
    for i in range(5):
        with pytest.raises(ClientError):
            s3_client.head_object(Bucket="testbucket", Key=f"upload_{i}.txt")

    objects_to_delete = [{"Key": f"nonexistent_{i}.txt"} for i in range(5)]
    response = s3_client.delete_objects(
        Bucket="testbucket", Delete={"Objects": objects_to_delete}
    )
    # Check if all objects were reported as deleted (even if they didn't exist)
    assert response["ResponseMetadata"]["HTTPStatusCode"] == 200
    assert "Deleted" in response and len(response["Deleted"]) == 5


def test_url_encoded(hs5: Hs5Runner, tmp_path: Path):

    s3_client = hs5.get_s3_client()

    tmpf = tmp_path / "file with spaces(1).txt"

    with open(tmpf, "w") as upload_file:
        upload_file.write("abc")

    s3_client.upload_file(str(tmpf), hs5.testbucketname(), tmpf.name)

    # Verify HEAD works with URL-encoded key
    obj_info = s3_client.head_object(Bucket=hs5.testbucketname(), Key=tmpf.name)
    assert obj_info["ContentLength"] == 3

    # List bucket and verify object name
    list_resp = s3_client.list_objects(Bucket=hs5.testbucketname())
    assert not list_resp["IsTruncated"]
    assert "Contents" in list_resp
    objs = list_resp["Contents"]
    assert len(objs) == 1
    assert "Key" in objs[0] and objs[0]["Key"] == tmpf.name

    dl_path = tmp_path / "download.txt"
    s3_client.download_file(hs5.testbucketname(), tmpf.name, dl_path)

    with open(dl_path, "r") as f:
        data = f.read()
        assert data == "abc"

    # Delete the object and verify it's deleted via listing
    s3_client.delete_object(Bucket=hs5.testbucketname(), Key=tmpf.name)

    list_resp = s3_client.list_objects(Bucket=hs5.testbucketname())
    assert not list_resp["IsTruncated"]
    assert "Contents" not in list_resp


def test_read_commit_info(hs5: Hs5Runner, tmp_path: Path):
    if not hs5.manual_commit:
        pytest.skip("Skipping read commit info test in automatic commit mode")

    s3_client = hs5.get_s3_client()

    runtime_id_io = io.BytesIO()
    s3_client.download_fileobj(
        hs5.testbucketname(), "a711e93e-93b4-4a9e-8a0b-688797470002", runtime_id_io
    )
    runtime_id_io.seek(0)
    rid = runtime_id_io.read().decode()

    assert len(rid) > 5

    obj = s3_client.get_object(
        Bucket=hs5.testbucketname(), Key="a711e93e-93b4-4a9e-8a0b-688797470002"
    )
    data = obj["Body"].read().decode()
    assert data == rid


@pytest.mark.asyncio
@pytest.mark.skipif(os.environ.get("AIOBOTO3_TEST") != "1", reason="Requires aioboto3")
async def test_read_commit_info_async(hs5: Hs5Runner):
    if not hs5.manual_commit:
        pytest.skip("Skipping read commit info test in automatic commit mode")

    import aioboto3

    s3_client = aioboto3.Session(
        aws_access_key_id="root", aws_secret_access_key=hs5._root_key
    )
    async with s3_client.client("s3", endpoint_url=hs5.get_url()) as s3:
        runtime_id_io = io.BytesIO()
        await s3.download_fileobj(
            hs5.testbucketname(), "a711e93e-93b4-4a9e-8a0b-688797470002", runtime_id_io
        )
        runtime_id_io.seek(0)
        rid = runtime_id_io.read().decode()

        assert len(rid) > 5


@pytest.mark.skipif(os.environ.get("GOLANG_TEST") != "1", reason="Requires golang")
@pytest.mark.parametrize(
    "size", [512 * 1024, 5 * 1024 * 1024 + 12, 101, 51 * 1024 * 1024]
)
def test_awsgosdk_upload(
    hs5: Hs5Runner, tmp_path: Path, goawssdk_test_fixture: UploadAwsSdkGo, size: int
):
    s3_client = hs5.get_s3_client()

    goawssdk_test_fixture.listbuckets(hs5.testbucketname())

    fdata = os.urandom(size)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    goawssdk_test_fixture.upload(
        hs5.testbucketname(), "upload.txt", tmp_path / "upload.txt"
    )

    obj_info = s3_client.head_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    assert obj_info["ContentLength"] == len(fdata)

    dl_path = tmp_path / "download.txt"
    s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))
    assert filecmp.cmp(tmp_path / "upload.txt", dl_path)

    dl_path2 = tmp_path / "download2.txt"
    goawssdk_test_fixture.download(hs5.testbucketname(), "upload.txt", dl_path2)
    assert filecmp.cmp(tmp_path / "upload.txt", dl_path2)


@pytest.mark.skipif(os.environ.get("GOLANG_TEST") != "1", reason="Requires golang")
@pytest.mark.parametrize(
    "size", [512 * 1024, 5 * 1024 * 1024 + 12, 101, 51 * 1024 * 1024]
)
def test_miniosdk_upload(
    hs5: Hs5Runner, tmp_path: Path, miniosdk_test_fixture: UploadMinioGo, size: int
):
    s3_client = hs5.get_s3_client()

    fdata = os.urandom(size)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    miniosdk_test_fixture.upload(
        hs5.testbucketname(), "upload.txt", tmp_path / "upload.txt"
    )

    obj_info = s3_client.head_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    assert obj_info["ContentLength"] == len(fdata)

    dl_path = tmp_path / "download.txt"
    s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))
    assert filecmp.cmp(tmp_path / "upload.txt", dl_path)

    dl_path2 = tmp_path / "download2.txt"
    miniosdk_test_fixture.download(hs5.testbucketname(), "upload.txt", dl_path2)
    assert filecmp.cmp(tmp_path / "upload.txt", dl_path2)


def test_object_meta(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    expires_time = datetime.datetime(
        2025, 10, 21, 7, 28, 0, tzinfo=datetime.timezone.utc
    )
    s3_client.put_object(
        Bucket=hs5.testbucketname(),
        Key="meta.txt",
        Body=b"abc",
        CacheControl="no-cache",
        Expires=expires_time,
        ContentType="text/plain",
        Metadata={"foo": "bar"},
        ContentEncoding="gzip",
        ContentDisposition="attachment",
    )
    obj_info = s3_client.head_object(Bucket=hs5.testbucketname(), Key="meta.txt")
    assert obj_info["CacheControl"] == "no-cache"
    assert obj_info["Expires"] == expires_time
    obj = s3_client.get_object(Bucket=hs5.testbucketname(), Key="meta.txt")
    assert obj["CacheControl"] == "no-cache"
    assert obj["Expires"] == expires_time
    assert obj["ContentType"] == "text/plain"
    assert obj["Metadata"] == {"foo": "bar"}
    assert obj["ContentEncoding"] == "gzip"
    assert obj["ContentDisposition"] == "attachment"


def test_put_checksum(hs5: Hs5Runner, tmp_path: Path):
    s3_client = hs5.get_s3_client()

    fdata = os.urandom(2 * 1024 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    md5sum = base64.b64encode(hashlib.md5(fdata).digest()).decode()
    s3_client.put_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Body=open(tmp_path / "upload.txt", "rb"),
        ContentMD5=md5sum,
    )

    dl_path = tmp_path / "download.txt"
    s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))
    assert filecmp.cmp(tmp_path / "upload.txt", dl_path)

    # test with wrong checksum
    with pytest.raises(ClientError):
        s3_client.put_object(
            Bucket=hs5.testbucketname(),
            Key="upload.txt",
            Body=open(tmp_path / "upload.txt", "rb"),
            ContentMD5="wrongchecksum",
        )


def test_put_sdk_checksum(hs5: Hs5Runner, tmp_path: Path):
    s3_client = hs5.get_s3_client()

    fdata = os.urandom(1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    # SHA1 checksum
    sha1_b64 = base64.b64encode(hashlib.sha1(fdata).digest()).decode()
    s3_client.put_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Body=open(tmp_path / "upload.txt", "rb"),
        ChecksumAlgorithm="SHA1",
        ChecksumSHA1=sha1_b64,
    )

    obj = s3_client.head_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", ChecksumMode="ENABLED"
    )
    assert "ChecksumSHA1" in obj and obj["ChecksumSHA1"] == sha1_b64

    # CRC32C checksum
    from awscrt.checksums import crc32c

    crc32c_b64 = base64.b64encode(crc32c(fdata).to_bytes(4, byteorder="big")).decode()
    s3_client.put_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Body=open(tmp_path / "upload.txt", "rb"),
        ChecksumAlgorithm="CRC32C",
        ChecksumCRC32C=crc32c_b64,
    )
    obj = s3_client.head_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", ChecksumMode="ENABLED"
    )
    assert "ChecksumCRC32C" in obj and obj["ChecksumCRC32C"] == crc32c_b64

    # CRC32 checksum
    from awscrt.checksums import crc32

    crc32_b64 = base64.b64encode(crc32(fdata).to_bytes(4, byteorder="big")).decode()
    s3_client.put_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Body=open(tmp_path / "upload.txt", "rb"),
        ChecksumAlgorithm="CRC32",
        ChecksumCRC32=crc32_b64,
    )
    obj = s3_client.head_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", ChecksumMode="ENABLED"
    )
    assert "ChecksumCRC32" in obj and obj["ChecksumCRC32"] == crc32_b64

    # CRC64NVME checksum
    from awscrt.checksums import crc64nvme

    crc64nvme_b64 = base64.b64encode(
        crc64nvme(fdata).to_bytes(8, byteorder="big")
    ).decode()
    s3_client.put_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Body=open(tmp_path / "upload.txt", "rb"),
        ChecksumAlgorithm="CRC64NVME",
        ChecksumCRC64NVME=crc64nvme_b64,
    )
    obj = s3_client.head_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", ChecksumMode="ENABLED"
    )
    assert "ChecksumCRC64NVME" in obj and obj["ChecksumCRC64NVME"] == crc64nvme_b64

    # SHA256 checksum
    sha256_b64 = base64.b64encode(hashlib.sha256(fdata).digest()).decode()
    s3_client.put_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Body=open(tmp_path / "upload.txt", "rb"),
        ChecksumAlgorithm="SHA256",
        ChecksumSHA256=sha256_b64,
    )
    obj = s3_client.head_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", ChecksumMode="ENABLED"
    )
    assert "ChecksumSHA256" in obj and obj["ChecksumSHA256"] == sha256_b64

    dl_path = tmp_path / "download.txt"
    s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))
    assert filecmp.cmp(tmp_path / "upload.txt", dl_path)

    # test with wrong checksum
    with pytest.raises(ClientError):
        s3_client.put_object(
            Bucket=hs5.testbucketname(),
            Key="upload.txt",
            Body=open(tmp_path / "upload.txt", "rb"),
            ChecksumAlgorithm="CRC32C",
            ChecksumCRC32C="wrongchecksum",
        )


def test_put_sdk_checksum_multipart(hs5: Hs5Runner, tmp_path: Path):
    s3_client = hs5.get_s3_client()

    fdata = os.urandom(10 * 1024 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    from awscrt.checksums import crc32c

    crc32c_b64 = base64.b64encode(crc32c(fdata).to_bytes(4, byteorder="big")).decode()
    config = TransferConfig(multipart_threshold=5 * 1024 * 1024)
    s3_client.upload_file(
        str(tmp_path / "upload.txt"),
        hs5.testbucketname(),
        "upload.txt",
        Config=config,
        ExtraArgs={"ChecksumCRC32C": crc32c_b64, "ChecksumType": "FULL_OBJECT"},
    )

    obj = s3_client.head_object(
        Bucket=hs5.testbucketname(), Key="upload.txt", ChecksumMode="ENABLED"
    )
    assert "ChecksumCRC32C" in obj and obj["ChecksumCRC32C"] == crc32c_b64
    assert "ChecksumType" in obj and obj["ChecksumType"] == "FULL_OBJECT"

    # CRC32 checksum
    from awscrt.checksums import crc32

    crc32_b64 = base64.b64encode(crc32(fdata).to_bytes(4, byteorder="big")).decode()
    s3_client.upload_file(
        str(tmp_path / "upload.txt"),
        hs5.testbucketname(),
        "upload2.txt",
        Config=config,
        ExtraArgs={"ChecksumCRC32": crc32_b64, "ChecksumType": "FULL_OBJECT"},
    )
    obj = s3_client.head_object(
        Bucket=hs5.testbucketname(), Key="upload2.txt", ChecksumMode="ENABLED"
    )
    assert "ChecksumCRC32" in obj and obj["ChecksumCRC32"] == crc32_b64
    assert "ChecksumType" in obj and obj["ChecksumType"] == "FULL_OBJECT"

    # CRC64NVME checksum
    from awscrt.checksums import crc64nvme

    crc64nvme_b64 = base64.b64encode(
        crc64nvme(fdata).to_bytes(8, byteorder="big")
    ).decode()
    s3_client.upload_file(
        str(tmp_path / "upload.txt"),
        hs5.testbucketname(),
        "upload3.txt",
        Config=config,
        ExtraArgs={"ChecksumCRC64NVME": crc64nvme_b64, "ChecksumType": "FULL_OBJECT"},
    )
    obj = s3_client.head_object(
        Bucket=hs5.testbucketname(), Key="upload3.txt", ChecksumMode="ENABLED"
    )
    assert "ChecksumCRC64NVME" in obj and obj["ChecksumCRC64NVME"] == crc64nvme_b64
    assert "ChecksumType" in obj and obj["ChecksumType"] == "FULL_OBJECT"


def test_enable_bucket_versioning(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    s3_client.put_bucket_versioning(
        Bucket=hs5.testbucketname(), VersioningConfiguration={"Status": "Enabled"}
    )

    # Upload two versions, then list
    s3_client.put_object(
        Bucket=hs5.testbucketname(), Key="versioned.txt", Body=b"version1"
    )
    s3_client.put_object(
        Bucket=hs5.testbucketname(), Key="versioned.txt", Body=b"version2"
    )

    versions = s3_client.list_object_versions(
        Bucket=hs5.testbucketname(), Prefix="versioned.txt"
    )
    assert not versions["IsTruncated"]
    assert "Versions" in versions
    assert len(versions["Versions"]) == 2
    assert (
        "Key" in versions["Versions"][0]
        and versions["Versions"][0]["Key"] == "versioned.txt"
    )
    assert "VersionId" in versions["Versions"][0]
    assert "VersionId" in versions["Versions"][1]
    assert versions["Versions"][0]["VersionId"] != versions["Versions"][1]["VersionId"]
    assert "IsLatest" in versions["Versions"][0]
    assert "IsLatest" in versions["Versions"][1]
    assert versions["Versions"][0]["IsLatest"] != versions["Versions"][1]["IsLatest"]

    ver = s3_client.get_bucket_versioning(Bucket=hs5.testbucketname())
    assert "Status" in ver and ver["Status"] == "Enabled"

    # CompleteMultipartUpload returns the version id of the new version
    upl = s3_client.create_multipart_upload(
        Bucket=hs5.testbucketname(), Key="versioned.txt"
    )
    part = s3_client.upload_part(
        Bucket=hs5.testbucketname(),
        Key="versioned.txt",
        UploadId=upl["UploadId"],
        PartNumber=1,
        Body=b"version3",
    )
    res = s3_client.complete_multipart_upload(
        Bucket=hs5.testbucketname(),
        Key="versioned.txt",
        UploadId=upl["UploadId"],
        MultipartUpload={"Parts": [{"ETag": part["ETag"], "PartNumber": 1}]},
    )
    assert "VersionId" in res
    obj = s3_client.get_object(
        Bucket=hs5.testbucketname(), Key="versioned.txt", VersionId=res["VersionId"]
    )
    assert obj["Body"].read() == b"version3"
    for vid in (
        obj["VersionId"],
        s3_client.get_object(Bucket=hs5.testbucketname(), Key="versioned.txt")[
            "VersionId"
        ],
        s3_client.head_object(Bucket=hs5.testbucketname(), Key="versioned.txt")[
            "VersionId"
        ],
    ):
        assert (
            s3_client.get_object(
                Bucket=hs5.testbucketname(), Key="versioned.txt", VersionId=vid
            )["Body"].read()
            == b"version3"
        )


def test_list_object_versions_is_latest(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    # Written before versioning is enabled, so it becomes the "null" version
    s3_client.put_object(Bucket=bucket, Key="pre-versioning", Body=b"null")

    s3_client.put_bucket_versioning(
        Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
    )

    s3_client.put_object(Bucket=bucket, Key="pre-versioning", Body=b"v1")
    for i in range(3):
        s3_client.put_object(Bucket=bucket, Key="three-versions", Body=f"v{i}".encode())
    s3_client.put_object(Bucket=bucket, Key="deleted", Body=b"v0")
    s3_client.delete_object(Bucket=bucket, Key="deleted")
    s3_client.put_object(Bucket=bucket, Key="newest-removed", Body=b"v0")
    newest = s3_client.put_object(Bucket=bucket, Key="newest-removed", Body=b"v1")
    s3_client.delete_object(
        Bucket=bucket, Key="newest-removed", VersionId=newest["VersionId"]
    )
    s3_client.put_object(Bucket=bucket, Key="single", Body=b"v0")

    def latest_by_key(entries):
        latest = {}
        for e in entries:
            if e["IsLatest"]:
                assert e["Key"] not in latest, e
                latest[e["Key"]] = e["VersionId"]
        return latest

    def expected_latest(key):
        try:
            return s3_client.head_object(Bucket=bucket, Key=key)["VersionId"]
        except ClientError:
            # Latest is a delete marker
            return None

    res = s3_client.list_object_versions(Bucket=bucket)
    versions = res.get("Versions", [])
    markers = res.get("DeleteMarkers", [])
    keys = {e.get("Key") for e in [*versions, *markers]}
    assert keys == {
        "pre-versioning",
        "three-versions",
        "deleted",
        "newest-removed",
        "single",
    }

    latest = latest_by_key(versions + markers)
    assert set(latest) == keys
    for key in keys:
        expected = expected_latest(key)
        if expected is None:
            assert latest[key] in {
                m.get("VersionId") for m in markers if m.get("Key") == key
            }
        else:
            assert latest[key] == expected

    # Same result when paging through the versions one entry at a time
    paged = []
    kwargs = {"Bucket": bucket, "MaxKeys": 1}
    while True:
        page = s3_client.list_object_versions(**kwargs)
        paged.extend(page.get("Versions", []) + page.get("DeleteMarkers", []))
        if not page["IsTruncated"]:
            break
        kwargs["KeyMarker"] = page["NextKeyMarker"]
        kwargs["VersionIdMarker"] = page["NextVersionIdMarker"]

    assert len(paged) == len(versions) + len(markers)
    assert latest_by_key(paged) == latest


@pytest.mark.parametrize("versioned", [False, True])
def test_list_object_versions_size(hs5: Hs5Runner, versioned: bool):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    if versioned:
        s3_client.put_bucket_versioning(
            Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
        )

    sizes = {"small": 100, "large": 15 * 1024 * 1024}
    for key, size in sizes.items():
        s3_client.put_object(Bucket=bucket, Key=key, Body=os.urandom(size))

    parts = [os.urandom(5 * 1024 * 1024), os.urandom(1234)]
    upl = s3_client.create_multipart_upload(Bucket=bucket, Key="multipart")
    etags = [
        s3_client.upload_part(
            Bucket=bucket,
            Key="multipart",
            UploadId=upl["UploadId"],
            PartNumber=i + 1,
            Body=part,
        )["ETag"]
        for i, part in enumerate(parts)
    ]
    s3_client.complete_multipart_upload(
        Bucket=bucket,
        Key="multipart",
        UploadId=upl["UploadId"],
        MultipartUpload={
            "Parts": [
                {"ETag": etag, "PartNumber": i + 1} for i, etag in enumerate(etags)
            ]
        },
    )
    sizes["multipart"] = sum(len(part) for part in parts)

    list_sizes = {
        o.get("Key"): o.get("Size")
        for o in s3_client.list_objects_v2(Bucket=bucket).get("Contents", [])
    }
    version_sizes = {
        v.get("Key"): v.get("Size")
        for v in s3_client.list_object_versions(Bucket=bucket).get("Versions", [])
    }
    for key, size in sizes.items():
        assert s3_client.head_object(Bucket=bucket, Key=key)["ContentLength"] == size
        assert list_sizes[key] == size
        assert version_sizes[key] == size


def test_delete_marker_missing_key(hs5: Hs5Runner):
    # Like S3, deleting a key that does not exist in a versioned bucket creates a delete marker
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    s3_client.put_bucket_versioning(
        Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
    )

    res = s3_client.delete_object(Bucket=bucket, Key="missing1")
    assert res.get("DeleteMarker")
    marker1 = res.get("VersionId")
    assert marker1 is not None and VERSION_ID_RE.match(marker1)

    res = s3_client.delete_objects(
        Bucket=bucket, Delete={"Objects": [{"Key": "missing2"}]}
    )
    deleted = res.get("Deleted", [])
    assert len(deleted) == 1
    assert deleted[0].get("Key") == "missing2"
    assert deleted[0].get("DeleteMarker")
    marker2 = deleted[0].get("DeleteMarkerVersionId")
    assert marker2 is not None and VERSION_ID_RE.match(marker2)

    versions = s3_client.list_object_versions(Bucket=bucket)
    assert not versions.get("Versions")
    assert {
        (m.get("Key"), m.get("VersionId"), m.get("IsLatest"))
        for m in versions.get("DeleteMarkers", [])
    } == {
        ("missing1", marker1, True),
        ("missing2", marker2, True),
    }

    # A precondition on a missing key still fails without creating a delete marker
    with pytest.raises(ClientError) as exc_info:
        s3_client.delete_object(Bucket=bucket, Key="missing3", IfMatch='"abc"')
    assert exc_info.value.response.get("Error", {}).get("Code") == "PreconditionFailed"

    res = s3_client.delete_objects(
        Bucket=bucket, Delete={"Objects": [{"Key": "missing4", "ETag": '"abc"'}]}
    )
    assert not res.get("Deleted")
    errors = res.get("Errors", [])
    assert len(errors) == 1
    assert errors[0].get("Key") == "missing4"
    assert errors[0].get("Code") == "NoSuchKey"

    versions = s3_client.list_object_versions(Bucket=bucket)
    assert {m.get("Key") for m in versions.get("DeleteMarkers", [])} == {
        "missing1",
        "missing2",
    }

    # Removing the delete marker removes the key from the listing again
    s3_client.delete_object(Bucket=bucket, Key="missing1", VersionId=marker1)
    versions = s3_client.list_object_versions(Bucket=bucket)
    assert {m.get("Key") for m in versions.get("DeleteMarkers", [])} == {"missing2"}


# Encrypted 16 byte id, unpadded base64url encoded
VERSION_ID_RE = re.compile(r"^[A-Za-z0-9_-]{22}$")


def test_conditional_put_versioned(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    s3_client.put_bucket_versioning(
        Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
    )

    def status(**kwargs) -> int:
        try:
            resp = s3_client.put_object(Bucket=bucket, Key="obj", Body=b"d", **kwargs)
            return resp["ResponseMetadata"]["HTTPStatusCode"]
        except ClientError as e:
            return e.response["ResponseMetadata"]["HTTPStatusCode"]

    def mp_status(**kwargs) -> int:
        upload_id = s3_client.create_multipart_upload(Bucket=bucket, Key="obj")[
            "UploadId"
        ]
        part = s3_client.upload_part(
            Bucket=bucket, Key="obj", UploadId=upload_id, PartNumber=1, Body=b"mp"
        )
        try:
            resp = s3_client.complete_multipart_upload(
                Bucket=bucket,
                Key="obj",
                UploadId=upload_id,
                MultipartUpload={"Parts": [{"ETag": part["ETag"], "PartNumber": 1}]},
                **kwargs,
            )
            return resp["ResponseMetadata"]["HTTPStatusCode"]
        except ClientError as e:
            s3_client.abort_multipart_upload(
                Bucket=bucket, Key="obj", UploadId=upload_id
            )
            return e.response["ResponseMetadata"]["HTTPStatusCode"]

    old_etag = s3_client.put_object(Bucket=bucket, Key="obj", Body=b"d1")["ETag"]
    etag = s3_client.put_object(Bucket=bucket, Key="obj", Body=b"d2")["ETag"]

    assert status(IfNoneMatch="*") == 412
    assert status(IfMatch=old_etag) == 412
    assert status(IfMatch='"other"') == 412
    assert mp_status(IfNoneMatch="*") == 412
    assert mp_status(IfMatch='"other"') == 412

    etag = s3_client.head_object(Bucket=bucket, Key="obj")["ETag"]
    assert status(IfMatch=etag) == 200
    etag = s3_client.head_object(Bucket=bucket, Key="obj")["ETag"]
    assert mp_status(IfMatch=etag) == 200


@pytest.mark.parametrize("versioned", [False, True])
def test_conditional_put_missing(hs5: Hs5Runner, versioned: bool):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    if versioned:
        s3_client.put_bucket_versioning(
            Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
        )

    def status(**kwargs):
        try:
            resp = s3_client.put_object(Bucket=bucket, Key="obj", Body=b"d", **kwargs)
            return resp["ResponseMetadata"]["HTTPStatusCode"]
        except ClientError as e:
            return (
                e.response["ResponseMetadata"]["HTTPStatusCode"],
                e.response["Error"]["Code"],
            )

    def mp_status(**kwargs):
        upload_id = s3_client.create_multipart_upload(Bucket=bucket, Key="obj")[
            "UploadId"
        ]
        part = s3_client.upload_part(
            Bucket=bucket, Key="obj", UploadId=upload_id, PartNumber=1, Body=b"mp"
        )
        try:
            resp = s3_client.complete_multipart_upload(
                Bucket=bucket,
                Key="obj",
                UploadId=upload_id,
                MultipartUpload={"Parts": [{"ETag": part["ETag"], "PartNumber": 1}]},
                **kwargs,
            )
            return resp["ResponseMetadata"]["HTTPStatusCode"]
        except ClientError as e:
            s3_client.abort_multipart_upload(
                Bucket=bucket, Key="obj", UploadId=upload_id
            )
            return (
                e.response["ResponseMetadata"]["HTTPStatusCode"],
                e.response["Error"]["Code"],
            )

    not_found = (404, "NoSuchKey")

    # No object
    assert status(IfMatch="*") == not_found
    assert status(IfMatch='"other"') == not_found
    assert mp_status(IfMatch="*") == not_found
    assert mp_status(IfMatch='"other"') == not_found

    etag = s3_client.put_object(Bucket=bucket, Key="obj", Body=b"d1")["ETag"]
    s3_client.delete_object(Bucket=bucket, Key="obj")

    # Deleted object (delete marker as current version if versioned)
    assert status(IfMatch="*") == not_found
    assert status(IfMatch=etag) == not_found
    assert mp_status(IfMatch="*") == not_found
    assert status(IfNoneMatch="*") == 200

    s3_client.delete_object(Bucket=bucket, Key="obj")
    assert mp_status(IfNoneMatch="*") == 200
    assert status(IfMatch="*") == 200


def test_version_id_format(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    s3_client.put_bucket_versioning(
        Bucket=hs5.testbucketname(), VersioningConfiguration={"Status": "Enabled"}
    )

    put_vids = []
    for i in range(5):
        res = s3_client.put_object(
            Bucket=hs5.testbucketname(), Key="versioned.txt", Body=f"v{i}".encode()
        )
        assert "VersionId" in res
        assert VERSION_ID_RE.match(res["VersionId"]), res["VersionId"]
        put_vids.append(res["VersionId"])

    assert len(set(put_vids)) == len(put_vids)

    # Same id is returned by get, head and list
    assert (
        s3_client.get_object(Bucket=hs5.testbucketname(), Key="versioned.txt")[
            "VersionId"
        ]
        == put_vids[-1]
    )
    assert (
        s3_client.head_object(Bucket=hs5.testbucketname(), Key="versioned.txt")[
            "VersionId"
        ]
        == put_vids[-1]
    )

    for i, vid in enumerate(put_vids):
        obj = s3_client.get_object(
            Bucket=hs5.testbucketname(), Key="versioned.txt", VersionId=vid
        )
        assert obj["VersionId"] == vid
        assert obj["Body"].read() == f"v{i}".encode()

    s3_client.delete_object(Bucket=hs5.testbucketname(), Key="versioned.txt")

    versions = s3_client.list_object_versions(
        Bucket=hs5.testbucketname(), Prefix="versioned.txt"
    )
    assert {v["VersionId"] for v in versions["Versions"]} == set(put_vids)
    assert len(versions["DeleteMarkers"]) == 1
    marker_vid = versions["DeleteMarkers"][0]["VersionId"]
    assert VERSION_ID_RE.match(marker_vid), marker_vid
    assert marker_vid not in put_vids


def test_version_id_stable(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    s3_client.put_bucket_versioning(
        Bucket=hs5.testbucketname(), VersioningConfiguration={"Status": "Enabled"}
    )

    put_vids = [
        s3_client.put_object(
            Bucket=hs5.testbucketname(), Key="versioned.txt", Body=f"v{i}".encode()
        )["VersionId"]
        for i in range(3)
    ]
    s3_client.delete_object(Bucket=hs5.testbucketname(), Key="versioned.txt")

    def listed_vids() -> tuple[list[str], list[str]]:
        versions = s3_client.list_object_versions(
            Bucket=hs5.testbucketname(), Prefix="versioned.txt"
        )
        return [v["VersionId"] for v in versions["Versions"]], [
            m["VersionId"] for m in versions["DeleteMarkers"]
        ]

    vids, marker_vids = listed_vids()
    assert set(vids) == set(put_vids)
    assert len(marker_vids) == 1

    def check_stable():
        # Repeated calls return the same ids
        for _ in range(3):
            assert listed_vids() == (vids, marker_vids)
            for i, vid in enumerate(put_vids):
                obj = s3_client.get_object(
                    Bucket=hs5.testbucketname(), Key="versioned.txt", VersionId=vid
                )
                assert obj["VersionId"] == vid
                assert obj["Body"].read() == f"v{i}".encode()
                assert (
                    s3_client.head_object(
                        Bucket=hs5.testbucketname(), Key="versioned.txt", VersionId=vid
                    )["VersionId"]
                    == vid
                )

    check_stable()

    # Ids handed out before a restart stay valid and unchanged
    hs5.commit_storage(s3_client)
    hs5.restart()
    s3_client = hs5.get_s3_client()

    check_stable()


def test_version_id_invalid(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    s3_client.put_bucket_versioning(
        Bucket=hs5.testbucketname(), VersioningConfiguration={"Status": "Enabled"}
    )

    vid = s3_client.put_object(
        Bucket=hs5.testbucketname(), Key="versioned.txt", Body=b"data"
    )["VersionId"]

    # Changing the first character alters the encrypted block, so the
    # authentication tag no longer matches
    tampered = ("B" if vid[0] == "A" else "A") + vid[1:]

    for invalid_vid in (
        tampered,
        vid[:-1],
        vid + "AAAA",
        "!" * 22,
        "null",
    ):
        with pytest.raises(ClientError) as exc_info:
            s3_client.get_object(
                Bucket=hs5.testbucketname(), Key="versioned.txt", VersionId=invalid_vid
            )
        assert exc_info.value.response.get("Error", {}).get("Code") == "InvalidArgument"

        with pytest.raises(ClientError) as exc_info:
            s3_client.delete_object(
                Bucket=hs5.testbucketname(), Key="versioned.txt", VersionId=invalid_vid
            )
        assert exc_info.value.response.get("Error", {}).get("Code") == "InvalidArgument"

        # HEAD responses have no body, so only the status is available
        with pytest.raises(ClientError) as exc_info:
            s3_client.head_object(
                Bucket=hs5.testbucketname(), Key="versioned.txt", VersionId=invalid_vid
            )
        assert (
            exc_info.value.response.get("ResponseMetadata", {}).get("HTTPStatusCode")
            == 400
        )

    assert (
        s3_client.get_object(
            Bucket=hs5.testbucketname(), Key="versioned.txt", VersionId=vid
        )["Body"].read()
        == b"data"
    )


def test_get_object_attributes(hs5: Hs5Runner, tmp_path: Path):
    s3_client = hs5.get_s3_client()

    fdata = os.urandom(1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    s3_client.put_object(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        Body=open(tmp_path / "upload.txt", "rb"),
        Metadata={"foo": "bar"},
    )

    obj = s3_client.get_object_attributes(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        ObjectAttributes=["ETag", "ObjectSize", "Checksum", "StorageClass"],
    )
    assert "ETag" in obj
    assert "ObjectSize" in obj
    assert obj["ObjectSize"] == len(fdata)
    assert "Checksum" in obj
    assert "ChecksumCRC32" in obj["Checksum"]
    assert "StorageClass" in obj and obj["StorageClass"] == "STANDARD"


def test_get_object_attributes_parts_non_multipart(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    s3_client.put_object(Bucket=hs5.testbucketname(), Key="single.txt", Body=b"foo")

    # ObjectParts is only returned for multipart uploads
    obj = s3_client.get_object_attributes(
        Bucket=hs5.testbucketname(),
        Key="single.txt",
        ObjectAttributes=["ETag", "ObjectParts", "ObjectSize"],
    )
    assert obj["ObjectSize"] == 3
    assert "ETag" in obj
    assert "ObjectParts" not in obj


def test_get_object_attributes_multipart(hs5: Hs5Runner, tmp_path: Path):
    s3_client = hs5.get_s3_client()

    fdata = os.urandom(10 * 1024 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    config = TransferConfig(multipart_chunksize=5 * 1024 * 1024)
    s3_client.upload_file(
        str(tmp_path / "upload.txt"), hs5.testbucketname(), "upload.txt", Config=config
    )

    obj = s3_client.get_object_attributes(
        Bucket=hs5.testbucketname(),
        Key="upload.txt",
        ObjectAttributes=[
            "ETag",
            "ObjectSize",
            "Checksum",
            "StorageClass",
            "ObjectParts",
        ],
    )
    assert "ETag" in obj
    assert "ObjectSize" in obj
    assert obj["ObjectSize"] == len(fdata)
    assert "Checksum" in obj
    assert "ChecksumCRC32" in obj["Checksum"]
    assert "StorageClass" in obj and obj["StorageClass"] == "STANDARD"
    assert "ObjectParts" in obj
    parts = obj["ObjectParts"]
    assert "TotalPartsCount" in parts and parts["TotalPartsCount"] == 2
    assert "IsTruncated" in parts and not parts["IsTruncated"]
    assert not "NextPartNumberMarker" in parts
    assert "Parts" in parts and len(parts["Parts"]) == 2
    part1 = parts["Parts"][0]
    part2 = parts["Parts"][1]

    from awscrt.checksums import crc32

    assert "PartNumber" in part1 and part1["PartNumber"] == 1
    assert "PartNumber" in part2 and part2["PartNumber"] == 2
    assert "Size" in part1 and part1["Size"] == 5 * 1024 * 1024
    assert "Size" in part2 and part2["Size"] == 5 * 1024 * 1024
    assert (
        "ChecksumCRC32" in part1
        and part1["ChecksumCRC32"]
        == base64.b64encode(
            crc32(fdata[0 : 5 * 1024 * 1024]).to_bytes(4, byteorder="big")
        ).decode()
    )
    assert (
        "ChecksumCRC32" in part2
        and part2["ChecksumCRC32"]
        == base64.b64encode(
            crc32(fdata[5 * 1024 * 1024 :]).to_bytes(4, byteorder="big")
        ).decode()
    )


def create_object_lock_bucket(s3_client, bucket: str) -> str:
    s3_client.create_bucket(Bucket=bucket, ObjectLockEnabledForBucket=True)
    return bucket


def assert_client_error(fn, code: str):
    with pytest.raises(ClientError) as exc_info:
        fn()
    assert exc_info.value.response["Error"]["Code"] == code


def test_object_lock_configuration(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    s3_client.put_object(Bucket=bucket, Key="hold.txt", Body=b"abc")

    # Legal hold requires object lock
    assert_client_error(
        lambda: s3_client.put_object_legal_hold(
            Bucket=bucket, Key="hold.txt", LegalHold={"Status": "ON"}
        ),
        "InvalidRequest",
    )

    lock_config = {"ObjectLockEnabled": "Enabled"}

    # No object lock configuration yet
    assert_client_error(
        lambda: s3_client.get_object_lock_configuration(Bucket=bucket),
        "ObjectLockConfigurationNotFoundError",
    )
    assert_client_error(
        lambda: s3_client.get_object_lock_configuration(Bucket="doesnotexist"),
        "NoSuchBucket",
    )

    # Object lock requires versioning
    assert_client_error(
        lambda: s3_client.put_object_lock_configuration(
            Bucket=bucket, ObjectLockConfiguration=lock_config
        ),
        "InvalidBucketState",
    )

    s3_client.put_bucket_versioning(
        Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
    )

    # Default retention is not supported
    assert_client_error(
        lambda: s3_client.put_object_lock_configuration(
            Bucket=bucket,
            ObjectLockConfiguration={
                "ObjectLockEnabled": "Enabled",
                "Rule": {"DefaultRetention": {"Mode": "GOVERNANCE", "Days": 1}},
            },
        ),
        "NotImplemented",
    )

    s3_client.put_object_lock_configuration(
        Bucket=bucket, ObjectLockConfiguration=lock_config
    )
    # Enabling again is fine
    s3_client.put_object_lock_configuration(
        Bucket=bucket, ObjectLockConfiguration=lock_config
    )
    assert (
        s3_client.get_object_lock_configuration(Bucket=bucket)[
            "ObjectLockConfiguration"
        ]
        == lock_config
    )

    v1 = s3_client.put_object(Bucket=bucket, Key="hold.txt", Body=b"abc")["VersionId"]
    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="hold.txt", VersionId=v1, LegalHold={"Status": "ON"}
    )

    # Versioning cannot be suspended anymore
    assert_client_error(
        lambda: s3_client.put_bucket_versioning(
            Bucket=bucket, VersioningConfiguration={"Status": "Suspended"}
        ),
        "InvalidBucketState",
    )

    # Object lock is persisted
    hs5.commit_storage(s3_client)
    hs5.restart()
    s3_client = hs5.get_s3_client()

    assert_client_error(
        lambda: s3_client.delete_object(Bucket=bucket, Key="hold.txt", VersionId=v1),
        "AccessDenied",
    )
    assert_client_error(
        lambda: s3_client.put_bucket_versioning(
            Bucket=bucket, VersioningConfiguration={"Status": "Suspended"}
        ),
        "InvalidBucketState",
    )
    assert (
        s3_client.get_object_lock_configuration(Bucket=bucket)[
            "ObjectLockConfiguration"
        ]
        == lock_config
    )

    # Bucket created with object lock enabled has versioning enabled
    lock_bucket = create_object_lock_bucket(s3_client, "lockbucket")
    assert s3_client.get_bucket_versioning(Bucket=lock_bucket)["Status"] == "Enabled"
    assert (
        s3_client.get_object_lock_configuration(Bucket=lock_bucket)[
            "ObjectLockConfiguration"
        ]
        == lock_config
    )
    s3_client.put_object(Bucket=lock_bucket, Key="hold.txt", Body=b"abc")
    s3_client.put_object_legal_hold(
        Bucket=lock_bucket, Key="hold.txt", LegalHold={"Status": "ON"}
    )


def test_put_object_legal_hold(hs5: Hs5Runner, tmp_path: Path):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    s3_client.put_object(
        Bucket=bucket,
        Key="hold.txt",
        Body=b"abc",
        ContentType="text/plain",
        Metadata={"foo": "bar"},
    )
    obj_info = s3_client.head_object(Bucket=bucket, Key="hold.txt")
    assert "ObjectLockLegalHoldStatus" not in obj_info

    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="hold.txt", LegalHold={"Status": "ON"}
    )

    obj = s3_client.get_object(Bucket=bucket, Key="hold.txt")
    assert obj["ObjectLockLegalHoldStatus"] == "ON"
    assert obj["ContentType"] == "text/plain"
    assert obj["Metadata"] == {"foo": "bar"}
    assert obj["Body"].read() == b"abc"

    hs5.commit_storage(s3_client)
    hs5.restart()
    s3_client = hs5.get_s3_client()

    obj_info = s3_client.head_object(Bucket=bucket, Key="hold.txt")
    assert obj_info["ObjectLockLegalHoldStatus"] == "ON"
    assert obj_info["Metadata"] == {"foo": "bar"}

    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="hold.txt", LegalHold={"Status": "OFF"}
    )
    obj_info = s3_client.head_object(Bucket=bucket, Key="hold.txt")
    assert "ObjectLockLegalHoldStatus" not in obj_info
    assert obj_info["Metadata"] == {"foo": "bar"}

    assert_client_error(
        lambda: s3_client.put_object_legal_hold(
            Bucket=bucket, Key="nonexistent.txt", LegalHold={"Status": "ON"}
        ),
        "NoSuchKey",
    )


def test_put_object_legal_hold_multipart(hs5: Hs5Runner, tmp_path: Path):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    fdata = os.urandom(10 * 1024 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    config = TransferConfig(multipart_chunksize=5 * 1024 * 1024)
    s3_client.upload_file(
        str(tmp_path / "upload.txt"), bucket, "upload.txt", Config=config
    )
    etag = s3_client.head_object(Bucket=bucket, Key="upload.txt")["ETag"]

    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="upload.txt", LegalHold={"Status": "ON"}
    )

    obj = s3_client.get_object(Bucket=bucket, Key="upload.txt")
    assert obj["ObjectLockLegalHoldStatus"] == "ON"
    assert obj["ETag"] == etag
    assert obj["Body"].read() == fdata


def test_put_object_legal_hold_versioned(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    v1 = s3_client.put_object(Bucket=bucket, Key="versioned.txt", Body=b"version1")[
        "VersionId"
    ]
    v2 = s3_client.put_object(Bucket=bucket, Key="versioned.txt", Body=b"version2")[
        "VersionId"
    ]

    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="versioned.txt", VersionId=v1, LegalHold={"Status": "ON"}
    )

    obj_info = s3_client.head_object(Bucket=bucket, Key="versioned.txt", VersionId=v1)
    assert obj_info["ObjectLockLegalHoldStatus"] == "ON"
    obj_info = s3_client.head_object(Bucket=bucket, Key="versioned.txt", VersionId=v2)
    assert "ObjectLockLegalHoldStatus" not in obj_info

    # Without version id the newest version is modified
    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="versioned.txt", LegalHold={"Status": "ON"}
    )
    obj_info = s3_client.head_object(Bucket=bucket, Key="versioned.txt", VersionId=v2)
    assert obj_info["ObjectLockLegalHoldStatus"] == "ON"

    s3_client.delete_object(Bucket=bucket, Key="versioned.txt")

    assert_client_error(
        lambda: s3_client.put_object_legal_hold(
            Bucket=bucket, Key="versioned.txt", LegalHold={"Status": "ON"}
        ),
        "MethodNotAllowed",
    )


def test_legal_hold_versioned_delete(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    v1 = s3_client.put_object(Bucket=bucket, Key="held.txt", Body=b"version1")[
        "VersionId"
    ]
    s3_client.put_object(Bucket=bucket, Key="other.txt", Body=b"other")
    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="held.txt", VersionId=v1, LegalHold={"Status": "ON"}
    )

    # New versions (put, copy, multipart) and delete markers are allowed
    v2 = s3_client.put_object(Bucket=bucket, Key="held.txt", Body=b"version2")[
        "VersionId"
    ]
    s3_client.copy_object(
        Bucket=bucket, Key="held.txt", CopySource={"Bucket": bucket, "Key": "other.txt"}
    )
    upload_id = s3_client.create_multipart_upload(Bucket=bucket, Key="held.txt")[
        "UploadId"
    ]
    part = s3_client.upload_part(
        Bucket=bucket,
        Key="held.txt",
        UploadId=upload_id,
        PartNumber=1,
        Body=b"multipart",
    )
    s3_client.complete_multipart_upload(
        Bucket=bucket,
        Key="held.txt",
        UploadId=upload_id,
        MultipartUpload={"Parts": [{"ETag": part["ETag"], "PartNumber": 1}]},
    )
    s3_client.delete_object(Bucket=bucket, Key="held.txt")

    assert_client_error(
        lambda: s3_client.delete_object(Bucket=bucket, Key="held.txt", VersionId=v1),
        "AccessDenied",
    )

    res = s3_client.delete_objects(
        Bucket=bucket,
        Delete={
            "Objects": [
                {"Key": "held.txt", "VersionId": v1},
                {"Key": "held.txt", "VersionId": v2},
            ]
        },
    )
    assert len(res["Errors"]) == 1
    assert res["Errors"][0]["Code"] == "AccessDenied"
    assert len(res["Deleted"]) == 1

    assert (
        s3_client.get_object(Bucket=bucket, Key="held.txt", VersionId=v1)["Body"].read()
        == b"version1"
    )

    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="held.txt", VersionId=v1, LegalHold={"Status": "OFF"}
    )
    s3_client.delete_object(Bucket=bucket, Key="held.txt", VersionId=v1)
    with pytest.raises(ClientError):
        s3_client.head_object(Bucket=bucket, Key="held.txt", VersionId=v1)


def test_legal_hold_enforced_at_commit(hs5_no_precheck: Hs5Runner):
    # Pre-checks are disabled, so the commit thread has to reject the deletion
    hs5 = hs5_no_precheck
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    held_data = os.urandom(100 * 1024)
    v1 = s3_client.put_object(Bucket=bucket, Key="held.txt", Body=held_data)[
        "VersionId"
    ]
    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="held.txt", VersionId=v1, LegalHold={"Status": "ON"}
    )

    assert_client_error(
        lambda: s3_client.delete_object(Bucket=bucket, Key="held.txt", VersionId=v1),
        "AccessDenied",
    )
    res = s3_client.delete_objects(
        Bucket=bucket, Delete={"Objects": [{"Key": "held.txt", "VersionId": v1}]}
    )
    assert len(res["Errors"]) == 1 and res["Errors"][0]["Code"] == "AccessDenied"

    hs5.commit_storage(s3_client)
    hs5.restart()
    s3_client = hs5.get_s3_client()

    assert (
        s3_client.get_object(Bucket=bucket, Key="held.txt", VersionId=v1)["Body"].read()
        == held_data
    )


@pytest.mark.parametrize("cancel_at", ["finalize", "body"])
def test_put_cancelled_concurrent_put_same_key(
    hs5_modify_delay: Hs5Runner, cancel_at: str
):
    """Two concurrent PUTs to one key, the client closes one connection once the
    other returned 200. The server sleeps in finalize before the metadata write,
    so with cancel_at="finalize" the close happens during that write. The key
    must stay readable with one of the two uploads and no space may leak"""
    hs5 = hs5_modify_delay
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    key = "race.bin"

    old_data = os.urandom(100 * 1024)
    a_data = os.urandom(300 * 1024)
    b_data = os.urandom(336 * 1024)
    s3_client.put_object(Bucket=bucket, Key=key, Body=old_data)

    url = urlsplit(
        s3_client.generate_presigned_url(
            "put_object", Params={"Bucket": bucket, "Key": key}, ExpiresIn=600
        )
    )
    assert url.hostname is not None and url.port is not None

    b_result: dict = {}

    def put_b():
        b_result["resp"] = s3_client.put_object(Bucket=bucket, Key=key, Body=b_data)

    thread_b = threading.Thread(target=put_b)
    thread_b.start()
    time.sleep(0.3)

    sock_a = socket.create_connection((url.hostname, url.port))
    sock_a.sendall(
        (
            f"PUT {url.path}?{url.query} HTTP/1.1\r\n"
            f"Host: {url.netloc}\r\n"
            f"Content-Length: {len(a_data)}\r\n\r\n"
        ).encode()
    )
    sock_a.sendall(a_data if cancel_at == "finalize" else a_data[: len(a_data) // 2])
    # B returns 200 while A is still sleeping in finalize (it started later), or
    # waiting for the rest of its body. Then the client gives up on A
    thread_b.join()
    assert b_result["resp"]["ResponseMetadata"]["HTTPStatusCode"] == 200
    sock_a.close()

    # Let A's finalize run to completion (2s delay)
    time.sleep(2.5)

    expected = a_data if cancel_at == "finalize" else b_data
    obj = s3_client.get_object(Bucket=bucket, Key=key)
    assert obj["Body"].read() == expected

    listed = s3_client.list_objects_v2(Bucket=bucket).get("Contents", [])
    assert [o.get("Key") for o in listed] == [key]
    # The data file is not extended for never written reserved space, so size -
    # free only settles after the next write. Leaked space would be counted as used
    s3_client.put_object(Bucket=bucket, Key="other.bin", Body=os.urandom(65536))
    hs5.wait_for_used(len(expected) + 65536, timeout=10)


def test_legal_hold_race_with_delete(hs5_modify_delay: Hs5Runner):
    # The server sleeps before queueing the delete, and the legal hold is set during
    # that time. Either the delete has to fail, or it has to be applied (ordered before
    # the legal hold). It must not report success without being applied.
    hs5 = hs5_modify_delay
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    v1 = s3_client.put_object(Bucket=bucket, Key="race.txt", Body=b"original")[
        "VersionId"
    ]

    delete_result: dict = {}

    def delete():
        try:
            s3_client.delete_object(Bucket=bucket, Key="race.txt", VersionId=v1)
            delete_result["ok"] = True
        except ClientError as e:
            delete_result["error"] = e.response["Error"]["Code"]

    t = threading.Thread(target=delete)
    t.start()
    # Wait until the delete is sleeping
    time.sleep(1)

    try:
        s3_client.put_object_legal_hold(
            Bucket=bucket, Key="race.txt", VersionId=v1, LegalHold={"Status": "ON"}
        )
        hold_ok = True
    except ClientError as e:
        assert e.response["Error"]["Code"] == "NoSuchKey"
        hold_ok = False

    t.join()

    if "ok" not in delete_result:
        # Delete failed, so the hold must have been applied to the object
        assert delete_result["error"] == "AccessDenied"
        assert hold_ok
        assert (
            s3_client.get_object(Bucket=bucket, Key="race.txt", VersionId=v1)[
                "Body"
            ].read()
            == b"original"
        )
        return

    # Delete reported success, so it must have been applied
    with pytest.raises(ClientError):
        s3_client.head_object(Bucket=bucket, Key="race.txt", VersionId=v1)
    assert not hold_ok


def test_object_lock_enable_race_with_delete(hs5_protected_check_delay: Hs5Runner):
    # The delete decides that no protected check is needed (object lock not enabled) and
    # sleeps before queueing. During that time object lock is enabled and the legal hold is set.
    # The delete was started before object lock was enabled, so it may still delete the held version.
    # It must not report success without being applied.
    hs5 = hs5_protected_check_delay
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    s3_client.put_bucket_versioning(
        Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
    )
    v1 = s3_client.put_object(Bucket=bucket, Key="race.txt", Body=b"original")[
        "VersionId"
    ]

    delete_result: dict = {}

    def delete():
        try:
            s3_client.delete_object(Bucket=bucket, Key="race.txt", VersionId=v1)
            delete_result["ok"] = True
        except ClientError as e:
            delete_result["error"] = e.response["Error"]["Code"]

    t = threading.Thread(target=delete)
    t.start()
    # Wait until the delete is sleeping
    time.sleep(1)

    s3_client.put_object_lock_configuration(
        Bucket=bucket, ObjectLockConfiguration={"ObjectLockEnabled": "Enabled"}
    )

    try:
        s3_client.put_object_legal_hold(
            Bucket=bucket, Key="race.txt", VersionId=v1, LegalHold={"Status": "ON"}
        )
        hold_ok = True
    except ClientError as e:
        assert e.response["Error"]["Code"] == "NoSuchKey"
        hold_ok = False

    t.join()

    if "ok" not in delete_result:
        assert delete_result["error"] == "AccessDenied"
        assert hold_ok
        assert (
            s3_client.get_object(Bucket=bucket, Key="race.txt", VersionId=v1)[
                "Body"
            ].read()
            == b"original"
        )
        return

    # Delete reported success, so it must have been applied
    with pytest.raises(ClientError):
        s3_client.head_object(Bucket=bucket, Key="race.txt", VersionId=v1)


def utc_in(seconds: float) -> datetime.datetime:
    return datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(
        seconds=seconds
    )


def test_put_object_retention_governance(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    s3_client.put_object(Bucket=hs5.testbucketname(), Key="ret.txt", Body=b"abc")
    # Retention requires object lock
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=hs5.testbucketname(),
            Key="ret.txt",
            Retention={"Mode": "GOVERNANCE", "RetainUntilDate": utc_in(3600)},
        ),
        "InvalidRequest",
    )

    bucket = create_object_lock_bucket(s3_client, "lockbucket")
    v1 = s3_client.put_object(
        Bucket=bucket, Key="ret.txt", Body=b"abc", Metadata={"foo": "bar"}
    )["VersionId"]

    obj_info = s3_client.head_object(Bucket=bucket, Key="ret.txt")
    assert "ObjectLockMode" not in obj_info

    # Retain until date has to be in the future
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket,
            Key="ret.txt",
            Retention={"Mode": "GOVERNANCE", "RetainUntilDate": utc_in(-60)},
        ),
        "InvalidArgument",
    )

    retain_until = utc_in(24 * 3600).replace(microsecond=0)
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        Retention={"Mode": "GOVERNANCE", "RetainUntilDate": retain_until},
    )

    obj_info = s3_client.head_object(Bucket=bucket, Key="ret.txt", VersionId=v1)
    assert obj_info["ObjectLockMode"] == "GOVERNANCE"
    assert obj_info["ObjectLockRetainUntilDate"] == retain_until
    assert obj_info["Metadata"] == {"foo": "bar"}

    assert_client_error(
        lambda: s3_client.delete_object(Bucket=bucket, Key="ret.txt", VersionId=v1),
        "AccessDenied",
    )
    res = s3_client.delete_objects(
        Bucket=bucket, Delete={"Objects": [{"Key": "ret.txt", "VersionId": v1}]}
    )
    assert len(res["Errors"]) == 1 and res["Errors"][0]["Code"] == "AccessDenied"

    # Shortening or removing requires bypass
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket,
            Key="ret.txt",
            Retention={"Mode": "GOVERNANCE", "RetainUntilDate": utc_in(3600)},
        ),
        "AccessDenied",
    )
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket, Key="ret.txt", Retention={}
        ),
        "AccessDenied",
    )

    # Extending is allowed
    retain_until = utc_in(2 * 24 * 3600).replace(microsecond=0)
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        Retention={"Mode": "GOVERNANCE", "RetainUntilDate": retain_until},
    )

    hs5.commit_storage(s3_client)
    hs5.restart()
    s3_client = hs5.get_s3_client()

    obj_info = s3_client.head_object(Bucket=bucket, Key="ret.txt", VersionId=v1)
    assert obj_info["ObjectLockMode"] == "GOVERNANCE"
    assert obj_info["ObjectLockRetainUntilDate"] == retain_until
    assert_client_error(
        lambda: s3_client.delete_object(Bucket=bucket, Key="ret.txt", VersionId=v1),
        "AccessDenied",
    )

    # Shortening with bypass
    retain_until = utc_in(3600).replace(microsecond=0)
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        Retention={"Mode": "GOVERNANCE", "RetainUntilDate": retain_until},
        BypassGovernanceRetention=True,
    )
    assert (
        s3_client.head_object(Bucket=bucket, Key="ret.txt", VersionId=v1)[
            "ObjectLockRetainUntilDate"
        ]
        == retain_until
    )

    # Delete with bypass
    res = s3_client.delete_objects(
        Bucket=bucket,
        Delete={"Objects": [{"Key": "ret.txt", "VersionId": v1}]},
        BypassGovernanceRetention=True,
    )
    assert "Errors" not in res or len(res["Errors"]) == 0
    with pytest.raises(ClientError):
        s3_client.head_object(Bucket=bucket, Key="ret.txt", VersionId=v1)

    # Removing with bypass
    v2 = s3_client.put_object(Bucket=bucket, Key="ret.txt", Body=b"abc")["VersionId"]
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        Retention={"Mode": "GOVERNANCE", "RetainUntilDate": utc_in(3600)},
    )
    s3_client.put_object_retention(
        Bucket=bucket, Key="ret.txt", Retention={}, BypassGovernanceRetention=True
    )
    assert "ObjectLockMode" not in s3_client.head_object(
        Bucket=bucket, Key="ret.txt", VersionId=v2
    )
    s3_client.delete_object(Bucket=bucket, Key="ret.txt", VersionId=v2)

    # Delete with bypass
    v3 = s3_client.put_object(Bucket=bucket, Key="ret.txt", Body=b"abc")["VersionId"]
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        Retention={"Mode": "GOVERNANCE", "RetainUntilDate": utc_in(3600)},
    )
    s3_client.delete_object(
        Bucket=bucket, Key="ret.txt", VersionId=v3, BypassGovernanceRetention=True
    )

    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket,
            Key="nonexistent.txt",
            Retention={"Mode": "GOVERNANCE", "RetainUntilDate": utc_in(3600)},
        ),
        "NoSuchKey",
    )


def test_put_object_retention_compliance(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    v1 = s3_client.put_object(Bucket=bucket, Key="ret.txt", Body=b"version1")[
        "VersionId"
    ]
    v2 = s3_client.put_object(Bucket=bucket, Key="ret.txt", Body=b"version2")[
        "VersionId"
    ]

    retain_until = utc_in(24 * 3600).replace(microsecond=0)
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        VersionId=v1,
        Retention={"Mode": "COMPLIANCE", "RetainUntilDate": retain_until},
    )

    obj_info = s3_client.head_object(Bucket=bucket, Key="ret.txt", VersionId=v1)
    assert obj_info["ObjectLockMode"] == "COMPLIANCE"
    assert obj_info["ObjectLockRetainUntilDate"] == retain_until
    assert "ObjectLockMode" not in s3_client.head_object(
        Bucket=bucket, Key="ret.txt", VersionId=v2
    )

    # Cannot be shortened, removed or changed to governance, even with bypass
    for bypass in [False, True]:
        assert_client_error(
            lambda: s3_client.put_object_retention(
                Bucket=bucket,
                Key="ret.txt",
                VersionId=v1,
                Retention={"Mode": "COMPLIANCE", "RetainUntilDate": utc_in(3600)},
                BypassGovernanceRetention=bypass,
            ),
            "AccessDenied",
        )
        assert_client_error(
            lambda: s3_client.put_object_retention(
                Bucket=bucket,
                Key="ret.txt",
                VersionId=v1,
                Retention={
                    "Mode": "GOVERNANCE",
                    "RetainUntilDate": utc_in(3 * 24 * 3600),
                },
                BypassGovernanceRetention=bypass,
            ),
            "AccessDenied",
        )
        assert_client_error(
            lambda: s3_client.put_object_retention(
                Bucket=bucket,
                Key="ret.txt",
                VersionId=v1,
                Retention={},
                BypassGovernanceRetention=bypass,
            ),
            "AccessDenied",
        )
        assert_client_error(
            lambda: s3_client.delete_object(
                Bucket=bucket,
                Key="ret.txt",
                VersionId=v1,
                BypassGovernanceRetention=bypass,
            ),
            "AccessDenied",
        )
        res = s3_client.delete_objects(
            Bucket=bucket,
            Delete={"Objects": [{"Key": "ret.txt", "VersionId": v1}]},
            BypassGovernanceRetention=bypass,
        )
        assert len(res["Errors"]) == 1 and res["Errors"][0]["Code"] == "AccessDenied"

    # Extending is allowed
    retain_until = utc_in(2 * 24 * 3600).replace(microsecond=0)
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        VersionId=v1,
        Retention={"Mode": "COMPLIANCE", "RetainUntilDate": retain_until},
    )

    # New versions and delete markers are allowed
    s3_client.put_object(Bucket=bucket, Key="ret.txt", Body=b"version3")
    s3_client.delete_object(Bucket=bucket, Key="ret.txt")
    s3_client.delete_object(Bucket=bucket, Key="ret.txt", VersionId=v2)

    hs5.commit_storage(s3_client)
    hs5.restart()
    s3_client = hs5.get_s3_client()

    assert (
        s3_client.head_object(Bucket=bucket, Key="ret.txt", VersionId=v1)[
            "ObjectLockRetainUntilDate"
        ]
        == retain_until
    )
    assert_client_error(
        lambda: s3_client.delete_object(
            Bucket=bucket, Key="ret.txt", VersionId=v1, BypassGovernanceRetention=True
        ),
        "AccessDenied",
    )
    assert (
        s3_client.get_object(Bucket=bucket, Key="ret.txt", VersionId=v1)["Body"].read()
        == b"version1"
    )


@pytest.mark.slow
def test_put_object_retention_expires(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    v1 = s3_client.put_object(Bucket=bucket, Key="ret.txt", Body=b"abc")["VersionId"]
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        Retention={"Mode": "COMPLIANCE", "RetainUntilDate": utc_in(3)},
    )

    assert_client_error(
        lambda: s3_client.delete_object(Bucket=bucket, Key="ret.txt", VersionId=v1),
        "AccessDenied",
    )

    time.sleep(4)

    # Expired retention can be changed
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        Retention={"Mode": "GOVERNANCE", "RetainUntilDate": utc_in(3)},
    )
    time.sleep(4)
    s3_client.delete_object(Bucket=bucket, Key="ret.txt", VersionId=v1)


def test_put_object_retention_event_hold(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    v1 = s3_client.put_object(Bucket=bucket, Key="ret.txt", Body=b"abc")["VersionId"]

    # Days or years, not both
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket,
            Key="ret.txt",
            Retention={
                "Mode": "COMPLIANCE",
                "EventHold": "ON",
                "EventHoldDuration": {"Days": 1, "Years": 1},
            },
        ),
        "MalformedXML",
    )

    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        Retention={
            "Mode": "COMPLIANCE",
            "EventHold": "ON",
            "EventHoldDuration": {"Days": 2},
        },
    )

    obj_info = s3_client.head_object(Bucket=bucket, Key="ret.txt")
    assert obj_info["ObjectLockMode"] == "COMPLIANCE"
    assert obj_info["ObjectLockEventHold"] == "ON"
    assert obj_info["ObjectLockEventHoldDurationDays"] == 2
    assert "ObjectLockRetainUntilDate" not in obj_info

    assert_client_error(
        lambda: s3_client.delete_object(Bucket=bucket, Key="ret.txt", VersionId=v1),
        "AccessDenied",
    )

    # Duration cannot be shortened
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket,
            Key="ret.txt",
            Retention={
                "Mode": "COMPLIANCE",
                "EventHold": "ON",
                "EventHoldDuration": {"Days": 1},
            },
        ),
        "AccessDenied",
    )

    # Release event hold. Object stays protected for the duration
    before_release = utc_in(0)
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        Retention={"Mode": "COMPLIANCE", "EventHold": "OFF"},
    )

    obj_info = s3_client.head_object(Bucket=bucket, Key="ret.txt")
    assert obj_info["ObjectLockMode"] == "COMPLIANCE"
    assert "ObjectLockEventHold" not in obj_info
    retain_until = obj_info["ObjectLockRetainUntilDate"]
    assert (
        before_release + datetime.timedelta(days=2) - datetime.timedelta(seconds=5)
        <= retain_until
        <= utc_in(2 * 24 * 3600 + 5)
    )

    assert_client_error(
        lambda: s3_client.delete_object(Bucket=bucket, Key="ret.txt", VersionId=v1),
        "AccessDenied",
    )

    # Releasing on object without event hold requires retain until date
    v2 = s3_client.put_object(Bucket=bucket, Key="ret2.txt", Body=b"abc")["VersionId"]
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket,
            Key="ret2.txt",
            Retention={"Mode": "COMPLIANCE", "EventHold": "OFF"},
        ),
        "InvalidRequest",
    )
    s3_client.delete_object(Bucket=bucket, Key="ret2.txt", VersionId=v2)


def test_put_object_retention_multipart(hs5: Hs5Runner, tmp_path: Path):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    fdata = os.urandom(10 * 1024 * 1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    config = TransferConfig(multipart_chunksize=5 * 1024 * 1024)
    s3_client.upload_file(
        str(tmp_path / "upload.txt"),
        bucket,
        "upload.txt",
        Config=config,
        ExtraArgs={
            "ContentType": "text/plain",
            "Metadata": {"foo": "bar"},
            "ChecksumAlgorithm": "CRC32",
        },
    )
    etag = s3_client.head_object(Bucket=bucket, Key="upload.txt")["ETag"]
    version_id = s3_client.list_object_versions(Bucket=bucket, Prefix="upload.txt")[
        "Versions"
    ][0]["VersionId"]

    retain_until = utc_in(3600).replace(microsecond=0)
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="upload.txt",
        Retention={"Mode": "GOVERNANCE", "RetainUntilDate": retain_until},
    )
    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="upload.txt", LegalHold={"Status": "ON"}
    )

    obj = s3_client.get_object(Bucket=bucket, Key="upload.txt", ChecksumMode="ENABLED")
    assert obj["ObjectLockMode"] == "GOVERNANCE"
    assert obj["ObjectLockRetainUntilDate"] == retain_until
    assert obj["ObjectLockLegalHoldStatus"] == "ON"
    assert obj["ETag"] == etag
    assert obj["ContentType"] == "text/plain"
    assert obj["Metadata"] == {"foo": "bar"}
    assert "ChecksumCRC32" in obj
    assert obj["Body"].read() == fdata

    # Legal hold protects even with governance bypass
    s3_client.put_object_retention(
        Bucket=bucket, Key="upload.txt", Retention={}, BypassGovernanceRetention=True
    )
    assert_client_error(
        lambda: s3_client.delete_object(
            Bucket=bucket,
            Key="upload.txt",
            VersionId=version_id,
            BypassGovernanceRetention=True,
        ),
        "AccessDenied",
    )


def assert_no_object_lock(obj_info: dict):
    assert "ObjectLockMode" not in obj_info
    assert "ObjectLockRetainUntilDate" not in obj_info
    assert "ObjectLockLegalHoldStatus" not in obj_info


def test_legal_hold_with_retention(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    v1 = s3_client.put_object(Bucket=bucket, Key="both.txt", Body=b"version1")[
        "VersionId"
    ]
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="both.txt",
        VersionId=v1,
        Retention={"Mode": "GOVERNANCE", "RetainUntilDate": utc_in(3)},
    )
    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="both.txt", VersionId=v1, LegalHold={"Status": "ON"}
    )

    # Bypassing governance does not bypass the legal hold
    assert_client_error(
        lambda: s3_client.delete_object(
            Bucket=bucket, Key="both.txt", VersionId=v1, BypassGovernanceRetention=True
        ),
        "AccessDenied",
    )

    # Legal hold still protects after retention expired
    time.sleep(4)
    assert_client_error(
        lambda: s3_client.delete_object(Bucket=bucket, Key="both.txt", VersionId=v1),
        "AccessDenied",
    )
    res = s3_client.delete_objects(
        Bucket=bucket,
        Delete={"Objects": [{"Key": "both.txt", "VersionId": v1}]},
        BypassGovernanceRetention=True,
    )
    assert len(res["Errors"]) == 1 and res["Errors"][0]["Code"] == "AccessDenied"

    # Retention still protects after legal hold is released
    v2 = s3_client.put_object(Bucket=bucket, Key="both.txt", Body=b"version2")[
        "VersionId"
    ]
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="both.txt",
        VersionId=v2,
        Retention={"Mode": "GOVERNANCE", "RetainUntilDate": utc_in(3600)},
    )
    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="both.txt", VersionId=v2, LegalHold={"Status": "ON"}
    )
    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="both.txt", VersionId=v2, LegalHold={"Status": "OFF"}
    )

    obj_info = s3_client.head_object(Bucket=bucket, Key="both.txt", VersionId=v2)
    assert obj_info["ObjectLockMode"] == "GOVERNANCE"
    assert "ObjectLockLegalHoldStatus" not in obj_info

    assert_client_error(
        lambda: s3_client.delete_object(Bucket=bucket, Key="both.txt", VersionId=v2),
        "AccessDenied",
    )
    s3_client.delete_object(
        Bucket=bucket, Key="both.txt", VersionId=v2, BypassGovernanceRetention=True
    )

    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="both.txt", VersionId=v1, LegalHold={"Status": "OFF"}
    )
    s3_client.delete_object(Bucket=bucket, Key="both.txt", VersionId=v1)
    assert "Versions" not in s3_client.list_object_versions(
        Bucket=bucket, Prefix="both.txt"
    )


def test_put_object_retention_mode_change(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    v1 = s3_client.put_object(Bucket=bucket, Key="ret.txt", Body=b"version1")[
        "VersionId"
    ]
    retain_until = utc_in(3600).replace(microsecond=0)
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        VersionId=v1,
        Retention={"Mode": "GOVERNANCE", "RetainUntilDate": retain_until},
    )

    # Governance can be upgraded to compliance without bypass
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        VersionId=v1,
        Retention={"Mode": "COMPLIANCE", "RetainUntilDate": retain_until},
    )
    obj_info = s3_client.head_object(Bucket=bucket, Key="ret.txt", VersionId=v1)
    assert obj_info["ObjectLockMode"] == "COMPLIANCE"
    assert obj_info["ObjectLockRetainUntilDate"] == retain_until
    assert_client_error(
        lambda: s3_client.delete_object(
            Bucket=bucket, Key="ret.txt", VersionId=v1, BypassGovernanceRetention=True
        ),
        "AccessDenied",
    )

    # With bypass, governance can be changed to compliance with an earlier date
    v2 = s3_client.put_object(Bucket=bucket, Key="ret.txt", Body=b"version2")[
        "VersionId"
    ]
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        VersionId=v2,
        Retention={"Mode": "GOVERNANCE", "RetainUntilDate": utc_in(2 * 24 * 3600)},
    )
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket,
            Key="ret.txt",
            VersionId=v2,
            Retention={"Mode": "COMPLIANCE", "RetainUntilDate": retain_until},
        ),
        "AccessDenied",
    )
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="ret.txt",
        VersionId=v2,
        Retention={"Mode": "COMPLIANCE", "RetainUntilDate": retain_until},
        BypassGovernanceRetention=True,
    )
    obj_info = s3_client.head_object(Bucket=bucket, Key="ret.txt", VersionId=v2)
    assert obj_info["ObjectLockMode"] == "COMPLIANCE"
    assert obj_info["ObjectLockRetainUntilDate"] == retain_until


def test_object_lock_invalid_requests(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    v1 = s3_client.put_object(Bucket=bucket, Key="obj.txt", Body=b"abc")["VersionId"]

    assert_client_error(
        lambda: s3_client.put_object_legal_hold(
            Bucket=bucket, Key="obj.txt", LegalHold={"Status": "MAYBE"}
        ),
        "MalformedXML",
    )
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket,
            Key="obj.txt",
            Retention={"Mode": "FOREVER", "RetainUntilDate": utc_in(3600)},
        ),
        "MalformedXML",
    )
    # Mode is required together with a retain until date
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket, Key="obj.txt", Retention={"RetainUntilDate": utc_in(3600)}
        ),
        "MalformedXML",
    )
    # Mode alone is not enough
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket, Key="obj.txt", Retention={"Mode": "GOVERNANCE"}
        ),
        "MalformedXML",
    )
    # Event hold duration out of range
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket,
            Key="obj.txt",
            Retention={
                "Mode": "COMPLIANCE",
                "EventHold": "ON",
                "EventHoldDuration": {"Days": 0},
            },
        ),
        "MalformedXML",
    )
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket,
            Key="obj.txt",
            Retention={
                "Mode": "COMPLIANCE",
                "EventHold": "ON",
                "EventHoldDuration": {"Years": 101},
            },
        ),
        "MalformedXML",
    )
    assert_client_error(
        lambda: s3_client.put_object_lock_configuration(
            Bucket=bucket, ObjectLockConfiguration={"ObjectLockEnabled": "Disabled"}
        ),
        "MalformedXML",
    )

    # Nothing was applied, so the object is unprotected
    assert_no_object_lock(
        s3_client.head_object(Bucket=bucket, Key="obj.txt", VersionId=v1)
    )
    s3_client.delete_object(Bucket=bucket, Key="obj.txt", VersionId=v1)


def test_object_lock_delete_marker(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    v1 = s3_client.put_object(Bucket=bucket, Key="held.txt", Body=b"held")["VersionId"]
    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="held.txt", VersionId=v1, LegalHold={"Status": "ON"}
    )
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="held.txt",
        VersionId=v1,
        Retention={"Mode": "COMPLIANCE", "RetainUntilDate": utc_in(3600)},
    )

    s3_client.delete_object(Bucket=bucket, Key="held.txt")
    delete_markers = s3_client.list_object_versions(Bucket=bucket, Prefix="held.txt")[
        "DeleteMarkers"
    ]
    assert len(delete_markers) == 1
    dm = delete_markers[0]["VersionId"]

    # Delete markers cannot be locked
    assert_client_error(
        lambda: s3_client.put_object_legal_hold(
            Bucket=bucket, Key="held.txt", VersionId=dm, LegalHold={"Status": "ON"}
        ),
        "MethodNotAllowed",
    )
    assert_client_error(
        lambda: s3_client.put_object_retention(
            Bucket=bucket,
            Key="held.txt",
            VersionId=dm,
            Retention={"Mode": "COMPLIANCE", "RetainUntilDate": utc_in(3600)},
        ),
        "MethodNotAllowed",
    )

    # Delete markers can be removed even if the version below is protected
    s3_client.delete_object(Bucket=bucket, Key="held.txt", VersionId=dm)
    obj = s3_client.get_object(Bucket=bucket, Key="held.txt")
    assert obj["Body"].read() == b"held"
    assert obj["ObjectLockLegalHoldStatus"] == "ON"
    assert obj["ObjectLockMode"] == "COMPLIANCE"


def test_object_lock_delete_objects_mixed(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    versions = {}
    for key in ["plain.txt", "governance.txt", "compliance.txt", "held.txt"]:
        versions[key] = s3_client.put_object(Bucket=bucket, Key=key, Body=key.encode())[
            "VersionId"
        ]

    s3_client.put_object_retention(
        Bucket=bucket,
        Key="governance.txt",
        Retention={"Mode": "GOVERNANCE", "RetainUntilDate": utc_in(3600)},
    )
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="compliance.txt",
        Retention={"Mode": "COMPLIANCE", "RetainUntilDate": utc_in(3600)},
    )
    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="held.txt", LegalHold={"Status": "ON"}
    )

    objects = [{"Key": key, "VersionId": version} for key, version in versions.items()]

    res = s3_client.delete_objects(Bucket=bucket, Delete={"Objects": objects})
    assert sorted(d["Key"] for d in res["Deleted"]) == ["plain.txt"]
    assert sorted(e["Key"] for e in res["Errors"]) == [
        "compliance.txt",
        "governance.txt",
        "held.txt",
    ]
    assert all(e["Code"] == "AccessDenied" for e in res["Errors"])

    res = s3_client.delete_objects(
        Bucket=bucket, Delete={"Objects": objects[1:]}, BypassGovernanceRetention=True
    )
    assert sorted(d["Key"] for d in res["Deleted"]) == ["governance.txt"]
    assert sorted(e["Key"] for e in res["Errors"]) == ["compliance.txt", "held.txt"]

    for key in ["compliance.txt", "held.txt"]:
        assert (
            s3_client.get_object(Bucket=bucket, Key=key, VersionId=versions[key])[
                "Body"
            ].read()
            == key.encode()
        )
    for key in ["plain.txt", "governance.txt"]:
        with pytest.raises(ClientError):
            s3_client.head_object(Bucket=bucket, Key=key, VersionId=versions[key])


def test_object_lock_copy_does_not_inherit(hs5: Hs5Runner):
    # Object lock settings are not copied from the source object
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    s3_client.put_object(
        Bucket=bucket, Key="src.txt", Body=b"abc", Metadata={"foo": "bar"}
    )
    s3_client.put_object_retention(
        Bucket=bucket,
        Key="src.txt",
        Retention={"Mode": "COMPLIANCE", "RetainUntilDate": utc_in(3600)},
    )
    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="src.txt", LegalHold={"Status": "ON"}
    )

    for directive in ["COPY", "REPLACE"]:
        key = f"dst-{directive}.txt"
        s3_client.copy_object(
            Bucket=bucket,
            Key=key,
            CopySource={"Bucket": bucket, "Key": "src.txt"},
            MetadataDirective=directive,
        )
        obj_info = s3_client.head_object(Bucket=bucket, Key=key)
        assert_no_object_lock(obj_info)
        if directive == "COPY":
            assert obj_info["Metadata"] == {"foo": "bar"}
        version_id = s3_client.list_object_versions(Bucket=bucket, Prefix=key)[
            "Versions"
        ][0]["VersionId"]
        s3_client.delete_object(Bucket=bucket, Key=key, VersionId=version_id)

    # Copy into bucket without object lock
    other_bucket = hs5.testbucketname()
    s3_client.copy_object(
        Bucket=other_bucket,
        Key="dst.txt",
        CopySource={"Bucket": bucket, "Key": "src.txt"},
    )
    obj_info = s3_client.head_object(Bucket=other_bucket, Key="dst.txt")
    assert_no_object_lock(obj_info)
    assert obj_info["Metadata"] == {"foo": "bar"}
    s3_client.delete_object(Bucket=other_bucket, Key="dst.txt")


def test_object_lock_headers_put_object(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    # Object lock headers require object lock
    assert_client_error(
        lambda: s3_client.put_object(
            Bucket=hs5.testbucketname(),
            Key="ret.txt",
            Body=b"abc",
            ObjectLockLegalHoldStatus="ON",
        ),
        "InvalidRequest",
    )

    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    # Mode and retain until date have to be supplied together
    assert_client_error(
        lambda: s3_client.put_object(
            Bucket=bucket, Key="ret.txt", Body=b"abc", ObjectLockMode="GOVERNANCE"
        ),
        "InvalidArgument",
    )
    assert_client_error(
        lambda: s3_client.put_object(
            Bucket=bucket,
            Key="ret.txt",
            Body=b"abc",
            ObjectLockRetainUntilDate=utc_in(3600),
        ),
        "InvalidArgument",
    )
    # Retain until date has to be in the future
    assert_client_error(
        lambda: s3_client.put_object(
            Bucket=bucket,
            Key="ret.txt",
            Body=b"abc",
            ObjectLockMode="GOVERNANCE",
            ObjectLockRetainUntilDate=utc_in(-60),
        ),
        "InvalidArgument",
    )
    assert "Versions" not in s3_client.list_object_versions(
        Bucket=bucket, Prefix="ret.txt"
    )

    retain_until = utc_in(3600).replace(microsecond=0)
    v1 = s3_client.put_object(
        Bucket=bucket,
        Key="ret.txt",
        Body=b"abc",
        Metadata={"foo": "bar"},
        ObjectLockMode="COMPLIANCE",
        ObjectLockRetainUntilDate=retain_until,
        ObjectLockLegalHoldStatus="ON",
    )["VersionId"]
    v2 = s3_client.put_object(
        Bucket=bucket,
        Key="ret.txt",
        Body=b"def",
        ObjectLockMode="GOVERNANCE",
        ObjectLockRetainUntilDate=retain_until,
    )["VersionId"]
    v3 = s3_client.put_object(
        Bucket=bucket, Key="ret.txt", Body=b"ghi", ObjectLockLegalHoldStatus="OFF"
    )["VersionId"]

    hs5.commit_storage(s3_client)
    hs5.restart()
    s3_client = hs5.get_s3_client()

    obj_info = s3_client.head_object(Bucket=bucket, Key="ret.txt", VersionId=v1)
    assert obj_info["ObjectLockMode"] == "COMPLIANCE"
    assert obj_info["ObjectLockRetainUntilDate"] == retain_until
    assert obj_info["ObjectLockLegalHoldStatus"] == "ON"
    assert obj_info["Metadata"] == {"foo": "bar"}

    obj_info = s3_client.head_object(Bucket=bucket, Key="ret.txt", VersionId=v2)
    assert obj_info["ObjectLockMode"] == "GOVERNANCE"
    assert obj_info["ObjectLockRetainUntilDate"] == retain_until
    assert "ObjectLockLegalHoldStatus" not in obj_info

    assert_no_object_lock(
        s3_client.head_object(Bucket=bucket, Key="ret.txt", VersionId=v3)
    )

    assert_client_error(
        lambda: s3_client.delete_object(
            Bucket=bucket, Key="ret.txt", VersionId=v1, BypassGovernanceRetention=True
        ),
        "AccessDenied",
    )
    assert_client_error(
        lambda: s3_client.delete_object(Bucket=bucket, Key="ret.txt", VersionId=v2),
        "AccessDenied",
    )
    s3_client.delete_object(
        Bucket=bucket, Key="ret.txt", VersionId=v2, BypassGovernanceRetention=True
    )
    s3_client.delete_object(Bucket=bucket, Key="ret.txt", VersionId=v3)


def test_object_lock_headers_multipart(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    assert_client_error(
        lambda: s3_client.create_multipart_upload(
            Bucket=hs5.testbucketname(), Key="mp.txt", ObjectLockLegalHoldStatus="ON"
        ),
        "InvalidRequest",
    )

    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    retain_until = utc_in(3600).replace(microsecond=0)
    upload_id = s3_client.create_multipart_upload(
        Bucket=bucket,
        Key="mp.txt",
        ContentType="text/plain",
        ObjectLockMode="GOVERNANCE",
        ObjectLockRetainUntilDate=retain_until,
        ObjectLockLegalHoldStatus="ON",
    )["UploadId"]
    part1 = os.urandom(5 * 1024 * 1024)
    part2 = os.urandom(1024)
    etag1 = s3_client.upload_part(
        Bucket=bucket, Key="mp.txt", UploadId=upload_id, PartNumber=1, Body=part1
    )["ETag"]
    etag2 = s3_client.upload_part(
        Bucket=bucket, Key="mp.txt", UploadId=upload_id, PartNumber=2, Body=part2
    )["ETag"]
    s3_client.complete_multipart_upload(
        Bucket=bucket,
        Key="mp.txt",
        UploadId=upload_id,
        MultipartUpload={
            "Parts": [
                {"PartNumber": 1, "ETag": etag1},
                {"PartNumber": 2, "ETag": etag2},
            ]
        },
    )
    version_id = s3_client.list_object_versions(Bucket=bucket, Prefix="mp.txt")[
        "Versions"
    ][0]["VersionId"]

    obj = s3_client.get_object(Bucket=bucket, Key="mp.txt", VersionId=version_id)
    assert obj["ObjectLockMode"] == "GOVERNANCE"
    assert obj["ObjectLockRetainUntilDate"] == retain_until
    assert obj["ObjectLockLegalHoldStatus"] == "ON"
    assert obj["ContentType"] == "text/plain"
    assert obj["Body"].read() == part1 + part2

    assert_client_error(
        lambda: s3_client.delete_object(
            Bucket=bucket,
            Key="mp.txt",
            VersionId=version_id,
            BypassGovernanceRetention=True,
        ),
        "AccessDenied",
    )

    # Aborting a multipart upload with object lock headers works
    upload_id = s3_client.create_multipart_upload(
        Bucket=bucket,
        Key="mp2.txt",
        ObjectLockLegalHoldStatus="ON",
        ObjectLockMode="COMPLIANCE",
        ObjectLockRetainUntilDate=retain_until,
    )["UploadId"]
    s3_client.upload_part(
        Bucket=bucket, Key="mp2.txt", UploadId=upload_id, PartNumber=1, Body=b"abc"
    )
    s3_client.abort_multipart_upload(Bucket=bucket, Key="mp2.txt", UploadId=upload_id)
    assert "Uploads" not in s3_client.list_multipart_uploads(Bucket=bucket)
    assert "Versions" not in s3_client.list_object_versions(
        Bucket=bucket, Prefix="mp2.txt"
    )


def test_object_lock_headers_copy_object(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    s3_client.put_object(
        Bucket=bucket, Key="src.txt", Body=b"abc", Metadata={"foo": "bar"}
    )

    retain_until = utc_in(3600).replace(microsecond=0)
    for directive in ["COPY", "REPLACE"]:
        key = f"dst-{directive}.txt"
        version_id = s3_client.copy_object(
            Bucket=bucket,
            Key=key,
            CopySource={"Bucket": bucket, "Key": "src.txt"},
            MetadataDirective=directive,
            ObjectLockMode="GOVERNANCE",
            ObjectLockRetainUntilDate=retain_until,
            ObjectLockLegalHoldStatus="ON",
        )["VersionId"]
        obj_info = s3_client.head_object(Bucket=bucket, Key=key, VersionId=version_id)
        assert obj_info["ObjectLockMode"] == "GOVERNANCE"
        assert obj_info["ObjectLockRetainUntilDate"] == retain_until
        assert obj_info["ObjectLockLegalHoldStatus"] == "ON"
        if directive == "COPY":
            assert obj_info["Metadata"] == {"foo": "bar"}
        assert (
            s3_client.get_object(Bucket=bucket, Key=key, VersionId=version_id)[
                "Body"
            ].read()
            == b"abc"
        )
        assert_client_error(
            lambda: s3_client.delete_object(
                Bucket=bucket,
                Key=key,
                VersionId=version_id,
                BypassGovernanceRetention=True,
            ),
            "AccessDenied",
        )

    # Copy into bucket without object lock
    assert_client_error(
        lambda: s3_client.copy_object(
            Bucket=hs5.testbucketname(),
            Key="dst.txt",
            CopySource={"Bucket": bucket, "Key": "src.txt"},
            ObjectLockLegalHoldStatus="ON",
        ),
        "InvalidRequest",
    )


def test_object_lock_delete_bucket(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = create_object_lock_bucket(s3_client, "lockbucket")

    v1 = s3_client.put_object(Bucket=bucket, Key="held.txt", Body=b"held")["VersionId"]
    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="held.txt", VersionId=v1, LegalHold={"Status": "ON"}
    )
    s3_client.delete_object(Bucket=bucket, Key="held.txt")

    with pytest.raises(ClientError) as exc_info:
        s3_client.delete_bucket(Bucket=bucket)
    assert exc_info.value.response["ResponseMetadata"]["HTTPStatusCode"] == 409

    assert (
        s3_client.get_object(Bucket=bucket, Key="held.txt", VersionId=v1)["Body"].read()
        == b"held"
    )

    s3_client.put_object_legal_hold(
        Bucket=bucket, Key="held.txt", VersionId=v1, LegalHold={"Status": "OFF"}
    )
    for v in s3_client.list_object_versions(Bucket=bucket)["Versions"]:
        s3_client.delete_object(Bucket=bucket, Key=v["Key"], VersionId=v["VersionId"])
    for dm in s3_client.list_object_versions(Bucket=bucket).get("DeleteMarkers", []):
        s3_client.delete_object(Bucket=bucket, Key=dm["Key"], VersionId=dm["VersionId"])
    s3_client.delete_bucket(Bucket=bucket)


def test_post_form_upload_public(hs5: Hs5Runner, tmp_path: Path):
    s3_client = hs5.get_s3_client()

    # Make public writable bucket
    hs5.get_api_client_admin().set_bucket_public(
        set_bucket_public_params=SetBucketPublicParams(
            bucketName=hs5.testbucketname(), public=["write"]
        )
    )

    fdata = os.urandom(1024)
    with open(tmp_path / "upload.txt", "wb") as upload_file:
        upload_file.write(fdata)

    # Generate presigned POST URL
    post_fields = s3_client.generate_presigned_post(
        Bucket=hs5.testbucketname(), Key="upload.txt", ExpiresIn=3600
    )

    # Use the generated URL and fields to upload the file
    with open(tmp_path / "upload.txt", "rb") as f:
        files = {"file": ((tmp_path / "upload.txt").name, f)}
        response = requests.post(
            post_fields["url"], data=post_fields["fields"], files=files
        )
        response.raise_for_status()

    # Verify the file was uploaded correctly
    dl_path = tmp_path / "download.txt"
    s3_client.download_file(hs5.testbucketname(), "upload.txt", str(dl_path))
    assert filecmp.cmp(tmp_path / "upload.txt", dl_path)


@pytest.mark.parametrize(
    "key,expected_key",
    [
        ("dir/other-name.bin", "dir/other-name.bin"),
        ("uploads/${filename}", "uploads/upload.txt"),
    ],
)
def test_post_form_upload_key(hs5: Hs5Runner, key: str, expected_key: str):
    s3_client = hs5.get_s3_client()

    hs5.get_api_client_admin().set_bucket_public(
        set_bucket_public_params=SetBucketPublicParams(
            bucketName=hs5.testbucketname(), public=["write"]
        )
    )

    fdata = os.urandom(1024)
    post_fields = s3_client.generate_presigned_post(
        Bucket=hs5.testbucketname(), Key=key, ExpiresIn=3600
    )
    response = requests.post(
        post_fields["url"],
        data=post_fields["fields"],
        files={"file": ("upload.txt", fdata)},
    )
    response.raise_for_status()

    obj = s3_client.get_object(Bucket=hs5.testbucketname(), Key=expected_key)
    assert obj["Body"].read() == fdata

    with pytest.raises(ClientError) as e:
        s3_client.head_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    assert e.value.response["Error"]["Code"] == "404"


def test_post_form_upload_missing_key(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    hs5.get_api_client_admin().set_bucket_public(
        set_bucket_public_params=SetBucketPublicParams(
            bucketName=hs5.testbucketname(), public=["write"]
        )
    )

    response = requests.post(
        f"{hs5.get_url()}/{hs5.testbucketname()}",
        files={"file": ("upload.txt", os.urandom(1024))},
    )
    assert response.status_code == 400
    assert "InvalidArgument" in response.text

    with pytest.raises(ClientError) as e:
        s3_client.head_object(Bucket=hs5.testbucketname(), Key="upload.txt")
    assert e.value.response.get("Error", {}).get("Code") == "404"


def _post_upload(
    url: str, fields: dict[str, str], key: str, data: bytes, content_type: str
) -> requests.Response:
    """Upload like a browser form: policy fields, then key, then the file as
    the last field"""
    form = dict(fields)
    form["key"] = key
    return requests.post(
        url, data=form, files={"file": (key.rsplit("/", 1)[-1], data, content_type)}
    )


def test_post_form_upload_cr_at_read_end(hs5: Hs5Runner):
    """A read ending with '\r' in the file data (a possible boundary start the
    form parser holds back) results in chained data for the next read"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    data = bytearray(os.urandom(64 * 1024))
    data[1000] = ord("\r")
    data = bytes(data)

    form = dict(_checksum_post(hs5, "cr.bin", {}))
    form["key"] = "cr.bin"
    req = requests.Request(
        "POST",
        f"{hs5.get_url()}/{bucket}",
        data=form,
        files={"file": ("cr.bin", data, "text/plain")},
    ).prepare()
    body = req.body
    assert isinstance(body, bytes)
    split = body.index(data) + 1001
    head = f"POST /{bucket} HTTP/1.1\r\nHost: 127.0.0.1\r\nConnection: close\r\n"
    head += "".join(f"{k}: {v}\r\n" for k, v in req.headers.items()) + "\r\n"

    with socket.create_connection(
        ("127.0.0.1", int(hs5.get_url().rsplit(":", 1)[1]))
    ) as sock:
        sock.sendall(head.encode() + body[:split])
        time.sleep(0.2)
        sock.sendall(body[split:])
        response = b""
        while chunk := sock.recv(4096):
            response += chunk
    assert response.startswith(b"HTTP/1.1 204"), response

    assert s3_client.get_object(Bucket=bucket, Key="cr.bin")["Body"].read() == data


def test_post_form_upload_signed_policy(hs5: Hs5Runner):
    """Presigned POST to a private bucket with a starts-with key condition. One
    policy is used for several uploads, each with its own key"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    post = s3_client.generate_presigned_post(
        Bucket=bucket,
        Key="uploads/dir1/${filename}",
        Conditions=[["content-length-range", 0, 4096]],
        ExpiresIn=3600,
    )
    fields = post["fields"]
    assert any(
        cond == ["starts-with", "$key", "uploads/dir1/"]
        for cond in json.loads(base64.b64decode(fields["policy"]))["conditions"]
    )

    uploads = {
        "uploads/dir1/data.json": (b'{"status": "ok"}', "application/json"),
        "uploads/dir1/sub/file.txt": (os.urandom(1000), "text/plain"),
    }
    for key, (data, content_type) in uploads.items():
        response = _post_upload(post["url"], fields, key, data, content_type)
        assert response.status_code == 204, response.text
        assert response.headers["ETag"] == f'"{hashlib.md5(data).hexdigest()}"'

    for key, (data, content_type) in uploads.items():
        obj = s3_client.get_object(Bucket=bucket, Key=key)
        assert obj["Body"].read() == data
        assert obj["ContentType"] == content_type

    # Key outside of the allowed prefix
    response = _post_upload(
        post["url"], fields, "uploads/dir2/data.json", b"x", "text/plain"
    )
    assert response.status_code == 403, response.text
    assert "AccessDenied" in response.text

    # File larger than content-length-range
    response = _post_upload(
        post["url"], fields, "uploads/dir1/big.bin", os.urandom(5000), "text/plain"
    )
    assert response.status_code == 400, response.text
    assert "EntityTooLarge" in response.text

    for key in ["uploads/dir2/data.json", "uploads/dir1/big.bin"]:
        with pytest.raises(ClientError) as e:
            s3_client.head_object(Bucket=bucket, Key=key)
        assert e.value.response.get("Error", {}).get("Code") == "404"


def test_post_form_upload_key_condition_filename(hs5: Hs5Runner):
    """Conditions on the key are checked against the key after ${filename}
    is replaced with the file name"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    post = s3_client.generate_presigned_post(Bucket=bucket, Key="foo${filename}")
    assert ["starts-with", "$key", "foo"] in json.loads(
        base64.b64decode(post["fields"]["policy"])
    )["conditions"]

    fields = {**post["fields"], "key": "${filename}"}
    data = os.urandom(100)
    response = requests.post(
        post["url"], data=fields, files={"file": ("foo.txt", data)}
    )
    assert response.status_code == 204, response.text
    assert s3_client.get_object(Bucket=bucket, Key="foo.txt")["Body"].read() == data

    response = requests.post(
        post["url"], data=fields, files={"file": ("bar.txt", data)}
    )
    assert response.status_code == 403, response.text
    assert "Policy Condition failed" in response.text
    with pytest.raises(ClientError) as e:
        s3_client.head_object(Bucket=bucket, Key="bar.txt")
    assert e.value.response.get("Error", {}).get("Code") == "404"


def test_post_form_upload_signed_policy_rejected(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    post = s3_client.generate_presigned_post(
        Bucket=bucket,
        Key="upload.bin",
        Conditions=[["content-length-range", 10, 4096]],
        ExpiresIn=3600,
    )

    def upload(
        fields: dict[str, str], data: bytes = b"0123456789"
    ) -> requests.Response:
        return requests.post(
            post["url"], data=fields, files={"file": ("upload.bin", data)}
        )

    # Without a policy the bucket is not (publicly) writable
    response = upload({"key": "upload.bin"})
    assert response.status_code == 403, response.text

    # Wrong signature
    response = upload({**post["fields"], "x-amz-signature": "0" * 64})
    assert response.status_code == 403, response.text
    assert "SignatureDoesNotMatch" in response.text

    # Modified policy
    policy = json.loads(base64.b64decode(post["fields"]["policy"]))
    policy["conditions"].append(["starts-with", "$key", ""])
    response = upload(
        {
            **post["fields"],
            "policy": base64.b64encode(json.dumps(policy).encode()).decode(),
        }
    )
    assert response.status_code == 403, response.text
    assert "SignatureDoesNotMatch" in response.text

    # Empty condition object
    post_empty = s3_client.generate_presigned_post(
        Bucket=bucket, Key="upload.bin", Conditions=[{}]
    )
    assert (
        {} in json.loads(base64.b64decode(post_empty["fields"]["policy"]))["conditions"]
    )
    response = upload(post_empty["fields"])
    assert response.status_code == 400, response.text
    assert "InvalidPolicyDocument" in response.text

    # Field not covered by the policy
    response = upload({**post["fields"], "x-amz-meta-foo": "bar"})
    assert response.status_code == 403, response.text
    assert "Extra input fields" in response.text

    # Signature v2 field in a signature v4 policy upload
    response = upload({**post["fields"], "signature": "abc"})
    assert response.status_code == 403, response.text
    assert "Extra input fields: signature" in response.text

    # ... unless it starts with x-ignore-
    response = upload({**post["fields"], "x-ignore-foo": "bar"})
    assert response.status_code == 204, response.text

    # Smaller than content-length-range
    response = upload(post["fields"], b"123")
    assert response.status_code == 400, response.text
    assert "EntityTooSmall" in response.text

    # Expired policy
    post_expired = s3_client.generate_presigned_post(
        Bucket=bucket, Key="upload.bin", ExpiresIn=-10
    )
    response = upload(post_expired["fields"])
    assert response.status_code == 403, response.text
    assert "Policy expired" in response.text

    # Unknown access key
    s3_other = boto3.client(
        "s3",
        endpoint_url=hs5.get_url(),
        aws_access_key_id="unknownkey",
        aws_secret_access_key="unknownsecret",
    )
    post_other = s3_other.generate_presigned_post(Bucket=bucket, Key="upload.bin")
    response = upload(post_other["fields"])
    assert response.status_code == 403, response.text


def test_post_form_upload_too_large_frees_space(hs5: Hs5Runner):
    """A file exceeding content-length-range is rejected while uploading. The
    space reserved for it must be freed"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    post = s3_client.generate_presigned_post(
        Bucket=bucket,
        Key="big.bin",
        Conditions=[["content-length-range", 0, 64 * 1024]],
    )
    response = _post_upload(
        post["url"],
        post["fields"],
        "big.bin",
        os.urandom(4 * 1024 * 1024),
        "text/plain",
    )
    assert response.status_code == 400, response.text
    assert "EntityTooLarge" in response.text

    with pytest.raises(ClientError) as e:
        s3_client.head_object(Bucket=bucket, Key="big.bin")
    assert e.value.response.get("Error", {}).get("Code") == "404"

    # The data file is not extended for the never written reserved space, so
    # size - free only settles after the next write. If the reserved space
    # leaked, used would include it
    s3_client.put_object(Bucket=bucket, Key="other.bin", Body=os.urandom(65536))
    hs5.wait_for_used(65536)


def _post_form_prefix(fields: dict[str, str], key: str, boundary: str) -> bytes:
    """Multipart form data up to (including) the headers of the file part"""
    body = b""
    for name, value in {**fields, "key": key}.items():
        body += (
            f"--{boundary}\r\n"
            f'Content-Disposition: form-data; name="{name}"\r\n\r\n'
            f"{value}\r\n"
        ).encode()
    body += (
        f"--{boundary}\r\n"
        f'Content-Disposition: form-data; name="file"; filename="{key}"\r\n'
        "Content-Type: application/octet-stream\r\n\r\n"
    ).encode()
    return body


def _assert_no_leaked_space(hs5: Hs5Runner, key: str) -> None:
    """The failed upload must not exist and its reserved space must be freed.
    The data file is not extended for never written reserved space, so size -
    free only settles after the next write. Leaked space would be counted as used"""
    s3_client = hs5.get_s3_client()
    with pytest.raises(ClientError) as e:
        s3_client.head_object(Bucket=hs5.testbucketname(), Key=key)
    assert e.value.response.get("Error", {}).get("Code") == "404"
    s3_client.put_object(
        Bucket=hs5.testbucketname(), Key="other.bin", Body=os.urandom(65536)
    )
    hs5.wait_for_used(65536)


@pytest.mark.parametrize("variant", ["truncated_file", "malformed_after_file"])
def test_post_form_upload_parse_error_frees_space(hs5: Hs5Runner, variant: str):
    """Form data ending inside the file part, or a multipart parsing error after
    the file part, fails the upload after its space was reserved"""
    s3_client = hs5.get_s3_client()
    post = s3_client.generate_presigned_post(
        Bucket=hs5.testbucketname(), Key="broken.bin"
    )
    boundary = "hs5testboundary"
    body = _post_form_prefix(post["fields"], "broken.bin", boundary) + os.urandom(
        1024 * 1024
    )
    if variant == "malformed_after_file":
        # Part headers that are never terminated
        body += f"\r\n--{boundary}\r\n".encode() + b"X" * 100 + b"\r\n"
    response = requests.post(
        post["url"],
        data=body,
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
    )
    assert response.status_code == 400, response.text

    _assert_no_leaked_space(hs5, "broken.bin")


def test_post_form_upload_disconnect_frees_space(hs5: Hs5Runner):
    """Client disconnects while sending the file data"""
    s3_client = hs5.get_s3_client()
    post = s3_client.generate_presigned_post(
        Bucket=hs5.testbucketname(), Key="disconnect.bin"
    )
    boundary = "hs5testboundary"
    prefix = _post_form_prefix(post["fields"], "disconnect.bin", boundary)
    url = urlsplit(post["url"])

    conn = http.client.HTTPConnection(url.hostname, url.port, timeout=30)
    conn.putrequest("POST", url.path, skip_accept_encoding=True)
    conn.putheader("Content-Type", f"multipart/form-data; boundary={boundary}")
    conn.putheader("Content-Length", str(len(prefix) + 8 * 1024 * 1024))
    conn.endheaders()
    conn.send(prefix)
    chunk = os.urandom(256 * 1024)
    for _ in range(8):
        conn.send(chunk)
    # Give the body thread time to write the data received so far
    time.sleep(0.5)
    conn.sock.shutdown(socket.SHUT_RDWR)
    conn.close()

    _assert_no_leaked_space(hs5, "disconnect.bin")


def test_post_form_upload_bucket_url_trailing_slash(hs5: Hs5Runner):
    """Form upload URL of the form https://host/bucket/"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    post = s3_client.generate_presigned_post(Bucket=bucket, Key="slash.bin")
    data = os.urandom(100)
    response = _post_upload(
        f"{hs5.get_url()}/{bucket}/", post["fields"], "slash.bin", data, "text/plain"
    )
    assert response.status_code == 204, response.text
    assert s3_client.get_object(Bucket=bucket, Key="slash.bin")["Body"].read() == data


def test_post_form_upload_user_metadata(hs5: Hs5Runner):
    """x-amz-meta-* form fields are stored as user metadata"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    post = s3_client.generate_presigned_post(
        Bucket=bucket,
        Key="meta.bin",
        Fields={"x-amz-meta-foo": "bar", "X-Amz-Meta-Utf8": "Hällo wörld"},
        Conditions=[
            {"x-amz-meta-foo": "bar"},
            ["starts-with", "$x-amz-meta-utf8", "H"],
        ],
    )
    data = os.urandom(100)
    response = _post_upload(post["url"], post["fields"], "meta.bin", data, "text/plain")
    assert response.status_code == 204, response.text

    obj = s3_client.get_object(Bucket=bucket, Key="meta.bin")
    assert obj["Body"].read() == data
    # Non-ASCII values are returned RFC 2047 encoded (like S3)
    assert obj["Metadata"] == {
        "foo": "bar",
        "utf8": "=?UTF-8?B?" + base64.b64encode("Hällo wörld".encode()).decode() + "?=",
    }
    assert obj["ContentType"] == "text/plain"

    # Exceeds the 2 KiB user metadata limit
    big = "x" * 3000
    post = s3_client.generate_presigned_post(
        Bucket=bucket,
        Key="meta-big.bin",
        Fields={"x-amz-meta-big": big},
        Conditions=[{"x-amz-meta-big": big}],
    )
    response = _post_upload(
        post["url"], post["fields"], "meta-big.bin", data, "text/plain"
    )
    assert response.status_code == 400, response.text
    with pytest.raises(ClientError) as e:
        s3_client.head_object(Bucket=bucket, Key="meta-big.bin")
    assert e.value.response.get("Error", {}).get("Code") == "404"


@pytest.mark.parametrize("status", ["200", "201", "204"])
def test_post_form_upload_success_action_status(hs5: Hs5Runner, status: str):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    post = s3_client.generate_presigned_post(
        Bucket=bucket,
        Key="upload.bin",
        Fields={"success_action_status": status, "Content-Type": "image/png"},
        Conditions=[{"success_action_status": status}, {"Content-Type": "image/png"}],
    )
    data = os.urandom(100)
    response = requests.post(
        post["url"],
        data=post["fields"],
        # Content-Type form field takes precedence over the file part's type
        files={"file": ("upload.bin", data, "text/plain")},
    )
    assert response.status_code == int(status), response.text
    if status == "201":
        assert "<Key>upload.bin</Key>" in response.text
        assert f"<Bucket>{bucket}</Bucket>" in response.text

    obj = s3_client.get_object(Bucket=bucket, Key="upload.bin")
    assert obj["Body"].read() == data
    assert obj["ContentType"] == "image/png"


@pytest.mark.parametrize(
    "field,redirect,query_sep",
    [
        ("success_action_redirect", "https://example.com/done", "?"),
        ("success_action_redirect", "https://example.com/done?a=b", "&"),
        ("redirect", "http://example.com/done", "?"),
    ],
)
def test_post_form_upload_success_action_redirect(
    hs5: Hs5Runner, field: str, redirect: str, query_sep: str
):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    post = s3_client.generate_presigned_post(
        Bucket=bucket,
        Key="dir/redirect.bin",
        Fields={field: redirect, "success_action_status": "201"},
        Conditions=[{field: redirect}, {"success_action_status": "201"}],
    )
    data = os.urandom(100)
    form = {**post["fields"], "key": "dir/redirect.bin"}
    response = requests.post(
        post["url"],
        data=form,
        files={"file": ("redirect.bin", data)},
        allow_redirects=False,
    )
    # Redirect takes precedence over success_action_status
    assert response.status_code == 303, response.text
    etag = hashlib.md5(data).hexdigest()
    assert (
        response.headers["Location"]
        == f"{redirect}{query_sep}bucket={bucket}&key=dir%2Fredirect.bin&etag=%22{etag}%22"
    )
    obj = s3_client.get_object(Bucket=bucket, Key="dir/redirect.bin")
    assert obj["Body"].read() == data


def test_post_form_upload_success_action_redirect_invalid(hs5: Hs5Runner):
    """A redirect that is not a http(s) URL is ignored"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    post = s3_client.generate_presigned_post(
        Bucket=bucket,
        Key="redirect.bin",
        Fields={"success_action_redirect": "not-a-url"},
        Conditions=[{"success_action_redirect": "not-a-url"}],
    )
    response = _post_upload(
        post["url"], post["fields"], "redirect.bin", b"data", "text/plain"
    )
    assert response.status_code == 204, response.text
    assert "Location" not in response.headers


def _checksum_b64(algorithm: str, data: bytes) -> str:
    from awscrt.checksums import crc32, crc32c, crc64nvme

    if algorithm == "SHA256":
        digest = hashlib.sha256(data).digest()
    elif algorithm == "SHA1":
        digest = hashlib.sha1(data).digest()
    elif algorithm == "CRC32":
        digest = crc32(data).to_bytes(4, byteorder="big")
    elif algorithm == "CRC32C":
        digest = crc32c(data).to_bytes(4, byteorder="big")
    else:
        assert algorithm == "CRC64NVME"
        digest = crc64nvme(data).to_bytes(8, byteorder="big")
    return base64.b64encode(digest).decode()


def _checksum_post(hs5: Hs5Runner, key: str, fields: dict[str, str]) -> dict[str, str]:
    """Presigned POST with conditions for the given (checksum) fields"""
    return hs5.get_s3_client().generate_presigned_post(
        Bucket=hs5.testbucketname(),
        Key=key,
        Fields=fields,
        Conditions=[{name: value} for name, value in fields.items()],
    )["fields"]


@pytest.mark.parametrize("with_algorithm_field", [True, False])
@pytest.mark.parametrize(
    "algorithm", ["SHA256", "SHA1", "CRC32", "CRC32C", "CRC64NVME"]
)
def test_post_form_upload_checksum(
    hs5: Hs5Runner, algorithm: str, with_algorithm_field: bool
):
    """x-amz-checksum-algorithm is optional"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    url = f"{hs5.get_url()}/{bucket}"
    data = os.urandom(300 * 1024)
    checksum = _checksum_b64(algorithm, data)
    field = f"x-amz-checksum-{algorithm.lower()}"

    alg_field = {"x-amz-checksum-algorithm": algorithm} if with_algorithm_field else {}
    fields = _checksum_post(hs5, "cksum.bin", {**alg_field, field: checksum})
    response = _post_upload(url, fields, "cksum.bin", data, "text/plain")
    assert response.status_code == 204, response.text

    obj = s3_client.get_object(Bucket=bucket, Key="cksum.bin", ChecksumMode="ENABLED")
    assert obj["Body"].read() == data
    assert obj.get(f"Checksum{algorithm}") == checksum

    # Checksum of other data
    fields = _checksum_post(
        hs5,
        "cksum-bad.bin",
        {**alg_field, field: _checksum_b64(algorithm, b"other")},
    )
    response = _post_upload(url, fields, "cksum-bad.bin", data, "text/plain")
    assert response.status_code == 400, response.text
    with pytest.raises(ClientError) as e:
        s3_client.head_object(Bucket=bucket, Key="cksum-bad.bin")
    assert e.value.response.get("Error", {}).get("Code") == "404"


def test_post_form_upload_checksum_invalid(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    url = f"{hs5.get_url()}/{bucket}"
    data = b"checksummed data"
    checksum = _checksum_b64("SHA256", data)

    def upload(fields: dict[str, str]) -> requests.Response:
        return _post_upload(
            url,
            _checksum_post(hs5, "cksum.bin", fields),
            "cksum.bin",
            data,
            "text/plain",
        )

    # More than one checksum field
    response = upload(
        {
            "x-amz-checksum-crc32": _checksum_b64("CRC32", data),
            "x-amz-checksum-sha256": checksum,
        }
    )
    assert response.status_code == 400, response.text
    assert "single x-amz-checksum- field" in response.text

    # Algorithm field without checksum field
    response = upload({"x-amz-checksum-algorithm": "SHA256"})
    assert response.status_code == 400, response.text

    # Algorithm and checksum field do not match
    response = upload(
        {"x-amz-checksum-algorithm": "CRC32", "x-amz-checksum-sha256": checksum}
    )
    assert response.status_code == 400, response.text

    # Unsupported algorithm
    response = upload(
        {"x-amz-checksum-algorithm": "MD5", "x-amz-checksum-md5": checksum}
    )
    assert response.status_code == 400, response.text

    # Not base64 / wrong size
    for value, msg in [
        ("not base64!", "not valid base64"),
        (base64.b64encode(b"short").decode(), "invalid size"),
    ]:
        response = upload(
            {"x-amz-checksum-algorithm": "SHA256", "x-amz-checksum-sha256": value}
        )
        assert response.status_code == 400, response.text
        assert msg in response.text

    # Checksum fields must be covered by the policy like other fields
    post = s3_client.generate_presigned_post(Bucket=bucket, Key="cksum.bin")
    response = _post_upload(
        url,
        {
            **post["fields"],
            "x-amz-checksum-algorithm": "SHA256",
            "x-amz-checksum-sha256": checksum,
        },
        "cksum.bin",
        data,
        "text/plain",
    )
    assert response.status_code == 403, response.text
    assert "Extra input fields" in response.text

    with pytest.raises(ClientError) as e:
        s3_client.head_object(Bucket=bucket, Key="cksum.bin")
    assert e.value.response.get("Error", {}).get("Code") == "404"


def test_post_form_upload_signed_policy_v2(hs5: Hs5Runner):
    bucket = hs5.testbucketname()
    s3_client = boto3.client(
        "s3",
        endpoint_url=hs5.get_url(),
        aws_access_key_id="root",
        aws_secret_access_key=hs5._root_key,
        config=botocore.config.Config(signature_version="s3"),
    )
    post = s3_client.generate_presigned_post(Bucket=bucket, Key="v2.bin")
    assert "AWSAccessKeyId" in post["fields"]
    data = os.urandom(100)
    response = _post_upload(post["url"], post["fields"], "v2.bin", data, "text/plain")
    assert response.status_code == 204, response.text
    assert (
        hs5.get_s3_client().get_object(Bucket=bucket, Key="v2.bin")["Body"].read()
        == data
    )


def test_post_form_upload_fields_after_file(hs5: Hs5Runner):
    """Fields after the file field are ignored"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    post = s3_client.generate_presigned_post(Bucket=bucket, Key="after.bin")
    boundary = "hs5testboundary"

    def part(name: str, value: bytes, filename: Optional[str] = None) -> bytes:
        disp = f'form-data; name="{name}"' + (
            f'; filename="{filename}"' if filename else ""
        )
        return (
            f"--{boundary}\r\nContent-Disposition: {disp}\r\n\r\n".encode()
            + value
            + b"\r\n"
        )

    data = os.urandom(100)
    body = b"".join(part(k, v.encode()) for k, v in post["fields"].items())
    body += part("file", data, "after.bin") + part("other", b"value")
    body += f"--{boundary}--\r\n".encode()
    response = requests.post(
        post["url"],
        data=body,
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
    )
    assert response.status_code == 204, response.text
    assert s3_client.get_object(Bucket=bucket, Key="after.bin")["Body"].read() == data


def test_get_bucket_cors_not_configured(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    with pytest.raises(ClientError) as exc:
        s3_client.get_bucket_cors(Bucket=hs5.testbucketname())
    assert exc.value.response.get("ResponseMetadata", {}).get("HTTPStatusCode") == 404
    assert exc.value.response.get("Error", {}).get("Code") == "NoSuchCORSConfiguration"


def test_delete_bucket_cors(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    url = f"{hs5.get_url()}/{bucket}/obj.txt"
    origin = "https://app.example.com"

    def preflight() -> requests.Response:
        return requests.options(
            url, headers={"Origin": origin, "Access-Control-Request-Method": "PUT"}
        )

    # Deleting a non-existing configuration succeeds (like S3)
    resp = s3_client.delete_bucket_cors(Bucket=bucket)
    assert resp.get("ResponseMetadata", {}).get("HTTPStatusCode") == 204

    s3_client.put_bucket_cors(
        Bucket=bucket,
        CORSConfiguration={
            "CORSRules": [{"AllowedOrigins": [origin], "AllowedMethods": ["PUT"]}]
        },
    )
    assert preflight().status_code == 200

    resp = s3_client.delete_bucket_cors(Bucket=bucket)
    assert resp.get("ResponseMetadata", {}).get("HTTPStatusCode") == 204

    with pytest.raises(ClientError) as exc:
        s3_client.get_bucket_cors(Bucket=bucket)
    assert exc.value.response.get("Error", {}).get("Code") == "NoSuchCORSConfiguration"

    assert preflight().status_code == 403

    # Actual requests no longer get CORS headers
    presigned = s3_client.generate_presigned_url(
        "put_object", Params={"Bucket": bucket, "Key": "obj.txt"}
    )
    resp = requests.put(presigned, data=b"data", headers={"Origin": origin})
    assert resp.status_code == 200, resp.text
    assert "Access-Control-Allow-Origin" not in resp.headers

    # Bucket itself is still there
    s3_client.head_bucket(Bucket=bucket)

    with pytest.raises(ClientError) as exc:
        s3_client.delete_bucket_cors(Bucket="missing-bucket")
    assert exc.value.response.get("ResponseMetadata", {}).get("HTTPStatusCode") == 404


def test_put_bucket_cors(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()

    s3_client.upload_fileobj(io.BytesIO(b"test"), hs5.testbucketname(), "test.txt")

    cors_config: CORSConfigurationTypeDef = {
        "CORSRules": [
            {
                "AllowedOrigins": ["*"],
                "AllowedMethods": ["GET", "POST"],
                "AllowedHeaders": ["*"],
                "ExposeHeaders": ["ETag"],
                "MaxAgeSeconds": 3000,
            }
        ]
    }

    s3_client.put_bucket_cors(
        Bucket=hs5.testbucketname(), CORSConfiguration=cors_config
    )

    response = s3_client.get_bucket_cors(Bucket=hs5.testbucketname())
    assert "CORSRules" in response
    assert len(response["CORSRules"]) == 1
    rule = response["CORSRules"][0]
    assert rule["AllowedOrigins"] == ["*"]
    assert rule["AllowedMethods"] == ["GET", "POST"]
    assert "AllowedHeaders" in rule
    assert rule["AllowedHeaders"] == ["*"]
    assert "ExposeHeaders" in rule
    assert rule["ExposeHeaders"] == ["ETag"]
    assert "MaxAgeSeconds" in rule
    assert rule["MaxAgeSeconds"] == 3000

    hs5_url = hs5.get_url()
    resp = requests.options(
        hs5_url + "/" + hs5.testbucketname() + "/test.txt",
        headers={
            "Origin": "http://example.com",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "X-Custom-Header",
        },
    )
    assert resp.status_code == 200
    assert resp.headers.get("Access-Control-Allow-Origin") == "*"
    assert "Vary" not in resp.headers
    assert resp.headers.get("Access-Control-Allow-Methods") == "GET, POST"
    assert resp.headers.get("Access-Control-Allow-Headers") == "X-Custom-Header"
    assert resp.headers.get("Access-Control-Expose-Headers") == "ETag"
    assert resp.headers.get("Access-Control-Max-Age") == "3000"

    def add_origin_header(request, **kwargs):
        request.headers["Origin"] = "https://example.com"

    s3_client.meta.events.register("before-sign.s3.GetObject", add_origin_header)

    obj = s3_client.get_object(Bucket=hs5.testbucketname(), Key="test.txt")
    assert obj["ResponseMetadata"]["HTTPHeaders"]["access-control-allow-origin"] == "*"


@pytest.mark.parametrize("method", ["OPTIONS", "PATCH", "*", "get"])
def test_put_bucket_cors_invalid_method(hs5: Hs5Runner, method: str):
    s3_client = hs5.get_s3_client()

    with pytest.raises(ClientError) as exc:
        s3_client.put_bucket_cors(
            Bucket=hs5.testbucketname(),
            CORSConfiguration={
                "CORSRules": [
                    {"AllowedOrigins": ["*"], "AllowedMethods": ["GET", method]}
                ]
            },
        )
    assert exc.value.response.get("ResponseMetadata", {}).get("HTTPStatusCode") == 400


@pytest.mark.parametrize(
    "rule",
    [
        {"AllowedOrigins": ["https://*.*.example.com"], "AllowedMethods": ["GET"]},
        {
            "AllowedOrigins": ["*"],
            "AllowedMethods": ["GET"],
            "AllowedHeaders": ["x-*-*"],
        },
    ],
)
def test_put_bucket_cors_too_many_wildcards(hs5: Hs5Runner, rule: CORSRuleTypeDef):
    s3_client = hs5.get_s3_client()

    with pytest.raises(ClientError) as exc:
        s3_client.put_bucket_cors(
            Bucket=hs5.testbucketname(), CORSConfiguration={"CORSRules": [rule]}
        )
    assert exc.value.response.get("ResponseMetadata", {}).get("HTTPStatusCode") == 400


def test_cors_wildcard_origin(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    s3_client.put_bucket_cors(
        Bucket=bucket,
        CORSConfiguration={
            "CORSRules": [
                {
                    "AllowedOrigins": ["https://*.example.com"],
                    "AllowedMethods": ["PUT"],
                    "AllowedHeaders": ["*"],
                }
            ]
        },
    )

    def preflight(origin: str) -> requests.Response:
        return requests.options(
            f"{hs5.get_url()}/{bucket}/obj.txt",
            headers={"Origin": origin, "Access-Control-Request-Method": "PUT"},
        )

    # The matched origin is returned, not the pattern
    resp = preflight("https://app.example.com")
    assert resp.status_code == 200, resp.text
    assert resp.headers.get("Access-Control-Allow-Origin") == "https://app.example.com"
    assert resp.headers.get("Vary") == "Origin"

    for origin in [
        "http://app.example.com",
        "https://example.com.evil.org",
        "https://app.example.org",
    ]:
        assert preflight(origin).status_code == 403, origin

    url = s3_client.generate_presigned_url(
        "put_object", Params={"Bucket": bucket, "Key": "obj.txt"}
    )
    resp = requests.put(
        url, data=b"data", headers={"Origin": "https://upload.example.com"}
    )
    assert resp.status_code == 200, resp.text
    assert (
        resp.headers.get("Access-Control-Allow-Origin") == "https://upload.example.com"
    )
    assert resp.headers.get("Vary") == "Origin"

    resp = requests.put(url, data=b"data", headers={"Origin": "https://example.org"})
    assert resp.status_code == 200, resp.text
    assert "Access-Control-Allow-Origin" not in resp.headers


def test_cors_preflight_request_headers(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    s3_client.put_bucket_cors(
        Bucket=bucket,
        CORSConfiguration={
            "CORSRules": [
                {
                    "AllowedOrigins": ["https://app.example.com"],
                    "AllowedMethods": ["PUT"],
                    "AllowedHeaders": ["Content-Type", "x-amz-meta-*"],
                }
            ]
        },
    )

    def preflight(request_headers: Optional[str]) -> requests.Response:
        headers = {
            "Origin": "https://app.example.com",
            "Access-Control-Request-Method": "PUT",
        }
        if request_headers is not None:
            headers["Access-Control-Request-Headers"] = request_headers
        return requests.options(f"{hs5.get_url()}/{bucket}/obj.txt", headers=headers)

    # Case insensitive, with whitespace after the comma, wildcard match
    resp = preflight("Content-Type, X-Amz-Meta-File-Id,x-amz-meta-user-id")
    assert resp.status_code == 200, resp.text
    assert resp.headers.get("Access-Control-Allow-Origin") == "https://app.example.com"
    assert (
        resp.headers.get("Access-Control-Allow-Headers")
        == "Content-Type, X-Amz-Meta-File-Id,x-amz-meta-user-id"
    )

    resp = preflight(None)
    assert resp.status_code == 200, resp.text
    assert "Access-Control-Allow-Headers" not in resp.headers

    # Header not allowed by the rule
    resp = preflight("content-type, x-custom-header")
    assert resp.status_code == 403
    assert "Access-Control-Allow-Origin" not in resp.headers

    # Wildcard needs the prefix
    resp = preflight("x-amz-met")
    assert resp.status_code == 403

    # Preflight to missing bucket
    for path in ["/missing-bucket", "/missing-bucket/obj.txt"]:
        resp = requests.options(
            hs5.get_url() + path,
            headers={
                "Origin": "https://app.example.com",
                "Access-Control-Request-Method": "PUT",
            },
            timeout=10,
        )
        assert resp.status_code == 404


def test_cors_preflight_missing_headers(hs5: Hs5Runner):
    """Like S3, a preflight without Origin or Access-Control-Request-Method is a bad request"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    s3_client.put_bucket_cors(
        Bucket=bucket,
        CORSConfiguration={
            "CORSRules": [
                {
                    "AllowedOrigins": ["*"],
                    "AllowedMethods": ["GET", "PUT"],
                    "AllowedHeaders": ["*"],
                }
            ]
        },
    )

    for path in [f"/{bucket}", f"/{bucket}/obj.txt"]:
        for headers in [
            {},
            {"Access-Control-Request-Method": "PUT"},
            {"Origin": "https://app.example.com"},
        ]:
            resp = requests.options(hs5.get_url() + path, headers=headers)
            assert resp.status_code == 400, (path, headers)
            assert "<Code>BadRequest</Code>" in resp.text
            assert "Access-Control-Allow-Origin" not in resp.headers

        resp = requests.options(
            hs5.get_url() + path,
            headers={
                "Origin": "https://app.example.com",
                "Access-Control-Request-Method": "PUT",
            },
        )
        assert resp.status_code == 200, resp.text


def test_cors_headers_on_object_writes(hs5: Hs5Runner):
    """Browser uploads (presigned PUT/multipart) and deletes need CORS headers on the actual response"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    origin = "https://app.example.com"

    s3_client.put_bucket_cors(
        Bucket=bucket,
        CORSConfiguration={
            "CORSRules": [
                {
                    "AllowedOrigins": [origin],
                    "AllowedMethods": ["GET", "PUT", "POST", "DELETE", "HEAD"],
                    "AllowedHeaders": ["*"],
                    "ExposeHeaders": ["ETag", "x-amz-version-id"],
                }
            ]
        },
    )

    def check_cors(resp: requests.Response):
        assert resp.headers.get("Access-Control-Allow-Origin") == origin
        assert (
            resp.headers.get("Access-Control-Expose-Headers")
            == "ETag, x-amz-version-id"
        )
        assert resp.headers.get("Vary") == "Origin"

    data = b"browser upload"
    url = s3_client.generate_presigned_url(
        "put_object",
        Params={"Bucket": bucket, "Key": "up.txt", "Metadata": {"file-id": "f1"}},
    )
    resp = requests.put(
        url, data=data, headers={"Origin": origin, "x-amz-meta-file-id": "f1"}
    )
    assert resp.status_code == 200, resp.text
    check_cors(resp)
    obj = s3_client.get_object(Bucket=bucket, Key="up.txt")
    assert obj["Body"].read() == data
    assert obj["Metadata"] == {"file-id": "f1"}

    # Origin not allowed by any rule: no CORS headers
    resp = requests.put(
        url,
        data=data,
        headers={"Origin": "https://other.example.com", "x-amz-meta-file-id": "f1"},
    )
    assert resp.status_code == 200, resp.text
    assert "Access-Control-Allow-Origin" not in resp.headers

    # Multipart upload with presigned URLs
    def add_origin_header(request, **kwargs):
        request.headers["Origin"] = origin

    s3_client.meta.events.register(
        "before-sign.s3.CreateMultipartUpload", add_origin_header
    )
    s3_client.meta.events.register(
        "before-sign.s3.CompleteMultipartUpload", add_origin_header
    )
    s3_client.meta.events.register(
        "before-sign.s3.AbortMultipartUpload", add_origin_header
    )
    s3_client.meta.events.register("before-sign.s3.DeleteObjects", add_origin_header)

    mp = s3_client.create_multipart_upload(Bucket=bucket, Key="mp.bin")
    assert (
        mp["ResponseMetadata"]["HTTPHeaders"]["access-control-allow-origin"] == origin
    )
    parts = []
    for part_number, part_data in [(1, b"a" * (5 * 1024 * 1024)), (2, b"tail")]:
        url = s3_client.generate_presigned_url(
            "upload_part",
            Params={
                "Bucket": bucket,
                "Key": "mp.bin",
                "UploadId": mp["UploadId"],
                "PartNumber": part_number,
            },
        )
        resp = requests.put(url, data=part_data, headers={"Origin": origin})
        assert resp.status_code == 200, resp.text
        check_cors(resp)
        parts.append({"PartNumber": part_number, "ETag": resp.headers["ETag"]})

    res = s3_client.complete_multipart_upload(
        Bucket=bucket,
        Key="mp.bin",
        UploadId=mp["UploadId"],
        MultipartUpload={"Parts": parts},
    )
    assert (
        res["ResponseMetadata"]["HTTPHeaders"]["access-control-allow-origin"] == origin
    )
    assert (
        s3_client.head_object(Bucket=bucket, Key="mp.bin")["ContentLength"]
        == 5 * 1024 * 1024 + 4
    )

    mp = s3_client.create_multipart_upload(Bucket=bucket, Key="abort.bin")
    res = s3_client.abort_multipart_upload(
        Bucket=bucket, Key="abort.bin", UploadId=mp["UploadId"]
    )
    assert (
        res["ResponseMetadata"]["HTTPHeaders"]["access-control-allow-origin"] == origin
    )

    url = s3_client.generate_presigned_url(
        "delete_object", Params={"Bucket": bucket, "Key": "up.txt"}
    )
    resp = requests.delete(url, headers={"Origin": origin})
    assert resp.status_code == 204, resp.text
    check_cors(resp)

    res = s3_client.delete_objects(
        Bucket=bucket, Delete={"Objects": [{"Key": "mp.bin"}]}
    )
    assert (
        res["ResponseMetadata"]["HTTPHeaders"]["access-control-allow-origin"] == origin
    )
    assert "Contents" not in s3_client.list_objects_v2(Bucket=bucket)


def test_cors_post_form_upload(hs5: Hs5Runner):
    """Browser form uploads read the response (and errors) via fetch/XHR, so they need CORS headers"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    origin = "https://app.example.com"

    s3_client.put_bucket_cors(
        Bucket=bucket,
        CORSConfiguration={
            "CORSRules": [
                {
                    "AllowedOrigins": [origin],
                    "AllowedMethods": ["POST"],
                    "ExposeHeaders": ["ETag"],
                }
            ]
        },
    )

    post = s3_client.generate_presigned_post(
        Bucket=bucket,
        Key="uploads/${filename}",
        Conditions=[["content-length-range", 0, 4096]],
        ExpiresIn=3600,
    )

    def post_upload(key: str, data: bytes) -> requests.Response:
        form = dict(post["fields"])
        form["key"] = key
        return requests.post(
            post["url"],
            data=form,
            files={"file": ("file.bin", data, "application/octet-stream")},
            headers={"Origin": origin},
        )

    resp = post_upload("uploads/file.bin", b"data")
    assert resp.status_code == 204, resp.text
    assert resp.headers.get("Access-Control-Allow-Origin") == origin
    assert resp.headers.get("Access-Control-Expose-Headers") == "ETag"
    assert resp.headers.get("Vary") == "Origin"

    # Policy check failure
    resp = post_upload("other/file.bin", b"data")
    assert resp.status_code == 403, resp.text
    assert resp.headers.get("Access-Control-Allow-Origin") == origin

    # Failure while receiving the file
    resp = post_upload("uploads/big.bin", os.urandom(5000))
    assert resp.status_code == 400, resp.text
    assert "EntityTooLarge" in resp.text
    assert resp.headers.get("Access-Control-Allow-Origin") == origin


def test_cors_get_object_attributes(hs5: Hs5Runner):
    """Access-Control-Allow-Origin must be sent only once"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    origin = "https://app.example.com"

    s3_client.put_object(Bucket=bucket, Key="obj.txt", Body=b"data")
    s3_client.put_bucket_cors(
        Bucket=bucket,
        CORSConfiguration={
            "CORSRules": [{"AllowedOrigins": [origin], "AllowedMethods": ["GET"]}]
        },
    )

    def add_origin_header(request, **kwargs):
        request.headers["Origin"] = origin

    s3_client.meta.events.register(
        "before-sign.s3.GetObjectAttributes", add_origin_header
    )
    res = s3_client.get_object_attributes(
        Bucket=bucket, Key="obj.txt", ObjectAttributes=["ObjectSize"]
    )
    assert res["ObjectSize"] == 4
    assert (
        res["ResponseMetadata"]["HTTPHeaders"]["access-control-allow-origin"] == origin
    )


def test_cors_allowed_headers_normalized(hs5: Hs5Runner):
    """Allowed headers are case insensitive (stored in lower case)"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    s3_client.put_bucket_cors(
        Bucket=bucket,
        CORSConfiguration={
            "CORSRules": [
                {
                    "AllowedOrigins": ["*"],
                    "AllowedMethods": ["PUT"],
                    "AllowedHeaders": ["X-Amz-Meta-File-Id", "Content-Type"],
                }
            ]
        },
    )

    rule = s3_client.get_bucket_cors(Bucket=bucket)["CORSRules"][0]
    assert sorted(rule.get("AllowedHeaders", [])) == [
        "content-type",
        "x-amz-meta-file-id",
    ]

    resp = requests.options(
        f"{hs5.get_url()}/{bucket}/obj.txt",
        headers={
            "Origin": "https://app.example.com",
            "Access-Control-Request-Method": "PUT",
            "Access-Control-Request-Headers": "x-amz-meta-file-id, CONTENT-TYPE",
        },
    )
    assert resp.status_code == 200, resp.text


def test_cors_actual_request_rule_matching(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    origin = "https://app.example.com"

    s3_client.put_object(Bucket=bucket, Key="obj.txt", Body=b"data")
    s3_client.put_bucket_cors(
        Bucket=bucket,
        CORSConfiguration={
            "CORSRules": [
                {
                    "AllowedOrigins": [origin],
                    "AllowedMethods": ["GET"],
                    "ExposeHeaders": ["ETag", "Content-Length"],
                },
                {
                    "AllowedOrigins": ["*"],
                    "AllowedMethods": ["PUT"],
                    "ExposeHeaders": ["x-amz-version-id"],
                },
                {"AllowedOrigins": [origin], "AllowedMethods": ["DELETE"]},
            ]
        },
    )

    def presigned(method: str, key: str = "obj.txt") -> str:
        return s3_client.generate_presigned_url(
            method, Params={"Bucket": bucket, "Key": key}
        )

    # First rule
    resp = requests.get(presigned("get_object"), headers={"Origin": origin})
    assert resp.status_code == 200, resp.text
    assert resp.headers.get("Access-Control-Allow-Origin") == origin
    assert resp.headers.get("Access-Control-Expose-Headers") == "ETag, Content-Length"
    assert resp.headers.get("Vary") == "Origin"
    assert "Access-Control-Allow-Methods" not in resp.headers

    # Second rule matches PUT: "*" without Vary
    resp = requests.put(
        presigned("put_object", "new.txt"), data=b"new", headers={"Origin": origin}
    )
    assert resp.status_code == 200, resp.text
    assert resp.headers.get("Access-Control-Allow-Origin") == "*"
    assert resp.headers.get("Access-Control-Expose-Headers") == "x-amz-version-id"
    assert "Vary" not in resp.headers

    # GET from other origin: first rule does not match the origin, second not the method
    resp = requests.get(
        presigned("get_object"), headers={"Origin": "https://other.example.com"}
    )
    assert resp.status_code == 200, resp.text
    assert "Access-Control-Allow-Origin" not in resp.headers
    assert "Access-Control-Expose-Headers" not in resp.headers

    # HEAD is not allowed by any rule
    resp = requests.head(presigned("head_object"), headers={"Origin": origin})
    assert resp.status_code == 200
    assert "Access-Control-Allow-Origin" not in resp.headers

    # Error response (sent asynchronously) has CORS headers as well
    resp = requests.get(
        presigned("get_object", "missing.txt"), headers={"Origin": origin}
    )
    assert resp.status_code == 404
    assert resp.headers.get("Access-Control-Allow-Origin") == origin

    # Third rule: no expose headers
    resp = requests.delete(
        presigned("delete_object", "new.txt"), headers={"Origin": origin}
    )
    assert resp.status_code == 204, resp.text
    assert resp.headers.get("Access-Control-Allow-Origin") == origin
    assert "Access-Control-Expose-Headers" not in resp.headers

    # Without Origin header no CORS headers
    resp = requests.get(presigned("get_object"))
    assert resp.status_code == 200, resp.text
    assert "Access-Control-Allow-Origin" not in resp.headers


def test_cors_preflight_rejected(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    url = f"{hs5.get_url()}/{bucket}/obj.txt"
    origin = "https://app.example.com"

    def preflight(method: str) -> requests.Response:
        return requests.options(
            url, headers={"Origin": origin, "Access-Control-Request-Method": method}
        )

    # No CORS configuration
    resp = preflight("PUT")
    assert resp.status_code == 403
    assert "Access-Control-Allow-Origin" not in resp.headers

    s3_client.put_bucket_cors(
        Bucket=bucket,
        CORSConfiguration={
            "CORSRules": [{"AllowedOrigins": [origin], "AllowedMethods": ["PUT"]}]
        },
    )

    assert preflight("PUT").status_code == 200
    resp = preflight("DELETE")
    assert resp.status_code == 403
    assert "Access-Control-Allow-Origin" not in resp.headers

    # No CORS for objects without CORS configuration in other bucket
    s3_client.create_bucket(Bucket="othercorsbucket")
    resp = requests.options(
        f"{hs5.get_url()}/othercorsbucket/obj.txt",
        headers={"Origin": origin, "Access-Control-Request-Method": "PUT"},
    )
    assert resp.status_code == 403


def test_get_object_response_overrides(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    s3_client.put_object(
        Bucket=bucket,
        Key="file.bin",
        Body=b"content",
        ContentType="application/octet-stream",
        ContentDisposition="inline",
        CacheControl="no-cache",
    )

    expires = datetime.datetime(2030, 1, 2, 3, 4, 5, tzinfo=datetime.timezone.utc)
    overrides = {
        "ResponseContentType": "text/plain; charset=utf-8",
        "ResponseContentDisposition": 'attachment; filename="report final.txt"',
        "ResponseCacheControl": "max-age=60",
        "ResponseContentLanguage": "de-DE",
        "ResponseContentEncoding": "identity",
        "ResponseExpires": expires,
    }

    def check_headers(headers):
        assert headers["content-type"] == "text/plain; charset=utf-8"
        assert (
            headers["content-disposition"] == 'attachment; filename="report final.txt"'
        )
        assert headers["cache-control"] == "max-age=60"
        assert headers["content-language"] == "de-DE"
        assert headers["content-encoding"] == "identity"
        assert headers["expires"] == "Wed, 02 Jan 2030 03:04:05 GMT"

    obj = s3_client.get_object(Bucket=bucket, Key="file.bin", **overrides)
    assert obj["Body"].read() == b"content"
    check_headers(obj["ResponseMetadata"]["HTTPHeaders"])

    url = s3_client.generate_presigned_url(
        "get_object", Params={"Bucket": bucket, "Key": "file.bin", **overrides}
    )
    resp = requests.get(url)
    assert resp.status_code == 200, resp.text
    assert resp.content == b"content"
    check_headers({k.lower(): v for k, v in resp.headers.items()})

    # Without overrides the stored metadata is returned
    obj = s3_client.get_object(Bucket=bucket, Key="file.bin")
    headers = obj["ResponseMetadata"]["HTTPHeaders"]
    assert headers["content-type"] == "application/octet-stream"
    assert headers["content-disposition"] == "inline"
    assert headers["cache-control"] == "no-cache"
    assert "content-language" not in headers

    # HEAD applies the overrides as well
    url = s3_client.generate_presigned_url(
        "head_object",
        Params={
            "Bucket": bucket,
            "Key": "file.bin",
            "ResponseContentType": "text/plain",
            "ResponseContentDisposition": "attachment",
        },
    )
    resp = requests.head(url)
    assert resp.status_code == 200
    assert resp.headers["Content-Type"] == "text/plain"
    assert resp.headers["Content-Disposition"] == "attachment"
    assert resp.headers["Content-Length"] == "7"

    # Control characters are rejected
    url = s3_client.generate_presigned_url(
        "get_object",
        Params={
            "Bucket": bucket,
            "Key": "file.bin",
            "ResponseContentDisposition": "inline\r\nX-Injected: 1",
        },
    )
    resp = requests.get(url)
    assert resp.status_code == 400, resp.text
    assert "X-Injected" not in resp.headers


def test_get_object_response_overrides_public(hs5: Hs5Runner):
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()
    s3_client.put_object(
        Bucket=bucket, Key="pub.txt", Body=b"public", ContentType="text/plain"
    )

    hs5.get_api_client_admin().set_bucket_public(
        set_bucket_public_params=SetBucketPublicParams(
            bucketName=bucket, public=["read"]
        )
    )

    obj_url = f"{hs5.get_url()}/{bucket}/pub.txt"
    resp = requests.get(obj_url)
    assert resp.status_code == 200, resp.text
    assert resp.content == b"public"

    # Like S3: Not allowed for anonymous requests
    resp = requests.get(obj_url, params={"response-content-type": "text/html"})
    assert resp.status_code == 400, resp.text
    assert "InvalidRequest" in resp.text

    # Signed requests to public buckets have their signature checked, so overrides are allowed
    url = s3_client.generate_presigned_url(
        "get_object",
        Params={"Bucket": bucket, "Key": "pub.txt", "ResponseContentType": "text/html"},
    )
    resp = requests.get(url)
    assert resp.status_code == 200, resp.text
    assert resp.headers["Content-Type"] == "text/html"

    # Like S3, an invalid signature is rejected even if the bucket is public
    bad_url = re.sub(r"X-Amz-Signature=[0-9a-f]+", "X-Amz-Signature=" + "0" * 64, url)
    assert bad_url != url
    resp = requests.get(bad_url)
    assert resp.status_code == 403, resp.text

    resp = requests.get(
        obj_url, headers={"Authorization": "AWS4-HMAC-SHA256 Credential=invalid"}
    )
    assert resp.status_code == 403, resp.text


@pytest.mark.parametrize("delimiter", [None, "/"])
def test_list_start_after_before_prefix(hs5: Hs5Runner, delimiter: Optional[str]):
    """StartAfter/Marker sorting before Prefix must not end the listing early"""
    s3_client = hs5.get_s3_client()
    bucket = hs5.testbucketname()

    base = "app/store/"
    cache = [f"{base}cache/{i:02x}/data" for i in range(3)]
    items = [f"{base}items/item{i}/meta" for i in range(3)]
    outside = ["a-before", "zz-after"]
    for key in cache + items + outside:
        s3_client.put_object(Bucket=bucket, Key=key, Body=b"x")

    prefix = f"{base}items/"
    if delimiter is None:
        expected = sorted(items)
    else:
        expected = sorted(
            {prefix + k[len(prefix) :].split("/")[0] + "/" for k in items}
        )

    def extra() -> dict:
        return {"Delimiter": delimiter} if delimiter else {}

    def entries(res) -> list[str]:
        return [c["Key"] for c in res.get("Contents", [])] + [
            c["Prefix"] for c in res.get("CommonPrefixes", [])
        ]

    def version_entries(res) -> list[str]:
        return [c["Key"] for c in res.get("Versions", [])] + [
            c["Prefix"] for c in res.get("CommonPrefixes", [])
        ]

    for start in ["app", "a", "", base, f"{base}cache/ff"]:
        kw = {"StartAfter": start} if start else {}
        res = s3_client.list_objects_v2(Bucket=bucket, Prefix=prefix, **kw, **extra())
        assert sorted(entries(res)) == expected, f"v2 StartAfter={start!r}"

        kw = {"Marker": start} if start else {}
        res = s3_client.list_objects(Bucket=bucket, Prefix=prefix, **kw, **extra())
        assert sorted(entries(res)) == expected, f"v1 Marker={start!r}"

        kw = {"KeyMarker": start} if start else {}
        res = s3_client.list_object_versions(
            Bucket=bucket, Prefix=prefix, **kw, **extra()
        )
        assert sorted(version_entries(res)) == expected, f"versions KeyMarker={start!r}"

    # Paginated with MaxKeys=1 starting before prefix
    got: list[str] = []
    kw: dict = {"StartAfter": "app"}
    while True:
        res = s3_client.list_objects_v2(
            Bucket=bucket, Prefix=prefix, MaxKeys=1, **kw, **extra()
        )
        got.extend(entries(res))
        if not res.get("IsTruncated"):
            break
        kw = {"ContinuationToken": res["NextContinuationToken"]}
    assert sorted(got) == expected

    # StartAfter past the prefix range -> empty
    res = s3_client.list_objects_v2(
        Bucket=bucket, Prefix=f"{base}cache/", StartAfter=prefix, **extra()
    )
    assert entries(res) == []

    # StartAfter inside the prefix range -> only later keys
    if delimiter is None:
        res = s3_client.list_objects_v2(
            Bucket=bucket, Prefix=prefix, StartAfter=items[0]
        )
        assert sorted(entries(res)) == sorted(items[1:])


@pytest.mark.parametrize("commit_after_ms", [30000, 0])
def test_manual_commit_shutdown_with_pending_delayed_commit(
    tmpdir: Path, testrun_uid: str, commit_after_ms: int
):
    """Shutdown commits pending modifications with manual commit. With delayed commits it does not wait for the delay
    or use the destroyed storage"""
    loc = Path(tmpdir) / uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        extra_args=["--manual_commit", "--commit_after_ms", str(commit_after_ms)],
    )
    s3 = runner.get_s3_client()
    s3.put_object(Bucket=runner.testbucketname(), Key="pending", Body=b"data")

    start = time.monotonic()
    runner.stop_server(fast=False)
    assert runner._process.wait(timeout=20) == 0
    assert time.monotonic() - start < 10

    runner.start()
    runner._login_admin()
    obj = runner.get_s3_client().get_object(
        Bucket=runner.testbucketname(), Key="pending"
    )
    assert obj["Body"].read() == b"data"
    runner.stop(cleanup=True, kill=False)


def test_read_while_object_deleted(tmpdir: Path, testrun_uid: str):
    """A GET which looked up an object but registered the read only after the object was deleted and its space was
    released (and trimmed) returns the current state (not found) instead of the freed data
    """
    loc = Path(tmpdir) / uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        # Window between looking up the object and registering the read
        extra_args=["--test_read_prepare_delay_ms=2000"],
    )
    try:
        s3 = runner.get_s3_client()
        bucket = runner.testbucketname()
        # Larger than trim_freespace_size, so the freed space is trimmed (reads zeros)
        data = os.urandom(4 * 1024 * 1024)
        s3.put_object(Bucket=bucket, Key="big", Body=data)

        result: dict[str, Union[bytes, str]] = {}

        def get():
            try:
                result["body"] = (
                    runner.get_s3_client()
                    .get_object(Bucket=bucket, Key="big")["Body"]
                    .read()
                )
            except ClientError as e:
                result["error"] = e.response.get("Error", {}).get("Code", "")
            except Exception as e:
                result["exception"] = repr(e)

        t = threading.Thread(target=get)
        t.start()
        time.sleep(0.5)
        s3.delete_object(Bucket=bucket, Key="big")
        t.join()

        assert "exception" not in result, f"GET failed: {result['exception']}"
        if "error" in result:
            assert result["error"] == "NoSuchKey"
        else:
            assert result["body"] == data, "GET returned data of the deleted object"
    finally:
        runner.stop(cleanup=True, kill=False)


def test_post_form_upload_unaligned_extent_end(hs5: Hs5Runner):
    """PostObject reserves space for the whole request body and frees the
    unused space after the file data via remove_extent_end. If the file data
    does not end on a block boundary, the freed range must start at the next
    block boundary and must not extend past the reserved extent."""
    s3_client = hs5.get_s3_client()

    hs5.get_api_client_admin().set_bucket_public(
        set_bucket_public_params=SetBucketPublicParams(
            bucketName=hs5.testbucketname(), public=["write"]
        )
    )

    # 100 bytes of file data followed by > 4 KiB of form data, so the space
    # removed at the extent end crosses a block boundary while file data
    # ends unaligned within the first block
    fdata = os.urandom(100)
    boundary = "hs5testboundary"
    body = (
        (
            f"--{boundary}\r\n"
            'Content-Disposition: form-data; name="key"\r\n\r\n'
            "post.bin\r\n"
            f"--{boundary}\r\n"
            'Content-Disposition: form-data; name="file"; filename="post.bin"\r\n'
            "Content-Type: application/octet-stream\r\n\r\n"
        ).encode()
        + fdata
        + f"\r\n--{boundary}--\r\n".encode()
        # Epilogue after the closing boundary (ignored by the multipart parser)
        + b"p" * 4300
    )
    response = requests.post(
        f"{hs5.get_url()}/{hs5.testbucketname()}",
        data=body,
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
    )
    response.raise_for_status()

    other_data = os.urandom(8192)
    s3_client.put_object(Bucket=hs5.testbucketname(), Key="other.bin", Body=other_data)

    assert (
        s3_client.get_object(Bucket=hs5.testbucketname(), Key="post.bin")["Body"].read()
        == fdata
    )
    assert (
        s3_client.get_object(Bucket=hs5.testbucketname(), Key="other.bin")[
            "Body"
        ].read()
        == other_data
    )

    # Used space is in blocks: one block for post.bin, two for other.bin.
    # Freeing from the unaligned file data end frees post.bin's block and
    # overlaps the first block of other.bin
    block_size = 4096
    hs5.wait_for_used(block_size + len(other_data))

    # other.bin's space must be freeable (not shadowed by an overlapping
    # freemap extent)
    s3_client.delete_object(Bucket=hs5.testbucketname(), Key="other.bin")
    hs5.wait_for_used(block_size)

    s3_client.delete_object(Bucket=hs5.testbucketname(), Key="post.bin")
    hs5.wait_for_used(0)


def test_put_inline(tmp_path: Path, testrun_uid: str):
    """Small objects (up to inline_data_max) are stored inline in the metadata"""
    inline_max = 100
    loc = tmp_path / uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        extra_args=[f"--inline_data_max={inline_max}"],
    )
    try:
        s3 = runner.get_s3_client()
        bucket = runner.testbucketname()
        vbucket = "inlineversioned"
        s3.create_bucket(Bucket=vbucket)
        s3.put_bucket_versioning(
            Bucket=vbucket, VersioningConfiguration={"Status": "Enabled"}
        )

        def check(b: str, key: str, data: bytes, version_id: Optional[str] = None):
            if version_id:
                obj = s3.get_object(Bucket=b, Key=key, VersionId=version_id)
                head = s3.head_object(Bucket=b, Key=key, VersionId=version_id)
            else:
                obj = s3.get_object(Bucket=b, Key=key)
                head = s3.head_object(Bucket=b, Key=key)
            assert obj["Body"].read() == data
            assert obj["ContentLength"] == len(data)
            assert obj["ETag"] == f'"{hashlib.md5(data).hexdigest()}"'
            assert obj.get("ContentType") == "text/plain"
            assert obj.get("Metadata") == {"m": "v"}
            assert head["ContentLength"] == len(data)
            if len(data) > 13:
                if version_id:
                    ranged = s3.get_object(
                        Bucket=b, Key=key, VersionId=version_id, Range="bytes=3-12"
                    )
                else:
                    ranged = s3.get_object(Bucket=b, Key=key, Range="bytes=3-12")
                assert ranged["Body"].read() == data[3:13]

        values = {
            "one": b"x",
            "max": os.urandom(inline_max),
            "over": os.urandom(inline_max + 1),
        }
        for b in (bucket, vbucket):
            for k, v in values.items():
                s3.put_object(
                    Bucket=b,
                    Key=k,
                    Body=v,
                    ContentType="text/plain",
                    Metadata={"m": "v"},
                )
                check(b, k, v)

        listed = {
            o.get("Key"): o.get("Size")
            for o in s3.list_objects_v2(Bucket=bucket).get("Contents", [])
        }
        for k, v in values.items():
            assert listed[k] == len(v)

        # Content-MD5 and SDK checksums
        data = os.urandom(50)
        s3.put_object(
            Bucket=bucket,
            Key="md5",
            Body=data,
            ContentMD5=base64.b64encode(hashlib.md5(data).digest()).decode(),
        )
        assert s3.get_object(Bucket=bucket, Key="md5")["Body"].read() == data
        with pytest.raises(ClientError) as exc_info:
            s3.put_object(
                Bucket=bucket,
                Key="md5",
                Body=data,
                ContentMD5=base64.b64encode(hashlib.md5(b"other").digest()).decode(),
            )
        assert exc_info.value.response.get("Error", {}).get("Code") == "BadDigest"
        assert s3.get_object(Bucket=bucket, Key="md5")["Body"].read() == data

        s3.put_object(Bucket=bucket, Key="crc", Body=data, ChecksumAlgorithm="CRC32C")
        obj = s3.get_object(Bucket=bucket, Key="crc", ChecksumMode="ENABLED")
        assert obj["Body"].read() == data
        assert obj.get("ChecksumCRC32C")

        # Versions (inline and not) of one key
        versions: list[tuple[str, bytes]] = []
        for v in (b"a" * 10, os.urandom(inline_max + 10), b"b" * 20):
            res = s3.put_object(
                Bucket=vbucket,
                Key="ver",
                Body=v,
                ContentType="text/plain",
                Metadata={"m": "v"},
            )
            versions.append((res.get("VersionId", ""), v))
        for vid, v in versions:
            check(vbucket, "ver", v, vid)

        # Copies: small ones are stored inline, metadata copied or replaced
        for k, v in values.items():
            s3.copy_object(
                Bucket=bucket, Key=f"copy-{k}", CopySource={"Bucket": bucket, "Key": k}
            )
            check(bucket, f"copy-{k}", v)
        s3.copy_object(
            Bucket=bucket,
            Key="copy-replace",
            CopySource={"Bucket": bucket, "Key": "max"},
            MetadataDirective="REPLACE",
            ContentType="text/plain",
            Metadata={"m": "v"},
        )
        check(bucket, "copy-replace", values["max"])

        runner.commit_storage(s3)
        runner.restart()
        s3 = runner.get_s3_client()
        for b in (bucket, vbucket):
            for k, v in values.items():
                check(b, k, v)
        for vid, v in versions:
            check(vbucket, "ver", v, vid)
        for k, v in values.items():
            check(bucket, f"copy-{k}", v)
    finally:
        runner.stop(cleanup=True, kill=False)
