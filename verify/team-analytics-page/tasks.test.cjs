// The tasks worked on in the period: the card of the period's totals (every annotator's tasks, or one annotator's
// with the annotator filter), its full view with every task, the links to the tasks, and the task names' lookup.
const assert = require('node:assert/strict');
const test = require('node:test');
const {
    React, act, dependency, loadPage, mount, suppliedService,
} = require('./helper.cjs');

const { createMemoryHistory } = dependency('history');
const HOUR = 3600000;
const PERIOD = {
    name: 'week', first_day: '2026-11-07', last_day: '2026-11-13', month: null, to_date: false, unit: 'day',
};
const NAMES = { 5: 'Night crossing', 6: 'Rainy highway' };
const ANNOTATORS = [{ user_id: 11, user_name: 'alice', working_time_ms: 5 * HOUR },
    { user_id: 12, user_name: 'bob', working_time_ms: 3 * HOUR }];

const figures = (objects, timeMs) => ({
    objects, timed_objects: objects, time_ms: timeMs, average_ms: objects ? timeMs / objects : null,
});

// one row of the service's list of tasks
function listRow(id, hours, all) {
    return {
        id,
        user_name: null,
        working_time_ms: hours * HOUR,
        share: hours / all,
        operations: {
            creation: figures(10, hours * HOUR / 4), alignment: figures(0, 0), class_change: figures(0, 0),
            deletion: figures(0, 0), other: { time_ms: hours * HOUR * 0.75 },
        },
        methods: { drawn: figures(10, hours * HOUR / 4), pasted: figures(0, 0), propagated: figures(0, 0) },
        model: 0,
    };
}

// the service: everyone worked 4 h in task 5, 3 h in task 6 and 1 h in task 9 (deleted); alice 5 h, all in task 5
function answer(url) {
    const { pathname, searchParams } = new URL(url, 'http://localhost');
    const endpoint = pathname.replace('/api/team-analytics/', '');
    const alice = searchParams.get('annotator') === '11';
    if (endpoint === 'task-names') {
        const ids = searchParams.get('ids').split(',');
        return { body: { names: Object.fromEntries(ids.filter((id) => NAMES[id]).map((id) => [id, NAMES[id]])) } };
    }
    if (endpoint === 'list') {
        const rows = alice ? [listRow(5, 5, 5)] : [listRow(5, 4, 8), listRow(6, 3, 8), listRow(9, 1, 8)];
        return {
            body: {
                period: PERIOD, processed: true, by: searchParams.get('by'), legacy: false, shapes: 'bounding_boxes',
                total: { count: rows.length, working_time_ms: (alice ? 5 : 8) * HOUR }, rows,
            },
        };
    }
    if (endpoint !== 'overview') return { body: {} };
    return {
        body: {
            period: PERIOD,
            processed: true,
            filters: { project: null, annotator: alice ? { user_id: 11, user_name: 'alice' } : null },
            by_annotator: { rows: ANNOTATORS, rest: { count: 0, working_time_ms: 0 } },
            by_task: alice ?
                { rows: [{ task_id: 5, working_time_ms: 5 * HOUR }], rest: { count: 0, working_time_ms: 0 } } :
                {
                    rows: [{ task_id: 5, working_time_ms: 4 * HOUR }, { task_id: 6, working_time_ms: 3 * HOUR }],
                    rest: { count: 1, working_time_ms: HOUR },
                },
        },
    };
}

async function opened(search, check, respond = answer) {
    const history = createMemoryHistory({ initialEntries: [`/team-analytics${search}`] });
    const { request, requests } = suppliedService(respond);
    const Page = loadPage('team-analytics-page.tsx', {
        'react-redux': {
            useSelector: (select) => select({ organizations: { current: { slug: 'team-org' } }, shortcuts: {} }),
        },
        'react-router': { useHistory: () => history },
        './service': { ...loadPage('service.ts'), requestService: request },
        // the real lookup, asking the supplied service
        './task-names': { lookupTaskNames: (ids) => loadPage('task-names.ts').lookupTaskNames(ids, request) },
    }).default;
    const view = await mount(React.createElement(Page));
    try {
        await view.settle();
        await check(view, { history, requests });
    } finally {
        await view.unmount();
    }
}

