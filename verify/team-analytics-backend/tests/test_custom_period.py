"""Viewer-local date boundaries and cache isolation without Redis or ClickHouse."""

import unittest
from datetime import UTC, datetime, timedelta

from cvat.apps.team_analytics import reads
from cvat.apps.team_analytics.core.periods import BadRequest, period_span

NOW = datetime(2026, 11, 13, 15, 20, tzinfo=UTC)


class CustomPeriodTest(unittest.TestCase):
    def test_single_day_follows_dst(self):
        for day, hours in (("2026-03-29", 23), ("2026-10-25", 25)):
            with self.subTest(day=day):
                span = period_span(NOW, "custom", "Europe/Riga", start=day, end=day)
                self.assertEqual(span.end - span.start, timedelta(hours=hours))
                self.assertFalse(span.to_date)
                self.assertEqual(span.describe()["first_day"], day)
                self.assertEqual(span.describe()["last_day"], day)

    def test_today_is_local_and_ends_after_the_current_hour(self):
        span = period_span(NOW, "custom", "Asia/Tokyo", start="2026-11-14", end="2026-11-14")
        self.assertTrue(span.to_date)
        self.assertEqual(span.params(), {"from": "2026-11-13 15:00:00", "to": "2026-11-13 16:00:00"})

    def test_inclusive_length_controls_the_chart_step(self):
        for days, unit in ((90, "day"), (91, "week"), (366, "week")):
            with self.subTest(days=days):
                start = (NOW.date() - timedelta(days=days - 1)).isoformat()
                span = period_span(NOW, "custom", "UTC", start=start, end="2026-11-13")
                self.assertEqual(span.unit, unit)
                self.assertEqual(span.day_params()["weekly"], int(unit == "week"))

    def test_invalid_or_unbounded_dates(self):
        for start, end in (
            (None, "2026-01-01"), ("2026-01-01", None), ("2026-02-29", "2026-03-01"),
            ("20260101", "2026-01-01"), ("2026-W01-5", "2026-01-05"),
            ("1969-12-31", "1970-01-01"), ("2026-01-02", "2026-01-01"),
            ("2026-11-13", "2026-11-14"), ("2025-11-12", "2026-11-13"),
        ):
            with self.subTest(start=start, end=end), self.assertRaises(BadRequest):
                period_span(NOW, "custom", "UTC", start=start, end=end)

    def test_cache_keys_follow_both_dates_only_for_custom_periods(self):
        dates = {"period": "custom", "start": "2026-10-01", "end": "2026-10-30"}
        for endpoint in ("overview", "list", "details"):
            def key(query):
                cleaned = reads.clean_query(endpoint, query)
                return reads.request_key(endpoint, {"org_id": 7}, cleaned, "2026-11-13T15")

            self.assertNotEqual(key(dates), key(dict(dates, start="2026-10-02")))
            self.assertNotEqual(key(dates), key(dict(dates, end="2026-10-31")))
            self.assertEqual(key(dates), key(dict(dates, month="2026-10")))
            self.assertEqual(key({"period": "week"}), key(dict(dates, period="week")))
        for endpoint in ("status", "trends"):
            self.assertEqual(reads.clean_query(endpoint, dates), {})
