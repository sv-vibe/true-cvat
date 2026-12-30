// The languages of the page: every Russian text of the source has an English and a Latvian translation, the switch
// changes the page at once and is remembered by the browser, and numbers, dates and counted words follow it.
// That no Russian is left in a rendered state is checked by russian.test.cjs, state by state.
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const {
    React, act, dependency, loadPage, mount, render, suppliedService, text,
} = require('./helper.cjs');

const ts = dependency('typescript');
const pageDir = path.resolve(__dirname, '../../cvat-ui/src/components/team-analytics-page');
const KEY = 'cvat-team-analytics-language';
const CYRILLIC = /[А-Яа-яЁё]/;
const HOUR = 3600000;

test.afterEach(() => window.localStorage.clear());

// a page module as a browser that chose `language` loads it
function inLanguage(language, file) {
    if (language) window.localStorage.setItem(KEY, language);
    return loadPage(file);
}

// The Russian texts of the page's source: whole string literals (joined by +), the lists of three counted forms by
// their first, and what t() cannot translate (text written into JSX or into a template).
function sourceTexts() {
    const files = readdirSync(pageDir, { recursive: true })
        .filter((name) => /\.tsx?$/.test(name) && !/^messages/.test(name) && !['dates.ts', 'language.ts'].includes(name));
    const found = { texts: new Set(), forms: new Set(), loose: [] };
    const joined = (node) => {
        if (ts.isStringLiteralLike(node)) return node.text;
        if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) {
            const [left, right] = [joined(node.left), joined(node.right)];
            return left === null || right === null ? null : left + right;
        }
        return null;
    };
    for (const name of files) {
        const source = ts.createSourceFile(
            name, readFileSync(path.join(pageDir, name), 'utf8'), ts.ScriptTarget.ES2020, true,
            name.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
        );
        const visit = (node) => {
            const whole = joined(node);
            if (whole !== null) {
                if (CYRILLIC.test(whole)) found.texts.add(whole);
                return;
            }
            const counted = ts.isArrayLiteralExpression(node) && (
                (ts.isCallExpression(node.parent) && ['plural', 'counted'].includes(node.parent.expression.getText())) ||
                (ts.isAsExpression(node.parent) && node.elements.length === 3) ||
                (ts.isConditionalExpression(node.parent) && node.elements.length === 3)
            ) && node.elements.every((element) => CYRILLIC.test(joined(element) ?? ''));
            if (counted) {
                found.forms.add(joined(node.elements[0]));
                return;
            }
            const literal = [ts.SyntaxKind.JsxText, ts.SyntaxKind.TemplateHead, ts.SyntaxKind.TemplateMiddle,
                ts.SyntaxKind.TemplateTail].includes(node.kind);
            if (literal && CYRILLIC.test(node.text)) found.loose.push(`${name}: ${node.text.trim()}`);
            ts.forEachChild(node, visit);
        };
        visit(source);
    }
    return found;
}

test('every Russian text of the page has an English and a Latvian translation, and no translation is left over', () => {
    const { texts, forms, loose } = sourceTexts();
    assert.ok(texts.size > 200 && forms.size > 10, 'the source texts are found');
    assert.deepEqual(loose, [], 'a Russian text goes through t() or plural() as a whole string');
    for (const language of ['en', 'lv']) {
        const messages = loadPage(`messages/${language}.ts`).default;
        assert.deepEqual([...texts].filter((key) => !messages.texts[key]), [], `${language}: texts not translated`);
        assert.deepEqual([...forms].filter((key) => !messages.forms[key]), [], `${language}: counted forms not translated`);
        assert.deepEqual(Object.keys(messages.texts).filter((key) => !texts.has(key)), [], `${language}: texts not used`);
        assert.deepEqual(Object.keys(messages.forms).filter((key) => !forms.has(key)), [], `${language}: forms not used`);
        const values = (value) => (value.match(/\{\d+\}/g) ?? []).sort().join();
        for (const [key, value] of Object.entries(messages.texts)) {
            assert.equal(values(value), values(key), `${language}: "${key}" keeps its values`);
            assert.doesNotMatch(value, CYRILLIC, `${language}: "${key}" is translated`);
        }
        for (const [key, pair] of Object.entries(messages.forms)) {
            for (const form of pair) assert.equal(values(form), values(key), `${language}: "${key}" keeps its values`);
        }
    }
});

