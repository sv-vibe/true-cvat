// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import { useEffect, useState } from 'react';

import { lookupProjectNames } from './project-names';
import { ProjectNames } from './service';

// Keep names local to the section. Reordering the same projects must not restart a pending lookup.
export default function useProjectNames(ids: number[], projectNames: ProjectNames): ProjectNames {
    const [names, setNames] = useState<ProjectNames>({});
    const known = { ...projectNames, ...names };
    const wanted = [...new Set(ids)].filter((id) => id > 0 && !(id in known)).sort((a, b) => a - b);
    const wantedKey = wanted.join(',');
    useEffect(() => {
        if (wanted.length === 0) return undefined;
        let current = true;
        lookupProjectNames(wanted).then((found) => {
            if (current) setNames((shown) => ({ ...shown, ...found }));
        }).catch(() => { /* shown by identifier */ });
        return () => { current = false; };
    }, [wantedKey]);
    return known;
}
