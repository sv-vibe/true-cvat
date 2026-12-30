// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';

import {
    LANGUAGES, Language, setLanguage, t,
} from './language';

// The languages of the page, each under its code and named in itself for hover and screen readers.
export default function LanguageSwitch({ language }: { language: Language }): JSX.Element {
    return (
        <div
            role='group'
            aria-label={t('Язык страницы')}
            className='cvat-team-analytics-shapes cvat-team-analytics-languages'
        >
            {LANGUAGES.map(({ key, label, name }) => (
                <button
                    key={key}
                    type='button'
                    className='cvat-team-analytics-shape'
                    lang={key}
                    aria-label={name}
                    title={name}
                    aria-pressed={key === language}
                    onClick={() => setLanguage(key)}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
