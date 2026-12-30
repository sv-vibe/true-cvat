// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

// Dates in the page's languages. A month is counted from 0. Russian needs four forms of a month's name: short and
// full, after a day number (7 мая) and standing alone (май 2026).

import { Language } from './language';

const NBSP = '\u00a0';

const RU_AFTER_DAY = ['янв.', 'февр.', 'мар.', 'апр.', 'мая', 'июн.', 'июл.', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'];
const RU_ALONE = ['янв.', 'февр.', 'март', 'апр.', 'май', 'июнь', 'июль', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'];
const RU_FULL_AFTER_DAY = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа',
    'сентября', 'октября', 'ноября', 'декабря'];
const RU_FULL = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь',
    'Октябрь', 'Ноябрь', 'Декабрь'];
const EN_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const EN_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September',
    'October', 'November', 'December'];
const LV_SHORT = ['janv.', 'febr.', 'marts', 'apr.', 'maijs', 'jūn.', 'jūl.', 'aug.', 'sept.', 'okt.', 'nov.', 'dec.'];
const LV_FULL = ['janvāris', 'februāris', 'marts', 'aprīlis', 'maijs', 'jūnijs', 'jūlijs', 'augusts', 'septembris',
    'oktobris', 'novembris', 'decembris'];

interface DateWords {
    day(date: number, month: number): string;
    dayOfYear(date: number, month: number, year: number): string;
    // the year stands before the day, so a range names it at its start
    yearFirst: boolean;
    longDay(date: number, month: number, year: number): string;
    month(month: number, year: number): string;
    monthsAlone: string[];
}

export const DATES: Record<Language, DateWords> = {
    ru: {
        day: (date, month) => `${date}${NBSP}${RU_AFTER_DAY[month]}`,
        dayOfYear: (date, month, year) => `${date}${NBSP}${RU_AFTER_DAY[month]} ${year}`,
        yearFirst: false,
        longDay: (date, month, year) => `${date}${NBSP}${RU_FULL_AFTER_DAY[month]} ${year}`,
        month: (month, year) => `${RU_FULL[month]} ${year}`,
        monthsAlone: RU_ALONE,
    },
    en: {
        day: (date, month) => `${date}${NBSP}${EN_SHORT[month]}`,
        dayOfYear: (date, month, year) => `${date}${NBSP}${EN_SHORT[month]} ${year}`,
        yearFirst: false,
        longDay: (date, month, year) => `${date}${NBSP}${EN_FULL[month]} ${year}`,
        month: (month, year) => `${EN_FULL[month]} ${year}`,
        monthsAlone: EN_SHORT,
    },
    lv: {
        day: (date, month) => `${date}.${NBSP}${LV_SHORT[month]}`,
        dayOfYear: (date, month, year) => `${year}. gada ${date}.${NBSP}${LV_SHORT[month]}`,
        yearFirst: true,
        longDay: (date, month, year) => `${year}. gada ${date}.${NBSP}${LV_FULL[month]}`,
        month: (month, year) => `${year}. gada ${LV_FULL[month]}`,
        monthsAlone: LV_SHORT,
    },
};
