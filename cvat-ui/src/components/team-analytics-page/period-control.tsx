// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React, { useEffect, useRef, useState } from 'react';
import { DownOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

import { Address, shiftMonth, validRange } from './address';
import { HistoryStatus, Period } from './service';
import {
    counted, dayLabel, formatNumber, longDayLabel, monthLabel, numericDay,
} from './format';
import { NOT_PROCESSED } from './history';
import {
    available, changeFor, lengthOf, monthSelection, presets, Selection, shiftDay, step,
} from './period-selection';
import './period-control.scss';
import { t } from './language';

function rangeLabel(start: string, end: string): string {
    if (start === end) return dayLabel(start, true);
    return `${dayLabel(start, start.slice(0, 4) !== end.slice(0, 4))} – ${dayLabel(end, true)}`;
}

export function periodLabel(address: Address, latestMonth: string): string {
    switch (address.period) {
        case 'two_weeks': return t('За 14 дней');
        case 'year': return t('За 12 месяцев');
        case 'custom': return rangeLabel(address.start as string, address.end as string);
        case 'month': return address.month ?
            `${monthLabel(address.month)}${address.month === latestMonth ? t(' · по сегодня') : ''}` : t('Месяц');
        default: return t('За 7 дней');
    }
}

interface Props {
    address: Address;
    latestMonth: string;
    period?: Period;
    history?: HistoryStatus | null;
    onChange(change: Partial<Address>): void;
}

function selected({ address, period }: Props, today: string): Selection {
    const { start, end, month } = address;
    if (address.period === 'custom' && start && end) return { period: 'custom', start, end };
    if (address.period === 'month' && month) return monthSelection(month, today);
    if (period?.name === address.period) {
        return { period: address.period, start: period.first_day, end: period.last_day };
    }
    return presets(today).find(([, value]) => value.period === address.period)?.[1] ??
        { period: 'week', start: shiftDay(today, -6), end: today };
}

interface PickerProps {
    today: string;
    initial: Selection;
    history?: HistoryStatus | null;
    close(selection?: Selection): void;
}

function Picker({
    today, initial, history, close,
}: PickerProps): JSX.Element {
    const [draft, setDraft] = useState(initial);
    const [month, setMonth] = useState(initial.end.slice(0, 7));
    const { start, end } = draft;
    const valid = validRange(start, end);
    const ready = available(draft, history);
    const first = dayjs(`${month}-01`);
    const offset = (first.day() + 6) % 7;
    const choices = presets(today);
    const active = choices.find(([, value]) => (
        value.period === draft.period && value.start === start && value.end === end
    ))?.[0];

    const panel = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const element = panel.current;
        function escape(event: KeyboardEvent): void {
            if (event.key === 'Escape') close();
        }
        element?.addEventListener('keydown', escape);
        return () => element?.removeEventListener('keydown', escape);
    }, [close]);

    function edit(field: 'start' | 'end', value: string): void {
        const day = value.split('.').reverse().join('-');
        setDraft({ ...draft, period: 'custom', [field]: day });
        if (validRange(day, day)) setMonth(day.slice(0, 7));
    }

    function choose(day: string): void {
        if (end || !validRange(start, start)) {
            setDraft({ period: 'custom', start: day, end: '' });
        } else {
            const [from, to] = [start, day].sort();
            setDraft({ period: 'custom', start: from, end: to });
        }
    }

    function message(): string {
        if (!start) return t('Выберите начало периода');
        if (!end) return t('Выберите конец периода');
        if (!valid) return t('Укажите даты по сегодня включительно, не более 366 дней');
        if (!ready) return t(NOT_PROCESSED);
        return t('{0} · включительно', counted(lengthOf(draft), ['день', 'дня', 'дней']));
    }

    return (
        <div ref={panel} className='cvat-team-analytics-picker' role='group' aria-label={t('Период')}>
            <div className='cvat-team-analytics-presets'>
                {choices.map(([label, choice]) => (
                    <button
                        type='button'
                        key={label}
                        disabled={!available(choice, history)}
                        title={available(choice, history) ? undefined : t(NOT_PROCESSED)}
                        aria-pressed={label === active}
                        onClick={() => {
                            setMonth(choice.end.slice(0, 7));
                            setDraft(choice);
                        }}
                    >
                        {label}
                    </button>
                ))}
                <button
                    type='button'
                    aria-pressed={!active}
                    onClick={() => setDraft({ period: 'custom', start: '', end: '' })}
                >
                    {t('Свой период')}
                </button>
            </div>
            <div className='cvat-team-analytics-calendar'>
                <div className='cvat-team-analytics-date-fields'>
                    {(['start', 'end'] as const).map((field) => (
                        <label key={field} htmlFor={`ta-date-${field}`}>
                            {field === 'start' ? t('Начало') : t('Конец')}
                            <input
                                id={`ta-date-${field}`}
                                type='text'
                                placeholder={t('ДД.ММ.ГГГГ')}
                                maxLength={10}
                                value={numericDay(draft[field])}
                                onChange={(event) => edit(field, event.target.value)}
                            />
                        </label>
                    ))}
                </div>
                <div className='cvat-team-analytics-calendar-heading'>
                    <button
                        type='button'
                        aria-label={t('Назад на месяц')}
                        disabled={month <= '1970-01'}
                        onClick={() => setMonth(shiftMonth(month, -1))}
                    >
                        <LeftOutlined />
                    </button>
                    <strong aria-live='polite'>{monthLabel(month)}</strong>
                    <button
                        type='button'
                        aria-label={t('Вперёд на месяц')}
                        disabled={month >= today.slice(0, 7)}
                        onClick={() => setMonth(shiftMonth(month, 1))}
                    >
                        <RightOutlined />
                    </button>
                </div>
                <div className='cvat-team-analytics-calendar-days'>
                    {[t('Пн'), t('Вт'), t('Ср'), t('Чт'), t('Пт'), t('Сб'), t('Вс')].map((day) => <span key={day}>{day}</span>)}
                    {Array.from({ length: first.daysInMonth() }, (_, index) => {
                        const day = shiftDay(`${month}-01`, index);
                        return (
                            <button
                                type='button'
                                key={day}
                                style={index === 0 ? { gridColumnStart: offset + 1 } : undefined}
                                aria-label={longDayLabel(day)}
                                aria-pressed={start === day || end === day}
                                className={day > start && day < end ? 'in-range' : undefined}
                                disabled={!available({ period: 'custom', start: day, end: day }, history)}
                                onClick={() => choose(day)}
                            >
                                {formatNumber(index + 1)}
                            </button>
                        );
                    })}
                </div>
            </div>
            <div className='cvat-team-analytics-picker-actions'>
                <span role='status'>{message()}</span>
                <button type='button' onClick={() => close()}>{t('Отмена')}</button>
                <button type='button' disabled={!ready} onClick={() => close(draft)}>{t('Применить')}</button>
            </div>
        </div>
    );
}

