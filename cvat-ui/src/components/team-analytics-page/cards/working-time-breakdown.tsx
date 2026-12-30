// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';
import Text from 'antd/lib/typography/Text';

import { Rest, RowOperations } from '../service';
import {
    NBSP, exactHours, formatCount, formatHours,
} from '../format';
import { plural } from '../plural';
import {
    BarPart, OPERATION_LOOKS, SplitScope, operationParts, splitParts,
} from '../operations';
import { FullViewButton, ShowAllButton } from '../full-view-button';
import { CardHeader } from '../card-header';
import { t } from '../language';

export interface BreakdownRow {
    id: number;
    name: string;
    working_time_ms: number;
    // the row's operation parts, as its row in the full view has them
    operations?: RowOperations;
}

interface Props {
    // `annotator`, `project` or `task`: names the card and row classes
    kind: string;
    title: React.ReactNode;
    subtitle: string;
    rows: BreakdownRow[];
    rest?: Rest;
    // what decides the parts of the split, as in the full view
    scope: SplitScope;
    // the row set as the page's filter, if any
    selected?: number | null;
    // clicking a row sets it as the filter, clicking the selected row again removes it
    onPick?: (id: number) => void;
    // the page a row opens, in a new tab: the rows are then links and set no filter
    addressOf?: (id: number) => string;
    // opens the chart's full view with every row
    onFullView?: () => void;
}

// A row the answer gives no operation parts for (an older service during an upgrade) is drawn whole in a
// neutral colour the legend gives to no operation, so it never reads as one operation's time. The legend
// stays: other rows may carry parts.
const UNSPLIT_COLOR = '#595959';

// The line for the rows not shown: a whole phrase per kind, as its noun and verb agree with the count.
function restLabel(kind: string, count: number): string {
    const n = `${formatCount(count)}${NBSP}`;
    if (kind === 'project') {
        return plural(count, [
            'Ещё {0}проект не показан',
            'Ещё {0}проекта не показаны',
            'Ещё {0}проектов не показано',
        ], n);
    }
    if (kind === 'task') {
        return plural(count, ['Ещё {0}задача не показана', 'Ещё {0}задачи не показаны', 'Ещё {0}задач не показано'], n);
    }
    return plural(count, [
        'Ещё {0}аннотатор не показан',
        'Ещё {0}аннотатора не показаны',
        'Ещё {0}аннотаторов не показано',
    ], n);
}

// A row's bar: its operation parts as the full view draws them (operations.ts).
function barParts(row: BreakdownRow, scope: SplitScope): BarPart[] {
    if (row.operations) return operationParts(row.operations, row.name, scope);
    return [{
        key: 'working',
        color: UNSPLIT_COLOR,
        grow: 1,
        title: t('{0}: {1}, без разбивки по операциям', row.name, formatHours(row.working_time_ms)),
    }];
}

// Working time per annotator, project or task, in the order the service gives (largest first), with the
// rows not shown as one line, pinned to the card's bottom. Each bar is split by operation in the full view's
// colours; the legend sits under the header. The people section's description says a row sets the filter.
export default function WorkingTimeBreakdown({
    kind, title, subtitle, rows, rest, scope, selected = null, onPick, addressOf, onFullView,
}: Props): JSX.Element {
    const largest = rows.reduce((max, row) => Math.max(max, row.working_time_ms), 0);
    return (
        <section className={`cvat-team-analytics-card cvat-team-analytics-working-time-by-${kind}`}>
            <CardHeader
                title={title}
                subtitle={subtitle}
                subtitleClassName='cvat-team-analytics-breakdown-period'
                action={<FullViewButton onClick={onFullView} />}
            />
            {/* the legend names the parts of the bars: none without a row */}
            {rows.length > 0 ? (
                <div className='cvat-team-analytics-breakdown-legend'>
                    {splitParts(scope).map((key) => (
                        <span key={key} className='cvat-team-analytics-breakdown-legend-item'>
                            <span
                                className='cvat-team-analytics-breakdown-legend-swatch'
                                style={{ background: OPERATION_LOOKS[key].color }}
                            />
                            {t(OPERATION_LOOKS[key].name)}
                        </span>
                    ))}
                </div>
            ) : null}
            {rows.length === 0 ? (
                <Text type='secondary' className='cvat-team-analytics-empty'>{t('В этом периоде нет работы в заданиях')}</Text>
            ) : rows.map((row) => {
                const className = `cvat-team-analytics-${kind}-row cvat-team-analytics-breakdown-row`;
                const hint = `${row.name}: ${exactHours(row.working_time_ms)}`;
                const content = (
                    <>
                        <span className='cvat-team-analytics-name' title={row.name}>{row.name}</span>
                        <span className='cvat-team-analytics-value'>{formatHours(row.working_time_ms)}</span>
                        <span className='cvat-team-analytics-bar'>
                            <span
                                className='cvat-team-analytics-bar-fill'
                                style={{ width: `${largest > 0 ? (row.working_time_ms / largest) * 100 : 0}%` }}
                            >
                                {barParts(row, scope).map((part) => (
                                    <span
                                        key={part.key}
                                        className='cvat-team-analytics-bar-part'
                                        title={part.title}
                                        style={{ flex: `${part.grow} 1 0`, background: part.color }}
                                    />
                                ))}
                            </span>
                        </span>
                    </>
                );
                return addressOf ? (
                    <a
                        key={row.id}
                        className={className}
                        href={addressOf(row.id)}
                        target='_blank'
                        rel='noopener noreferrer'
                        title={hint}
                    >
                        {content}
                    </a>
                ) : (
                    <button
                        type='button'
                        key={row.id}
                        className={`${className}${row.id === selected ? ' cvat-team-analytics-selected' : ''}`}
                        aria-pressed={row.id === selected}
                        title={hint}
                        onClick={onPick ? () => onPick(row.id) : undefined}
                    >
                        {content}
                    </button>
                );
            })}
            {rest && rest.count > 0 ? (
                <div className='cvat-team-analytics-rest' title={exactHours(rest.working_time_ms)}>
                    <span>{restLabel(kind, rest.count)}</span>
                    <span className='cvat-team-analytics-value'>{formatHours(rest.working_time_ms)}</span>
                </div>
            ) : null}
            {rest && rest.count > 0 ? <ShowAllButton count={rows.length + rest.count} onClick={onFullView} /> : null}
        </section>
    );
}