const click = (element) => act(async () => {
    element.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }));
});
const shown = (element) => element.textContent.replace(/\s+/g, ' ').trim();
const card = (view) => view.container.querySelector(
    '.cvat-team-analytics-section-summary .cvat-team-analytics-working-time-by-task',
);
const links = (root, row) => [...root.querySelectorAll(`a.${row}`)].map((link) => [
    link.querySelector('.cvat-team-analytics-name, .cvat-team-analytics-full-name').textContent,
    shown(link.querySelector('.cvat-team-analytics-value, .cvat-team-analytics-full-value')),
    link.getAttribute('href'),
]);

test('the period totals list the tasks worked on, by name with their hours, each a link to its task', async () => {
    await opened('', async (view) => {
        assert.ok(card(view), 'the card is in the section of the period totals');
        assert.match(shown(card(view)), /^Рабочее время по задачам.*Все аннотаторы/);
        assert.deepEqual(links(card(view), 'cvat-team-analytics-task-row'), [
            ['Night crossing', '4,0 ч', '/tasks/5'], ['Rainy highway', '3,0 ч', '/tasks/6'],
        ]);
        assert.match(shown(card(view)), /Ещё 1 задача не показана ?1,0 ч ?Показать все 3 в полном виде$/);
    });
});

test('picking an annotator leaves the tasks of that annotator, and the card names them', async () => {
    await opened('', async (view) => {
        await click(view.container.querySelector('.cvat-team-analytics-annotator-row'));
        await view.settle();
        assert.match(shown(card(view)), /· alice/);
        assert.deepEqual(links(card(view), 'cvat-team-analytics-task-row'), [['Night crossing', '5,0 ч', '/tasks/5']]);
    });
});

test('the full view lists every task; a deleted one keeps its hours under its identifier', async () => {
    await opened('', async (view, { history, requests }) => {
        await click(card(view).querySelector('.cvat-team-analytics-full-view-button'));
        await view.settle();
        assert.equal(new URLSearchParams(history.location.search).get('view'), 'tasks');
        assert.equal(requests.filter(({ endpoint }) => endpoint === 'list').at(-1).params.by, 'tasks');
        const full = view.container.querySelector('.cvat-team-analytics-full-view');
        assert.equal(full.querySelector('h2').textContent, 'Рабочее время по задачам');
        assert.match(shown(full), /3 задачи · 8,0 ч всего/);
        assert.deepEqual(links(full, 'cvat-team-analytics-full-list-row'), [
            ['Night crossing', '4,0 ч', '/tasks/5'], ['Rainy highway', '3,0 ч', '/tasks/6'],
            ['Задача #9', '1,0 ч', '/tasks/9'],
        ]);
    });
});

test('the full view of one annotator asks for and names that annotator', async () => {
    await opened('?view=tasks&annotator=11&org=team-org', async (view, { requests }) => {
        const list = requests.filter(({ endpoint }) => endpoint === 'list').at(-1);
        assert.equal(list.params.annotator, '11');
        const full = view.container.querySelector('.cvat-team-analytics-full-view');
        assert.match(shown(full.querySelector('.cvat-team-analytics-full-subtitle')), /alice · Все проекты$/);
        assert.equal(links(full, 'cvat-team-analytics-full-list-row').length, 1);
    });
});

test('tasks are shown by identifier when their names cannot be read', async () => {
    const failing = (url) => (url.includes('/task-names?') ? { status: 503, body: { error: 'unavailable' } } : answer(url));
    await opened('', async (view) => {
        assert.deepEqual(links(card(view), 'cvat-team-analytics-task-row').map(([name]) => name), ['Задача #5', 'Задача #6']);
    }, failing);
});

test('an answer of an older service, without tasks, shows no card of tasks', async () => {
    const older = (url) => {
        const { body } = answer(url);
        return { body: { ...body, by_task: undefined } };
    };
    await opened('', async (view) => {
        assert.ok(view.container.querySelector('.cvat-team-analytics-working-time-by-annotator'));
        assert.equal(card(view), null);
    }, older);
});
