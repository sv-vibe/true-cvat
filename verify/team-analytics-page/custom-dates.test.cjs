// The date picker mounted with fixed local calendar days. Edits are drafts until Apply.
const assert = require('node:assert/strict');
const test = require('node:test');
const { React, act, loadPage, mount } = require('./helper.cjs');

const Control = loadPage('period-control.tsx').default;
async function picker(t, history) {
    const changes = [];
    const view = await mount(React.createElement(Control, {
        address: { period: 'custom', month: null, start: '2024-02-26', end: '2024-02-29' },
        history, onChange: (selection) => changes.push(selection),
    }));
    t.after(() => view.unmount());
    const button = (label) => [...view.container.querySelectorAll('button')]
        .find((element) => (element.getAttribute('aria-label') || element.textContent).replace(/\s+/g, ' ') === label);
    const click = async (label) => act(async () => { button(label).click(); });
    const type = async (field, value) => act(async () => {
        const input = view.container.querySelector(`#ta-date-${field}`);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(input, value);
        input.dispatchEvent(new window.Event('input', { bubbles: true }));
        assert.equal(input.value, value);
    });
    return { changes, click, button, type, view };
}

test('custom dates can cross a month, include a leap day, and be picked in either order', async (t) => {
    const { click, button, changes } = await picker(t);
    await click('Выбрать период');
    await click('Свой период');
    await click('29 февраля 2024');
    assert.ok(button('Применить').disabled);
    await click('Вперёд на месяц');
    await click('2 марта 2024');
    assert.equal(changes.length, 0);
    await click('Применить');
    assert.deepEqual(changes, [{ period: 'custom', month: null, start: '2024-02-29', end: '2024-03-02' }]);
    await click('Выбрать период');
    await click('29 февраля 2024');
    await click('27 февраля 2024');
    await click('Применить');
    assert.equal(changes[1].start, '2024-02-27');
});

test('manual dates reject invalid days and excessive spans, Escape discards the draft', async (t) => {
    const { click, button, changes, type } = await picker(t);
    await click('Выбрать период');
    for (const value of ['2', '29.', '29.02.', '29.02.2023', '28.02.2023', '01.03.2024', '01.01.2999']) {
        await type('start', value);
        assert.ok(button('Применить').disabled);
    }
    await type('start', '01.03.2023');
    assert.ok(!button('Применить').disabled);
    const escape = () => new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true });
    await act(async () => { document.body.dispatchEvent(escape()); });
    assert.ok(button('Применить'));
    await act(async () => { button('Применить').dispatchEvent(escape()); });
    const trigger = button('Выбрать период');
    assert.match(document.getElementById(trigger.getAttribute('aria-describedby')).textContent, /2024/);
    assert.equal(changes.length, 0);
    assert.ok(document.activeElement === button('Выбрать период'));
    await click('Выбрать период');
    await type('start', '29.02.2024');
    await click('Применить');
    assert.equal(changes[0].start, changes[0].end);
});

test('history gates calendar days, typed dates and previous equivalent periods', async (t) => {
    const { click, button, type } = await picker(t, {
        complete: false, ready_from_day: '2024-02-26', periods: {},
    });
    assert.ok(button('Предыдущий период').disabled);
    await click('Выбрать период');
    assert.ok(button('25 февраля 2024').disabled);
    assert.ok(!button('26 февраля 2024').disabled);
    await type('start', '25.02.2024');
    assert.ok(button('Применить').disabled);
});

test('the previous and next spans have the same inclusive length', async (t) => {
    const { click, changes } = await picker(t);
    await click('Предыдущий период');
    await click('Следующий период');
    assert.deepEqual(changes.map(({ start, end }) => [start, end]), [
        ['2024-02-22', '2024-02-25'], ['2024-03-01', '2024-03-04'],
    ]);
});
