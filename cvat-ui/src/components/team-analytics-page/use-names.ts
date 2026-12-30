// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import { useEffect, useState } from 'react';

type Names = Record<number, string>;

// The names of `ids` beside those already `given`, asked through `lookup`. Kept local to the section that shows them.
// Reordering the same ids must not restart a pending lookup.
export default function useNames(
    ids: number[], given: Names, lookup: (ids: number[]) => Promise<Names>,
): Names {
    const [names, setNames] = useState<Names>({});
    const known = { ...given, ...names };
    const wanted = [...new Set(ids)].filter((id) => id > 0 && !(id in known)).sort((a, b) => a - b);
    const wantedKey = wanted.join(',');
    useEffect(() => {
        if (wanted.length === 0) return undefined;
        let current = true;
        lookup(wanted).then((found) => {
            if (current) setNames((shown) => ({ ...shown, ...found }));
        }).catch(() => { /* shown by identifier */ });
        return () => { current = false; };
    }, [wantedKey]);
    return known;
}
