// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';

import { AnnotatorWorkingTime, Rest } from '../service';
import { SplitScope } from '../operations';
import WorkingTimeBreakdown from './working-time-breakdown';
import { Term } from '../definitions';
import { t, useLanguage } from '../language';

interface Props {
    rows: AnnotatorWorkingTime[];
    rest?: Rest;
    // the rows' legacy flag and the shapes they cover: what decides the parts of the split
    legacy?: boolean;
    shapes?: SplitScope['shapes'];
    selected?: number | null;
    onPick?: (userId: number) => void;
    // the selected period as the page names it
    periodLabel?: string;
    onFullView?: () => void;
}

// Working time per annotator: the largest rows (within the project filter) and the rest as one line.
function WorkingTimeByAnnotatorCard({
    rows, rest, legacy = false, shapes, selected, onPick, periodLabel = t('За 7 дней'), onFullView,
}: Props): JSX.Element {
    useLanguage(); // memoized: draws itself again in another language
    return (
        <WorkingTimeBreakdown
            kind='annotator'
            title={<><Term name='working_time'>{t('Рабочее время')}</Term>{' '}{t('по аннотаторам')}</>}
            subtitle={periodLabel}
            rows={rows.map((row) => ({
                id: row.user_id,
                name: row.user_name,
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

export default React.memo(WorkingTimeByAnnotatorCard);
