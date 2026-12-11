# Ship a matched Kubernetes build and chart set

BUILD-1 supplies a Debian 12 server image built from public bases, a compiled UI image and separately installable CVAT and Nuclio charts. The server and workers share the fork server image so that policy, schema and analytics code at runtime match the checked-out tree. Public build arguments, vendored dependency archives and stable chart values let downstream operators mirror inputs and install the same release inside a closed network.

The historical policy-only image in ADR 0004 could distribute rule changes but could not supply the Team Analytics worker. The full source build follows the upstream Dockerfile and checks its checksum. Upstream Compose omits the dedicated worker.

Implementation references include [server build and gates](../../build-server.sh), [UI build](../../build-ui.sh), [CVAT chart](../../helm-chart), [Nuclio chart](../../helm-chart-nuclio).

Verification references include [bundle inspection](../../verify/policy_bundle.sh), [chart contracts](../../docs/charts/cvat.md), [closed-network procedure](../../docs/scenarios/closed-network-install.md).
