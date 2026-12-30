// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

// Processed history: the progress bars while history is processed or computed again, which periods may be offered, the
// notice shown instead of a period's figures until all of it is processed, and the notice that stands
// in for trends until three complete weeks are ready. A status that is not known disables nothing.

import React from 'react';

import { HistoryStatus } from './service';
import { dayLabel, formatNumber } from './format';
import { plural } from './plural';
import { Section } from './section';
import { t } from './language';

export const NOT_PROCESSED = 'Ещё не обработано';

// Whether period `key` (a period of address.ts) is wholly processed.
export function periodAvailable(history: HistoryStatus | null | undefined, key: string): boolean {
    if (!history || history.complete) return true;
    return !!history.periods[key];
}

// Whether calendar month `month` (YYYY-MM) is wholly processed.
export function monthAvailable(history: HistoryStatus | null | undefined, month: string): boolean {
    if (!history || history.complete) return true;
    // YYYY-MM strings compare in calendar order
    return !!history.earliest_month && month >= history.earliest_month;
}

export function HistoryProgress({ history }: { history?: HistoryStatus | null }): JSX.Element | null {
    if (!history || history.complete) return null;
    const { days_ready: daysReady, days_total: daysTotal, ready_from_day: readyFromDay } = history;
    // A status without the day counts (an older server) shows the percentage alone.
    const counted = typeof daysReady === 'number' && typeof daysTotal === 'number';
    const percent = history.percent ?? 0;
    const ready = readyFromDay ? t('Готово с {0}', dayLabel(readyFromDay, true)) : t('Пока ничего не готово');
    let days = '';
    if (counted) {
        const of = t('{0} из {1}\u00a0', formatNumber(daysReady as number), formatNumber(daysTotal as number));
        days = plural(daysTotal as number, ['{0}дня', '{0}дней', '{0}дней'], of);
    }
    return (
        <div className='cvat-team-analytics-history'>
            <div className='cvat-team-analytics-history-head'>
                <span className='cvat-team-analytics-history-title'>{t('Обработка истории')}</span>
                {counted && <span>{`${ready} · ${days}`}</span>}
                <span className='cvat-team-analytics-history-percent'>{`${percent}%`}</span>
            </div>
            <div
                className='cvat-team-analytics-history-bar'
                role='progressbar'
                aria-label={t('Обработанная история')}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
            >
                <div className='cvat-team-analytics-history-fill' style={{ width: `${percent}%` }} />
            </div>
            <div className='cvat-team-analytics-history-note'>
                {t('Сначала обрабатываются последние дни. Более ранние даты становятся доступны по мере обработки; страница никогда не показывает период, обработанный лишь частично.')}
            </div>
        </div>
    );
}

// Shown while processed days are computed again after an upgrade changed the counting rules. Their figures stay on
// the page meanwhile, so the notice says that they are of two kinds.
export function RecalculationNotice({ history }: { history?: HistoryStatus | null }): JSX.Element | null {
    const recalculation = history?.recalculation;
    if (!recalculation) return null;
    const { percent, days_ready: daysReady, days_total: daysTotal } = recalculation;
    const of = t('{0} из {1}\u00a0', formatNumber(daysReady), formatNumber(daysTotal));
    return (
        <div className='cvat-team-analytics-history cvat-team-analytics-recalculation'>
            <div className='cvat-team-analytics-history-head'>
                <span className='cvat-team-analytics-history-title'>{t('История пересчитывается по новым правилам')}</span>
                <span>{plural(daysTotal, ['{0}дня', '{0}дней', '{0}дней'], of)}</span>
                <span className='cvat-team-analytics-history-percent'>{`${percent}%`}</span>
            </div>
            <div
                className='cvat-team-analytics-history-bar'
                role='progressbar'
                aria-label={t('Пересчитанная история')}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
            >
                <div className='cvat-team-analytics-history-fill' style={{ width: `${percent}%` }} />
            </div>
            <div className='cvat-team-analytics-history-note'>
                {t('Сначала пересчитываются последние дни. Остальные дни пока показаны по прежним правилам, поэтому доли и среднее время могут измениться, пока пересчёт не закончится.')}
            </div>
        </div>
    );
}

// Shown instead of the figures of a period that is not wholly processed.
export function NotProcessedNotice(): JSX.Element {
    return (
        <div className='cvat-team-analytics-not-processed' role='status'>
            <div className='cvat-team-analytics-notice-title'>{t('Этот период ещё не обработан')}</div>
            <div>
                {t('Показатели появятся, когда будет обработан каждый день периода, поэтому неполный итог не показывается. А пока выберите более короткий период.')}
            </div>
        </div>
    );
}

// by the number of complete weeks: 0, 1, 2
const WEEKS_READY = [
    'Для динамики нужно не менее трёх полных недель. Пока нет ни одной.',
    'Для динамики нужно не менее трёх полных недель. Пока готова одна.',
    'Для динамики нужно не менее трёх полных недель. Пока готовы две.',
];

// Whether trends are held back: history is known and has fewer than three complete weeks.
export function trendsHeldBack(history: HistoryStatus | null | undefined): boolean {
    return !!history && !history.trends_ready;
}

// Trends need three complete weeks of processed history; until then this notice stands in for them, as the
// overview's «Динамика» section (`bare`: the notice alone, as in a trend's full view). The trends card renders as
// `children` and appears once they are ready.
export function TrendsGate({ history, bare = false, children = null }: {
    history?: HistoryStatus | null;
    bare?: boolean;
    children?: React.ReactNode;
}): JSX.Element | null {
    if (!history || !trendsHeldBack(history)) return children ? <>{children}</> : null;
    const ready = t(WEEKS_READY[Math.min(history.complete_weeks, 2)]);
    const notice = (
        <div className='cvat-team-analytics-card cvat-team-analytics-trends-pending'>
            <div className='cvat-team-analytics-notice-title'>{t('Динамика появится по мере обработки истории')}</div>
            <div>{ready}</div>
        </div>
    );
    return bare ? notice : <Section id='trends'>{notice}</Section>;
}
