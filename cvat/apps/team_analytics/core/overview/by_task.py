"""Working time per task for the period: the largest rows and the rest as one line.

Rows carry task identifiers only; the page resolves names through the app's lookup (GET task-names). The rows are
the full view's (rows.py). A task is no filter of the page, so both filters apply: with an annotator selected these
are the tasks that annotator worked on. Each row and the rest carry their operation parts as the full view's rows
do, and `legacy` is the full view's flag for these rows.
"""

from __future__ import annotations

from ..request import Request
from ..rows import top

KEY = "by_task"
TOP = 8


def build(request: Request) -> dict:
    listed, rows, rest = top(request, "tasks", TOP)
    return {
        "legacy": listed["legacy"],
        "rows": [
            {
                "task_id": row["id"],
                "working_time_ms": row["working_time_ms"],
                "operations": row["operations"],
            }
            for row in rows
        ],
        "rest": rest,
    }
