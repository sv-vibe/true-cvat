# Keep the Russian Team Analytics interface within its page

The page is no longer in Russian only: [ADR 0028](0028-offer-team-analytics-in-three-languages.md) adds English and Latvian.

The administrator page owns its Russian labels, number and date formatting, plural forms and settings dialog. It keeps stable URL and service parameters and uses the existing access flags to present Team Analytics separately from the Grafana link. A page-local implementation serves the intended readers without requiring an application-wide language setting or another vendored dependency.

With analytics enabled, the CVAT header shows the Team Analytics link to the admin group and the Grafana link to users with the upstream analytics permission. Direct Grafana access also depends on the deployment configuration. [Access and chart defaults](../access.md).

Implementation references include [page and sections](../../cvat-ui/src/components/team-analytics-page), [formatting](../../cvat-ui/src/components/team-analytics-page/format.ts), [header links](../../cvat-ui/src/components/header/header.tsx).

Verification references include [Russian rendering](../../verify/team-analytics-page/russian.test.cjs), [header access](../../verify/team-analytics-page/header-link.test.cjs), [page states](../../verify/team-analytics-page).
