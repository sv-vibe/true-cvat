// An edit CVAT logs nothing for (attributes, object flags, redrawn or deleted points) sends one object edit
// record, so that its time is not credited to the next action. Driven through the thunk that saves object
// changes and the canvas wrapper's handler; observed in the batch the real cvat-core logger sends.
const test = require('node:test');
const assert = require('node:assert/strict');

const {
    ALLOWED_SCOPES, annotationActions, canvasWrapper, coreLogger, objectState, openJob, withStubs,
} = require('./helper.cjs');

const RECORD = 'team_analytics:object_edit';

// An object whose changes are `flags`; saving clears them, as cvat-core does.
function changed(flags, fields = {}) {
    const state = objectState({
        lock: false, isGroundTruth: false, parentID: null, updateFlags: { ...flags }, ...fields,
    });
    state.save = async () => { state.updateFlags = {}; return state; };
    return state;
}

function editor(options) {
    const core = coreLogger();
    const job = openJob(core, options);
    job.annotations = { async saveStates(states) { for (const state of states) state.updateFlags = {}; } };
    job.actions = { get: async () => ({ undo: [], redo: [] }) };
    const { actions, dispatch } = annotationActions(core, job);
    return {
        save: (states, batch) => dispatch(actions.updateAnnotationsAsync(states, batch)),
        async records() {
            const events = await core.sent();
            for (const event of events) assert.ok(ALLOWED_SCOPES.has(event.scope), event.scope);
            return events.filter((event) => event.obj_name === RECORD);
        },
    };
}

for (const flag of ['attributes', 'occluded', 'outside', 'keyframe', 'zOrder']) {
    test(`a change of ${flag} sends one record with the number of objects, in the job`, async () => {
        const { save, records } = editor();
        await save([changed({ [flag]: true }), changed({ [flag]: true }, { clientID: 2 }), changed({}, { clientID: 3 })]);
        const sent = await records();
        assert.equal(sent.length, 1);
        assert.equal(sent[0].scope, 'debug:info');
        assert.equal(sent[0].count, 2);
        assert.equal(sent[0].job_id, 13);
    });
}

test('objects saved in a batch are recorded too', async () => {
    const { save, records } = editor();
    await save([changed({ attributes: true })], true);
    assert.equal((await records()).length, 1);
});

test('hiding, locking, colouring, moving and relabelling send no object edit', async () => {
    const { save, records } = editor();
    for (const flags of [{ hidden: true }, { lock: true }, { pinned: true }, { color: true }, { points: true },
        { label: true, attributes: true }]) await save([changed(flags)]);
    assert.deepEqual(await records(), []);
});

test('a locked or a ground truth object is not changed, so nothing is recorded', async () => {
    const { save, records } = editor();
    await save([changed({ attributes: true }, { lock: true })]);
    await save([changed({ attributes: true }, { isGroundTruth: true })]);
    assert.deepEqual(await records(), []);
});

test('typing a text attribute is one record a second, not one a key press', async (t) => {
    const { save, records } = editor();
    let now = 1_000_000;
    t.mock.method(Date, 'now', () => now);
    for (let key = 0; key < 25; key += 1) {
        await save([changed({ attributes: true })]);
        now += 100;
    }
    await save([changed({ attributes: true }, { clientID: 2 })]);
    assert.equal((await records()).length, 4, 'at 0, 1 and 2 s, then another object');
});

test('nothing is recorded in a 3D job, and a failing logger does not stop the change', async () => {
    const threeD = editor({ dimension: '3d' });
    await threeD.save([changed({ attributes: true })]);
    assert.deepEqual(await threeD.records(), []);

    const core = coreLogger();
    const job = openJob(core);
    job.logger.log = () => { throw new Error('no logger'); };
    const { actions, dispatch, dispatched } = annotationActions(core, job);
    job.actions = { get: async () => ({ undo: [], redo: [] }) };
    const state = changed({ occluded: true });
    await dispatch(actions.updateAnnotationsAsync([state]));
    assert.deepEqual(state.updateFlags, {}, 'the object was saved');
    assert.ok(dispatched.length > 0);
});

test('flags a skeleton keeps on its elements are recorded as one edited object', async () => {
    const { save, records } = editor();
    const elements = [changed({ occluded: true }, { clientID: 8 }), changed({ occluded: true }, { clientID: 9 })];
    await save([changed({}, { shapeType: 'skeleton', elements })]);
    assert.deepEqual((await records()).map((event) => event.count), [1]);
});

test('moving objects between layers in the layers panel is recorded', async () => {
    const core = coreLogger();
    const job = openJob(core);
    const moved = [changed({}), changed({}, { clientID: 2 })];
    job.annotations = { updateLayer: async (frame, placement, states) => states };
    job.actions = { get: async () => ({ undo: [], redo: [] }) };
    const { actions, dispatch } = annotationActions(core, job);
    await dispatch(actions.updateLayerAsync(4, { exact: 2 }, moved));
    await dispatch(actions.updateLayerAsync(4, { exact: 2 }, []));
    const sent = (await core.sent()).filter((event) => event.obj_name === RECORD);
    assert.deepEqual(sent.map((event) => event.count), [2]);
});

const CONTROLS = { CURSOR: 'cursor', SELECT: 'select', EDIT: 'edit', DRAW_RECTANGLE: 'draw_rectangle' };

function points(activeControl, before, after) {
    const core = coreLogger();
    const saved = [];
    const { component } = canvasWrapper(core, openJob(core), {
        activeControl, onUpdateAnnotations: (states) => saved.push(...states), onUpdateAnnotationsBatch() {},
    }, { reducers: withStubs({ ActiveControl: CONTROLS }, 'reducers') });
    const state = objectState({ shapeType: 'polygon', points: before, rotation: 0 });
    component.onCanvasEditDone({ detail: { state, points: after, rotation: 0 } });
    assert.deepEqual(saved.map((object) => object.points), [after], 'the points are saved');
    return core.sent().then((events) => events.filter((event) => event.obj_name === RECORD).length);
}

test('redrawn and deleted points are recorded; a drag or resize is not, as it has its own event', async () => {
    const square = [0, 0, 1, 1, 2, 2];
    assert.equal(await points(CONTROLS.EDIT, square, [5, 5, 6, 6, 7, 7]), 1, 'a part of the shape redrawn');
    assert.equal(await points(CONTROLS.DRAW_RECTANGLE, square, [5, 5, 6, 6, 7, 7]), 1, 'the shape drawn again');
    assert.equal(await points(CONTROLS.CURSOR, [...square, 3, 3], square), 1, 'a point deleted');
    assert.equal(await points(CONTROLS.CURSOR, square, [5, 5, 6, 6, 7, 7]), 0, 'a drag');
    assert.equal(await points(CONTROLS.SELECT, square, [5, 5, 6, 6, 7, 7]), 0, 'a drag while selecting');
    assert.equal(await points(CONTROLS.CURSOR, null, [5, 5]), 0, 'an object without points breaks nothing');
});