const OVERVIEW = {
    by_annotator: { rows: [{ user_id: 11, user_name: 'alice', working_time_ms: 1.5 * HOUR }], rest: { count: 2, working_time_ms: HOUR } },
    headline: { annotators: 3, projects: 2 },
};
const page = (View, props = {}) => React.createElement(View, {
    organization: 'team-org', state: { kind: 'ready', overview: OVERVIEW }, ...props,
});
const pressed = (container) => [...container.querySelectorAll('.cvat-team-analytics-languages button')]
    .filter((button) => button.getAttribute('aria-pressed') === 'true').map((button) => button.textContent);

test('the switch offers EN, RU and LV, changes the page at once and is remembered by the browser', async () => {
    const view = await mount(page(loadPage('team-analytics-view.tsx').default));
    const root = view.container.querySelector('.cvat-team-analytics-page');
    try {
        const buttons = [...view.container.querySelectorAll('.cvat-team-analytics-languages button')];
        assert.deepEqual(buttons.map((button) => [button.textContent, button.getAttribute('aria-label')]),
            [['EN', 'English'], ['RU', 'Русский'], ['LV', 'Latviešu']]);
        assert.deepEqual([pressed(view.container), root.lang], [['RU'], 'ru'], 'Russian until another is chosen');
        assert.match(root.textContent, /Активные аннотаторы/);
        for (const [index, language, label, title] of [
            [0, 'en', 'EN', /Active annotators/], [2, 'lv', 'LV', /Aktīvie anotētāji/], [1, 'ru', 'RU', /Активные аннотаторы/],
        ]) {
            // eslint-disable-next-line no-await-in-loop
            await act(async () => { buttons[index].dispatchEvent(new window.MouseEvent('click', { bubbles: true })); });
            assert.deepEqual([pressed(view.container), root.lang], [[label], language]);
            assert.match(root.textContent, title);
            assert.equal(window.localStorage.getItem(KEY), language);
        }
        assert.ok(buttons[1].isConnected, 'the switch keeps its buttons, and so the focus');
    } finally {
        await view.unmount();
    }
});

test('another language keeps what the reader typed and asks the service nothing again', async () => {
    const { request, requests } = suppliedService(() => ({
        body: {
            by: 'annotators', page: 1, page_size: 10, total: 0, legacy: false, shapes: 'all', processed: true, rows: [],
        },
    }));
    // one module of the language for the section and this test, as the page has
    const language = loadPage('language.ts');
    const Details = loadPage('details-section.tsx', {
        './service': { ...loadPage('service.ts'), requestService: request }, './language': language, '../language': language,
    }).default;
    const view = await mount(React.createElement(Details, {
        organization: null, timeZone: 'UTC', period: 'week', month: null, project: null, annotator: null, shapes: 'all',
    }));
    try {
        await view.settle();
        const input = view.container.querySelector('input[type="search"]');
        assert.equal(input.placeholder, 'Найти аннотатора');
        const { set } = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value');
        await act(async () => {
            set.call(input, 'ali');
            input.dispatchEvent(new window.Event('input', { bubbles: true }));
        });
        await view.settle();
        const asked = requests.length;
        await act(async () => { language.setLanguage('en'); });
        await view.settle();
        assert.ok(input.isConnected);
        assert.deepEqual([input.value, input.placeholder], ['ali', 'Find an annotator']);
        assert.equal(requests.length, asked);
    } finally {
        await view.unmount();
    }
});

test('a remembered language is used when the page opens; an unknown one is Russian', () => {
    const shown = (language) => text(render(inLanguage(language, 'team-analytics-view.tsx').default, page(() => null).props));
    assert.match(shown('en'), /Working time by annotator/);
    assert.match(shown('lv'), /Darba laiks pa anotētājiem/);
    assert.match(shown('de'), /Рабочее время по аннотаторам/);
});

