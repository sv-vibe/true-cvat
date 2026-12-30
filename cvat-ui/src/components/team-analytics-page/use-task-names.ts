// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import { TaskNames } from './service';
import { lookupTaskNames } from './task-names';
import useNames from './use-names';

const NONE: TaskNames = {};

export default function useTaskNames(ids: number[]): TaskNames {
    return useNames(ids, NONE, (wanted) => lookupTaskNames(wanted));
}
