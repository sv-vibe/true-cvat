// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';

import { ProjectNames, ProjectWorkingTime, Rest } from '../service';
import { SplitScope } from '../operations';
import { projectName } from '../format';
import WorkingTimeBreakdown from './working-time-breakdown';
import { Term } from '../definitions';
import { t, useLanguage } from '../language';

interface Props {
    rows: ProjectWorkingTime[];
    rest?: Rest;
    // the rows' legacy flag and the shapes they cover: what decides the parts of the split
    legacy?: boolean;
    shapes?: SplitScope['shapes'];
    names: ProjectNames;
    selected?: number | null;
    onPick?: (projectId: number) => void;
    // the selected period as the page names it
    periodLabel?: string;
    onFullView?: () => void;
}

// Working time per project: the largest rows (within the annotator filter) and the rest as one line.
function WorkingTimeByProjectCard({
    rows, rest, legacy = false, shapes, names, selected, onPick, periodLabel = t('За 7 дней'), onFullView,
}: Props): JSX.Element {
    useLanguage(); // memoized: draws itself again in another language
    return (
        <WorkingTimeBreakdown
            kind='project'
            title={<><Term name='working_time'>{t('Рабочее время')}</Term>{' '}{t('по проектам')}</>}
            subtitle={periodLabel}
            rows={rows.map((row) => ({
                id: row.project_id,
                name: projectName(row.project_id, names),
                working_time_ms: row.working_time_ms,
                operations: row.operations,
            }))}
            rest={rest}
            scope={{ legacy, shapes }}
            selected={selected}
            onPick={onPick}
            onFullView={onFullView}
        />
    );
}

export default React.memo(WorkingTimeByProjectCard);
