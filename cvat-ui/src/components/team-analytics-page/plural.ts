// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

// A word next to a number takes one of three forms in Russian: 1 проект, 2 проекта, 5 проектов (and 21 проект,
// 22 проекта, 11 проектов). English and Latvian take one of two: 1 project, 5 projects; 1 projekts and 21 projekts,
// 5 projekti and 11 projekti.

import { fill, getLanguage, translatedForms } from './language';

const RULES = {
    ru: new Intl.PluralRules('ru'), en: new Intl.PluralRules('en'), lv: new Intl.PluralRules('lv'),
};

// The forms for 1, for 2 to 4 and for 5 and more, in that order. A form may be a whole phrase:
// a verb or an adjective that agrees with the count belongs in it.
export type Forms = readonly [one: string, few: string, many: string];

function formOf(count: number, forms: Forms): string {
    const translated = translatedForms(forms[0]);
    const rule = RULES[translated ? getLanguage() : 'ru'].select(Math.abs(count));
    if (translated) return rule === 'one' ? translated[0] : translated[1];
    if (rule === 'one') return forms[0];
    if (rule === 'few') return forms[1];
    return forms[2];
}

// The form of `forms`, in the page's language, that goes with the whole number `count`; {0}, {1}, ... in it are
// replaced by `values`. The Russian form for 1 is the key of the translation.
export function plural(count: number, forms: Forms, ...values: (string | number)[]): string {
    return fill(formOf(count, forms), values);
}
