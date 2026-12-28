"""Every counted second of working time belongs to one activity: the operations, other shapes, other edits and
viewing; Other is only what is left. The working time of these tests is computed by CVAT's own function
(cvat/apps/events/utils.py), so they compare the two calculations and not the calculation with itself."""

from __future__ import annotations

import ast
import datetime
from pathlib import Path

from tests.support import FakeUser, StackTestCase, at, clickhouse_client, working_time
from tests.test_operations import ALICE, ORG, OperationsCase, client, draw, seconds

T = "2026-11-13 10:00:00"
BOX = {"shape_type": "rectangle", "object_type": "shape", "rectangle_count": 1}
POLYGON = {"shape_type": "polygon", "object_type": "shape", "rectangle_count": 0}


def _server_working_time():
    """CVAT's compute_working_time_per_ids, taken from its source: importing the module needs Django set up."""
    import cvat.apps.events as events_app

    folder = Path(events_app.__path__[0])
    names: dict = {"datetime": datetime}
    for file, wanted in (("const.py", ("MAX_EVENT_DURATION", "COMPRESSED_EVENT_SCOPES")),
                         ("utils.py", ("get_end_timestamp", "compute_working_time_per_ids"))):
        body = [node for node in ast.parse((folder / file).read_text()).body
                if getattr(node, "name", None) in wanted
                or (isinstance(node, ast.Assign) and node.targets[0].id in wanted)]
        exec(compile(ast.Module(body, []), file, "exec"), names)  # noqa: S102 - CVAT's own source
    return names["compute_working_time_per_ids"]


def frames(start, seconds_long: float = 0, count: int = 1, **kwargs) -> dict:
    """change:frame as CVAT stores it: a run of steps is one event at its start, with its duration."""
    return client("change:frame", start, count=count, duration=int(seconds_long * 1000), **kwargs)


class ActivitiesCase(OperationsCase):
    def activities(self, events: list[dict], shapes: str = "all") -> dict[str, float]:
        """The seconds of every activity that has time, with the working time CVAT's server records for `events`."""
        totals = _server_working_time()({"previous_event": None, "events": events})
        rows = [working_time(figures["timestamp"], int(figures["value"].total_seconds() * 1000), user=ALICE, org=ORG,
                             job=job, task=task, project=project)
                for (job, task, project), figures in totals.items() if job]
        self.stack.add_events(events + rows)
        self.figures = self.operations(shapes=shapes)
        return {row["operation"]: row["time_ms"] / 1000 for row in self.figures["rows"] if row["time_ms"]}

    def assertAddsUp(self) -> None:
        self.assertEqual(sum(row["time_ms"] for row in self.figures["rows"]), self.figures["working_time_ms"])


