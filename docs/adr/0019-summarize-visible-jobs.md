# Summarize visible jobs once per task-list fetch

The task-list progress bar needs counts by both stage and state, including work hidden from the viewer. UI-1 and UI-2 aggregate the visible jobs for the fetched tasks with one filtered lookup and account for the difference against each task's total in a separate segment. A late response cannot replace a newer summary, and a failed lookup leaves the upstream progress widget available.

Implementation references include [fetch](../../cvat-ui/src/actions/tasks-actions.ts), [summary](../../cvat-ui/src/utils/task-jobs-summary.ts), [display](../../cvat-ui/src/components/tasks-page/task-jobs-progress.tsx).

Verification references include [progress suite](../../verify/task_progress.cjs), [visible behavior](../../docs/users/features/task-progress.md).
