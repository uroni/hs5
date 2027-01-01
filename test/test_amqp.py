# Copyright Martin Raiber. All Rights Reserved.
# SPDX-License-Identifier: LGPL-3.0-or-later
import datetime
import hashlib
import json
import os
import socket
import threading
import time

import amqp
import pika
import pika.adapters.blocking_connection
import pika.exceptions
import pika.spec
import pytest
import re
import requests

from botocore.exceptions import ClientError
from pathlib import Path
from typing import Optional
from urllib.parse import urlsplit

from hs5_fixture import Hs5Runner, hs5_amqp


def connect(
    runner: Hs5Runner, password=None, heartbeat=None
) -> pika.BlockingConnection:
    params = pika.ConnectionParameters(
        host="127.0.0.1",
        port=runner.get_amqp_port(),
        credentials=pika.PlainCredentials("root", password or runner.get_root_key()),
        heartbeat=heartbeat,
    )
    return pika.BlockingConnection(params)


Channel = pika.adapters.blocking_connection.BlockingChannel

# BlockingConnection is deprecated in recent pika versions, but still the common API
pytestmark = pytest.mark.filterwarnings(
    "ignore:BlockingConnection is deprecated:DeprecationWarning"
)


def get_body(ch: Channel, queue: str, auto_ack=True) -> Optional[bytes]:
    method, props, body = ch.basic_get(queue, auto_ack=auto_ack)
    return body


def get_msg(
    ch: Channel, queue: str, auto_ack=False
) -> tuple[pika.spec.Basic.GetOk, pika.spec.BasicProperties, bytes]:
    """basic.get of a message which has to exist"""
    method, props, body = ch.basic_get(queue, auto_ack=auto_ack)
    assert method is not None and props is not None and body is not None
    return method, props, body


def tag(method) -> int:
    assert method.delivery_tag is not None
    return method.delivery_tag


def test_amqp_basic(hs5_amqp: Hs5Runner):
    conn = connect(hs5_amqp)
    ch = conn.channel()
    res = ch.queue_declare("q1", durable=True)
    assert res.method.queue == "q1"
    assert res.method.message_count == 0

    props = pika.BasicProperties(
        content_type="text/plain",
        headers={"a": 1},
        delivery_mode=2,
        correlation_id="c1",
    )
    ch.basic_publish("", "q1", b"hello", props)
    ch.basic_publish("", "q1", b"world")
    assert ch.queue_declare("q1", passive=True).method.message_count == 2

    method, p, body = get_msg(ch, "q1")
    assert body == b"hello"
    assert p.content_type == "text/plain"
    assert p.headers == {"a": 1}
    assert p.correlation_id == "c1"
    assert method.redelivered is False
    assert method.message_count == 1
    ch.basic_ack(tag(method))

    # Requeue via nack: redelivered
    method, p, body = get_msg(ch, "q1")
    assert body == b"world"
    ch.basic_nack(tag(method), requeue=True)
    method, p, body = get_msg(ch, "q1")
    assert body == b"world"
    assert method.redelivered is True
    ch.basic_reject(tag(method), requeue=False)
    assert ch.basic_get("q1") == (None, None, None)

    # Consumer
    for i in range(10):
        ch.basic_publish("", "q1", str(i).encode())
    received = []

    def on_message(ch2, method, props, body):
        received.append(body)
        ch2.basic_ack(tag(method))
        if len(received) == 10:
            ch2.stop_consuming()

    ch.basic_qos(prefetch_count=3)
    ch.basic_consume("q1", on_message)
    ch.start_consuming()
    assert received == [str(i).encode() for i in range(10)]

    # Large message (several frames)
    big = bytes(range(256)) * 4096
    ch.basic_publish("", "q1", big)
    assert get_body(ch, "q1") == big

    # Unknown queue
    with pytest.raises(pika.exceptions.ChannelClosedByBroker) as e:
        ch.queue_declare("missing", passive=True)
    assert e.value.reply_code == 404
    conn.close()


def test_amqp_exchanges(hs5_amqp: Hs5Runner):
    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.exchange_declare("direct1", "direct")
    ch.exchange_declare("fanout1", "fanout")
    ch.exchange_declare("topic1", "topic")
    for q in ["d1", "d2", "f1", "f2", "t1", "t2", "t3"]:
        ch.queue_declare(q)
    ch.queue_bind("d1", "direct1", "rk1")
    ch.queue_bind("d2", "direct1", "rk2")
    ch.queue_bind("f1", "fanout1")
    ch.queue_bind("f2", "fanout1")
    ch.queue_bind("t1", "topic1", "a.*")
    ch.queue_bind("t2", "topic1", "a.#")
    ch.queue_bind("t3", "topic1", "#.c")

    ch.basic_publish("direct1", "rk1", b"x")
    ch.basic_publish("fanout1", "ignored", b"y")
    ch.basic_publish("topic1", "a.b", b"ab")
    ch.basic_publish("topic1", "a.b.c", b"abc")
    ch.basic_publish("topic1", "a", b"a")

    assert get_body(ch, "d1") == b"x"
    assert get_body(ch, "d2") is None
    assert get_body(ch, "f1") == b"y"
    assert get_body(ch, "f2") == b"y"
    assert get_body(ch, "t1") == b"ab"
    assert get_body(ch, "t1") is None
    assert [get_body(ch, "t2") for _ in range(4)] == [b"ab", b"abc", b"a", None]
    assert get_body(ch, "t3") == b"abc"

    # Unbind
    ch.queue_unbind("d1", "direct1", "rk1")
    ch.basic_publish("direct1", "rk1", b"x")
    assert get_body(ch, "d1") is None

    # Mandatory, unroutable: returned
    returned = []
    ch.add_on_return_callback(
        lambda c, method, props, body: returned.append((method.reply_code, body))
    )
    ch.basic_publish("direct1", "nothing", b"ret", mandatory=True)
    conn.process_data_events(time_limit=1)
    assert returned == [(312, b"ret")]

    # Unknown exchange
    with pytest.raises(pika.exceptions.ChannelClosedByBroker) as e:
        ch.basic_publish("missing", "x", b"x")
        ch.queue_declare("d1", passive=True)
    assert e.value.reply_code == 404

    ch = conn.channel()
    with pytest.raises(pika.exceptions.ChannelClosedByBroker) as e:
        ch.exchange_declare("direct1", "fanout")
    assert e.value.reply_code == 406

    ch = conn.channel()
    ch.queue_purge("f1")
    for _ in range(3):
        ch.basic_publish("", "f1", b"p")
    assert ch.queue_purge("f1").method.message_count == 3
    ch.basic_publish("", "f1", b"p")
    assert ch.queue_delete("f1").method.message_count == 1
    with pytest.raises(pika.exceptions.ChannelClosedByBroker):
        ch.queue_declare("f1", passive=True)
    conn.close()


