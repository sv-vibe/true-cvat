# Give every counted second of working time to one activity

Team Analytics showed four operations and took the rest of working time as Other. On real use Other could reach half of the total, because it held frame viewing, zooming, work on shapes the page did not show, the search before a button click, frame runs taken for idle pauses, and all the time of an operation with a pause in it.

The refresh now cuts each person's events with the rule the CVAT server uses for working time and gives every part to the activity whose action ends it. Viewing and other edits are activities of their own, with time only. Events that are no action, such as button clicks and activity markers, pass their time on to the next action, so average times are longer than before. Operations with an idle pause keep the time around it in their total and stay out of the average. Working time remains the only total and equals the Grafana figure; Other is what the two calculations count differently and the time after which no action followed.

The figures come from stock events, so past days are computed again: each stored day carries the number of the counting rules it was computed with. Renaming Other, or replacing the server's working time with a total of our own, was rejected: the first explains nothing, and the second would disagree with Grafana.

Implementation references include [the calculation](../../cvat/apps/team_analytics/sql/refresh/operations.sql), [the stored rows](../../cvat/apps/team_analytics/sql/schema/030_operations_hourly.sql), [the recalculation](../../cvat/apps/team_analytics/core/history.py).

Verification references include [the activity tests](../../verify/team-analytics-backend/tests/test_activities.py), [figure definitions](../../docs/users/features/team-analytics-figures.md).