export default function PeriodControl(props: Props): JSX.Element {
    const { address, history, onChange } = props;
    const today = dayjs().format('YYYY-MM-DD');
    const current = selected(props, today);
    const [open, setOpen] = useState(false);
    const trigger = useRef<HTMLButtonElement>(null);
    const unit = address.period === 'month' ? t('месяц') : t('период');

    function close(selection?: Selection): void {
        setOpen(false);
        trigger.current?.focus();
        if (selection) onChange(changeFor(selection));
    }

    function arrow(delta: number): JSX.Element {
        const target = step(current, delta, today);
        const label = `${delta < 0 ? t('Предыдущий') : t('Следующий')} ${unit}`;
        const enabled = target.start <= today && available(target, history);
        return (
            <button
                type='button'
                className='cvat-team-analytics-step'
                aria-label={label}
                title={!enabled && target.end <= today ? t(NOT_PROCESSED) : label}
                disabled={!enabled}
                onClick={() => {
                    setOpen(false);
                    onChange(changeFor(target));
                }}
            >
                {delta < 0 ? <LeftOutlined /> : <RightOutlined />}
            </button>
        );
    }

    return (
        <>
            <div className='cvat-team-analytics-period-control'>
                {arrow(-1)}
                <button
                    type='button'
                    ref={trigger}
                    className='cvat-team-analytics-period-trigger'
                    aria-label={t('Выбрать период')}
                    aria-describedby='ta-selected-dates'
                    aria-expanded={open}
                    onKeyDown={(event) => {
                        if (open && event.key === 'Escape') close();
                    }}
                    onClick={() => setOpen(!open)}
                >
                    <span id='ta-selected-dates'>{rangeLabel(current.start, current.end)}</span>
                    <DownOutlined />
                </button>
                {arrow(1)}
            </div>
            {open && (
                <Picker
                    key={`${current.period}:${current.start}:${current.end}`}
                    today={today}
                    initial={current}
                    history={history}
                    close={close}
                />
            )}
        </>
    );
}
