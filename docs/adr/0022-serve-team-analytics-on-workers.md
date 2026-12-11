# Serve Team Analytics using cached worker answers

TA-1 runs inside the existing CVAT backend so that OPA checks the request before a result leaves the server. With analytics enabled, Redis holds scoped, generation-tagged answers and a dedicated worker computes cache misses and refreshes hourly ClickHouse totals. A pending answer can return HTTP 429 with Retry-After, and unprocessed periods withhold figures so consumers can distinguish missing work from a measured zero.

Earlier ADRs 0001 and 0006 considered a separate service, direct Grafana queries and request-process SQL. The worker preserves CVAT's access boundary and limits contention with annotation requests. Session gap and idle pause affect stored hourly totals, so a change to historical figures entails recomputation.

Implementation references include [routes](../../cvat/apps/team_analytics/urls.py), [cache and retries](../../cvat/apps/team_analytics/reads.py), [worker](../../cvat/apps/team_analytics/jobs.py), [coverage](../../cvat/apps/team_analytics/core/withheld.py), [effective settings](../../cvat/apps/team_analytics/technical_accounts.py).

Verification references include [worker and API isolation](../../verify/team-analytics-backend/tests/test_isolation.py), [history and cache tests](../../verify/team-analytics-backend/tests), [API contract](../../docs/users/reference/team-analytics-api.md).
