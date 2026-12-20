// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

// The page's state kept in its address (query string of /team-analytics), so that Back and a shared
// link behave as expected. One place reads and writes it: add a field to `Address`, read it in
// `readAddress` and write it in `addressSearch`. Keys this module does not know are left as they are.
// A user's change is a new history entry; reading never rewrites the address (a bad value falls back).

import {
    useCallback, useEffect, useMemo, useState,
} from 'react';

import { Filters, readFilters, writeFilters } from './filters';
import { Shapes, readShapes, writeShapes } from './shapes';
import { FullViewAddress, readFullView, writeFullView } from './full-views';

const PRESETS = ['week', 'two_weeks', 'month', 'year'] as const;

export type PeriodKey = typeof PRESETS[number] | 'custom';

// project and annotator filters: see filters.ts
// the open full view (full-views.ts) is optional: an address without it is the overview
export interface Address extends Filters, FullViewAddress {
    period: PeriodKey;
    // YYYY-MM when the period is a month, otherwise null
    month: string | null;
    start?: string | null;
    end?: string | null;
    // the Bounding boxes / All shapes switch (shapes.ts)
    shapes: Shapes;
}

const pad = (value: number): string => String(value).padStart(2, '0');

// The viewer's current month (the browser's own zone, which the page also sends to the service).
export function currentMonth(now: Date = new Date()): string {
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
}

// Compare whole calendar days, including across daylight saving transitions.
export function validRange(start: string, end: string, now: Date = new Date()): boolean {
    const validDay = (day: string): boolean => (
        /^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isFinite(Date.parse(day)) &&
        new Date(day).toISOString().slice(0, 10) === day
    );
    const today = `${currentMonth(now)}-${pad(now.getDate())}`;
    return validDay(start) && validDay(end) && start >= '1970-01-01' && start <= end && end <= today &&
        Date.parse(end) - Date.parse(start) <= 365 * 86400000;
}

export function shiftMonth(month: string, delta: number): string {
    const [year, number] = month.split('-').map(Number);
    const index = year * 12 + (number - 1) + delta;
    return `${Math.floor(index / 12)}-${pad((index % 12) + 1)}`;
}

const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

// `organization` is the one CVAT has selected (null = none): filters of another one are not read.
export function readAddress(search: string, now: Date = new Date(), organization: string | null = null): Address {
    const query = new URLSearchParams(search);
    const period = PRESETS.find((key) => key === query.get('period')) ?? 'week';
    const filters = { ...readFilters(query, organization), shapes: readShapes(query), ...readFullView(query) };
    if (query.get('period') === 'custom') {
        const start = query.get('start') ?? '';
        const end = query.get('end') ?? '';
        if (validRange(start, end, now)) {
            return {
                period: 'custom', start, end, month: null, ...filters,
            };
        }
    }
    if (period !== 'month') return { period, month: null, ...filters };
    const latest = currentMonth(now);
    const month = query.get('month') ?? '';
    // YYYY-MM strings compare in calendar order
    return { period, month: MONTH.test(month) && month <= latest ? month : latest, ...filters };
}

// The query string for `address`, keeping every key of `search` this module does not own.
export function addressSearch(address: Address, search: string, organization: string | null = null): string {
    const query = new URLSearchParams(search);
    writeFullView(query, address);
    writeShapes(query, address.shapes);
    writeFilters(query, address, organization);
    query.set('period', address.period);
    if (address.period === 'month' && address.month) query.set('month', address.month);
    else query.delete('month');
    if (address.period === 'custom' && address.start && address.end) {
        query.set('start', address.start);
        query.set('end', address.end);
    } else {
        query.delete('start');
        query.delete('end');
    }
    return `?${query.toString()}`;
}

interface AddressHistory {
    location?: { search: string };
    listen?: (listener: (location: { search: string }) => void) => () => void;
    push(location: { search: string } | string): void;
}

// The address as state: follows Back and Forward, and records a change as a new history entry.
export function useAddress(
    history: AddressHistory,
    organization: string | null = null,
): [Address, (change: Partial<Address>) => void] {
    const [search, setSearch] = useState(history.location?.search ?? '');
    useEffect(() => (history.listen ? history.listen((location) => setSearch(location.search)) : undefined), [history]);
    const address = useMemo(() => readAddress(search, new Date(), organization), [search, organization]);
    const change = useCallback((next: Partial<Address>): void => {
        const merged = { ...address, ...next };
        if (next.period === 'month' && !next.month) merged.month = currentMonth();
        // the selection already shown (also when the address only implies it) is not a new entry
        const keys = Object.keys(merged) as (keyof Address)[];
        if (keys.every((key) => merged[key] === address[key])) return;
        const current = history.location?.search ?? search;
        const nextSearch = addressSearch(merged, current, organization);
        if (nextSearch === current) return;
        history.push({ ...(history.location ?? {}), search: nextSearch });
        if (!history.listen) setSearch(nextSearch);
    }, [address, history, search, organization]);
    return [address, change];
}
