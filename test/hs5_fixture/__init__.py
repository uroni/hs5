# Copyright Martin Raiber. All Rights Reserved.
# SPDX-License-Identifier: LGPL-3.0-or-later
from dataclasses import dataclass
import multiprocessing
from pathlib import Path
from shutil import rmtree
import subprocess
import sys
import threading
import time
from typing import Optional
import uuid
import botocore
import botocore.config
import portalocker
import psutil
import pytest
import os
import boto3
from mypy_boto3_s3.client import S3Client
import redis
import requests
import hs5_api


def get_next_port(testrun_uid: str) -> int:
    with portalocker.Lock(
        f"/tmp/hs5-ports-{testrun_uid}/hs5", mode="r+", flags=portalocker.LOCK_EX
    ) as f:
        cp = f.read()
        p = int(cp)
        p += 1
        f.truncate(0)
        f.seek(0)
        f.write(str(p))
        # portalocker unlocks before closing, so flush while still holding the lock
        f.flush()

        return p


def find_hs5_binary() -> Path:
    locs = [
        Path("builds/ninja-multi-vcpkg-lld/Debug/hs5"),
        Path("builds/ninja-multi-vcpkg-lld/RelWithDebInfo/hs5"),
        Path("builds/ninja-multi-vcpkg-lld/Release/hs5"),
        Path("builds/ninja-multi-vcpkg/Debug/hs5"),
        Path("builds/ninja-multi-vcpkg/RelWithDebInfo/hs5"),
        Path("builds/ninja-multi-vcpkg/Release/hs5"),
        Path("build/hs5"),
    ]

    hs5_binary = os.environ.get("HS5_BINARY")
    if hs5_binary:
        locs.insert(0, Path(hs5_binary))

    for loc in locs:
        if (Path(os.getcwd()) / loc).exists():
            return Path(os.getcwd()) / loc

    assert False, "hs5 binary not found"


def is_asan_build() -> bool:
    """ASan holds freed memory in its quarantine, so RSS measurements are meaningless"""
    return "asan" in str(find_hs5_binary())


@dataclass
class Hs5Stats:
    used: int
    size: int
    free_space: int
    size_full: int

    def __str__(self) -> str:
        return f"Used: {self.used}, Size: {self.size}, Free space: {self.free_space}, Size full: {self.size_full}"


