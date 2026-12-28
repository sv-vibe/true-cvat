// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

// Object edit: a change to existing objects for which CVAT records nothing, so its time would be credited to
// whatever the person does next. One record per change; the service counts only its time (as an other edit).
//
//   recordObjectUpdate(job, objects)  called just BEFORE the objects are saved (saving clears their update
//                                     flags): records a change of attributes or of the flags in EDIT_FLAGS.
//   recordPointsEdit(job, object, points, redrawn)  the canvas ended a change of a shape's points, called BEFORE
//                                     the object takes them: records redrawn, added and deleted points.
//
// Not recorded here: a new label (class-change.ts), drags and resizes (CVAT's own events), and what changes only
// how objects are shown or protected (hidden, lock, pinned, color). A text attribute is saved with every key
// press: updates of the same objects within REPEAT_MS of the last record belong to that record.

import { RECORD } from './contract';
import { guarded } from './guard';
import { LoggedObject, LoggingJob, logRecord } from './record';

export const EDIT_FLAGS = ['attributes', 'occluded', 'outside', 'keyframe', 'zOrder'] as const;
export const REPEAT_MS = 1000;

export interface UpdatedObject extends LoggedObject {
    lock?: boolean;
    updateFlags?: Partial<Record<typeof EDIT_FLAGS[number] | 'label' | 'lock', boolean>>;
}

let lastObjects = '';
let lastRecorded = 0;

export function recordObjectUpdate(
    job: LoggingJob | null | undefined,
    objects: readonly (UpdatedObject | null | undefined)[],
): void {
    guarded(undefined, () => {
        const edited = objects.filter((object) => {
            const flags = object?.updateFlags;
            // a locked object keeps its values unless the same change unlocks it (cvat-core)
            return !!flags && !flags.label && !(object?.lock && !flags.lock) && EDIT_FLAGS.some((flag) => flags[flag]);
        });
        if (!edited.length) return;
        const ids = edited.map((object) => object?.clientID).join();
        const now = Date.now();
        if (ids === lastObjects && now - lastRecorded < REPEAT_MS) return;
        lastObjects = ids;
        lastRecorded = now;
        logRecord(job, RECORD.objectEdit, {}, edited.length);
    });
}

// Every change of points ends in the same canvas event, a drag and a resize too, which have events of their own:
// this is an edit when the shape was `redrawn` or its number of points changed.
export function recordPointsEdit(
    job: LoggingJob | null | undefined,
    object: (LoggedObject & { points?: readonly number[] | null }) | null | undefined,
    points: readonly number[],
    redrawn: boolean,
): void {
    guarded(undefined, () => {
        if (redrawn || (object?.points && object.points.length !== points.length)) {
            logRecord(job, RECORD.objectEdit, {}, 1);
        }
    });
}
