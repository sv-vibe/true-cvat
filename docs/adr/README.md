# Feature decisions

Recorded from true-cvat on `develop` at [d84851e441b4](https://github.com/sv-vibe/true-cvat/tree/d84851e441b44752e26a3361b1192cdcd2926fb5), based on CVAT Community v2.82.0. The first six decisions cover the Community feature families in this source tree. The remaining records cover fork behavior. The [current verification plan](../plans/current.md) gives one acceptance scenario per decision.

| Decision | Implemented features |
| --- | --- |
| [0013 Scope collaborative work to organizations](0013-scope-work-to-organizations.md) | Account registration, authentication, password recovery, access tokens, organization membership, invitations, assignees and issue threads. |
| [0014 Use the job as the unit of annotation](0014-edit-annotations-in-jobs.md) | Projects, tasks, jobs, labels, attributes, guides and assets, assignments, filtering, 2D drawing and tracking, masks, skeletons, 3D cuboids, audio intervals, playback and editor workspaces. |
| [0015 Queue media processing and dataset transfers](0015-queue-media-and-dataset-transfers.md) | Media selection, uploads and resumable transfer, manifests, frame/chunk retrieval and caching, cloud storage, dataset import/export, backups and request history. |
| [0016 Compare or merge annotations at job boundaries](0016-compare-and-merge-job-annotations.md) | Manual review, ground truth, validation sets, quality settings and requirements, comparison reports, conflicts, consensus replicas and merge. |
| [0017 Expose annotation workflows through the API and model interfaces](0017-expose-client-and-model-interfaces.md) | REST and OpenAPI, browser API bindings, Python SDK and CLI, dataset access, PyTorch, automatic annotation and interactive model tools. |
| [0018 Deliver events independently of annotation storage](0018-separate-events-from-annotation-state.md) | Client/server events, audit export, optional Grafana analytics and access, webhook configuration, event filters, delivery history and redelivery. |
| [0019 Summarize visible jobs once per task-list fetch](0019-summarize-visible-jobs.md) | Task progress, stage/state segments, unavailable jobs, fallback and stale responses. |
| [0020 Extend upstream organization policies at two boundaries](0020-extend-organization-policies.md) | Organization creation, same-organization issue and comment operations, list filtering, role and sandbox boundaries. |
| [0021 Record Team Analytics measurements inside existing event types](0021-record-metrics-on-stock-events.md) | Operation and creation method attribution, class changes, input and hint counts, hotkeys, mouse zones, frame navigation, working time and sessions. |
| [0022 Serve Team Analytics using cached worker answers](0022-serve-team-analytics-on-workers.md) | Administrator overview, trends, detail and full lists, filters, status, historical coverage, recomputation and settings for technical accounts. |
| [0023 Keep the Russian Team Analytics interface within its page](0023-keep-team-analytics-localization-in-the-page.md) | Overview sections, lists, trends and details, settings, glossary wording, number and date formatting, analytics navigation. |
| [0024 Offer 2D shortcut hints through a narrow client setting](0024-offer-shortcut-hints-to-2d-annotators.md) | Control lookup, per-browser hint limits and silence, language fallback, input counting, administrator settings and signed-in settings read. |
| [0025 Ship a matched Kubernetes build and chart set](0025-ship-one-server-image-and-two-charts.md) | Kubernetes-only deployment, optional analytics worker and Nuclio, image packaging, policy bundle, offline transfer, shared data volumes, ingress, configuration, upgrade and rollback. |
| [0026 Keep upstream, development and release histories distinct](0026-keep-upstream-and-delivery-branches-distinct.md) | Fork tree ownership, upgrade/rebase, delivery boundaries, stage tags and downstream compatibility. |
| [0027 Give every counted second of working time to one activity](0027-give-every-counted-second-to-one-activity.md) | The split of working time, viewing, other edits, other shapes, Other, average times and the recalculation of past days. |
| [0028 Offer the Team Analytics page in English, Russian and Latvian](0028-offer-team-analytics-in-three-languages.md) | The language switch, the page's translations, dates, numbers and counted words by language. |

The [Community model matrix](../../site/content/en/docs/annotation/auto-annotation/ai-models.md) identifies deployment-specific support. The [application route registry](../../cvat/urls.py) and [engine resource routes](../../cvat/apps/engine/urls.py) identify the shipped server interfaces. The [upstream client feature guide](../../site/content/en/docs) also describes other CVAT editions. Per-user prompt preferences are implemented in the [growth resource](../../cvat/apps/growth/views.py) and exercised by the [growth API tests](../../tests/python/rest_api/test_growth.py).

Earlier numbers and fork specification IDs resolve through the [historical decision register](../maintainers/decisions.md).
