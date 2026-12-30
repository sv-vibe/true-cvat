// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';
import { ClockCircleOutlined, WarningOutlined } from '@ant-design/icons';

import { Status } from './service';
import { dayLabel } from './format';
import { plural } from './plural';
import { t } from './language';

type Refresh = NonNullable<Status['refresh']>;

function dayIn(moment: Date, timeZone: string): string {
    return moment.toLocaleDateString('en-CA', { timeZone });
}

// '17:40', or '12 нояб., 17:40' when it was not on the service's today, in the viewer's zone.
export function refreshTime(at: string, now: string, timeZone: string): string {
    const moment = new Date(at);
    const time = moment.toLocaleTimeString('en-GB', {
        hour: '2-digit', minute: '2-digit', hour12: false, timeZone,
    });
    const day = dayIn(moment, timeZone);
    if (day === dayIn(new Date(now), timeZone)) return time;
    return `${dayLabel(day)}, ${time}`;
}

// `status` as it stands `elapsedMs` after it was read: the service's clock moved on by that much,
// so the last refresh may have become too old. Used when a newer status cannot be read.
export function agedStatus(status: Status, elapsedMs: number): Status {
    const { refresh } = status;
    if (!refresh) return status;
    const now = new Date(Date.parse(refresh.now) + elapsedMs);
    const age = refresh.last_success_at ? now.getTime() - Date.parse(refresh.last_success_at) : Infinity;
    return {
        ...status,
        refresh: { ...refresh, now: now.toISOString(), stale: refresh.stale || age > refresh.stale_after_s * 1000 },
    };
}

interface Props {
    refresh: Refresh;
    timeZone: string;
}

// "Данные на" stamp for the page header, before the Settings button.
export function FreshnessStamp({ refresh, timeZone }: Props): JSX.Element {
    const minutes = Math.round(refresh.interval_s / 60);
    // «каждые 1 мин» is not Russian: one minute is said without the number
    const every = minutes === 1 ? t('обновление каждую минуту') : t('обновление каждые {0}\u00a0мин', minutes);
    return (
        <span className='cvat-team-analytics-freshness'>
            <ClockCircleOutlined />
            {refresh.last_success_at ?
                t('Данные на {0} · {1}', refreshTime(refresh.last_success_at, refresh.now, timeZone), every) :
                t('Ещё не обновлялось')}
        </span>
    );
}

// Shown under the filter row when the figures are too old (the service decides, by its own clock).
export function StaleWarning({ refresh, timeZone }: Props): JSX.Element | null {
    if (!refresh.stale) return null;
    const limit = Math.round(refresh.stale_after_s / 60);
    const stamp = refresh.last_success_at ?
        t('Последнее обновление показателей: {0}', refreshTime(refresh.last_success_at, refresh.now, timeZone)) : '';
    return (
        <div className='cvat-team-analytics-stale' role='alert'>
            <WarningOutlined />
            <span>
                {refresh.last_success_at ?
                    plural(limit, [
                        '{0}, более {1}\u00a0минуты назад. Недавняя работа может быть не учтена.',
                        '{0}, более {1}\u00a0минут назад. Недавняя работа может быть не учтена.',
                        '{0}, более {1}\u00a0минут назад. Недавняя работа может быть не учтена.',
                    ], stamp, limit) :
                    t('Показатели ещё не обновлялись. Недавняя работа может быть не учтена.')}
            </span>
        </div>
    );
}