class Hs5Runner:
    manual_commit = False
    with_heaptrack = False

    def __init__(
        self,
        workdir: Path,
        data_file_size_limit_mb: int,
        testrun_uid: str,
        perf: bool = False,
        perf_wal: bool = True,
        data_file_alloc_chunk_size: Optional[int] = None,
        extra_args: list[str] = [],
        with_redis: bool = False,
        with_amqp: bool = False,
        wal_write_data: Optional[int] = None,
    ) -> None:
        self._port = get_next_port(testrun_uid)
        self._redis_port = get_next_port(testrun_uid) if with_redis else None
        self._amqp_port = get_next_port(testrun_uid) if with_amqp else None
        self._workdir = workdir
        self._root_key = uuid.uuid4().hex

        if data_file_alloc_chunk_size is None:
            data_file_alloc_chunk_size_str = os.getenv("DATA_FILE_ALLOC_CHUNKSIZE")
            if data_file_alloc_chunk_size_str is None:
                data_file_alloc_chunk_size = 10 * 1024 * 1024
            else:
                data_file_alloc_chunk_size = int(data_file_alloc_chunk_size_str)

        hs5_loc = find_hs5_binary()

        self.args = [
            str(hs5_loc),
            "internal",
            "--ip",
            "127.0.0.1",
            "--http_port",
            str(self._port),
            "--init_root_password",
            self._root_key,
            "--with_stop_command",
            "true",
            f"--folly_global_cpu_executor_threads={multiprocessing.cpu_count()*2}",
        ]

        if os.environ.get("MANUAL_COMMIT") == "1":
            self.manual_commit = True

        wal_perf = perf and perf_wal

        if os.environ.get("ENABLE_WAL") == "1" or wal_perf:
            self.args.append("--index_wal_path")
            self.args.append(".")

        if wal_write_data is not None:
            self.args.append("--wal_write_data")
            self.args.append(str(wal_write_data))
        elif os.environ.get("ENABLE_WAL_WRITE_DATA") == "1" or wal_perf:
            self.args.append("--wal_write_data")
            wal_thres = os.environ.get("WAL_WRITE_DATA_THRESHOLD")
            self.args.append("6000" if wal_thres is None else wal_thres)
        else:
            self.args.append("--wal_write_data")
            self.args.append("0")

        if os.environ.get("ENABLE_WAL_WRITE_META") == "0":
            self.args.append("--nowal_write_meta")

        if os.environ.get("DATA_SYNC_THREAD") == "0":
            self.args.append("--nodata_sync_thread")

        if perf:
            self.args.append("--logging")
            self.args.append("WARN")
        else:
            self.args.append("--data_file_size_limit_mb")
            self.args.append(str(data_file_size_limit_mb))
            self.args.append("--data_file_alloc_chunk_size")
            self.args.append(str(data_file_alloc_chunk_size))
            self.args.append("--logging")
            self.args.append("DBG0")

        if self.manual_commit:
            self.args.append("--manual_commit")

        if self.with_heaptrack:
            self.args.insert(0, "heaptrack")

        self.args.append("--check_freespace_on_startup")

        if not perf:
            self.args.append("--wal_write_delay")

        self.args.append("--enable_core_dumps")

        if os.environ.get("ENABLE_PASSWORD_HASHING") != "1":
            self.args.append("--test_disable_password_hashing")

        # Perf tests should measure real sync behaviour
        if not perf and os.environ.get("ENABLE_DB_SYNC") != "1":
            self.args.append("--test_db_no_sync")

        if not perf:
            self.args.append(
                f"--http_worker_threads={os.environ.get('HS5_HTTP_WORKER_THREADS', '4')}"
            )

        get_in_worker_threshold = os.environ.get("GET_IN_WORKER_THRESHOLD")
        if get_in_worker_threshold is not None:
            self.args.append(f"--get_in_worker_threshold={get_in_worker_threshold}")

        if self._redis_port is not None:
            self.args.append("--redis_port")
            self.args.append(str(self._redis_port))

        if self._amqp_port is not None:
            self.args.append("--amqp_port")
            self.args.append(str(self._amqp_port))

        self.args.extend(extra_args)

        self.start()

        self._login_admin()

        self.get_s3_client().create_bucket(Bucket=self.testbucketname())

        self.get_s3_client().create_bucket(Bucket="manualcommit")

    def start(self) -> None:
        self._process = subprocess.Popen(
            self.args, stdout=sys.stdout, stderr=sys.stderr, cwd=self._workdir
        )

        self._wait_for_startup()

    def _wait_for_startup(self) -> None:
        starttime = time.monotonic()
        while True:
            try:
                resp = requests.get(self.get_url(), timeout=0.5)
                break
            except:
                with pytest.raises(subprocess.TimeoutExpired):
                    self._process.wait(0.01)
                if time.monotonic() - starttime > 30:
                    raise TimeoutError("Hs5 server did not start within 30 seconds")

    def _login_admin(self) -> None:
        (self._admin_ses, self._ses) = self.login_user("root", self._root_key)

    def login_user(self, username: str, password: str) -> tuple[str, requests.Session]:
        req = requests.session()

        response = req.post(
            self.get_api_url() + "login",
            json={"username": username, "password": password},
        )

        assert response.status_code == 200
        resp = response.json()
        ses = resp["ses"]
        req.headers.update({"Authorization": f"Bearer {ses}"})
        return (ses, req)

    def stop(self, cleanup: bool, kill: bool) -> None:

        try:
            with pytest.raises(subprocess.TimeoutExpired):
                self._process.wait(0.001)
        except:
            self._process.wait()
            raise

        if kill:
            self._process.kill()
        else:
            self.stop_server(not self.with_heaptrack)

        rc = self._process.wait()
        if not kill and rc != 0:
            raise Exception(f"Hs5 process exited with code {rc}")

        if not self.with_heaptrack and cleanup:
            rmtree(self._workdir)

    def restart(self) -> None:
        self.stop(cleanup=False, kill=True)
        self.start()
        self._login_admin()

    def get_url(self) -> str:
        return f"http://127.0.0.1:{self._port}"

    def get_api_url(self) -> str:
        return f"http://127.0.0.1:{self._port}/api-v1-b64be512-4b03-4028-a589-13931942e205/"

    def get_admin_session(self) -> str:
        return self._admin_ses

    def get_api_client_admin(self) -> hs5_api.DefaultApi:
        ses = self._ses.cookies.get("ses", "")
        assert isinstance(ses, str)
        config = hs5_api.Configuration(
            host=f"http://127.0.0.1:{self._port}",
            api_key={"cookieAuth": f"ses={ses}"},
            access_token=self.get_admin_session(),
        )
        return hs5_api.DefaultApi(hs5_api.ApiClient(config))

    def get_api_client(self, username: str, password: str) -> hs5_api.DefaultApi:
        (ses, req) = self.login_user(username, password)
        cookieSes = req.cookies.get("ses", "")
        assert isinstance(cookieSes, str)
        config = hs5_api.Configuration(
            host=f"http://127.0.0.1:{self._port}",
            api_key={"cookieAuth": f"ses={cookieSes}"},
            access_token=ses,
        )
        return hs5_api.DefaultApi(hs5_api.ApiClient(config))

    def get_s3_client(self, sig_v2: bool = False) -> S3Client:
        config = (
            botocore.config.Config(
                signature_version="s3v4", request_checksum_calculation="when_supported"
            )
            if not sig_v2
            else None
        )
        return boto3.client(
            "s3",
            endpoint_url=self.get_url(),
            aws_access_key_id="root",
            aws_secret_access_key=self._root_key,
            config=config,
        )

    def get_redis_client(
        self, authenticate: bool = True, protocol: int = 3
    ) -> redis.Redis:
        assert self._redis_port is not None, "Redis protocol server not enabled"
        if authenticate:
            return redis.Redis(
                host="127.0.0.1",
                port=self._redis_port,
                username="root",
                password=self._root_key,
                protocol=protocol,
            )
        return redis.Redis(host="127.0.0.1", port=self._redis_port, protocol=protocol)

    def get_redis_port(self) -> int:
        assert self._redis_port is not None, "Redis protocol server not enabled"
        return self._redis_port

    def redis_bucket(self) -> str:
        return "redis"

    def get_amqp_port(self) -> int:
        assert self._amqp_port is not None, "AMQP server not enabled"
        return self._amqp_port

    def amqp_url(self) -> str:
        return f"amqp://root:{self._root_key}@127.0.0.1:{self.get_amqp_port()}//"

    def amqp_bucket(self) -> str:
        return "amqp"

    def commit_storage(self, s3: S3Client) -> None:
        if not self.manual_commit:
            return

        s3.put_object(
            Bucket="manualcommit", Key="a711e93e-93b4-4a9e-8a0b-688797470002", Body=""
        )

    def stop_server(self, fast: bool):
        def stop_thread():
            # Without retries: The server stops while handling the request, so a retry could stop a server
            # restarted on the same port
            s3 = boto3.client(
                "s3",
                endpoint_url=self.get_url(),
                aws_access_key_id=self.get_root_user(),
                aws_secret_access_key=self._root_key,
                config=botocore.config.Config(
                    signature_version="s3v4",
                    request_checksum_calculation="when_supported",
                    retries={"total_max_attempts": 1},
                ),
            )
            try:
                pkey = "3db7da22-8ce2-4420-a8ca-f09f0b8e0e61" + (
                    "-fast" if fast else ""
                )
                s3.put_object(Bucket="manualcommit", Key=pkey, Body="")
            except:
                pass

        t = threading.Thread(target=stop_thread, daemon=True)
        t.start()

    def get_root_user(self):
        return "root"

    def get_root_key(self):
        return self._root_key

    def testbucketname(self):
        return "testbucket"

    def get_datafile_size(self) -> int:
        data_file_path = self._workdir / "data0"
        if not data_file_path.exists():
            return 0
        return os.path.getsize(data_file_path)

    def get_datafile_allocated_size(self) -> int:
        data_file_path = self._workdir / "data0"
        if not data_file_path.exists():
            return 0
        return os.stat(data_file_path).st_blocks * 512

    def get_stats(self) -> Hs5Stats:
        url = self.get_api_url() + "stats"
        response = self._ses.post(url, json={})

        assert response.status_code == 200
        resp = response.json()
        return Hs5Stats(**resp)

    def wait_for_used(self, expected: int, timeout: float = 5) -> None:
        """Wait for used space to settle at expected. With WAL data the data file
        lags behind the free space accounting, so size - free can be temporarily off.
        Waits on size - free_space instead of the (clamped) used value, then checks
        that used matches as well."""
        starttime = time.monotonic()
        while True:
            stats = self.get_stats()
            used = stats.size - stats.free_space
            if used == expected or time.monotonic() - starttime >= timeout:
                break
            time.sleep(0.1)
        assert used == expected, f"Used space {used} != expected {expected} ({stats})"
        assert (
            stats.used == expected
        ), f"Settled used {stats.used} != expected {expected} ({stats})"

    def get_rss_mb(self) -> float:
        try:
            proc = psutil.Process(self._process.pid)
            return proc.memory_info().rss / (1024 * 1024)
        except psutil.NoSuchProcess:
            return 0.0

    def track_rss(self, interval: float = 0.1) -> "RssTracker":
        return RssTracker(self._process.pid, interval)


