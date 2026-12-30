// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';

import { Rest, TaskWorkingTime } from '../service';
import { SplitScope } from '../operations';
import { taskAddress, taskName } from '../format';
import useTaskNames from '../use-task-names';
import WorkingTimeBreakdown from './working-time-breakdown';
import { Term } from '../definitions';
import { t, useLanguage } from '../language';

interface Props {
    rows: TaskWorkingTime[];
    rest?: Rest;
    // the rows' legacy flag and the shapes they cover: what decides the parts of the split
    legacy?: boolean;
    shapes?: SplitScope['shapes'];
    // the selected period as the page names it
    periodLabel?: string;
    // the selected annotator's name; null: the tasks of every annotator
    annotator?: string | null;
    onFullView?: () => void;
}

// The tasks worked on in the period: the largest rows (within both filters) and the rest as one line. With an
// annotator selected these are that annotator's tasks and hours. A row opens its task.
function WorkingTimeByTaskCard({
    rows, rest, legacy = false, shapes, periodLabel = t('За 7 дней'), annotator = null, onFullView,
}: Props): JSX.Element {
    useLanguage(); // memoized: draws itself again in another language
    const names = useTaskNames(rows.map((row) => row.task_id));
    return (
        <WorkingTimeBreakdown
            kind='task'
            title={<><Term name='working_time'>{t('Рабочее время')}</Term>{' '}{t('по задачам')}</>}
            subtitle={`${periodLabel} · ${annotator ?? t('Все аннотаторы')}`}
            rows={rows.map((row) => ({
                id: row.task_id,
                name: taskName(row.task_id, names),
                working_time_ms: row.working_time_ms,
                operations: row.operations,
            }))}
            rest={rest}
            scope={{ legacy, shapes }}
            addressOf={taskAddress}
            onFullView={onFullView}
        />
    );
}

export default React.memo(WorkingTimeByTaskCard);
