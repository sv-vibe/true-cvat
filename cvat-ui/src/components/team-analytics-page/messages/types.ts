// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

// The translations of one language, each under the Russian text it stands for.
export interface Messages {
    texts: Record<string, string>;
    forms: Record<string, readonly [one: string, other: string]>;
}
