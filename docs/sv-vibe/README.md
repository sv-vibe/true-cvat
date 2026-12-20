# true-cvat

**English** · [Русский](./README.ru.md) · [Latviešu](./README.lv.md)

## First installation

Check the cluster and registry requirements before building. Run these commands from the fork root. Replace the example registry with yours.

```bash
tag="v2.82.0-fork-$(git rev-parse --short=8 HEAD)"
IMAGE="registry.example.com/cvat/server:$tag" ./build-server.sh
IMAGE="registry.example.com/cvat/ui:$tag" ./build-ui.sh
```

Push both images to the registry. Configure the chart with both references, replace the default credentials and check storage before installing. Follow the ordered [installation guide](../scenarios/closed-network-install.md).

## Access

Only administrators can create organizations. Select your organization before opening a job. Members with a global role of worker or above can manage all issues and comments in that organization, even on jobs assigned to others.

## Team Analytics

Sign in as an administrator and open Team Analytics in the header to view working time and operations. If the link is missing or the page shows «Страница Team Analytics недоступна», check the following.

- `403` — check administrator permissions.
- `404` — check the chart setting `analytics.enabled: true`.
- Missing totals? Check the Team Analytics worker and ClickHouse events.

[Access](../access.md) · [Team Analytics (EN)](../team-analytics.md) · [Troubleshooting](../troubleshooting.md)