class RssTracker:
    def __init__(self, pid: int, interval: float = 0.1):
        self._pid = pid
        self._interval = interval
        self._peak_mb = 0.0
        self._stop = threading.Event()
        self._thread: Optional[threading.Thread] = None

    def _sample(self):
        try:
            proc = psutil.Process(self._pid)
            while not self._stop.is_set():
                rss = proc.memory_info().rss / (1024 * 1024)
                if rss > self._peak_mb:
                    self._peak_mb = rss
                self._stop.wait(self._interval)
        except psutil.NoSuchProcess:
            pass

    def __enter__(self) -> "RssTracker":
        self._thread = threading.Thread(target=self._sample, daemon=True)
        self._thread.start()
        return self

    def __exit__(self, *args):
        self._stop.set()
        if self._thread:
            self._thread.join()

    @property
    def peak_mb(self) -> float:
        return self._peak_mb


@pytest.fixture
def hs5(tmpdir: Path, testrun_uid: str):
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(loc, data_file_size_limit_mb=100, testrun_uid=testrun_uid)
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_redis(tmpdir: Path, testrun_uid: str):
    """
    Like hs5, but with the Redis protocol server enabled
    """
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc, data_file_size_limit_mb=100, testrun_uid=testrun_uid, with_redis=True
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_redis_large(tmpdir: Path, testrun_uid: str):
    """
    Like hs5_large, but with the Redis protocol server enabled
    """
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc, data_file_size_limit_mb=5000, testrun_uid=testrun_uid, with_redis=True
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_perf(tmpdir: Path, testrun_uid: str):
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc, data_file_size_limit_mb=100, testrun_uid=testrun_uid, perf=True
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_perf_no_wal(tmpdir: Path, testrun_uid: str):
    """
    Like hs5_perf, but without the index WAL
    """
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        perf=True,
        perf_wal=False,
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_large(tmpdir: Path, testrun_uid: str):
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(loc, data_file_size_limit_mb=5000, testrun_uid=testrun_uid)
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_large_small_alloc_chunksize(tmpdir: Path, testrun_uid: str):
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=5000,
        data_file_alloc_chunk_size=10 * 1024 * 1024,
        testrun_uid=testrun_uid,
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_modify_delay(tmpdir: Path, testrun_uid: str):
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        extra_args=["--test_delay_before_modify_ms=2000"],
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_get_prepare_delay(tmpdir: Path, testrun_uid: str):
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        extra_args=["--test_delay_get_prepare_ms=1000"],
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


