# Offer 2D shortcut hints through a narrow client setting

UI-3 observes the existing 2D controls and bound keys to show an occasional, non-interactive Russian hint after repeated mouse use. The browser tracks frequency and hotkey use locally, falls back to upstream action names, and hides hints if the setting cannot be read. An administrator controls one instance-wide switch through Team Analytics, while every signed-in annotator can read just the switch through client-settings without obtaining administrative figures.

In the historical 0011 and 0012 decisions the owner chose Russian hints and centralized control. A per-user or deploy-time switch would give a different person control of when hints appear. The shared read returns the interface switch only. Its route disappears when analytics is off.

Implementation references include [host](../../cvat-ui/src/components/shortcut-hints/shortcut-hint-host.tsx), [timing and suppression](../../cvat-ui/src/utils/shortcut-hints/policy.ts), [persisted settings](../../cvat/apps/team_analytics/client_settings.py), [policy scopes](../../cvat/apps/team_analytics/rules/team_analytics.rego).

Verification references include [control, storage and timing cases](../../verify/shortcut-hints), [settings checks](../../verify/team-analytics-backend/tests/test_client_settings.py), [user behavior](../../docs/users/features/shortcut-hints.md).
