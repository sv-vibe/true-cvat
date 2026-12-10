# Extend upstream organization policies at two boundaries

IAM-1 grants same-organization members full access to organization issues and comments when their global role is worker or higher and carries the organization restriction into list filtering. IAM-2 raises the default minimum role for creating an organization to admin, leaving existing organizations intact and retaining the deployment override. Keeping the stock rules around these additions preserves upstream behavior for other principals and makes newly introduced scopes a point to check at upgrade.

Implementation references include [issue rules](../../cvat/apps/engine/rules/issues.rego), [comment rules](../../cvat/apps/engine/rules/comments.rego), [creation setting](../../cvat/settings/base.py).

Verification references include [patched and stock policy runner](../../verify/policy_test.sh), [list boundary cases](../../verify/opa_issues_test.rego), [live creation and access checks](../../docs/maintainers/test-stack.md).
