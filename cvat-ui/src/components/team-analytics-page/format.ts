// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

// Numbers, durations and dates as the page shows them, in the page's own language (language.ts) whatever language
// the browser is set to; month names are in dates.ts rather than asked from the browser.

import { Forms, plural } from './plural';
import { DATES } from './dates';
import { getLanguage, t } from './language';

const HOUR_MS = 3600000;
const LOCALES = { ru: 'ru-RU', en: 'en-US', lv: 'lv-LV' };

// A non-breaking space: between the groups of a number, and between a number and what it counts,
// so that neither is split over two lines.
export const NBSP = '\u00a0';

// A number in the page's language: 1 234 567,5 in Russian and Latvian (groups split by a non-breaking space),
// 1,234,567.5 in English. `decimals` fixes how many decimals are shown; without it the number is shown as it
// is, with three at most.
export function formatNumber(value: number, decimals?: number): string {
    const options = decimals === undefined ? undefined : {
        minimumFractionDigits: decimals, maximumFractionDigits: decimals,
    };
    // whichever space the browser groups with (it changed between versions), the page shows one
    return value.toLocaleString(LOCALES[getLanguage()], options).replace(/\s/g, NBSP);
}

// A count with the word it counts: '5 проектов' from 5 and ['проект', 'проекта', 'проектов'].
export function counted(count: number, forms: Forms): string {
    return `${formatNumber(Math.round(count))}${NBSP}${plural(count, forms)}`;
}

// Hours as the page shows them: one decimal, whole hours from 1 000 ч on.
export function formatHours(ms: number): string {
    const hours = ms / HOUR_MS;
    return t('{0}\u00a0ч', hours >= 1000 ? formatNumber(Math.round(hours)) : formatNumber(hours, 1));
}

// A length of time: seconds under a minute, minutes under an hour, then hours.
export function formatDuration(ms: number): string {
    if (ms < 60000) {
        return t('{0}\u00a0с', Math.round(ms / 1000));
    }
    if (ms < HOUR_MS) {
        return t('{0}\u00a0мин', Math.round(ms / 60000));
    }
    return formatHours(ms);
}

export const MISSING = '—';

// Time per operation: seconds, one decimal under ten.
export function formatSeconds(ms: number | null): string {
    if (ms === null) return MISSING;
    const seconds = ms / 1000;
    return t('{0}\u00a0с', seconds < 10 ? formatNumber(seconds, 1) : formatNumber(Math.round(seconds)));
}

export function formatCount(value: number): string {
    return formatNumber(Math.round(value));
}

// A count shortened for a tile: 1,23 млн from a million, 123 тыс. from a hundred thousand.
export function shortCount(value: number): string {
    if (value >= 1e6) return t('{0}\u00a0млн', formatNumber(value / 1e6, 2));
    if (value >= 1e5) return t('{0}\u00a0тыс.', Math.round(value / 1000));
    return formatCount(value);
}

// A share of a whole, rounded to a percent.
export function formatShare(share: number | null): string {
    return share === null ? MISSING : `${Math.round(share * 100)}%`;
}

// A project as the page names it: Без проекта for id 0, its name when the project still exists, otherwise its
// identifier (e.g. a deleted project stays in past figures).
export function projectName(id: number, names: Record<number, string>): string {
    if (id === 0) return t('Без проекта');
    return names[id] ?? t('Проект #{0}', id);
}

// A task as the page names it: its name when the task still exists, otherwise its identifier.
export function taskName(id: number, names: Record<number, string>): string {
    return names[id] ?? t('Задача #{0}', id);
}

// The task's page in CVAT.
export function taskAddress(id: number): string {
    return `/tasks/${id}`;
}

// The exact value, for hover text.
export function exactHours(ms: number): string {
    return t('{0}\u00a0ч', formatNumber(ms / HOUR_MS, 2));
}

// 'YYYY-MM-DD' (a calendar day the service names) -> '7 нояб.', with the year '7 нояб. 2026'. Read from
// its parts, so the zone the browser runs in cannot move it.
export function dayLabel(day: string, withYear = false): string {
    const [year, month, date] = day.split('-').map(Number);
    const words = DATES[getLanguage()];
    return withYear ? words.dayOfYear(date, month - 1, year) : words.day(date, month - 1);
}

// Two days as a range, the year named once when both are in it: '7 нояб. – 13 нояб. 2026'.
export function rangeLabel(start: string, end: string): string {
    if (start === end) return dayLabel(start, true);
    const twoYears = start.slice(0, 4) !== end.slice(0, 4);
    const { yearFirst } = DATES[getLanguage()];
    return `${dayLabel(start, twoYears || yearFirst)} – ${dayLabel(end, twoYears || !yearFirst)}`;
}

// 'YYYY-MM-DD' -> '7 ноября 2026', the day written out in a sentence.
export function longDayLabel(day: string): string {
    const [year, month, date] = day.split('-').map(Number);
    return DATES[getLanguage()].longDay(date, month - 1, year);
}

// 'YYYY-MM' -> 'Ноябрь 2026', a month as a heading.
export function monthLabel(month: string): string {
    const [year, number] = month.split('-').map(Number);
    return DATES[getLanguage()].month(number - 1, year);
}

// 'YYYY-MM' or 'YYYY-MM-DD' -> 'нояб. 2026', a month on a chart's scale.
export function shortMonthLabel(month: string): string {
    const [year, number] = month.split('-').map(Number);
    return `${DATES[getLanguage()].monthsAlone[number - 1]} ${year}`;
}

// A calendar day in the editable date fields.
export function numericDay(day: string): string {
    return day.split('-').reverse().join('.');
}
