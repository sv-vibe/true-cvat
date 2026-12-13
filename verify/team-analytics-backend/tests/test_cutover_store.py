"""Cutover searches must recheck the lease before writing and read back the earliest hour."""

import unittest
from datetime import UTC, datetime, timedelta
from unittest.mock import Mock

from cvat.apps.team_analytics.core.cutover_store import find_cutover, look_for_cutover
from cvat.apps.team_analytics.core.refresh import LeaseLost
from cvat.apps.team_analytics.core.sql import Limit


class CutoverStoreTest(unittest.TestCase):
    def test_long_range_search_checks_lease_before_writing(self):
        sql = Mock()
        sql.rows.return_value = []
        with self.assertRaises(LeaseLost):
            look_for_cutover(sql, datetime.now(UTC), Limit(1), Mock(side_effect=LeaseLost))
        sql.statements.assert_not_called()

    def test_refresh_reads_earliest_hour_after_the_guarded_write(self):
        tagged = datetime(2026, 12, 1, 21)
        earlier = tagged - timedelta(hours=4)
        sql = Mock()
        sql.rows.side_effect = [[{"tagged_hour": tagged}], [{"cutover": earlier}]]
        check = Mock()
        self.assertEqual(find_cutover(sql, check), earlier.replace(tzinfo=UTC))
        check.assert_called_once_with()
        sql.statements.assert_called_once_with(
            "control/cutover_find.sql", {"until": "2026-12-01 22:00:00.000"}, limit=None
        )