def test_amqp_confirms_and_redelivery(hs5_amqp: Hs5Runner):
    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.confirm_delivery()
    ch.queue_declare("c1", durable=True)
    for i in range(20):
        ch.basic_publish("", "c1", str(i).encode())
    assert ch.queue_declare("c1", passive=True).method.message_count == 20

    # Unacked messages of a closed connection are requeued (redelivered)
    conn2 = connect(hs5_amqp)
    ch2 = conn2.channel()
    method, props, body = get_msg(ch2, "c1")
    assert body == b"0"
    conn2.close()
    method, props, body = get_msg(ch, "c1")
    assert body == b"0"
    assert method.redelivered is True
    ch.basic_ack(tag(method))

    # Prefetch: a consumer only gets prefetch_count unacked messages
    ch2 = connect(hs5_amqp).channel()
    ch2.basic_qos(prefetch_count=2)
    got = []
    ch2.basic_consume("c1", lambda c, m, p, b: got.append(m.delivery_tag))

    def wait_for(n: int):
        deadline = time.monotonic() + 5
        while len(got) < n and time.monotonic() < deadline:
            ch2.connection.process_data_events(time_limit=0.1)
        # No more than n
        ch2.connection.process_data_events(time_limit=0.5)

    wait_for(2)
    assert len(got) == 2
    ch2.basic_ack(got[1], multiple=True)
    wait_for(4)
    assert len(got) == 4
    ch2.connection.close()
    assert ch.queue_declare("c1", passive=True).method.message_count == 17
    conn.close()


def test_amqp_persistence(hs5_amqp: Hs5Runner):
    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.exchange_declare("dex", "direct", durable=True)
    ch.queue_declare("dq", durable=True)
    ch.queue_bind("dq", "dex", "k")
    ch.queue_declare("tq", durable=False)
    for i in range(3):
        ch.queue_declare(f"tq{i}", durable=False)
    ch.confirm_delivery()
    for i in range(5):
        ch.basic_publish(
            "dex", "k", f"m{i}".encode(), pika.BasicProperties(delivery_mode=2)
        )
    ch.basic_publish("", "tq", b"transient")
    for i in range(3):
        for j in range(4):
            ch.basic_publish("", f"tq{i}", f"t{i}-{j}".encode())
    method, props, body = get_msg(ch, "dq")
    assert body == b"m0"
    ch.basic_ack(tag(method))
    conn.close()

    # Acks are committed lazily (by the maintenance thread, every 500 ms). restart() kills the server
    time.sleep(1.5)
    hs5_amqp.commit_storage(hs5_amqp.get_s3_client())
    hs5_amqp.restart()

    conn = connect(hs5_amqp)
    ch = conn.channel()
    assert ch.queue_declare("dq", passive=True).method.message_count == 4
    with pytest.raises(pika.exceptions.ChannelClosedByBroker):
        ch.queue_declare("tq", passive=True)
    ch = conn.channel()
    # Messages of the non-durable queues were deleted (only the durable queue's key is left)
    hs5_amqp.commit_storage(hs5_amqp.get_s3_client())
    s3 = hs5_amqp.get_s3_client()
    queue_keys = {
        o.get("Key", "")
        for o in s3.list_objects_v2(Bucket=hs5_amqp.amqp_bucket(), Prefix="q/").get(
            "Contents", []
        )
    }
    assert len(queue_keys) == 1
    for i in range(3):
        assert ch.queue_declare(f"tq{i}").method.message_count == 0
        assert get_body(ch, f"tq{i}") is None
    # Binding was stored
    ch.basic_publish("dex", "k", b"after")
    bodies = []
    while True:
        method, props, body = ch.basic_get("dq", auto_ack=True)
        if method is None or body is None:
            break
        # Messages from before the restart may have been delivered
        assert method.redelivered == (body != b"after")
        bodies.append(body)
    assert bodies == [b"m1", b"m2", b"m3", b"m4", b"after"]

    # Messages are objects in the bucket
    s3 = hs5_amqp.get_s3_client()
    keys = [
        o.get("Key", "")
        for o in s3.list_objects_v2(Bucket=hs5_amqp.amqp_bucket()).get("Contents", [])
    ]
    assert any(k.startswith("$m/q/") for k in keys)
    conn.close()


def test_amqp_lazy_commit(hs5_amqp: Hs5Runner):
    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.queue_declare("lazy", durable=True)
    ch.confirm_delivery()
    # Confirmed without a commit (non-persistent), persistent ones after a commit
    ch.basic_publish("", "lazy", b"transient")
    ch.basic_publish("", "lazy", b"persistent", pika.BasicProperties(delivery_mode=2))
    ch.basic_publish("", "lazy", b"transient2")

    # Listings only include committed objects. The maintenance thread commits the non-persistent changes
    s3 = hs5_amqp.get_s3_client()
    ch.queue_declare("lazy2")
    ch.basic_publish("", "lazy2", b"transient3")
    queue_keys: set[str] = set()
    for _ in range(50):
        queue_keys = {
            o.get("Key", "")
            for o in s3.list_objects_v2(Bucket=hs5_amqp.amqp_bucket(), Prefix="q/").get(
                "Contents", []
            )
        }
        if len(queue_keys) == 2:
            break
        time.sleep(0.1)
    assert len(queue_keys) == 2

    bodies = []
    for _ in range(3):
        method, props, body = get_msg(ch, "lazy")
        bodies.append(body)
        ch.basic_ack(tag(method))
    assert bodies == [b"transient", b"persistent", b"transient2"]
    assert get_body(ch, "lazy2") == b"transient3"
    assert get_body(ch, "lazy2") is None
    conn.close()


def test_amqp_confirmed_durable(hs5_amqp: Hs5Runner):
    if hs5_amqp.manual_commit:
        pytest.skip(
            "Commits are delayed in manual commit mode, so confirms do not imply durability"
        )

    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.queue_declare("cd", durable=True)
    ch.confirm_delivery()
    for i in range(20):
        ch.basic_publish(
            "", "cd", f"c{i}".encode(), pika.BasicProperties(delivery_mode=2)
        )
    conn.close()

    # Confirmed persistent messages survive a crash (restart() kills the server)
    hs5_amqp.restart()
    conn = connect(hs5_amqp)
    ch = conn.channel()
    assert ch.queue_declare("cd", passive=True).method.message_count == 20
    bodies = [get_body(ch, "cd") for _ in range(20)]
    assert bodies == [f"c{i}".encode() for i in range(20)]
    conn.close()


