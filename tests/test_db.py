from pathlib import Path

from repopilot.config import Settings
from repopilot.db import connect, init_db


def test_init_db_enables_wal_and_creates_tables(tmp_path: Path) -> None:
    settings = Settings.from_repo_root(tmp_path)
    init_db(settings.db_path)

    with connect(settings.db_path) as conn:
        journal_mode = conn.execute("PRAGMA journal_mode;").fetchone()
        foreign_keys = conn.execute("PRAGMA foreign_keys;").fetchone()
        tables = {
            row[0]
            for row in conn.execute(
                "SELECT name FROM sqlite_master WHERE type='table';"
            ).fetchall()
        }

    assert journal_mode is not None and journal_mode[0].lower() == "wal"
    assert foreign_keys is not None and foreign_keys[0] == 1
    assert {"runs", "approvals"} <= tables
