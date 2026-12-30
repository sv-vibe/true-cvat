// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';
import Text from 'antd/lib/typography/Text';

import { CreationMethods, OperationsFigures } from '../service';
import { formatCount, formatSeconds, shortCount } from '../format';
import { METHOD_NAMES } from '../creation-methods';
import { operationRow } from '../operations';
import { shapeWording } from '../shapes';
import { Term } from '../definitions';
import { t, useLanguage } from '../language';

interface Props {
    figures: OperationsFigures;
    methods?: CreationMethods;
}

// 'нарисовано 6,2 с · вставлено 1,5 с · распространено 0,8 с': each method and its time stay on one line (a part
// carries the dot before it), the line breaks only between the parts
function perMethod(methods: CreationMethods): JSX.Element[] {
    return methods.rows.map((row, index) => (
        <React.Fragment key={row.method}>
            {index ? ' ' : null}
            <span className='cvat-team-analytics-headline-note-part'>
                {`${index ? '· ' : ''}${t(METHOD_NAMES[row.method]).toLowerCase()} ${formatSeconds(row.average_ms)}`}
            </span>
        </React.Fragment>
    ));
}

// Headline figures for the scope: objects created and the average time to create one, with the
// average of each creation method beneath it when the response has them. Model objects are shown beside
// the objects created, never inside them.
function CreationHeadlineCards({ figures, methods }: Props): JSX.Element {
    useLanguage(); // memoized: draws itself again in another language
    const creation = operationRow(figures, 'creation');
    const objects = creation?.objects ?? 0;
    const wording = shapeWording(figures);
    return (
        <>
            <section
                className='cvat-team-analytics-card cvat-team-analytics-objects-created cvat-team-analytics-headline'
                title={t('Точное значение: {0}', formatCount(objects))}
            >
                <Text type='secondary' className='cvat-team-analytics-headline-label'>{wording.created}</Text>
                <div className='cvat-team-analytics-headline-value'>{shortCount(objects)}</div>
                <Text type='secondary' className='cvat-team-analytics-headline-note'>
                    {methods?.model ?
                        t('аннотаторами · плюс {0} моделью', shortCount(methods.model.objects)) : t('аннотаторами')}
                </Text>
            </section>
            <section className='cvat-team-analytics-card cvat-team-analytics-average-creation cvat-team-analytics-headline'>
                <Text type='secondary' className='cvat-team-analytics-headline-label'>
                    <Term name='time_per_operation'>{wording.averageShort}</Term>
                </Text>
                <div className='cvat-team-analytics-headline-value'>{formatSeconds(creation?.average_ms ?? null)}</div>
                <Text type='secondary' className='cvat-team-analytics-headline-note'>
                    {methods ? perMethod(methods) : t('на создание одного')}
                </Text>
            </section>
        </>
    );
}

export default React.memo(CreationHeadlineCards);