def test_amqp_flow_control(tmp_path, testrun_uid: str):
    # Publishers are blocked whenever a storage modification is queued
    runner = Hs5Runner(
        tmp_path,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        with_amqp=True,
        extra_args=[
            "--amqp_flow_storage_queue_high",
            "1",
            "--amqp_flow_storage_queue_low",
            "1",
        ],
    )
    try:
        n = 3000
        pub = connect(runner)
        pch = pub.channel()
        pch.queue_declare("flow")
        for i in range(n):
            pch.basic_publish("", "flow", f"f{i}".encode())
        cch_conn = connect(runner)
        cch = cch_conn.channel()
        # With confirms (blocked between publishes)
        pch.confirm_delivery()
        for i in range(n, n + 100):
            pch.basic_publish("", "flow", f"f{i}".encode())
        bodies = []
        for _ in range(n + 100):
            method, props, body = get_msg(cch, "flow")
            cch.basic_ack(tag(method))
            bodies.append(body)
        assert bodies == [f"f{i}".encode() for i in range(n + 100)]

        # Connections with consumers are not blocked (their acks would be blocked as well)
        both = cch
        both.basic_publish("", "flow", b"own")
        assert get_body(both, "flow") == b"own"
        pub.close()
        cch_conn.close()
    finally:
        runner.stop(cleanup=True, kill=False)


@pytest.mark.timeout(60)
def test_amqp_flow_control_unblocked_while_pausing(tmp_path, testrun_uid: str):
    """Publishers are unblocked between not processing their input and pausing reading. The input has to be processed
    without the client sending more"""
    runner = Hs5Runner(
        tmp_path,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        with_amqp=True,
        extra_args=[
            "--amqp_flow_storage_queue_high",
            "1",
            "--amqp_flow_storage_queue_low",
            "1",
            "--test_amqp_flow_pause_delay_ms",
            "3",
        ],
    )
    try:
        conn = connect(runner)
        ch = conn.channel()
        ch.queue_declare("flow")
        rounds = 20
        n = 50
        for r in range(rounds):
            for i in range(n):
                ch.basic_publish("", "flow", f"f{r}-{i}".encode())
            # Waits for the reply, so nothing else is sent
            res = ch.queue_declare("flow", passive=True)
            assert res.method.message_count == (r + 1) * n
        conn.close()
    finally:
        runner.stop(cleanup=True, kill=False)


def test_amqp_ttl_and_expiry(hs5_amqp: Hs5Runner):
    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.queue_declare("ttl", arguments={"x-message-ttl": 200})
    ch.basic_publish("", "ttl", b"old")
    time.sleep(0.4)
    ch.basic_publish("", "ttl", b"new")
    # The expired message is dropped
    assert get_body(ch, "ttl") == b"new"
    assert get_body(ch, "ttl") is None
    ch.queue_declare("ttl2")
    ch.basic_publish("", "ttl2", b"e", pika.BasicProperties(expiration="100"))
    ch.basic_publish("", "ttl2", b"keep")
    time.sleep(0.3)
    assert get_body(ch, "ttl2") == b"keep"

    ch.queue_declare("exp", arguments={"x-expires": 500})
    time.sleep(1.5)
    with pytest.raises(pika.exceptions.ChannelClosedByBroker):
        ch.queue_declare("exp", passive=True)
    conn.close()


def test_amqp_exclusive_and_auth(hs5_amqp: Hs5Runner):
    conn = connect(hs5_amqp)
    ch = conn.channel()
    name = ch.queue_declare("", exclusive=True).method.queue
    assert isinstance(name, str) and name.startswith("amq.gen-")

    conn2 = connect(hs5_amqp)
    ch2 = conn2.channel()
    with pytest.raises(pika.exceptions.ChannelClosedByBroker) as e:
        ch2.queue_declare(name, passive=True)
    assert e.value.reply_code == 405
    conn.close()
    # Exclusive queues are deleted with their connection
    deadline = time.monotonic() + 5
    while True:
        ch2 = conn2.channel()
        try:
            ch2.queue_declare(name, passive=True)
        except pika.exceptions.ChannelClosedByBroker as err:
            assert err.reply_code == 404
            break
        assert time.monotonic() < deadline
        time.sleep(0.1)
    conn2.close()

    with pytest.raises(pika.exceptions.ProbableAuthenticationError):
        connect(hs5_amqp, password="wrong")


def py_amqp_publish(ch: amqp.Channel, msg: amqp.Message, routing_key: str):
    # basic_publish is assigned per instance in py-amqp (confirm mode), which type checkers don't understand
    ch.basic_publish(msg, routing_key=routing_key)  # pyright: ignore[reportCallIssue]


def test_amqp_py_amqp(hs5_amqp: Hs5Runner):
    """py-amqp (used by Celery/kombu), with AMQPLAIN login and heartbeats"""
    with amqp.Connection(
        f"127.0.0.1:{hs5_amqp.get_amqp_port()}",
        userid="root",
        password=hs5_amqp.get_root_key(),
        heartbeat=2,
    ) as conn:
        ch = conn.channel()
        ch.queue_declare("pa", auto_delete=False)
        py_amqp_publish(ch, amqp.Message("hi", content_type="text/plain"), "pa")
        received = []

        def cb(msg):
            received.append(msg.body)
            ch.basic_ack(msg.delivery_tag)

        ch.basic_consume("pa", callback=cb)
        conn.drain_events(timeout=5)
        assert received == ["hi"]

        # Heartbeats keep the idle connection open
        for _ in range(6):
            conn.heartbeat_tick()
            time.sleep(0.5)
        py_amqp_publish(ch, amqp.Message("again"), "pa")
        conn.drain_events(timeout=5)
        assert received == ["hi", "again"]


