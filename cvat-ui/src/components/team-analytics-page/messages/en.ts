// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

// The texts of the page in English, by the Russian text used in the source (language.ts).

import { Messages } from './types';

const messages: Messages = {
    texts: {
        Нарисовано: 'Drawn',
        Вставлено: 'Pasted',
        Распространено: 'Propagated',
        Модель: 'Model',
        Сессия: 'Session',
        'Рабочее время': 'Working time',
        'Время на операцию': 'Time per operation',
        Прочее: 'Other',
        [
            'Один непрерывный интервал работы одного человека в заданиях, не длиннее суток. Пауза дольше пяти ' +
            'минут завершает сессию. Для отдельного проекта сессия учитывается, если она затронула этот ' +
            'проект, а её длина — только время, проведённое в нём.'
        ]:
            'One continuous interval of one person\'s work in jobs, a day at most. A pause longer than five ' +
            'minutes ends the session. For a single project a session counts if it touched that project, and ' +
            'its length is only the time spent there.',
        [
            'Время, которое сервер считает отработанным, — тот же показатель, что показывает Grafana. Это ' +
            'единственный итог: любая разбивка времени в сумме даёт его.'
        ]:
            'The time the server counts as worked, the same figure Grafana shows. It is the only total: every ' +
            'split of time adds up to it.',
        [
            'Время от предыдущего действия человека до конца операции, поэтому поиск, решение и наведение ' +
            'входят в него. Щелчок по кнопке действием не считается. Операция с паузой 100 секунд и дольше не ' +
            'входит в среднее.'
        ]:
            'The time from the person\'s previous action to the end of the operation, so searching, deciding ' +
            'and aiming are part of it. A click on a button is not an action. An operation with a pause of 100 ' +
            'seconds or longer is left out of the average.',
        [
            'Создано без рисования человеком: сохранено технической учётной записью или получено встроенным ' +
            'детектором. У боксов модели есть количество, но нет времени.'
        ]:
            'Created without a person drawing: saved by a technical account or produced by the built-in ' +
            'detector. Model boxes have a count but no time.',
        [
            'Рабочее время, про которое неизвестно, на что оно ушло: например, время после последнего действия ' +
            'перед выходом из задания или одновременная работа в нескольких вкладках.'
        ]:
            'Working time that is not known to have gone to anything: for example, the time after the last ' +
            'action before leaving a job, or work in several tabs at once.',
        'Не удалось загрузить Team Analytics': 'Team Analytics could not be loaded',
        'Сервис аналитики не ответил. Остальные разделы CVAT не затронуты. Повторите попытку позже.':
            'The analytics service did not answer. The rest of CVAT is not affected. Try again later.',
        'Аннотатор #{0}': 'Annotator #{0}',
        'Проект #{0}': 'Project #{0}',
        Проект: 'Project',
        'Все проекты': 'All projects',
        Аннотатор: 'Annotator',
        'Все аннотаторы': 'All annotators',
        'Загрузка…': 'Loading…',
        'Этот период ещё не обработан': 'This period is not processed yet',
        'Не удалось загрузить список': 'The list could not be loaded',
        'По этому запросу ничего не найдено': 'Nothing matches this search',
        'Показать все проекты': 'Show all projects',
        'Показать всех аннотаторов': 'Show all annotators',
        'Поиск проектов': 'Search projects',
        'Поиск аннотаторов': 'Search annotators',
        '{0}\u00a0ч': '{0}\u00a0h',
        '{0}\u00a0с': '{0}\u00a0s',
        '{0}\u00a0мин': '{0}\u00a0min',
        '{0}\u00a0млн': '{0}\u00a0M',
        '{0}\u00a0тыс.': '{0}\u00a0K',
        'Без проекта': 'No project',
        'Задача #{0}': 'Task #{0}',
        'обновление каждую минуту': 'updated every minute',
        'обновление каждые {0}\u00a0мин': 'updated every {0}\u00a0min',
        'Данные на {0} · {1}': 'Data as of {0} · {1}',
        'Ещё не обновлялось': 'Not updated yet',
        'Последнее обновление показателей: {0}': 'Figures last updated: {0}',
        'Показатели ещё не обновлялись. Недавняя работа может быть не учтена.':
            'The figures have not been updated yet. Recent work may be missing.',
        'Полный вид': 'Full view',
        'Показать все {0} в полном виде': 'Show all {0} in full view',
        Сортировка: 'Sorting',
        'По значению': 'By value',
        'По имени': 'By name',
        Строки: 'Rows',
        Аннотаторы: 'Annotators',
        Проекты: 'Projects',
        'По этому запросу ничего не найдено.': 'Nothing matches this search.',
        Доля: 'Share',
        'Найти аннотатора': 'Find an annotator',
        'Найти проект': 'Find a project',
        'Найти задачу': 'Find a task',
        Задача: 'Task',
        'Цвета полос': 'Bar colours',
        '{0} · {1} всего': '{0} · {1} in total',
        'Выберите строку, чтобы открыть задачу в новой вкладке.': 'Select a row to open the task in a new tab.',
        'Выберите строку, чтобы отфильтровать всю страницу.': 'Select a row to filter the whole page.',
        'Подсказка показана, горячая клавиша не использовалась': 'Hint shown, hotkey never used',
        'Найти действие или клавишу': 'Find an action or a key',
        Действие: 'Action',
        Клавиша: 'Key',
        Действия: 'Actions',
        Подсказки: 'Hints',
        'Действия горячими клавишами': 'Hotkey actions',
        Создано: 'Created',
        'Ср. создание': 'Avg. creation',
        Подогнано: 'Aligned',
        'Ср. подгонка': 'Avg. alignment',
        'Смены класса': 'Class changes',
        'Ср. смена': 'Avg. change',
        Удалено: 'Deleted',
        'Ср. удаление': 'Avg. deletion',
        'Ср. нарисовано': 'Avg. drawn',
        'Ср. вставлено': 'Avg. pasted',
        'Ср. распространено': 'Avg. propagated',
        'Все способы аннотаторов': 'All annotator methods',
        'Ср. по всем': 'Avg. of all',
        'Не записано': 'Not recorded',
        'Нет данных о рабочем времени': 'No working time data',
        'Все значения': 'All values',
        'Неделя с ': 'Week of ',
        'Рабочее время по неделям': 'Working time by week',
        'Рабочее время по дням': 'Working time by day',
        '{0} · часы рабочего времени, как их считает сервер · {1} · {2}':
            '{0} · hours of working time as the server counts them · {1} · {2}',
        'Использование горячих клавиш': 'Hotkey use',
        '{0} · число вызовов каждого действия горячей клавишей · {1} · {2}':
            '{0} · how many times each action was done by hotkey · {1} · {2}',
        'по проектам': 'by project',
        'по аннотаторам': 'by annotator',
        'Рабочее время по задачам': 'Working time by task',
        '{0} · часы по операциям · {1} · {2}': '{0} · hours by operation · {1} · {2}',
        'Куда уходит рабочее время {0}': 'Use of working time {0}',
        'Рабочее время {0}': 'Working time {0}',
        '{0} · часы по операциям · {1}': '{0} · hours by operation · {1}',
        'Не удалось загрузить список. Запрос повторится при изменении выбора.':
            'The list could not be loaded. It will be asked for again when the selection changes.',
        'Назад к обзору': 'Back to overview',
        'Не удалось обновить список; показаны данные для прежнего выбора.':
            'The list could not be updated; the data shown is for the previous selection.',
        'Ещё не обработано': 'Not processed yet',
        'Готово с {0}': 'Ready from {0}',
        'Пока ничего не готово': 'Nothing is ready yet',
        '{0} из {1}\u00a0': '{0} of {1}\u00a0',
        'Обработка истории': 'Processing history',
        'Обработанная история': 'Processed history',
        [
            'Сначала обрабатываются последние дни. Более ранние даты становятся доступны по мере обработки; ' +
            'страница никогда не показывает период, обработанный лишь частично.'
        ]:
            'The latest days are processed first. Earlier dates become available as they are processed; the ' +
            'page never shows a period that is only partly processed.',
        'История пересчитывается по новым правилам': 'History is being recalculated with new rules',
        'Пересчитанная история': 'Recalculated history',
        [
            'Сначала пересчитываются последние дни. Остальные дни пока показаны по прежним правилам, поэтому ' +
            'доли и среднее время могут измениться, пока пересчёт не закончится.'
        ]:
            'The latest days are recalculated first. The other days are still shown by the previous rules, so ' +
            'shares and average times may change until the recalculation ends.',
        [
            'Показатели появятся, когда будет обработан каждый день периода, поэтому неполный итог не ' +
            'показывается. А пока выберите более короткий период.'
        ]:
            'The figures appear once every day of the period is processed, so an incomplete total is not ' +
            'shown. Meanwhile, choose a shorter period.',
        'Для динамики нужно не менее трёх полных недель. Пока нет ни одной.':
            'Trends need at least three complete weeks. None is ready yet.',
        'Для динамики нужно не менее трёх полных недель. Пока готова одна.':
            'Trends need at least three complete weeks. One is ready so far.',
        'Для динамики нужно не менее трёх полных недель. Пока готовы две.':
            'Trends need at least three complete weeks. Two are ready so far.',
        'Динамика появится по мере обработки истории': 'Trends appear as history is processed',
        'Язык страницы': 'Page language',
        'Этот период записан до перехода на новый учёт действий':
            'This period was recorded before the new activity logging',
        [
            'Старые события не указывают, какая фигура была изменена, поэтому операции и время ниже относятся ' +
            'ко всем фигурам. Смены класса и использование горячих клавиш не записывались и учитываются со дня ' +
            'запуска нового учёта действий. Проекты, сессии, рабочее время и число сохранённых боксов учтены ' +
            'полностью.'
        ]:
            'Older events do not say which shape was changed, so the operations and times below cover all ' +
            'shapes. Class changes and hotkey use were not recorded and are counted from the day the new ' +
            'activity logging started. Projects, sessions, working time and the number of saved boxes are ' +
            'complete.',
        'Новый учёт действий начался {0}': 'The new activity logging started on {0}',
        [
            'Показатели по боксам, смены класса и использование горячих клавиш охватывают только дни после ' +
            'этой даты; в режиме «Все фигуры» операции до неё тоже учтены. Проекты, сессии, рабочее время и ' +
            'число сохранённых боксов охватывают весь период.'
        ]:
            'Box figures, class changes and hotkey use cover only the days since that date; with “All shapes”, ' +
            'operations before it are counted too. Projects, sessions, working time and the number of saved ' +
            'boxes cover the whole period.',
        Создание: 'Creation',
        Подгонка: 'Alignment',
        'Смена класса': 'Class change',
        Удаление: 'Deletion',
        'Другие фигуры': 'Other shapes',
        'Другие правки': 'Other edits',
        'Просмотр кадров': 'Viewing',
        'За 14 дней': 'Last 14 days',
        'За 12 месяцев': 'Last 12 months',
        ' · по сегодня': ' · to date',
        Месяц: 'Month',
        'За 7 дней': 'Last 7 days',
        'Выберите начало периода': 'Choose the start of the period',
        'Выберите конец периода': 'Choose the end of the period',
        'Укажите даты по сегодня включительно, не более 366 дней':
            'Enter dates up to and including today, 366 days at most',
        '{0} · включительно': '{0} · inclusive',
        Период: 'Period',
        'Свой период': 'Custom period',
        Начало: 'Start',
        Конец: 'End',
        'ДД.ММ.ГГГГ': 'DD.MM.YYYY',
        'Назад на месяц': 'Previous month',
        'Вперёд на месяц': 'Next month',
        Пн: 'Mo',
        Вт: 'Tu',
        Ср: 'We',
        Чт: 'Th',
        Пт: 'Fr',
        Сб: 'Sa',
        Вс: 'Su',
        Отмена: 'Cancel',
        Применить: 'Apply',
        месяц: 'month',
        период: 'period',
        Предыдущий: 'Previous',
        Следующий: 'Next',
        'Выбрать период': 'Choose a period',
        Сегодня: 'Today',
        Вчера: 'Yesterday',
        'Последние 7 дней': 'Last 7 days',
        'Последние 14 дней': 'Last 14 days',
        'Последние 30 дней': 'Last 30 days',
        'Этот месяц': 'This month',
        'Прошлый месяц': 'Last month',
        'Итоги периода': 'Period totals',
        'Сколько людей работало, сколько сделано и как рабочее время легло на дни и задачи':
            'How many people worked, how much was done, and how working time fell on days and tasks',
        'На что уходит время': 'Where the time goes',
        'Какие операции забирают рабочее время, сколько объектов они дают и как быстро':
            'Which operations take the working time, how many objects they give and how fast',
        'Кто и где работал': 'Who worked and where',
        'Где сосредоточено рабочее время.': 'Where the working time is concentrated.',
        'Клавиатура и мышь': 'Keyboard and mouse',
        'Действия горячими клавишами в сравнении с действиями мышью по элементам управления':
            'Hotkey actions compared with mouse actions on controls',
        Динамика: 'Trends',
        'Последние 12 недель, независимо от выбранного выше периода':
            'The last 12 weeks, whatever period is chosen above',
        Подробности: 'Details',
        'Отсортировано по рабочему времени': 'Sorted by working time',
        'Последние 12 месяцев, независимо от выбранного выше периода':
            'The last 12 months, whatever period is chosen above',
        Разделы: 'Sections',
        [
            'Сохранение не завершилось, поэтому список мог не измениться. Откройте настройки снова, чтобы ' +
            'увидеть сохранённый список.'
        ]:
            'Saving did not finish, so the list may be unchanged. Open the settings again to see the saved ' +
            'list.',
        'Сервер не принял список: {0}': 'The server did not accept the list: {0}',
        'Список отклонён.': 'The list was refused.',
        'Сеанс завершён. Войдите снова, чтобы сохранить.': 'Your session has ended. Sign in again to save.',
        'Настройки Team Analytics могут менять только администраторы.':
            'Only administrators can change Team Analytics settings.',
        [
            'Техническая учётная запись — это учётная запись пользователя, которая представляет ' +
            'автоматизированный процесс, а не человека. В списки людей она не попадает, а каждый сохранённый ' +
            'ею бокс учитывается как бокс модели.'
        ]:
            'A technical account is a user account that stands for an automated process, not a person. It is ' +
            'left out of the lists of people, and every box it saves counts as a Model box.',
        [
            'Когда аннотатор в третий раз за час делает мышью то, для чего есть горячая клавиша, в углу холста ' +
            'на несколько секунд появляется подсказка с этой клавишей: не чаще раза в час для одного действия. ' +
            'Когда аннотатор делает действие в основном горячей клавишей (за последний час нажатий клавиши ' +
            'больше половины), подсказка для него не появляется три дня.'
        ]:
            'When an annotator does something by mouse for the third time in an hour and it has a hotkey, a ' +
            'hint with that key appears in the corner of the canvas for a few seconds, at most once an hour ' +
            'per action. When an annotator does an action mostly by hotkey (more than half of the presses in ' +
            'the last hour), its hint stays away for three days.',
        'удалённая учётная запись, ID {0}': 'deleted account, ID {0}',
        'Пользователи не найдены': 'No users found',
        'Поиск…': 'Searching…',
        'Не удалось выполнить поиск.': 'The search failed.',
        'Не удалось загрузить настройки.': 'The settings could not be loaded.',
        Повторить: 'Try again',
        'Убрать из списка: {0}': 'Remove from the list: {0}',
        'Убрать из списка': 'Remove from the list',
        'Технических учётных записей нет.': 'There are no technical accounts.',
        'Добавить учётную запись': 'Add an account',
        'Поиск пользователей по имени': 'Search users by name',
        'уже в списке': 'already listed',
        'Настройки Team Analytics': 'Team Analytics settings',
        Сохранить: 'Save',
        Закрыть: 'Close',
        'Технические учётные записи': 'Technical accounts',
        'Изменение применяется ко всем прошлым периодам при следующей загрузке страницы.':
            'The change applies to every past period the next time the page loads.',
        'Подсказки о горячих клавишах': 'Hotkey hints',
        'Показывать подсказки аннотаторам': 'Show hints to annotators',
        'Изменение действует для каждого пользователя после следующей загрузки страницы CVAT.':
            'The change reaches each user the next time CVAT loads for them.',
        Фигуры: 'Shapes',
        Боксы: 'Boxes',
        'Все фигуры': 'All shapes',
        боксы: 'boxes',
        'Создано боксов': 'Boxes created',
        'Ср. время на бокс': 'Avg. time per box',
        'Среднее время на бокс': 'Average time per box',
        'количество и среднее время на бокс': 'count and average time per box',
        'Операции с боксами': 'Box operations',
        'Как создаются боксы': 'How boxes are created',
        Объекты: 'Objects',
        объекты: 'objects',
        'Создано объектов': 'Objects created',
        'Ср. время на объект': 'Avg. time per object',
        'Среднее время на объект': 'Average time per object',
        'количество и среднее время на объект': 'count and average time per object',
        'Операции с объектами': 'Object operations',
        'Как создаются объекты': 'How objects are created',
        'Организация {0}': 'Organization {0}',
        'Все организации и личные пространства': 'All organizations and personal workspaces',
        'Страница Team Analytics недоступна': 'Team Analytics is not available',
        [
            'Эта страница только для администраторов этого экземпляра CVAT. Сервер проверяет то же самое, ' +
            'прежде чем вернуть какие-либо данные, поэтому прямая ссылка ничего не покажет.'
        ]:
            'This page is only for administrators of this CVAT instance. The server checks the same before it ' +
            'returns any data, so a direct link shows nothing.',
        'Назад к задачам': 'Back to tasks',
        'Сеанс завершён': 'Your session has ended',
        'Войдите снова, чтобы увидеть Team Analytics.': 'Sign in again to see Team Analytics.',
        ' · работа в заданиях': ' · work in jobs',
        Настройки: 'Settings',
        'часов в месяц': 'hours a month',
        'часов в неделю': 'hours a week',
        'нарисовано, вставлено и распространено': 'drawn, pasted and propagated',
        'секунды, все способы аннотаторов': 'seconds, all annotator methods',
        'Доля горячих клавиш': 'Hotkey share',
        'процент от действий клавишами и мышью': 'percent of keyboard and mouse actions',
        'работали в выбранном проекте': 'worked in the selected project',
        'Активные аннотаторы': 'Active annotators',
        '{0} из {1}': '{0} of {1}',
        'Точное значение: {0}': 'Exact value: {0}',
        'аннотаторами · плюс {0} моделью': 'by annotators · plus {0} by the model',
        аннотаторами: 'by annotators',
        'на создание одного': 'to create one',
        'Модель: {0}, созданные встроенным детектором.': 'Model: {0} made by the built-in detector.',
        'или созданные встроенным детектором. Повторная загрузка технической учётной записью учитывается снова.':
            'or made by the built-in detector. A repeated upload by a technical account is counted again.',
        'Каждый способ создания считается отдельно': 'Each way of creating is counted separately',
        Способ: 'Method',
        'Ср. время': 'Avg. time',
        '{0}–{1} из {2}': '{0}–{1} of {2}',
        'Не удалось загрузить подробности.': 'The details could not be loaded.',
        'Этот период ещё не обработан.': 'This period is not processed yet.',
        'В этом периоде нет работы в заданиях': 'There is no work in jobs in this period',
        'Строки таблицы': 'Table rows',
        'Не удалось обновить подробности; в таблице данные для прежнего выбора.':
            'The details could not be updated; the table shows the data of the previous selection.',
        Сессии: 'Sessions',
        'Сохранённые боксы': 'Saved boxes',
        Подгонки: 'Alignments',
        Удаления: 'Deletions',
        'Ср. время создания': 'Avg. creation time',
        Назад: 'Back',
        Вперёд: 'Next',
        [
            'Подсказка о горячей клавише появляется у аннотатора после действий мышью, для которых есть ' +
            'горячая клавиша. Подсказки не входят в действия.'
        ]:
            'A hotkey hint appears to an annotator after mouse actions that have a hotkey. Hints are not ' +
            'counted as actions.',
        'Использование горячих клавиш в этом периоде не записывалось': 'Hotkey use was not recorded in this period',
        [
            'Горячие клавиши и действия мышью записываются со дня запуска нового учёта действий. Чтобы увидеть ' +
            'их, выберите более поздний период.'
        ]:
            'Hotkeys and mouse actions are recorded from the day the new activity logging started. To see ' +
            'them, choose a later period.',
        'Действия мышью': 'Mouse actions',
        'Показано подсказок': 'Hints shown',
        'Точное значение: {0}. {1}': 'Exact value: {0}. {1}',
        [
            'Действие мышью — это щелчок по кнопке, меню или элементу боковой панели. Щелчки по самому холсту ' +
            '— это рисование и правка, поэтому с горячими клавишами они не сравниваются.'
        ]:
            'A mouse action is a click on a button, a menu or a sidebar control. Clicks on the canvas itself ' +
            'are drawing and editing, so they are not compared with hotkeys.',
        'Самые частые горячие клавиши': 'Most used hotkeys',
        'В этом периоде нет действий горячими клавишами': 'There are no hotkey actions in this period',
        '{0}, начато: ': '{0}, started: ',
        '{0}: {1}% горячей клавишей, {2}% мышью': '{0}: {1}% by hotkey, {2}% by mouse',
        '{0}% горячей клавишей / {1}% мышью': '{0}% by hotkey / {1}% by mouse',
        'Только мышью': 'Mouse only',
        Операция: 'Operation',
        'Общее время': 'Total time',
        [
            'Создание охватывает нарисованные, вставленные и распространённые объекты. Полоса под каждой ' +
            'операцией показывает, как были начаты её объекты: горячей клавишей или мышью; подгонка ' +
            'выполняется на холсте, поэтому для неё горячей клавиши нет. Среднее время считается от ' +
            'предыдущего действия до конца операции; операции с паузой 100 секунд и дольше в него не входят.'
        ]:
            'Creation covers drawn, pasted and propagated objects. The bar under each operation shows how its ' +
            'objects were started: by hotkey or by mouse; alignment is done on the canvas, so it has no ' +
            'hotkey. The average time runs from the previous action to the end of the operation; operations ' +
            'with a pause of 100 seconds or longer are left out of it.',
        'Непрерывные интервалы работы · {0} всего': 'Continuous intervals of work · {0} in total',
        'в среднем {0}': '{0} on average',
        'в этом периоде сессий нет': 'no sessions in this period',
        '{0} с {1}': '{0} of {1}',
        неделя: 'week',
        Неделя: 'Week',
        '{0} из {1}\u00a0{2}': '{0} of {1}\u00a0{2}',
        'Чтобы добавить проект, уберите один из выбранных': 'To add a project, remove one of the selected',
        'Чтобы добавить аннотатора, уберите одного из выбранных': 'To add an annotator, remove one of the selected',
        Значения: 'Values',
        'До нового учёта действий не записывалось': 'Not recorded before the new activity logging',
        'До нового учёта действий не записывалось: {0}': 'Not recorded before the new activity logging: {0}',
        'Одновременно — не более {0}. {1}.': '{0} at most at a time. {1}.',
        'Ничего не найдено': 'Nothing found',
        'Ещё совпадений: {0}. Введите текст, чтобы сузить список.': 'More matches: {0}. Type to narrow the list.',
        'Не удалось загрузить динамику.': 'The trends could not be loaded.',
        'Загрузка динамики…': 'Loading trends…',
        '{0} · последние 12 {1}': '{0} · last 12 {1}',
        месяцев: 'months',
        недель: 'weeks',
        'Не удалось обновить динамику; на графиках данные для прежнего выбора.':
            'The trends could not be updated; the charts show the data of the previous selection.',
        'Не удалось загрузить динамику. Запрос повторится при смене фильтров.':
            'The trends could not be loaded. They will be asked for again when the filters change.',
        'Шаг динамики': 'Trend step',
        Недели: 'Weeks',
        Месяцы: 'Months',
        Сравнение: 'Comparison',
        'Показано: {0}. Сравнить:': 'Shown: {0}. Compare:',
        'Убрать из сравнения: {0}': 'Remove from the comparison: {0}',
        'Добавить в сравнение: {0}': 'Add to the comparison: {0}',
        '{0}: {1}, без разбивки по операциям': '{0}: {1}, not split by operation',
        'по задачам': 'by task',
        ' по неделям': ' by week',
        ' по дням': ' by day',
        'Часы рабочего времени, как их считает сервер': 'Hours of working time as the server counts them',
        'Куда уходит': 'Use of',
        'рабочее время': 'working time',
        '{0} · {1} рабочего времени': '{0} · {1} of working time',
    },
    // the forms for 1 and for the rest, by the Russian form for 1 (plural.ts)
    forms: {
        '{0}, более {1}\u00a0минуты назад. Недавняя работа может быть не учтена.': [
            '{0}, more than {1}\u00a0minute ago. Recent work may be missing.',
            '{0}, more than {1}\u00a0minutes ago. Recent work may be missing.',
        ],
        проект: ['project', 'projects'],
        аннотатор: ['annotator', 'annotators'],
        задача: ['task', 'tasks'],
        подсказка: ['hint', 'hints'],
        'подсказка показана': ['hint shown', 'hints shown'],
        'горячая клавиша': ['hotkey', 'hotkeys'],
        действие: ['action', 'actions'],
        '{0}дня': ['{0}day', '{0}days'],
        день: ['day', 'days'],
        'в {0}\u00a0проекте': ['in {0}\u00a0project', 'in {0}\u00a0projects'],
        'Модель: {0}, сохранённые {1}технической учётной записью {2}': [
            'Model: {0} saved by {1}technical account {2}',
            'Model: {0} saved by {1}technical accounts {2}',
        ],
        'В этом периоде сохранён {0}\u00a0однокадровый бокс, все способы вместе.': [
            '{0}\u00a0single-frame box was saved in this period, all methods together.',
            '{0}\u00a0single-frame boxes were saved in this period, all methods together.',
        ],
        '{0}\u00a0техническая учётная запись не входит в списки аннотаторов': [
            '{0}\u00a0technical account is left out of the lists of annotators',
            '{0}\u00a0technical accounts are left out of the lists of annotators',
        ],
        '{0}\u00a0действие горячей клавишей из {1}': [
            '{0}\u00a0hotkey action of {1}',
            '{0}\u00a0hotkey actions of {1}',
        ],
        '{0}\u00a0другая горячая клавиша не показана': [
            '{0}\u00a0other hotkey is not shown',
            '{0}\u00a0other hotkeys are not shown',
        ],
        месяца: ['month', 'months'],
        недели: ['week', 'weeks'],
        'Ещё {0}проект не показан': ['{0}more project is not shown', '{0}more projects are not shown'],
        'Ещё {0}задача не показана': ['{0}more task is not shown', '{0}more tasks are not shown'],
        'Ещё {0}аннотатор не показан': ['{0}more annotator is not shown', '{0}more annotators are not shown'],
    },
};

export default messages;
