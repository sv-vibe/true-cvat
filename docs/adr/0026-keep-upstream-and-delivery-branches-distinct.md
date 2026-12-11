# Keep upstream, development and release histories distinct

The fork keeps the pristine upstream release on main, rebases a linear fork delta on develop and cuts the distributable tree without development-only material on release. Stage tags identify packaging iterations independently of upstream's package versions. This makes upstream drift reviewable and preserves the file and chart contracts consumed by downstream builds.

The earlier one-merge fork topology in ADR 0005 was replaced by the branch roles recorded in ADR 0009. A stage tag identifies the fork revision without changing the three-part version consumed by Helm and npm.

Implementation references include [vendored surface](../../docs/maintainers/architecture.md), [upstream upgrade](../../docs/maintainers/upstream-upgrade.md), [release cut](../../docs/maintainers/release.md).

Verification references include [stock Dockerfile drift guard](../../build-server.sh), [upgrade and rollback checks](../../docs/scenarios/upgrade-and-rollback.md).
