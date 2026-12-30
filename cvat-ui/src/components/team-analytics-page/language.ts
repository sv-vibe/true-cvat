// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

// The language of the page (ADR 0028): Russian, English or Latvian. The page's texts are written in Russian where
// they are used, and that Russian text is the key of its translation in messages/. The choice belongs to the
// browser: it is kept in localStorage and is no part of the page address, so a shared link opens in the reader's own.

import { useEffect, useState } from 'react';

import EN from './messages/en';
import LV from './messages/lv';

export type Language = 'en' | 'ru' | 'lv';

// in the order of the switch, each named in itself
export const LANGUAGES: readonly { key: Language; label: string; name: string }[] = [
    { key: 'en', label: 'EN', name: 'English' },
    { key: 'ru', label: 'RU', name: 'Русский' },
    { key: 'lv', label: 'LV', name: 'Latviešu' },
];
export const DEFAULT_LANGUAGE: Language = 'ru';
export const LANGUAGE_KEY = 'cvat-team-analytics-language';

const MESSAGES = { en: EN, lv: LV };

function stored(): Language {
    try {
        const kept = window.localStorage.getItem(LANGUAGE_KEY);
        return LANGUAGES.find(({ key }) => key === kept)?.key ?? DEFAULT_LANGUAGE;
    } catch {
        // no storage (blocked site data): the page's own language
        return DEFAULT_LANGUAGE;
    }
}

let current: Language = stored();
const listeners = new Set<(language: Language) => void>();

export function getLanguage(): Language {
    return current;
}

export function setLanguage(language: Language): void {
    current = language;
    try {
        window.localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
        // not kept: the choice lasts until the page is loaded again
    }
    listeners.forEach((listener) => listener(language));
}

// The current language; the component renders again when it changes.
export function useLanguage(): Language {
    const [language, setShown] = useState(current);
    useEffect(() => {
        listeners.add(setShown);
        return () => { listeners.delete(setShown); };
    }, []);
    return language;
}

// `text` with {0}, {1}, ... replaced by `values`.
export function fill(text: string, values: readonly (string | number)[]): string {
    return text.replace(/\{(\d+)\}/g, (_, index) => String(values[Number(index)]));
}

// A text of the page in the current language. A text without a translation stays Russian
// (verify/team-analytics-page/languages.test.cjs finds one).
export function t(russian: string, ...values: (string | number)[]): string {
    const text = current === 'ru' ? russian : MESSAGES[current].texts[russian] ?? russian;
    return fill(text, values);
}

// The translated forms of a word or phrase that goes with a count, by its Russian form for 1 (plural.ts).
export function translatedForms(one: string): readonly [one: string, other: string] | null {
    return current === 'ru' ? null : MESSAGES[current].forms[one] ?? null;
}
