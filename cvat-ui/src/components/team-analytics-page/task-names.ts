// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

// Task names for the page, asked of the fork's API (GET team-analytics/task-names) as the project names are
// (project-names.ts). Tests replace this module or the request function.

import { lookupNames } from './project-names';
import {
    RequestService, TaskNames, requestService, requestTaskNames,
} from './service';

export function lookupTaskNames(ids: number[], request: RequestService = requestService): Promise<TaskNames> {
    return lookupNames(ids, (chunk) => requestTaskNames(chunk, request));
}