def test_amqp_concurrent(hs5_amqp: Hs5Runner):
    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.queue_declare("work")
    total = 400
    consumed: list[bytes] = []
    lock = threading.Lock()

    def consumer():
        c = connect(hs5_amqp)
        cch = c.channel()
        cch.basic_qos(prefetch_count=5)

        def on_message(ch2, method, props, body):
            with lock:
                consumed.append(body)
            ch2.basic_ack(tag(method))

        cch.basic_consume("work", on_message)
        deadline = time.monotonic() + 30
        while time.monotonic() < deadline:
            c.process_data_events(time_limit=0.2)
            with lock:
                if len(consumed) >= total:
                    break
        c.close()

    def producer(start):
        c = connect(hs5_amqp)
        pch = c.channel()
        pch.confirm_delivery()
        for i in range(start, start + total // 4):
            pch.basic_publish("", "work", str(i).encode())
        c.close()

    threads = [threading.Thread(target=consumer) for _ in range(3)]
    threads += [
        threading.Thread(target=producer, args=(i * total // 4,)) for i in range(4)
    ]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    assert sorted(int(b) for b in consumed) == list(range(total))
    assert ch.queue_declare("work", passive=True).method.message_count == 0
    conn.close()


def test_amqp_headers_exchange(hs5_amqp: Hs5Runner):
    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.exchange_declare("hdr", "headers")
    for q in ["h_all", "h_any", "h_present"]:
        ch.queue_declare(q)
    ch.queue_bind(
        "h_all", "hdr", arguments={"x-match": "all", "format": "pdf", "type": "report"}
    )
    ch.queue_bind(
        "h_any", "hdr", arguments={"x-match": "any", "format": "pdf", "type": "log"}
    )
    # Void value: header only has to be present
    ch.queue_bind("h_present", "hdr", arguments={"x-match": "all", "tag": None})

    def pub(body: bytes, headers: dict):
        ch.basic_publish("hdr", "", body, pika.BasicProperties(headers=headers))

    pub(b"1", {"format": "pdf", "type": "report"})
    pub(b"2", {"format": "pdf", "type": "other"})
    pub(b"3", {"type": "log", "tag": "x"})
    pub(b"4", {"format": "zip"})

    assert [get_body(ch, "h_all") for _ in range(2)] == [b"1", None]
    assert [get_body(ch, "h_any") for _ in range(4)] == [b"1", b"2", b"3", None]
    assert [get_body(ch, "h_present") for _ in range(2)] == [b"3", None]
    conn.close()


def test_amqp_exchange_to_exchange(hs5_amqp: Hs5Runner):
    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.exchange_declare("src", "topic", durable=True)
    ch.exchange_declare("mid", "fanout", durable=True)
    ch.exchange_declare("dst", "direct", durable=True)
    ch.queue_declare("e2e_mid", durable=True)
    ch.queue_declare("e2e_dst", durable=True)
    ch.exchange_bind(destination="mid", source="src", routing_key="a.#")
    ch.exchange_bind(destination="dst", source="mid")
    # Cycle
    ch.exchange_bind(destination="src", source="dst", routing_key="k")
    ch.queue_bind("e2e_mid", "mid")
    ch.queue_bind("e2e_dst", "dst", "a.b")

    ch.basic_publish("src", "a.b", b"ab")
    ch.basic_publish("src", "a.c", b"ac")
    ch.basic_publish("src", "x", b"none")
    assert [get_body(ch, "e2e_mid") for _ in range(3)] == [b"ab", b"ac", None]
    # Delivered once despite the cycle
    assert [get_body(ch, "e2e_dst") for _ in range(2)] == [b"ab", None]

    ch.exchange_unbind(destination="dst", source="mid")
    ch.basic_publish("src", "a.b", b"ab2")
    assert get_body(ch, "e2e_dst") is None
    assert get_body(ch, "e2e_mid") == b"ab2"
    ch.exchange_bind(destination="dst", source="mid")
    conn.close()

    # Exchange bindings are stored
    hs5_amqp.commit_storage(hs5_amqp.get_s3_client())
    hs5_amqp.restart()
    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.basic_publish("src", "a.b", b"after")
    assert get_body(ch, "e2e_mid") == b"after"
    assert get_body(ch, "e2e_dst") == b"after"

    # Deleting an exchange removes the bindings to it
    ch.exchange_delete("mid")
    ch.basic_publish("src", "a.b", b"gone")
    assert get_body(ch, "e2e_dst") is None
    conn.close()


def test_amqp_transactions(hs5_amqp: Hs5Runner):
    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.queue_declare("txq")
    ch.tx_select()
    ch.basic_publish("", "txq", b"a")
    ch.basic_publish("", "txq", b"b")

    other = conn.channel()
    assert other.queue_declare("txq", passive=True).method.message_count == 0
    ch.tx_commit()
    assert other.queue_declare("txq", passive=True).method.message_count == 2

    ch.basic_publish("", "txq", b"rolled back")
    ch.tx_rollback()
    assert other.queue_declare("txq", passive=True).method.message_count == 2

    # Acks are applied on commit
    method, props, body = get_msg(ch, "txq")
    assert body == b"a"
    ch.basic_ack(tag(method))
    ch.tx_rollback()
    # Not acked: requeued when the channel is closed
    ch.close()
    assert other.queue_declare("txq", passive=True).method.message_count == 2

    ch = conn.channel()
    ch.tx_select()
    method, props, body = get_msg(ch, "txq")
    ch.basic_ack(tag(method))
    ch.tx_commit()
    ch.close()
    assert other.queue_declare("txq", passive=True).method.message_count == 1

    # tx and confirm modes are exclusive
    ch = conn.channel()
    ch.tx_select()
    with pytest.raises(pika.exceptions.ChannelClosedByBroker) as e:
        ch.confirm_delivery()
    assert e.value.reply_code == 406
    ch = conn.channel()
    with pytest.raises(pika.exceptions.ChannelClosedByBroker) as e:
        ch.tx_commit()
    assert e.value.reply_code == 406
    conn.close()


def test_amqp_dead_lettering(hs5_amqp: Hs5Runner):
    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.exchange_declare("dlx", "direct")
    ch.queue_declare("dead")
    ch.queue_bind("dead", "dlx", "dead-rk")
    ch.queue_declare(
        "work_dl",
        arguments={
            "x-dead-letter-exchange": "dlx",
            "x-dead-letter-routing-key": "dead-rk",
        },
    )
    ch.queue_declare(
        "ttl_dl",
        arguments={
            "x-dead-letter-exchange": "dlx",
            "x-dead-letter-routing-key": "dead-rk",
            "x-message-ttl": 100,
        },
    )

    # Rejected (without requeue)
    ch.basic_publish(
        "", "work_dl", b"rejected", pika.BasicProperties(headers={"h": "v"})
    )
    method, props, body = get_msg(ch, "work_dl")
    ch.basic_reject(tag(method), requeue=False)
    method, props, body = get_msg(ch, "dead", auto_ack=True)
    assert body == b"rejected"
    assert method.routing_key == "dead-rk"
    assert props.headers is not None
    assert props.headers["h"] == "v"
    death = props.headers["x-death"][0]
    assert death["reason"] == "rejected"
    assert death["queue"] == "work_dl"
    assert death["count"] == 1
    assert death["routing-keys"] == ["work_dl"]
    assert death["exchange"] == ""
    assert props.headers["x-first-death-reason"] == "rejected"

    # Nacked without requeue
    ch.basic_publish("", "work_dl", b"nacked")
    method, props, body = get_msg(ch, "work_dl")
    ch.basic_nack(tag(method), requeue=False)
    assert get_body(ch, "dead") == b"nacked"

    # Expired (no consumer): dead lettered by the server, without the expiration
    ch.basic_publish("", "ttl_dl", b"expired")
    ch.basic_publish("", "work_dl", b"expiring", pika.BasicProperties(expiration="100"))
    deadline = time.monotonic() + 5
    got = []
    while len(got) < 2 and time.monotonic() < deadline:
        method, props, body = ch.basic_get("dead", auto_ack=True)
        if body is None:
            time.sleep(0.1)
            continue
        assert props is not None and props.headers is not None
        assert props.headers["x-death"][0]["reason"] == "expired"
        assert props.expiration is None
        got.append(body)
    assert sorted(got) == [b"expired", b"expiring"]
    assert get_body(ch, "ttl_dl") is None

    # Requeued messages are not dead lettered
    ch.basic_publish("", "work_dl", b"requeued")
    method, props, body = get_msg(ch, "work_dl")
    ch.basic_reject(tag(method), requeue=True)
    assert get_body(ch, "dead") is None
    assert get_body(ch, "work_dl") == b"requeued"

    # Dead lettered twice: count is incremented
    ch.queue_declare(
        "loop_dl",
        arguments={
            "x-dead-letter-exchange": "",
            "x-dead-letter-routing-key": "loop_dl",
        },
    )
    ch.basic_publish("", "loop_dl", b"loop")
    for expected_count in [1, 2]:
        method, props, body = get_msg(ch, "loop_dl")
        ch.basic_reject(tag(method), requeue=False)
    method, props, body = get_msg(ch, "loop_dl", auto_ack=True)
    assert props.headers is not None
    assert props.headers["x-death"][0]["count"] == 2
    conn.close()


def test_amqp_large_messages(hs5_amqp: Hs5Runner):
    """Large bodies are streamed to and from the data file"""
    import os

    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.confirm_delivery()
    ch.exchange_declare("big_fanout", "fanout")
    ch.queue_declare("big1")
    ch.queue_declare("big2")
    ch.queue_bind("big1", "big_fanout")
    ch.queue_bind("big2", "big_fanout")

    bodies = [
        os.urandom(5 * 1024 * 1024 + 17),
        b"small",
        os.urandom(200 * 1024),
        b"",
        os.urandom(3 * 1024 * 1024),
    ]
    for body in bodies:
        ch.basic_publish("big_fanout", "", body)

    # Interleaved with deliveries on another channel of the same connection
    ch2 = conn.channel()
    received: dict[str, list[bytes]] = {"big1": [], "big2": []}

    def make_cb(name: str):
        def cb(c, method, props, body):
            received[name].append(body)
            c.basic_ack(tag(method))

        return cb

    ch.basic_consume("big1", make_cb("big1"))
    ch2.basic_consume("big2", make_cb("big2"))
    deadline = time.monotonic() + 60
    while (
        len(received["big1"]) < len(bodies) or len(received["big2"]) < len(bodies)
    ) and time.monotonic() < deadline:
        conn.process_data_events(time_limit=0.2)
    assert received["big1"] == bodies
    assert received["big2"] == bodies

    # basic.get and transactions with a large body
    big = os.urandom(2 * 1024 * 1024)
    ch3 = conn.channel()
    ch3.queue_declare("big3")
    ch3.tx_select()
    ch3.basic_publish("", "big3", big)
    ch3.tx_rollback()
    ch3.basic_publish("", "big3", big)
    ch3.tx_commit()
    assert ch3.queue_declare("big3", passive=True).method.message_count == 1
    assert get_body(ch3, "big3") == big
    conn.close()

    # Too large
    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.queue_declare("big4")
    with pytest.raises(pika.exceptions.ChannelClosedByBroker) as e:
        ch.basic_publish("", "big4", b"x" * (128 * 1024 * 1024 + 1))
        ch.queue_declare("big4", passive=True)
    assert e.value.reply_code == 311
    conn.close()


def test_amqp_dead_lettering_large(hs5_amqp: Hs5Runner):
    """Large dead lettered messages are copied in chunks (to several queues)"""
    import os

    conn = connect(hs5_amqp)
    ch = conn.channel()
    ch.exchange_declare("dlx_big", "fanout")
    ch.queue_declare("dead_big1")
    ch.queue_declare("dead_big2")
    ch.queue_bind("dead_big1", "dlx_big")
    ch.queue_bind("dead_big2", "dlx_big")
    ch.queue_declare("work_big", arguments={"x-dead-letter-exchange": "dlx_big"})
    ch.queue_declare(
        "ttl_big", arguments={"x-dead-letter-exchange": "dlx_big", "x-message-ttl": 100}
    )

    rejected = os.urandom(3 * 1024 * 1024 + 5)
    ch.basic_publish("", "work_big", rejected)
    method, props, body = get_msg(ch, "work_big")
    assert body == rejected
    ch.basic_reject(tag(method), requeue=False)
    assert get_body(ch, "dead_big1") == rejected
    assert get_body(ch, "dead_big2") == rejected

    expired = os.urandom(2 * 1024 * 1024)
    ch.basic_publish("", "ttl_big", expired)
    deadline = time.monotonic() + 5
    body1 = None
    while body1 is None and time.monotonic() < deadline:
        body1 = get_body(ch, "dead_big1")
        time.sleep(0.1)
    assert body1 == expired
    assert get_body(ch, "dead_big2") == expired
    conn.close()


def test_amqp_s3_changes(tmp_path: Path, testrun_uid: str):
    # S3 changes are posted as S3 event notifications to the (declared) queues
    runner = Hs5Runner(
        tmp_path,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        with_amqp=True,
        extra_args=["--post_s3_changes_to_amqp_queues", "s3events, s3events2"],
    )
    try:
        s3 = runner.get_s3_client()
        bucket = runner.testbucketname()
        conn = connect(runner)
        ch = conn.channel()

        message_ids = set()

        def next_record(queue="s3events", expected_bucket=bucket) -> dict:
            method, props, body = get_msg(ch, queue, auto_ack=True)
            assert props.content_type == "application/json"
            assert props.delivery_mode == 2
            records = json.loads(body)["Records"]
            assert len(records) == 1
            rec = records[0]
            # Event name as header
            assert props.headers == {"eventName": rec["eventName"]}
            # Timestamp of the event
            event_time = datetime.datetime.strptime(
                rec["eventTime"], "%Y-%m-%dT%H:%M:%S.%f%z"
            )
            assert props.timestamp == int(event_time.timestamp())
            # Message id unique per event (same for the queues)
            assert isinstance(props.message_id, str)
            assert re.fullmatch(r"[0-9A-F]{16}", props.message_id)
            assert re.fullmatch(r"[0-9A-F]{16}", rec["s3"]["object"]["sequencer"])
            assert rec["s3"]["object"]["sequencer"] != "0" * 16
            assert (props.message_id, queue) not in message_ids
            message_ids.add((props.message_id, queue))
            # Fields of S3 event notifications
            assert rec.keys() == {
                "eventVersion",
                "eventSource",
                "awsRegion",
                "eventTime",
                "eventName",
                "userIdentity",
                "requestParameters",
                "responseElements",
                "s3",
            }
            assert rec["eventSource"] == "aws:s3"
            assert rec["userIdentity"]["principalId"] == "root"
            assert rec["requestParameters"]["sourceIPAddress"] == "127.0.0.1"
            s3rec = rec["s3"]
            assert s3rec.keys() == {
                "s3SchemaVersion",
                "configurationId",
                "bucket",
                "object",
            }
            assert s3rec["configurationId"] == queue
            assert s3rec["bucket"]["name"] == expected_bucket
            assert s3rec["bucket"]["arn"] == f"arn:aws:s3:::{expected_bucket}"
            assert {"key", "sequencer"} <= s3rec["object"].keys()
            return rec

        res = s3.put_object(Bucket=bucket, Key="dir/a b+c.txt", Body=b"hello")
        rec = next_record()
        assert rec["eventName"] == "ObjectCreated:Put"
        obj = rec["s3"]["object"]
        # Like application/x-www-form-urlencoded (space as '+'), keeping '/'
        assert obj["key"] == "dir/a+b%2Bc.txt"
        assert obj["size"] == 5
        assert obj["eTag"] == res["ETag"].strip('"')
        # Posted to both queues
        assert next_record("s3events2")["eventName"] == "ObjectCreated:Put"

        # No messages if the change is not applied (match condition not met)
        with pytest.raises(ClientError):
            s3.put_object(
                Bucket=bucket, Key="dir/a b+c.txt", Body=b"x", IfNoneMatch="*"
            )
        assert ch.basic_get("s3events") == (None, None, None)
        assert ch.basic_get("s3events2") == (None, None, None)

        # POST (form) upload with a signed policy (access key from the policy)
        post = s3.generate_presigned_post(Bucket=bucket, Key="post ${filename}")
        res = requests.post(
            post["url"],
            data=post["fields"],
            files={"file": ("up+load.txt", b"posted")},
        )
        res.raise_for_status()
        rec = next_record()
        assert rec["eventName"] == "ObjectCreated:Post"
        obj = rec["s3"]["object"]
        assert obj["key"] == "post+up%2Bload.txt"
        assert obj["size"] == 6
        assert obj["eTag"] == s3.head_object(Bucket=bucket, Key="post up+load.txt")[
            "ETag"
        ].strip('"')
        assert next_record("s3events2")["eventName"] == "ObjectCreated:Post"
        s3.delete_object(Bucket=bucket, Key="post up+load.txt")
        assert next_record()["eventName"] == "ObjectRemoved:Delete"
        next_record("s3events2")

        s3.copy_object(
            Bucket=bucket,
            Key="copy",
            CopySource={"Bucket": bucket, "Key": "dir/a b+c.txt"},
        )
        rec = next_record()
        assert rec["eventName"] == "ObjectCreated:Copy"
        assert rec["s3"]["object"]["key"] == "copy"
        assert rec["s3"]["object"]["size"] == 5

        upload = s3.create_multipart_upload(Bucket=bucket, Key="mp")
        part_size = 5 * 1024 * 1024
        parts = []
        for i in range(1, 3):
            r = s3.upload_part(
                Bucket=bucket,
                Key="mp",
                PartNumber=i,
                UploadId=upload["UploadId"],
                Body=b"x" * part_size,
            )
            parts.append({"PartNumber": i, "ETag": r["ETag"]})
        res = s3.complete_multipart_upload(
            Bucket=bucket,
            Key="mp",
            UploadId=upload["UploadId"],
            MultipartUpload={"Parts": parts},
        )
        # Parts are no changes
        rec = next_record()
        assert rec["eventName"] == "ObjectCreated:CompleteMultipartUpload"
        assert rec["s3"]["object"]["size"] == 2 * part_size
        assert rec["s3"]["object"]["eTag"] == res["ETag"].strip('"')

        s3.delete_object(Bucket=bucket, Key="copy")
        rec = next_record()
        assert rec["eventName"] == "ObjectRemoved:Delete"
        assert rec["s3"]["object"]["key"] == "copy"

        s3.delete_objects(
            Bucket=bucket,
            Delete={"Objects": [{"Key": "mp"}, {"Key": "dir/a b+c.txt"}]},
        )
        keys = [next_record()["s3"]["object"]["key"] for _ in range(2)]
        assert keys == ["mp", "dir/a+b%2Bc.txt"]
        assert ch.basic_get("s3events") == (None, None, None)

        # Versioned bucket
        vbucket = bucket + "-ver"
        s3.create_bucket(Bucket=vbucket)
        s3.put_bucket_versioning(
            Bucket=vbucket, VersioningConfiguration={"Status": "Enabled"}
        )
        res = s3.put_object(Bucket=vbucket, Key="v", Body=b"1")
        rec = next_record(expected_bucket=vbucket)
        assert rec["s3"]["object"]["versionId"] == res["VersionId"]
        res = s3.delete_object(Bucket=vbucket, Key="v")
        rec = next_record(expected_bucket=vbucket)
        assert rec["eventName"] == "ObjectRemoved:DeleteMarkerCreated"
        assert rec["s3"]["object"]["versionId"] == res["VersionId"]
        s3.delete_object(Bucket=vbucket, Key="v", VersionId=res["VersionId"])
        rec = next_record(expected_bucket=vbucket)
        assert rec["eventName"] == "ObjectRemoved:Delete"
        assert rec["s3"]["object"]["versionId"] == res["VersionId"]
        conn.close()

        # Messages are committed with the S3 change (restart() kills the server)
        s3.put_object(Bucket=bucket, Key="durable", Body=b"d")
        runner.commit_storage(s3)
        runner.restart()
        conn = connect(runner)
        ch = conn.channel()
        rec = next_record()
        assert rec["eventName"] == "ObjectCreated:Put"
        assert rec["s3"]["object"]["key"] == "durable"
        conn.close()
    finally:
        runner.stop(cleanup=True, kill=False)


def test_amqp_s3_changes_concurrent_same_key(tmp_path: Path, testrun_uid: str):
    # Two concurrent PUTs to one key. The first one sleeps after its change
    # messages were prepared, so the second one is started later but could be
    # applied first. The sequencer has to be ordered like the changes were
    # applied (the event with the highest sequencer is the current object)
    runner = Hs5Runner(
        tmp_path,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        with_amqp=True,
        extra_args=[
            "--post_s3_changes_to_amqp_queues",
            "s3events",
            "--test_delay_after_first_s3_change_prepare_ms=2000",
        ],
    )
    try:
        s3 = runner.get_s3_client()
        bucket = runner.testbucketname()
        key = "race"

        def put_a():
            s3.put_object(Bucket=bucket, Key=key, Body=b"a")

        thread_a = threading.Thread(target=put_a)
        thread_a.start()
        time.sleep(0.5)
        s3.put_object(Bucket=bucket, Key=key, Body=b"b")
        thread_a.join()

        current_etag = s3.head_object(Bucket=bucket, Key=key)["ETag"].strip('"')

        conn = connect(runner)
        ch = conn.channel()
        objs = []
        for _ in range(2):
            _, _, body = get_msg(ch, "s3events", auto_ack=True)
            objs.append(json.loads(body)["Records"][0]["s3"]["object"])
        assert ch.basic_get("s3events") == (None, None, None)
        conn.close()

        assert {o["eTag"] for o in objs} == {
            hashlib.md5(b"a").hexdigest(),
            hashlib.md5(b"b").hexdigest(),
        }
        # Sequencer (fixed width hex) ordered like the changes were applied
        newest = max(objs, key=lambda o: o["sequencer"])
        assert newest["eTag"] == current_etag
    finally:
        runner.stop(cleanup=True, kill=False)


@pytest.mark.parametrize("versioning", [False, True])
def test_amqp_s3_changes_overlapping_puts(
    tmp_path: Path, testrun_uid: str, versioning: bool
):
    # Two overlapping PUTs to one key: A starts first, but its body is only
    # completed after B finished. The event with the highest sequencer has to
    # be the current object (with versioning: the latest version)
    runner = Hs5Runner(
        tmp_path,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        with_amqp=True,
        extra_args=["--post_s3_changes_to_amqp_queues", "s3events"],
    )
    try:
        s3 = runner.get_s3_client()
        bucket = runner.testbucketname()
        key = "overlap"
        if versioning:
            s3.put_bucket_versioning(
                Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
            )

        a_data = b"a" * 100000
        b_data = b"b" * 1000

        url = urlsplit(
            s3.generate_presigned_url(
                "put_object", Params={"Bucket": bucket, "Key": key}, ExpiresIn=600
            )
        )
        assert url.hostname is not None and url.port is not None
        sock_a = socket.create_connection((url.hostname, url.port))
        try:
            sock_a.sendall(
                (
                    f"PUT {url.path}?{url.query} HTTP/1.1\r\n"
                    f"Host: {url.netloc}\r\n"
                    f"Content-Length: {len(a_data)}\r\n\r\n"
                ).encode()
            )
            sock_a.sendall(a_data[: len(a_data) // 2])
            # A started (and got its version, with versioning)
            time.sleep(0.5)
            s3.put_object(Bucket=bucket, Key=key, Body=b_data)
            sock_a.sendall(a_data[len(a_data) // 2 :])
            assert sock_a.recv(4096).startswith(b"HTTP/1.1 200")
        finally:
            sock_a.close()

        current_etag = s3.head_object(Bucket=bucket, Key=key)["ETag"].strip('"')

        conn = connect(runner)
        ch = conn.channel()
        objs = []
        for _ in range(2):
            _, _, body = get_msg(ch, "s3events", auto_ack=True)
            objs.append(json.loads(body)["Records"][0]["s3"]["object"])
        assert ch.basic_get("s3events") == (None, None, None)
        conn.close()

        assert {o["eTag"] for o in objs} == {
            hashlib.md5(a_data).hexdigest(),
            hashlib.md5(b_data).hexdigest(),
        }
        newest = max(objs, key=lambda o: o["sequencer"])
        assert newest["eTag"] == current_etag
        if versioning:
            versions = s3.list_object_versions(Bucket=bucket, Prefix=key)["Versions"]
            latest = [v.get("VersionId") for v in versions if v.get("IsLatest")]
            assert latest == [newest["versionId"]]
    finally:
        runner.stop(cleanup=True, kill=False)


def test_amqp_inline_messages(tmp_path: Path, testrun_uid: str):
    # Small bodies are stored inline in the object metadata (object data empty).
    # Not kept in memory, so deliveries read the messages from storage
    inline_max = 2048
    runner = Hs5Runner(
        tmp_path,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        with_amqp=True,
        extra_args=[
            f"--inline_data_max={inline_max}",
            "--amqp_memory_message_max=0",
        ],
    )
    try:
        bodies = [b"", b"x", os.urandom(inline_max), os.urandom(inline_max + 1)]

        conn = connect(runner)
        ch = conn.channel()
        ch.queue_declare("inl", durable=True)
        ch.confirm_delivery()
        for i, body in enumerate(bodies):
            ch.basic_publish(
                "",
                "inl",
                body,
                pika.BasicProperties(
                    delivery_mode=2,
                    content_type="application/octet-stream",
                    headers={"i": i},
                ),
            )

        # Listed with their body size (also if stored inline)
        s3 = runner.get_s3_client()
        runner.commit_storage(s3)
        sizes = sorted(
            v.get("Size", -1)
            for v in s3.list_object_versions(
                Bucket=runner.amqp_bucket(), Prefix="q/"
            ).get("Versions", [])
        )
        assert sizes == sorted(len(b) for b in bodies)

        # Unacknowledged (requeued when the connection is closed)
        def get_all(redelivered: bool):
            for i, body in enumerate(bodies):
                method, props, got = get_msg(ch, "inl")
                assert got == body
                assert method.redelivered == redelivered
                assert props.content_type == "application/octet-stream"
                assert props.headers == {"i": i}

        get_all(False)
        conn.close()

        runner.restart()
        conn = connect(runner)
        ch = conn.channel()
        get_all(True)

        # Dead lettering an inline message
        ch.exchange_declare("dlx", "direct")
        ch.queue_declare("dead")
        ch.queue_bind("dead", "dlx", "dead-rk")
        ch.queue_declare(
            "work_dl",
            arguments={
                "x-dead-letter-exchange": "dlx",
                "x-dead-letter-routing-key": "dead-rk",
            },
        )
        dl_body = os.urandom(100)
        ch.basic_publish("", "work_dl", dl_body)
        method, _, _ = get_msg(ch, "work_dl")
        ch.basic_reject(tag(method), requeue=False)
        _, props, body = get_msg(ch, "dead", auto_ack=True)
        assert body == dl_body
        assert props.headers is not None
        assert props.headers["x-first-death-reason"] == "rejected"
        conn.close()
    finally:
        runner.stop(cleanup=True, kill=False)


def test_amqp_s3_changes_sequencer_order(tmp_path: Path, testrun_uid: str):
    # Sequential changes of a key have increasing sequencers: without and with
    # versioning (also when versioning is enabled in between, when deleting a
    # version and after a restart)
    runner = Hs5Runner(
        tmp_path,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        with_amqp=True,
        extra_args=["--post_s3_changes_to_amqp_queues", "s3events"],
    )
    try:
        s3 = runner.get_s3_client()
        bucket = runner.testbucketname()
        key = "seq"
        sequencers: list[tuple[str, str]] = []

        def expect_event(event_name: str):
            conn = connect(runner)
            ch = conn.channel()
            _, _, body = get_msg(ch, "s3events", auto_ack=True)
            assert ch.basic_get("s3events") == (None, None, None)
            conn.close()
            rec = json.loads(body)["Records"][0]
            assert rec["eventName"] == event_name
            sequencers.append((event_name, rec["s3"]["object"]["sequencer"]))

        s3.put_object(Bucket=bucket, Key=key, Body=b"1")
        expect_event("ObjectCreated:Put")
        s3.delete_object(Bucket=bucket, Key=key)
        expect_event("ObjectRemoved:Delete")
        s3.put_object(Bucket=bucket, Key=key, Body=b"2")
        expect_event("ObjectCreated:Put")

        s3.put_bucket_versioning(
            Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
        )
        v1 = s3.put_object(Bucket=bucket, Key=key, Body=b"3")["VersionId"]
        expect_event("ObjectCreated:Put")
        s3.put_object(Bucket=bucket, Key=key, Body=b"4")
        expect_event("ObjectCreated:Put")
        s3.delete_object(Bucket=bucket, Key=key, VersionId=v1)
        expect_event("ObjectRemoved:Delete")
        s3.delete_object(Bucket=bucket, Key=key)
        expect_event("ObjectRemoved:DeleteMarkerCreated")
        s3.delete_objects(Bucket=bucket, Delete={"Objects": [{"Key": key}]})
        expect_event("ObjectRemoved:DeleteMarkerCreated")

        # The counter is persisted. Acks are committed lazily (every 500 ms)
        time.sleep(1.5)
        runner.commit_storage(s3)
        runner.restart()
        s3 = runner.get_s3_client()
        s3.put_object(Bucket=bucket, Key=key, Body=b"5")
        expect_event("ObjectCreated:Put")

        values = [seq for _, seq in sequencers]
        assert all(re.fullmatch(r"[0-9A-F]{16}", v) for v in values)
        assert values == sorted(values) and len(set(values)) == len(values), sequencers
    finally:
        runner.stop(cleanup=True, kill=False)


def test_amqp_s3_changes_concurrent_delete_version(tmp_path: Path, testrun_uid: str):
    # Deleting a version takes its sequencer, then (while it sleeps before being
    # queued) a new version is added. Applying the events in sequencer order
    # (version aware) results in the actual versions, and the event with the
    # highest sequencer is the latest version
    runner = Hs5Runner(
        tmp_path,
        data_file_size_limit_mb=100,
        testrun_uid=testrun_uid,
        with_amqp=True,
        extra_args=["--post_s3_changes_to_amqp_queues", "s3events"],
    )
    try:
        s3 = runner.get_s3_client()
        bucket = runner.testbucketname()
        key = "delver"
        s3.put_bucket_versioning(
            Bucket=bucket, VersioningConfiguration={"Status": "Enabled"}
        )
        v1 = s3.put_object(Bucket=bucket, Key=key, Body=b"1")["VersionId"]
        v2 = s3.put_object(Bucket=bucket, Key=key, Body=b"2")["VersionId"]

        conn = connect(runner)
        ch = conn.channel()
        for _ in range(2):
            get_msg(ch, "s3events", auto_ack=True)
        conn.close()

        # Delay the first change after the restart (the delete). Acks are
        # committed lazily (every 500 ms)
        time.sleep(1.5)
        runner.commit_storage(s3)
        runner.args.append("--test_delay_after_first_s3_change_prepare_ms=2000")
        runner.restart()
        s3 = runner.get_s3_client()

        thread = threading.Thread(
            target=lambda: s3.delete_object(Bucket=bucket, Key=key, VersionId=v1)
        )
        thread.start()
        time.sleep(0.5)
        v3 = s3.put_object(Bucket=bucket, Key=key, Body=b"3")["VersionId"]
        thread.join()

        conn = connect(runner)
        ch = conn.channel()
        records = []
        for _ in range(2):
            _, _, body = get_msg(ch, "s3events", auto_ack=True)
            records.append(json.loads(body)["Records"][0])
        assert ch.basic_get("s3events") == (None, None, None)
        conn.close()

        events = {r["eventName"]: r["s3"]["object"] for r in records}
        assert events.keys() == {"ObjectCreated:Put", "ObjectRemoved:Delete"}
        put, delete = events["ObjectCreated:Put"], events["ObjectRemoved:Delete"]
        assert put["versionId"] == v3 and delete["versionId"] == v1
        # The delete took its sequencer before the new version was added
        assert delete["sequencer"] < put["sequencer"]

        listed = s3.list_object_versions(Bucket=bucket, Prefix=key)["Versions"]
        assert {v.get("VersionId") for v in listed} == {v2, v3}
        latest = [v.get("VersionId") for v in listed if v.get("IsLatest")]
        assert latest == [v3]

        versions = {v1, v2}
        for obj in sorted(events.values(), key=lambda o: o["sequencer"]):
            if obj is delete:
                versions.discard(obj["versionId"])
            else:
                versions.add(obj["versionId"])
        assert versions == {v2, v3}
        newest = max(events.values(), key=lambda o: o["sequencer"])
        assert newest["versionId"] == latest[0]
    finally:
        runner.stop(cleanup=True, kill=False)