test('the page works where the browser keeps nothing', () => {
    const { getItem, setItem } = window.Storage.prototype;
    const refuse = () => { throw new Error('storage is blocked'); };
    Object.assign(window.Storage.prototype, { getItem: refuse, setItem: refuse });
    try {
        const { getLanguage, setLanguage, t } = loadPage('language.ts');
        assert.equal(getLanguage(), 'ru');
        setLanguage('en');
        assert.equal(t('Рабочее время'), 'Working time');
    } finally {
        Object.assign(window.Storage.prototype, { getItem, setItem });
    }
});

test('a reader without access is told so in the remembered language', () => {
    for (const [language, title] of [['en', /Team Analytics is not available/], ['lv', /Team Analytics lapa nav pieejama/]]) {
        const View = inLanguage(language, 'team-analytics-view.tsx').default;
        const html = render(View, { organization: null, state: { kind: 'denied' } });
        assert.match(text(html), title);
        assert.doesNotMatch(html, CYRILLIC);
    }
});

test('numbers, units and dates follow the language', () => {
    const plain = (value) => value.replace(/\u00a0/g, ' ');
    const samples = (language) => {
        const format = inLanguage(language, 'format.ts');
        return [format.formatNumber(1234567.5), format.formatHours(1.5 * HOUR), format.formatSeconds(3800),
            format.dayLabel('2026-11-07'), format.dayLabel('2026-11-07', true), format.longDayLabel('2026-11-07'),
            format.monthLabel('2026-11'), format.shortMonthLabel('2026-11')].map(plain);
    };
    assert.deepEqual(samples('en'), ['1,234,567.5', '1.5 h', '3.8 s', '7 Nov', '7 Nov 2026', '7 November 2026',
        'November 2026', 'Nov 2026']);
    assert.deepEqual(samples('lv'), ['1 234 567,5', '1,5 h', '3,8 s', '7. nov.', '2026. gada 7. nov.', '2026. gada 7. novembris',
        '2026. gada novembris', 'nov. 2026']);
    assert.deepEqual(samples('ru'), ['1 234 567,5', '1,5 ч', '3,8 с', '7 нояб.', '7 нояб. 2026', '7 ноября 2026',
        'Ноябрь 2026', 'нояб. 2026']);
});

test('a range of days names its year once, where the language puts it', () => {
    const ranges = (language) => {
        const { rangeLabel } = inLanguage(language, 'format.ts');
        return [rangeLabel('2026-11-07', '2026-11-13'), rangeLabel('2025-12-30', '2026-01-02')]
            .map((value) => value.replace(/\u00a0/g, ' '));
    };
    assert.deepEqual(ranges('ru'), ['7 нояб. – 13 нояб. 2026', '30 дек. 2025 – 2 янв. 2026']);
    assert.deepEqual(ranges('en'), ['7 Nov – 13 Nov 2026', '30 Dec 2025 – 2 Jan 2026']);
    assert.deepEqual(ranges('lv'), ['2026. gada 7. nov. – 13. nov.', '2025. gada 30. dec. – 2026. gada 2. janv.']);
});

test('a word next to a number agrees with it in each language', () => {
    const counts = [0, 1, 2, 11, 21, 101, 111];
    const words = (language) => {
        const { plural } = inLanguage(language, 'plural.ts');
        return counts.map((count) => plural(count, ['проект', 'проекта', 'проектов']));
    };
    const [one, many] = ['projekts', 'projekti'];
    assert.deepEqual(words('en'), ['projects', 'project', ...Array(5).fill('projects')]);
    assert.deepEqual(words('lv'), [many, one, many, many, one, one, many]);
    assert.deepEqual(words('ru'), ['проектов', 'проект', 'проекта', 'проектов', 'проект', 'проект', 'проектов']);
});

test('a failed save of the settings is worded in the language', async () => {
    window.localStorage.setItem(KEY, 'en');
    const { saveSettings } = loadPage('service.ts');
    const failure = async (answer) => (await saveSettings([1], async () => answer)).error;
    assert.equal(await failure({ status: 400, body: null, message: 'no user 1' }), 'The server did not accept the list: no user 1');
    assert.equal(await failure({ status: 401, body: null }), 'Your session has ended. Sign in again to save.');
    assert.match(await failure({ status: 503, body: null }), /^Saving did not finish/);
});
