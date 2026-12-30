// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import { lookupProjectNames } from './project-names';
import { ProjectNames } from './service';
import useNames from './use-names';

export default function useProjectNames(ids: number[], projectNames: ProjectNames): ProjectNames {
    return useNames(ids, projectNames, (wanted) => lookupProjectNames(wanted));
}
