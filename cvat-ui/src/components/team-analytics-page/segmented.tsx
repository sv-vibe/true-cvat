// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';

export default function Segmented<T extends string>({
    className, label, options, value, onChange,
}: {
    className: string;
    label: string;
    options: { key: T; label: string }[];
    value: T;
    onChange?: (key: T) => void;
}): JSX.Element {
    return (
        <div role='group' aria-label={label} className={className}>
            {options.map((option) => (
                <button
                    key={option.key}
                    type='button'
                    aria-pressed={option.key === value}
                    onClick={() => (option.key !== value && onChange ? onChange(option.key) : undefined)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
}
