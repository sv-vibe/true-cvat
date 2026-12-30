// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';
import Text from 'antd/lib/typography/Text';

import { formatCount } from '../format';
import { plural } from '../plural';
import { t, useLanguage } from '../language';

interface Props {
    // active annotators and their projects within the scope and both filters
    annotators: number;
    projects: number;
    // with an annotator selected: how many annotators the annotator chart lists in all
    of?: number | null;
    projectSelected: boolean;
}

// Headline figure: how many annotators were active in the scope and across how many projects.
function AnnotatorsCard({
    annotators, projects, of = null, projectSelected,
}: Props): JSX.Element {
    useLanguage(); // memoized: draws itself again in another language
    const n = formatCount(projects);
    let hint = plural(projects, ['в {0}\u00a0проекте', 'в {0}\u00a0проектах', 'в {0}\u00a0проектах'], n);
    if (projectSelected) hint = t('работали в выбранном проекте');
    return (
        <section className='cvat-team-analytics-card cvat-team-analytics-annotators cvat-team-analytics-headline'>
            <Text type='secondary' className='cvat-team-analytics-headline-label'>{t('Активные аннотаторы')}</Text>
            <div className='cvat-team-analytics-headline-value'>
                {of === null ? formatCount(annotators) : t('{0} из {1}', formatCount(annotators), formatCount(of))}
            </div>
            <Text type='secondary' className='cvat-team-analytics-headline-note'>{hint}</Text>
        </section>
    );
}

export default React.memo(AnnotatorsCard);
