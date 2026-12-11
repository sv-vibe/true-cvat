"""Save and restore the synthetic volume fixture using ClickHouse's native part backups."""

import argparse
import fcntl
import hashlib
import os
import re
import subprocess
import tempfile
import uuid
from pathlib import Path


# Only the generated volume's analytics events; omit network/account metadata.
VOLUME = """org_slug = 'ta-org-v' AND match(ifNull(user_name, ''), '^ta-volume-annotator-[0-9]{3}-with-an-exceptionally-long-display-name-for-the-overflow-checks$')
AND scope IN ('load:job', 'draw:object', 'debug:info', 'send:working_time', 'create:shapes')"""
ARCHIVE_TABLE = "ta_snapshot_events"
PREFIX = "ta_restored_snapshot_"


def run(*args, **kwargs):
    return subprocess.run(args, check=True, **kwargs)


class ClickHouse:
    def __init__(self):
        self.command = [
            "kubectl", "--context", os.environ["TA_KUBE_CONTEXT"], "-n", os.environ["TA_NAMESPACE"],
            "exec", "-i", f"{os.environ['TA_RELEASE']}-clickhouse-shard0-0", "-c", "clickhouse", "--",
        ]
        self.directory = f"/tmp/ta-fixtures/{uuid.uuid4().hex}"
        self.archive = self.directory + "/events.zip"

    def query(self, sql):
        command = ('cd /tmp && exec clickhouse-client --user "$CLICKHOUSE_USER" --password "$CLICKHOUSE_PASSWORD" '
                   '--database "$CLICKHOUSE_DB" --format TSVRaw --query "$1"')
        return run(*self.command, "sh", "-c", command, "query", sql, stdout=subprocess.PIPE, text=True).stdout.strip()

    def save(self, output):
        table = "ta_capture_" + uuid.uuid4().hex
        self.query(f"CREATE TABLE {table} AS events")
        try:
            self.query(f"""INSERT INTO {table}
                SELECT * REPLACE(NULL AS remote_addr, NULL AS access_token_id, NULL AS user_email)
                FROM events WHERE {VOLUME}""")
            count = int(self.query(f"SELECT count() FROM {table}"))
            if not count:
                raise ValueError("No synthetic volume events. Run load-volume in the fixture source first.")
            self.query(f"BACKUP TABLE {table} AS {ARCHIVE_TABLE} TO File('{self.archive}')")
            run(*self.command, "cat", self.archive, stdout=output)
            return count
        finally:
            self.query(f"DROP TABLE {table} SYNC")

    def restore(self, source, digest):
        destination = PREFIX + digest
        existing = self.query(f"SELECT name FROM system.tables WHERE database = currentDatabase() "
                              f"AND startsWith(name, '{PREFIX}')")
        if existing and existing != destination:
            raise ValueError("This stand uses a different snapshot. Select a fresh stand.")
        if not existing:
            if int(self.query(f"SELECT count() FROM events WHERE {VOLUME}")):
                raise ValueError("This stand already contains volume events. Select a fresh stand.")
            run(*self.command, "sh", "-c", 'cat > "$1"', "upload", self.archive, stdin=source)
            staging = "ta_staging_" + uuid.uuid4().hex
            try:
                self.query(f"RESTORE TABLE {ARCHIVE_TABLE} AS {staging} FROM File('{self.archive}')")
                self.query(f"RENAME TABLE {staging} TO {destination}")
            finally:
                self.query(f"DROP TABLE IF EXISTS {staging} SYNC")
        # A part move removes that partition from the source atomically. An interrupted restore
        # resumes with the remaining partitions; an empty source marks an already restored stand.
        partitions = self.query(f"SELECT DISTINCT partition_id FROM system.parts WHERE active "
                                f"AND database = currentDatabase() AND table = '{destination}'")
        for partition in partitions.splitlines():
            if not re.fullmatch(r"[0-9]{6}", partition):
                raise ValueError(f"Unexpected events partition {partition!r}")
            self.query(f"ALTER TABLE {destination} MOVE PARTITION ID '{partition}' TO TABLE events")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["save", "restore", "remove"])
    parser.add_argument("name")
    args = parser.parse_args()
    if not re.fullmatch(r"[a-z0-9][a-z0-9_-]{0,62}", args.name):
        parser.error("Use a snapshot name of 1–63 lowercase letters, digits, underscores or hyphens.")
    cache = Path(os.environ["TA_CACHE_DIR"]) / "snapshots"
    cache.mkdir(parents=True, mode=0o700, exist_ok=True)
    file = cache / f"{args.name}.zip"
    with (cache / ".lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        if args.action == "remove":
            file.unlink()
            return
        client = ClickHouse()
        run(*client.command, "mkdir", "-p", client.directory)
        try:
            if args.action == "save":
                with tempfile.NamedTemporaryFile(dir=cache, delete=False) as out:
                    tmp = Path(out.name)
                    try:
                        rows = client.save(out)
                        out.flush()
                        os.fsync(out.fileno())
                        tmp.replace(file)
                        print(f"Saved {rows} volume events to {file}")
                    finally:
                        tmp.unlink(missing_ok=True)
            else:
                with file.open("rb") as source:
                    digest = hashlib.file_digest(source, "sha256").hexdigest()
                    source.seek(0)
                    client.restore(source, digest)
                    print(f"Snapshot {args.name} is ready in this stand ({digest[:12]})")
        finally:
            run(*client.command, "rm", "-rf", client.directory)


if __name__ == "__main__":
    main()
