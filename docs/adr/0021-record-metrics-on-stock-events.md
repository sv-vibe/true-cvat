# Record Team Analytics measurements inside existing event types

An unknown client scope can cause CVAT to reject and retry an entire event batch. TA-1 adds fields to stock events and sends named debug records for class changes, model creation, object edits and input summaries. Guarded, fire-and-forget logging ties observations to jobs and keeps annotation responsive even when telemetry fails.

Earlier ADR 0002 rejected new client scopes because a single unknown scope rejects the batch. Event names on both sides and the treatment of legacy rows form a single compatibility contract.

Implementation references include [event vocabulary](../../cvat-ui/src/utils/team-analytics-logging/contract.ts), [collection](../../cvat-ui/src/utils/team-analytics-logging), [hourly totals](../../cvat/apps/team_analytics/sql/refresh).

Verification references include [logging scenarios](../../verify/team-analytics-logging), [counting tests](../../verify/team-analytics-backend/tests), [figure definitions](../../docs/users/features/team-analytics-figures.md).
