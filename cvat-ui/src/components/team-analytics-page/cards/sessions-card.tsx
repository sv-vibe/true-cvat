// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';
import Text from 'antd/lib/typography/Text';

import { SessionFigures } from '../service';
import { Term } from '../definitions';
import { exactHours, formatCount, formatDuration } from '../format';
import { t, useLanguage } from '../language';

interface Props {
    figures: SessionFigures;
}

// Headline figure for the scope: the number of sessions and their average length.
function SessionsCard({ figures }: Props): JSX.Element {
    useLanguage(); // memoized: draws itself again in another language
    return (
        <section className='cvat-team-analytics-card cvat-team-analytics-sessions cvat-team-analytics-headline'>
            <Text type='secondary' className='cvat-team-analytics-headline-label'>
                <Term name='session'>{t('Сессии')}</Term>
            </Text>
            {/* the hover text sits on the value, not the card, so that it never covers the Session definition */}
            <div
                className='cvat-team-analytics-headline-value'
                title={t('Непрерывные интервалы работы · {0} всего', exactHours(figures.total_ms))}
            >
                {formatCount(figures.sessions)}
            </div>
            <Text type='secondary' className='cvat-team-analytics-headline-note'>
                {figures.sessions > 0 ? t('в среднем {0}', formatDuration(figures.average_ms)) : t('в этом периоде сессий нет')}
            </Text>
        </section>
    );
}

export default React.memo(SessionsCard);