class WhereTimeGoesTest(ActivitiesCase):
    def test_the_time_before_a_zoom_is_viewing(self):
        times = self.activities([client("load:job", seconds(T, 0)), draw(seconds(T, 5), **BOX),
                                 client("zoom:image", seconds(T, 25), count=1), draw(seconds(T, 30), **BOX)])
        self.assertEqual(times, {"creation": 10, "viewing": 20})
        self.assertAddsUp()

    def test_markers_pass_their_time_on_to_the_next_action(self):
        for scope in ("click:element", "user:activity", "save:job", "copy:object", "debug:info"):
            with self.subTest(scope=scope):
                self.setUp()
                times = self.activities([client("load:job", seconds(T, 0)), draw(seconds(T, 5), **BOX),
                                         client(scope, seconds(T, 35)), draw(seconds(T, 40), **BOX),
                                         client(scope, seconds(T, 50)), client("zoom:image", seconds(T, 53), count=1)])
                self.assertEqual(times, {"creation": 40, "viewing": 13})
                row = self.by_name(self.figures)["creation"]
                self.assertEqual((row["timed_objects"], row["average_ms"]), (2, 20_000))
                self.assertAddsUp()

    def test_a_run_of_frames_is_viewing_for_as_long_as_it_lasted(self):
        times = self.activities([client("load:job", seconds(T, 0)), draw(seconds(T, 5), **BOX),
                                 frames(seconds(T, 15), 120, count=300), draw(seconds(T, 145), **BOX)])
        # longer than the idle pause, yet the drawing after it is timed from its end
        self.assertEqual(times, {"creation": 15, "viewing": 130})
        self.assertEqual(self.by_name(self.figures)["creation"]["timed_objects"], 2)
        self.assertAddsUp()

    def test_an_event_inside_a_run_of_frames_ends_the_run(self):
        times = self.activities([client("load:job", seconds(T, 0)), frames(seconds(T, 10), 40),
                                 client("user:activity", seconds(T, 30)), draw(seconds(T, 60), **BOX)])
        self.assertEqual(times, {"viewing": 30, "creation": 30})
        self.assertAddsUp()

    def test_a_pause_inside_an_operation_takes_away_only_the_pause(self):
        times = self.activities([
            client("load:job", seconds(T, 0)), draw(seconds(T, 5), **BOX),
            client("zoom:image", seconds(T, 35), count=1), client("zoom:image", seconds(T, 145), count=1),
            draw(seconds(T, 205), 199, **BOX),
        ])
        self.assertEqual(times, {"creation": 95})
        row = self.by_name(self.figures)["creation"]
        # the interrupted drawing stays out of the average
        self.assertEqual((row["objects"], row["timed_objects"], row["timed_ms"], row["average_ms"]), (2, 1, 5_000, 5_000))
        self.assertAddsUp()

    def test_a_marker_after_a_pause_starts_the_count_afresh(self):
        times = self.activities([client("load:job", seconds(T, 0)), draw(seconds(T, 5), **BOX),
                                 client("load:job", seconds(T, 1000)), draw(seconds(T, 1007), **BOX)])
        self.assertEqual(times, {"creation": 12})
        self.assertEqual(self.by_name(self.figures)["creation"]["timed_objects"], 2)
        self.assertAddsUp()

    def test_merging_undoing_and_the_like_are_other_edits(self):
        scopes = ("merge:objects", "split:objects", "group:objects", "join:objects", "slice:object", "action:undo",
                  "action:redo", "run:annotations_action")
        times = self.activities([client("load:job", seconds(T, 0)),
                                 *[client(scope, seconds(T, 10 * n), count=1) for n, scope in enumerate(scopes, 1)]])
        self.assertEqual(times, {"other_edits": 80})
        row = self.by_name(self.figures)["other_edits"]
        self.assertEqual((row["objects"], row["average_ms"]), (0, None))
        self.assertAddsUp()

    def test_an_object_edit_record_is_an_other_edit_and_no_operation(self):
        times = self.activities([client("load:job", seconds(T, 0)), draw(seconds(T, 5), **BOX),
                                 client("debug:info", seconds(T, 17), count=3, obj_name="team_analytics:object_edit"),
                                 draw(seconds(T, 20), **BOX)])
        self.assertEqual(times, {"creation": 8, "other_edits": 12})
        self.assertEqual(self.by_name(self.figures)["other_edits"]["objects"], 0)
        self.assertAddsUp()

    def test_work_on_other_shapes_is_named_under_bounding_boxes_only(self):
        events = [client("load:job", seconds(T, 0)), draw(seconds(T, 5), **BOX), draw(seconds(T, 25), **POLYGON),
                  client("zoom:image", seconds(T, 32), count=1)]
        self.assertEqual(self.activities(events, "bounding_boxes"), {"creation": 5, "other_shapes": 20, "viewing": 7})
        self.assertAddsUp()
        everything = self.by_name(self.operations(shapes="all"))
        self.assertEqual((everything["creation"]["time_ms"], everything["other_shapes"]["time_ms"]), (25_000, 0))

    def test_leaving_a_job_gives_its_last_time_to_no_activity(self):
        times = self.activities([
            client("load:job", seconds(T, 0)), draw(seconds(T, 5), **BOX),
            client("click:element", seconds(T, 25), job=None, task=None, project=None),
            client("load:job", seconds(T, 30), job=2), client("zoom:image", seconds(T, 34), count=1, job=2),
        ])
        # the 20 s after the drawing are working time, but nothing says what was done; the 5 s outside a job are not
        self.assertEqual(times, {"creation": 5, "viewing": 4, "other": 20})
        self.assertAddsUp()

    def test_a_run_of_frames_at_the_moment_of_a_click_keeps_its_length(self):
        for obj_val in ("a", "b", "c", "d"):  # whatever order their contents would give the two events
            with self.subTest(obj_val=obj_val):
                self.setUp()
                times = self.activities([client("load:job", seconds(T, 0)),
                                         client("click:element", seconds(T, 10), location=obj_val),
                                         frames(seconds(T, 10), 150), draw(seconds(T, 165), **BOX)])
                self.assertEqual(times, {"viewing": 160, "creation": 5})
                self.assertAddsUp()

    def test_viewing_alone_does_not_begin_the_new_activity_logging(self):
        self.activities([client("load:job", seconds(T, 0)), client("zoom:image", seconds(T, 9), count=1)])
        self.assertTrue(self.figures["legacy"])


