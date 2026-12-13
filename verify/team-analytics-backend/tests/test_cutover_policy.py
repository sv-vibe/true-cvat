"""Half-open historical spans and search bounds require no database or Redis."""

import unittest
from datetime import UTC, datetime, timedelta, timezone

from cvat.apps.team_analytics.core.cutover import Legacy, search_until


class CutoverPolicyTest(unittest.TestCase):
    def test_endpoints_and_unknown_cutover(self):
        start = datetime(2026, 11, 1, tzinfo=UTC)
        middle = start + timedelta(hours=1)
        end = middle + timedelta(hours=1)
        for cutover, legacy, partly in (
            (None, True, False),
            (end, True, False),
            (middle, False, True),
            (start, False, False),
        ):
            with self.subTest(cutover=cutover):
                span = Legacy(cutover, start, end)
                self.assertEqual(span.params(), {"legacy_period": int(legacy)})
                self.assertEqual(span.describe(job_work=True)["partly_legacy"], partly)
                self.assertFalse(span.describe(job_work=False)["partly_legacy"])

    def test_search_bounds_are_utc_and_never_advance_past_a_stored_hour(self):
        local = datetime(2026, 12, 1, 0, 10, tzinfo=timezone(timedelta(hours=3)))
        next_hour = datetime(2026, 11, 30, 22, tzinfo=UTC)
        earlier = next_hour - timedelta(days=1)
        self.assertEqual(search_until(local, None), next_hour)
        self.assertEqual(search_until(local, earlier), earlier)
        self.assertEqual(search_until(local, next_hour + timedelta(days=2)), next_hour)
        self.assertEqual(search_until(datetime(2026, 11, 30, 21, 59), None), next_hour)