DATA_SYNC_DELAY_MS = 500


@pytest.fixture
def hs5_data_sync_delay(tmpdir: Path, testrun_uid: str):
    """With WAL (items referencing written data are committed after the data sync thread synced the data file) and
    a delayed data sync"""
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        wal_write_data=6000,
        extra_args=[
            "--index_wal_path",
            ".",
            f"--test_data_sync_delay_ms={DATA_SYNC_DELAY_MS}",
        ],
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_api_request_delay(tmpdir: Path, testrun_uid: str):
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        extra_args=["--test_delay_api_request_ms=1000"],
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_protected_check_delay(tmpdir: Path, testrun_uid: str):
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        extra_args=["--test_delay_after_protected_check_ms=2000"],
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_no_precheck(tmpdir: Path, testrun_uid: str):
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        extra_args=["--nocheck_conditional_headers_before_upload"],
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_no_md5_etag(tmpdir: Path, testrun_uid: str):
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        extra_args=["--disable_md5_etag"],
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass


@pytest.fixture
def hs5_amqp(tmpdir: Path, testrun_uid: str):
    """
    Like hs5, but with the AMQP (and Redis) protocol servers enabled
    """
    loc = tmpdir / uuid.uuid4().hex
    loc.mkdir()
    runner = Hs5Runner(
        loc,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        with_redis=True,
        with_amqp=True,
    )
    yield runner
    runner.stop(cleanup=True, kill=False)
    try:
        rmtree(loc)
    except:
        pass
