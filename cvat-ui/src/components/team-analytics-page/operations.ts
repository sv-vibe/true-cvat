// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import {
    ActivityName, OperationName, OperationRow, OperationsFigures, RowOperations,
} from './service';
import { formatHours } from './format';
import { t } from './language';

// Each activity has one name and one colour everywhere on the page.
export interface OperationLook {
    name: string;
    color: string;
    // text colour on top of `color`
    ink: string;
}

export const OPERATION_LOOKS: Record<ActivityName, OperationLook> = {
    creation: { name: 'Создание', color: '#2a78d6', ink: '#ffffff' },
    alignment: { name: 'Подгонка', color: '#eb6834', ink: '#ffffff' },
    class_change: { name: 'Смена класса', color: '#1baf7a', ink: '#ffffff' },
    deletion: { name: 'Удаление', color: '#eda100', ink: '#0b0b0b' },
    other_shapes: { name: 'Другие фигуры', color: '#4a3aa7', ink: '#ffffff' },
    other_edits: { name: 'Другие правки', color: '#e87ba4', ink: '#0b0b0b' },
    viewing: { name: 'Просмотр кадров', color: '#008300', ink: '#ffffff' },
    other: { name: 'Прочее', color: '#c9c8c2', ink: '#0b0b0b' },
};

// One part of a row's bar
export interface BarPart {
    key: string;
    color: string;
    // relative size of the part within the row's bar
    grow: number;
    title: string;
}

export const OPERATIONS: OperationName[] = ['creation', 'alignment', 'class_change', 'deletion'];

// What decides the parts of a split: the figures' legacy flag and the shapes they cover.
export type SplitScope = Pick<OperationsFigures, 'legacy' | 'shapes'>;

// The parts working time is split into, in order, wherever the page splits it: the operations (without class
// change in a legacy period: it was not recorded) and the activities with time only. Work on other shapes is a
// part only while the figures cover bounding boxes: under all shapes it is in the operations.
export function splitParts({ legacy, shapes }: SplitScope): ActivityName[] {
    const boxesOnly = shapes === 'bounding_boxes' && !legacy;
    return [
        ...OPERATIONS.filter((key) => !(legacy && key === 'class_change')),
        ...(boxesOnly ? ['other_shapes'] as const : []), 'other_edits', 'viewing', 'other',
    ];
}

// The parts of the bar of row `name`: each part's time out of the row's operations. A part with no time is left
// out: drawn, it would still take the gap between parts.
export function operationParts(operations: RowOperations, name: string, scope: SplitScope): BarPart[] {
    return splitParts(scope).map((key) => {
        const look = OPERATION_LOOKS[key];
        const time = operations[key]?.time_ms ?? 0;
        return {
            key, color: look.color, grow: time, title: `${name} · ${t(look.name)}: ${formatHours(time)}`,
        };
    }).filter((part) => part.grow > 0);
}

export function operationRow(figures: OperationsFigures, operation: OperationName): OperationRow | null {
    return figures.rows.find((row) => row.operation === operation) ?? null;
}

// In a legacy period class changes were not recorded: the page shows them as not recorded, not as zero.
export function isRecorded(figures: OperationsFigures, operation: ActivityName): boolean {
    return !(figures.legacy && operation === 'class_change');
}

// No job work in the scope and period: no working time and no operation at all.
export function hasNoJobWork(figures: OperationsFigures): boolean {
    return figures.working_time_ms === 0 && figures.rows.every((row) => row.objects === 0);
}

// How the operation's objects were started: by hotkey or by mouse. Alignment is done on the canvas, so it
// is mouse only; in a legacy period the input method was not recorded; without any recorded start there
// is no split.
export type InputSplit =
    | { kind: 'split'; hotkey: number; mouse: number } // shares of the recorded starts
    | { kind: 'mouse-only' }
    | { kind: 'not-recorded' }
    | { kind: 'none' };

export function inputSplit(figures: OperationsFigures, row: OperationRow): InputSplit {
    if (row.operation === 'alignment') return { kind: 'mouse-only' };
    if (figures.legacy) return { kind: 'not-recorded' };
    const hotkey = row.hotkey_objects ?? 0;
    const mouse = row.mouse_objects ?? 0;
    if (hotkey + mouse === 0) return { kind: 'none' };
    return { kind: 'split', hotkey: hotkey / (hotkey + mouse), mouse: mouse / (hotkey + mouse) };
}
