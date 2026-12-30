// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import dayjs from 'dayjs';
import { Address, shiftMonth, validRange } from './address';
import { HistoryStatus } from './service';
import { monthAvailable, periodAvailable } from './history';
import { t } from './language';

export interface Selection {
    period: Address['period'];
    start: string;
    end: string;
}

export function rangeAvailable(history: HistoryStatus | null | undefined, start: string): boolean {
    return !history || history.complete || (!!history.ready_from_day && history.ready_from_day <= start);
}

export function available(selection: Selection, history?: HistoryStatus | null): boolean {
    const { period, start, end } = selection;
    if (period === 'custom') return validRange(start, end) && rangeAvailable(history, start);
    if (period === 'month') return start >= '1970-01-01' && monthAvailable(history, start.slice(0, 7));
    return periodAvailable(history, period);
}

export function changeFor({ period, start, end }: Selection): Partial<Address> {
    if (period === 'custom') {
        return {
            period, month: null, start, end,
        };
    }
    return {
        period, month: period === 'month' ? start.slice(0, 7) : null, start: undefined, end: undefined,
    };
}

export function shiftDay(day: string, delta: number): string {
    return dayjs(day).add(delta, 'day').format('YYYY-MM-DD');
}

export function lengthOf({ start, end }: Selection): number {
    return dayjs(end).diff(dayjs(start), 'day') + 1;
}

export function monthSelection(month: string, today: string): Selection {
    const start = `${month}-01`;
    const end = month === today.slice(0, 7) ? today : dayjs(start).endOf('month').format('YYYY-MM-DD');
    return { period: 'month', start, end };
}

export function step(selection: Selection, delta: number, today: string): Selection {
    const { period, start, end } = selection;
    if (period === 'month') return monthSelection(shiftMonth(start.slice(0, 7), delta), today);
    const days = delta * lengthOf(selection);
    return { period: 'custom', start: shiftDay(start, days), end: shiftDay(end, days) };
}

export function presets(today: string): [string, Selection][] {
    const recent = (days: number, period: Selection['period'] = 'custom'): Selection => ({
        period, start: shiftDay(today, 1 - days), end: today,
    });
    const yesterday = shiftDay(today, -1);
    const month = today.slice(0, 7);
    return [
        [t('Сегодня'), recent(1)],
        [t('Вчера'), { period: 'custom', start: yesterday, end: yesterday }],
        [t('Последние 7 дней'), recent(7, 'week')],
        [t('Последние 14 дней'), recent(14, 'two_weeks')],
        [t('Последние 30 дней'), recent(30)],
        [t('Этот месяц'), monthSelection(month, today)],
        [t('Прошлый месяц'), monthSelection(shiftMonth(month, -1), today)],
        [t('За 12 месяцев'), {
            period: 'year', start: dayjs(today).subtract(1, 'year').add(1, 'day').format('YYYY-MM-DD'), end: today,
        }],
    ];
}
