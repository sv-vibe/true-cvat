// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import React from 'react';
import Result from 'antd/lib/result';
import { t } from './language';

// Shown in place of the page when it fails to load or the service cannot be reached.
export default function TeamAnalyticsErrorPanel(): JSX.Element {
    return (
        <Result
            className='cvat-team-analytics-error'
            status='warning'
            title={t('Не удалось загрузить Team Analytics')}
            subTitle={t('Сервис аналитики не ответил. Остальные разделы CVAT не затронуты. Повторите попытку позже.')}
        />
    );
}