class WindowEdgeTest(ActivitiesCase):
    """An hour holds the same time whether a refresh window began before it or with it."""

    stack_options = {"refresh_window_hours": 2}

    def test_time_passed_on_by_markers_across_an_hour_does_not_depend_on_the_window(self):
        start = at("2026-11-13 10:20:00")
        looking = [client("user:activity", start + datetime.timedelta(minutes=n)) for n in range(1, 46)]
        self.stack.add_events([client("load:job", start), *looking,
                               client("zoom:image", at("2026-11-13 11:05:30"), count=1)])

        def viewing(now: str) -> int:
            self.stack.refresh(at(now))
            return clickhouse_client(self.stack.totals_db).query(
                "SELECT sum(time_ms) FROM operations_hourly WHERE operation = 'viewing' AND version ="
                " (SELECT max(version) FROM hour_versions WHERE hour = '2026-11-13 11:00:00')").result_rows[0][0]

        self.assertEqual(viewing("2026-11-13 11:20:00"), 45 * 60_000 + 30_000)  # window 10:00 .. 12:00
        self.assertEqual(viewing("2026-11-13 12:20:00"), 45 * 60_000 + 30_000)  # window 11:00 .. 13:00


class RowsTest(ActivitiesCase):
    def test_a_row_of_the_full_view_has_the_activities_of_the_overview(self):
        self.activities([client("load:job", seconds(T, 0)), draw(seconds(T, 5), **BOX), draw(seconds(T, 25), **POLYGON),
                         client("zoom:image", seconds(T, 32), count=1), client("action:undo", seconds(T, 40), count=1)])
        for shapes in ("all", "bounding_boxes"):
            overview = {row["operation"]: row["time_ms"] for row in self.operations(shapes=shapes)["rows"]}
            for by in ("annotators", "projects"):
                with self.subTest(shapes=shapes, by=by):
                    status, body = self.stack.get("/api/team-analytics/list", "lead", org="org7", by=by, shapes=shapes)
                    self.assertEqual(status, 200, body)
                    parts = body["rows"][0]["operations"]
                    self.assertEqual({name: part["time_ms"] for name, part in parts.items()}, overview)


class RecalculationTest(StackTestCase):
    """Days computed with older counting rules are computed again once, and keep their figures until then."""

    def setUp(self) -> None:
        super().setUp()
        self.stack.callers.add_user("lead", FakeUser(2, "lead", groups=["admin"], memberships={"org7": (ORG, "owner", True)}))
        day = "2026-11-08 10:00:00"
        self.stack.add_events([client("load:job", seconds(day, 0)), client("zoom:image", seconds(day, 30), count=1),
                               working_time(at(day), 30_000, user=ALICE, org=ORG)])
        self.stack.refresh()
        self.stack.settle()
        # what an earlier version left: tables without the new columns, and no viewing time
        database = clickhouse_client(self.stack.totals_db)
        database.command("ALTER TABLE history_days DROP COLUMN rules")
        database.command("ALTER TABLE operations_hourly DROP COLUMN timed_ms")
        database.command("ALTER TABLE operations_hourly DELETE WHERE operation = 'viewing'", settings={"mutations_sync": 1})
        self.stack.new_engine()

    def recalculation(self) -> dict | None:
        status, body = self.stack.get("/api/team-analytics/status", "lead", org="org7")
        self.assertEqual(status, 200, body)
        self.assertTrue(body["history"]["complete"])
        return body["history"]["recalculation"]

    def viewing_ms(self) -> int:
        status, body = self.stack.overview("lead", org="org7")
        self.assertEqual(status, 200, body)
        self.assertTrue(body["processed"])
        return next(row["time_ms"] for row in body["operations"]["rows"] if row["operation"] == "viewing")

    def test_stored_days_are_computed_again_newest_first_and_stay_readable(self):
        before = self.recalculation()
        self.assertEqual((before["percent"], before["days_ready"]), (0, 0))
        self.assertGreater(before["days_total"], 0)
        self.assertEqual(self.viewing_ms(), 0)

        self.stack.engine.step()
        self.assertGreater(self.recalculation()["days_ready"], 0)
        self.stack.settle()

        self.assertIsNone(self.recalculation())
        self.assertEqual(self.viewing_ms(), 30_000)

    def test_a_day_marked_by_the_daily_check_keeps_its_rules(self):
        self.stack.settle()
        self.stack.add_events([client("zoom:image", at("2026-11-08 10:00:40"), count=1)])
        self.stack.now += datetime.timedelta(days=1, minutes=1)
        self.stack.engine.refresher.leased(self.stack.engine.history.check)
        self.assertIsNone(self.recalculation())

    def test_a_day_whose_events_were_deleted_keeps_its_figures_and_waits_for_nothing(self):
        clickhouse_client(self.stack.events_db).command(
            "ALTER TABLE events DELETE WHERE timestamp < '2026-11-12 00:00:00'", settings={"mutations_sync": 1})
        self.stack.add_events([client("load:job", at("2026-11-12 10:00:00"))])
        self.stack.settle()
        self.assertIsNone(self.recalculation())
