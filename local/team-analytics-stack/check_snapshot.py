"""Exercise the snapshot on two independent, disposable ClickHouse servers, without Kubernetes."""

import argparse
import contextlib
import hashlib
import os
import socket
import subprocess
import tempfile
import time
from pathlib import Path
from xml.etree import ElementTree

from fixture import ClickHouse


class LocalClickHouse(ClickHouse):
    """Use the same native backup and restore code with a local client instead of kubectl exec."""

    def __init__(self, binary, port, directory):
        self.binary = binary
        self.port = port
        self.command = []
        self.archive = str(directory / "transfer.zip")

    def query(self, sql):
        return subprocess.check_output(
            [self.binary, "client", "--host", "127.0.0.1", "--port", str(self.port),
             "--format", "TSVRaw", "--query", sql], text=True,
        ).strip()


@contextlib.contextmanager
def stand(binary, parent):
    with tempfile.TemporaryDirectory(dir=parent) as tmp:
        directory = Path(tmp)
        with socket.socket() as sock:
            sock.bind(("127.0.0.1", 0))
            port = sock.getsockname()[1]
        config = ElementTree.fromstring("""<clickhouse>
            <logger><level>warning</level><console>1</console></logger>
            <listen_host>127.0.0.1</listen_host>
            <background_schedule_pool_size>4</background_schedule_pool_size>
            <background_buffer_flush_schedule_pool_size>2</background_buffer_flush_schedule_pool_size>
            <background_message_broker_schedule_pool_size>2</background_message_broker_schedule_pool_size>
            <background_distributed_schedule_pool_size>2</background_distributed_schedule_pool_size>
            <profiles><default><max_threads>2</max_threads></default></profiles>
            <users><default><password></password><networks><ip>127.0.0.1</ip></networks>
            <profile>default</profile><quota>default</quota></default></users>
            <quotas><default/></quotas></clickhouse>""")
        ElementTree.SubElement(config, "path").text = str(directory / "data")
        ElementTree.SubElement(config, "tcp_port").text = str(port)
        ElementTree.SubElement(ElementTree.SubElement(config, "backups"), "allowed_path").text = str(directory) + "/"
        config_file = directory / "config.xml"
        ElementTree.ElementTree(config).write(config_file)
        start = time.monotonic()
        client = LocalClickHouse(binary, port, directory)
        with (directory / "server.log").open("w+") as log:
            process = subprocess.Popen([binary, "server", "--config-file", config_file],
                                       cwd=directory, stdout=log, stderr=log)
            try:
                for _ in range(150):
                    if process.poll() is not None:
                        log.seek(0)
                        raise RuntimeError(log.read())
                    try:
                        with socket.create_connection(("127.0.0.1", port), timeout=.2):
                            break
                    except OSError:
                        time.sleep(.1)
                else:
                    raise RuntimeError("ClickHouse startup timed out")
                client.query("""CREATE TABLE events (
                    timestamp DateTime, org_slug String, user_name String, scope String,
                    remote_addr Nullable(String), user_email Nullable(String), access_token_id Nullable(UInt64)
                ) ENGINE=MergeTree PARTITION BY toYYYYMM(timestamp) ORDER BY timestamp""")
                yield client, start
            finally:
                process.terminate()
                try:
                    process.wait(timeout=30)
                except subprocess.TimeoutExpired:
                    process.kill()
                    process.wait()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("clickhouse", type=Path)
    binary = parser.parse_args().clickhouse.resolve()
    name = "ta-volume-annotator-001-with-an-exceptionally-long-display-name-for-the-overflow-checks"
    with tempfile.TemporaryDirectory() as tmp:
        parent = Path(tmp)
        snapshot = parent / "saved.zip"
        with stand(binary, parent) as (source, _):
            for day in ("2026-11-11", "2026-12-01"):
                source.query(f"INSERT INTO events VALUES ('{day}', 'ta-org-v', '{name}', 'load:job', 'ip', 'mail', 1)")
            source.query("INSERT INTO events VALUES ('2026-12-01','other','unrelated','load:job',NULL,NULL,NULL)")
            with snapshot.open("wb") as out:
                assert source.save(out) == 2
        digest = hashlib.sha256(snapshot.read_bytes()).hexdigest()
        for number in (1, 2):
            with stand(binary, parent) as (client, start):
                with snapshot.open("rb") as source:
                    client.restore(source, digest)
                assert client.query("SELECT count() FROM events") == "2"
                assert client.query("SELECT count(remote_addr)+count(user_email)+count(access_token_id) FROM events") == "0"
                print(f"ClickHouse stand {number}: data ready in {time.monotonic() - start:.2f} s", flush=True)
                if number == 1:
                    client.query("ALTER TABLE events DROP PARTITION 202611")
                    with snapshot.open("rb") as source:
                        client.restore(source, digest)
                    assert client.query("SELECT count() FROM events") == "1"
            assert os.listdir(parent) == ["saved.zip"]
            assert hashlib.sha256(snapshot.read_bytes()).hexdigest() == digest


if __name__ == "__main__":
    main()
