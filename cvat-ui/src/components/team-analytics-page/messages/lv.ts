// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

// The texts of the page in Latvian, by the Russian text used in the source (language.ts).

import { Messages } from './types';

const messages: Messages = {
    texts: {
        Нарисовано: 'Uzzīmēts',
        Вставлено: 'Ielīmēts',
        Распространено: 'Izplatīts',
        Модель: 'Modelis',
        Сессия: 'Sesija',
        'Рабочее время': 'Darba laiks',
        'Время на операцию': 'Laiks vienai darbībai',
        Прочее: 'Cits',
        [
            'Один непрерывный интервал работы одного человека в заданиях, не длиннее суток. Пауза дольше пяти ' +
            'минут завершает сессию. Для отдельного проекта сессия учитывается, если она затронула этот ' +
            'проект, а её длина — только время, проведённое в нём.'
        ]:
            'Viens nepārtraukts vienas personas darba intervāls uzdevumos, ne ilgāks par diennakti. Pauze, kas ' +
            'ilgāka par piecām minūtēm, beidz sesiju. Atsevišķam projektam sesiju ieskaita, ja tā skāra šo ' +
            'projektu, un tās garums ir tikai tajā pavadītais laiks.',
        [
            'Время, которое сервер считает отработанным, — тот же показатель, что показывает Grafana. Это ' +
            'единственный итог: любая разбивка времени в сумме даёт его.'
        ]:
            'Laiks, ko serveris uzskata par nostrādātu, — tas pats rādītājs, ko rāda Grafana. Tā ir vienīgā ' +
            'kopsumma: jebkurš laika sadalījums summā dod to.',
        [
            'Время от предыдущего действия человека до конца операции, поэтому поиск, решение и наведение ' +
            'входят в него. Щелчок по кнопке действием не считается. Операция с паузой 100 секунд и дольше не ' +
            'входит в среднее.'
        ]:
            'Laiks no personas iepriekšējās darbības līdz operācijas beigām, tāpēc tajā ietilpst meklēšana, ' +
            'lēmuma pieņemšana un mērķēšana. Klikšķi uz pogas par darbību neuzskata. Operāciju ar 100 sekunžu ' +
            'vai ilgāku pauzi vidējā rādītājā neieskaita.',
        [
            'Создано без рисования человеком: сохранено технической учётной записью или получено встроенным ' +
            'детектором. У боксов модели есть количество, но нет времени.'
        ]:
            'Izveidots bez cilvēka zīmēšanas: saglabājis tehniskais konts vai ieguvis iebūvētais detektors. ' +
            'Modeļa rāmjiem ir skaits, bet nav laika.',
        [
            'Рабочее время, про которое неизвестно, на что оно ушло: например, время после последнего действия ' +
            'перед выходом из задания или одновременная работа в нескольких вкладках.'
        ]:
            'Darba laiks, par kuru nav zināms, kam tas tika patērēts: piemēram, laiks pēc pēdējās darbības ' +
            'pirms iziešanas no uzdevuma vai vienlaicīgs darbs vairākās cilnēs.',
        'Не удалось загрузить Team Analytics': 'Neizdevās ielādēt Team Analytics',
        'Сервис аналитики не ответил. Остальные разделы CVAT не затронуты. Повторите попытку позже.':
            'Analītikas pakalpojums neatbildēja. Pārējās CVAT sadaļas nav skartas. Mēģiniet vēlreiz vēlāk.',
        'Аннотатор #{0}': 'Anotētājs #{0}',
        'Проект #{0}': 'Projekts #{0}',
        Проект: 'Projekts',
        'Все проекты': 'Visi projekti',
        Аннотатор: 'Anotētājs',
        'Все аннотаторы': 'Visi anotētāji',
        'Загрузка…': 'Ielādē…',
        'Этот период ещё не обработан': 'Šis periods vēl nav apstrādāts',
        'Не удалось загрузить список': 'Neizdevās ielādēt sarakstu',
        'По этому запросу ничего не найдено': 'Šim vaicājumam nekas nav atrasts',
        'Показать все проекты': 'Rādīt visus projektus',
        'Показать всех аннотаторов': 'Rādīt visus anotētājus',
        'Поиск проектов': 'Meklēt projektus',
        'Поиск аннотаторов': 'Meklēt anotētājus',
        '{0}\u00a0ч': '{0}\u00a0h',
        '{0}\u00a0с': '{0}\u00a0s',
        '{0}\u00a0мин': '{0}\u00a0min',
        '{0}\u00a0млн': '{0}\u00a0milj.',
        '{0}\u00a0тыс.': '{0}\u00a0tūkst.',
        'Без проекта': 'Bez projekta',
        'Задача #{0}': 'Uzdevums #{0}',
        'обновление каждую минуту': 'atjaunina katru minūti',
        'обновление каждые {0}\u00a0мин': 'atjaunina ik pēc {0}\u00a0min',
        'Данные на {0} · {1}': 'Dati uz {0} · {1}',
        'Ещё не обновлялось': 'Vēl nav atjaunināts',
        'Последнее обновление показателей: {0}': 'Rādītāji pēdējoreiz atjaunināti: {0}',
        'Показатели ещё не обновлялись. Недавняя работа может быть не учтена.':
            'Rādītāji vēl nav atjaunināti. Nesenais darbs var nebūt ieskaitīts.',
        'Полный вид': 'Pilns skats',
        'Показать все {0} в полном виде': 'Rādīt visus {0} pilnajā skatā',
        Сортировка: 'Kārtošana',
        'По значению': 'Pēc vērtības',
        'По имени': 'Pēc nosaukuma',
        Строки: 'Rindas',
        Аннотаторы: 'Anotētāji',
        Проекты: 'Projekti',
        'По этому запросу ничего не найдено.': 'Šim vaicājumam nekas nav atrasts.',
        Доля: 'Daļa',
        'Найти аннотатора': 'Atrast anotētāju',
        'Найти проект': 'Atrast projektu',
        'Найти задачу': 'Atrast uzdevumu',
        Задача: 'Uzdevums',
        'Цвета полос': 'Joslu krāsas',
        '{0} · {1} всего': '{0} · kopā {1}',
        'Выберите строку, чтобы открыть задачу в новой вкладке.':
            'Izvēlieties rindu, lai atvērtu uzdevumu jaunā cilnē.',
        'Выберите строку, чтобы отфильтровать всю страницу.': 'Izvēlieties rindu, lai filtrētu visu lapu.',
        'Подсказка показана, горячая клавиша не использовалась': 'Padoms parādīts, īsinājumtaustiņš nav izmantots',
        'Найти действие или клавишу': 'Atrast darbību vai taustiņu',
        Действие: 'Darbība',
        Клавиша: 'Taustiņš',
        Действия: 'Darbības',
        Подсказки: 'Padomi',
        'Действия горячими клавишами': 'Darbības ar īsinājumtaustiņiem',
        Создано: 'Izveidots',
        'Ср. создание': 'Vid. izveide',
        Подогнано: 'Pielāgots',
        'Ср. подгонка': 'Vid. pielāgošana',
        'Смены класса': 'Klases maiņas',
        'Ср. смена': 'Vid. maiņa',
        Удалено: 'Dzēsts',
        'Ср. удаление': 'Vid. dzēšana',
        'Ср. нарисовано': 'Vid. uzzīmēts',
        'Ср. вставлено': 'Vid. ielīmēts',
        'Ср. распространено': 'Vid. izplatīts',
        'Все способы аннотаторов': 'Visi anotētāju veidi',
        'Ср. по всем': 'Vid. visiem',
        'Не записано': 'Nav reģistrēts',
        'Нет данных о рабочем времени': 'Nav datu par darba laiku',
        'Все значения': 'Visas vērtības',
        'Неделя с ': 'Nedēļa no ',
        'Рабочее время по неделям': 'Darba laiks pa nedēļām',
        'Рабочее время по дням': 'Darba laiks pa dienām',
        '{0} · часы рабочего времени, как их считает сервер · {1} · {2}':
            '{0} · darba laika stundas, kā tās skaita serveris · {1} · {2}',
        'Использование горячих клавиш': 'Īsinājumtaustiņu lietojums',
        '{0} · число вызовов каждого действия горячей клавишей · {1} · {2}':
            '{0} · cik reižu katra darbība veikta ar īsinājumtaustiņu · {1} · {2}',
        'по проектам': 'pa projektiem',
        'по аннотаторам': 'pa anotētājiem',
        'Рабочее время по задачам': 'Darba laiks pa uzdevumiem',
        '{0} · часы по операциям · {1} · {2}': '{0} · stundas pa operācijām · {1} · {2}',
        'Куда уходит рабочее время {0}': 'Kam tiek tērēts darba laiks {0}',
        'Рабочее время {0}': 'Darba laiks {0}',
        '{0} · часы по операциям · {1}': '{0} · stundas pa operācijām · {1}',
        'Не удалось загрузить список. Запрос повторится при изменении выбора.':
            'Neizdevās ielādēt sarakstu. Pieprasījums tiks atkārtots, kad mainīsies izvēle.',
        'Назад к обзору': 'Atpakaļ uz pārskatu',
        'Не удалось обновить список; показаны данные для прежнего выбора.':
            'Neizdevās atjaunināt sarakstu; redzami iepriekšējās izvēles dati.',
        'Ещё не обработано': 'Vēl nav apstrādāts',
        'Готово с {0}': 'Gatavs no {0}',
        'Пока ничего не готово': 'Pagaidām nekas nav gatavs',
        '{0} из {1}\u00a0': '{0} no {1}\u00a0',
        'Обработка истории': 'Vēstures apstrāde',
        'Обработанная история': 'Apstrādātā vēsture',
        [
            'Сначала обрабатываются последние дни. Более ранние даты становятся доступны по мере обработки; ' +
            'страница никогда не показывает период, обработанный лишь частично.'
        ]:
            'Vispirms tiek apstrādātas pēdējās dienas. Agrāki datumi kļūst pieejami apstrādes gaitā; lapa ' +
            'nekad nerāda tikai daļēji apstrādātu periodu.',
        'История пересчитывается по новым правилам': 'Vēsture tiek pārrēķināta pēc jaunajiem noteikumiem',
        'Пересчитанная история': 'Pārrēķinātā vēsture',
        [
            'Сначала пересчитываются последние дни. Остальные дни пока показаны по прежним правилам, поэтому ' +
            'доли и среднее время могут измениться, пока пересчёт не закончится.'
        ]:
            'Vispirms tiek pārrēķinātas pēdējās dienas. Pārējās dienas pagaidām rādītas pēc iepriekšējiem ' +
            'noteikumiem, tāpēc daļas un vidējais laiks var mainīties, līdz pārrēķins beigsies.',
        [
            'Показатели появятся, когда будет обработан каждый день периода, поэтому неполный итог не ' +
            'показывается. А пока выберите более короткий период.'
        ]:
            'Rādītāji parādīsies, kad būs apstrādāta katra perioda diena, tāpēc nepilnīga kopsumma netiek ' +
            'rādīta. Pagaidām izvēlieties īsāku periodu.',
        'Для динамики нужно не менее трёх полных недель. Пока нет ни одной.':
            'Dinamikai vajadzīgas vismaz trīs pilnas nedēļas. Pagaidām nav gatava neviena.',
        'Для динамики нужно не менее трёх полных недель. Пока готова одна.':
            'Dinamikai vajadzīgas vismaz trīs pilnas nedēļas. Pagaidām gatava viena.',
        'Для динамики нужно не менее трёх полных недель. Пока готовы две.':
            'Dinamikai vajadzīgas vismaz trīs pilnas nedēļas. Pagaidām gatavas divas.',
        'Динамика появится по мере обработки истории': 'Dinamika parādīsies vēstures apstrādes gaitā',
        'Язык страницы': 'Lapas valoda',
        'Этот период записан до перехода на новый учёт действий':
            'Šis periods reģistrēts pirms jaunās darbību uzskaites',
        [
            'Старые события не указывают, какая фигура была изменена, поэтому операции и время ниже относятся ' +
            'ко всем фигурам. Смены класса и использование горячих клавиш не записывались и учитываются со дня ' +
            'запуска нового учёта действий. Проекты, сессии, рабочее время и число сохранённых боксов учтены ' +
            'полностью.'
        ]:
            'Vecie notikumi nenorāda, kura figūra tika mainīta, tāpēc tālāk redzamās operācijas un laiks ' +
            'attiecas uz visām figūrām. Klases maiņas un īsinājumtaustiņu lietojums netika reģistrēti un tiek ' +
            'skaitīti no jaunās darbību uzskaites sākuma dienas. Projekti, sesijas, darba laiks un saglabāto ' +
            'rāmju skaits ir ieskaitīti pilnībā.',
        'Новый учёт действий начался {0}': 'Jaunās darbību uzskaites sākums: {0}',
        [
            'Показатели по боксам, смены класса и использование горячих клавиш охватывают только дни после ' +
            'этой даты; в режиме «Все фигуры» операции до неё тоже учтены. Проекты, сессии, рабочее время и ' +
            'число сохранённых боксов охватывают весь период.'
        ]:
            'Rāmju rādītāji, klases maiņas un īsinājumtaustiņu lietojums aptver tikai dienas kopš šī datuma; ' +
            'režīmā “Visas figūras” ieskaitītas arī agrākās operācijas. Projekti, sesijas, darba laiks un ' +
            'saglabāto rāmju skaits aptver visu periodu.',
        Создание: 'Izveide',
        Подгонка: 'Pielāgošana',
        'Смена класса': 'Klases maiņa',
        Удаление: 'Dzēšana',
        'Другие фигуры': 'Citas figūras',
        'Другие правки': 'Citi labojumi',
        'Просмотр кадров': 'Kadru skatīšana',
        'За 14 дней': 'Pēdējās 14 dienas',
        'За 12 месяцев': 'Pēdējie 12 mēneši',
        ' · по сегодня': ' · līdz šodienai',
        Месяц: 'Mēnesis',
        'За 7 дней': 'Pēdējās 7 dienas',
        'Выберите начало периода': 'Izvēlieties perioda sākumu',
        'Выберите конец периода': 'Izvēlieties perioda beigas',
        'Укажите даты по сегодня включительно, не более 366 дней':
            'Norādiet datumus līdz šodienai ieskaitot, ne vairāk par 366 dienām',
        '{0} · включительно': '{0} · ieskaitot',
        Период: 'Periods',
        'Свой период': 'Cits periods',
        Начало: 'Sākums',
        Конец: 'Beigas',
        'ДД.ММ.ГГГГ': 'DD.MM.GGGG',
        'Назад на месяц': 'Mēnesi atpakaļ',
        'Вперёд на месяц': 'Mēnesi uz priekšu',
        Пн: 'P',
        Вт: 'O',
        Ср: 'T',
        Чт: 'C',
        Пт: 'Pk',
        Сб: 'S',
        Вс: 'Sv',
        Отмена: 'Atcelt',
        Применить: 'Lietot',
        месяц: 'mēnesis',
        период: 'periods',
        Предыдущий: 'Iepriekšējais',
        Следующий: 'Nākamais',
        'Выбрать период': 'Izvēlēties periodu',
        Сегодня: 'Šodien',
        Вчера: 'Vakar',
        'Последние 7 дней': 'Pēdējās 7 dienas',
        'Последние 14 дней': 'Pēdējās 14 dienas',
        'Последние 30 дней': 'Pēdējās 30 dienas',
        'Этот месяц': 'Šis mēnesis',
        'Прошлый месяц': 'Iepriekšējais mēnesis',
        'Итоги периода': 'Perioda kopsavilkums',
        'Сколько людей работало, сколько сделано и как рабочее время легло на дни и задачи':
            'Cik cilvēku strādāja, cik paveikts un kā darba laiks sadalījās pa dienām un uzdevumiem',
        'На что уходит время': 'Kam tiek tērēts laiks',
        'Какие операции забирают рабочее время, сколько объектов они дают и как быстро':
            'Kuras operācijas aizņem darba laiku, cik objektu tās dod un cik ātri',
        'Кто и где работал': 'Kas un kur strādāja',
        'Где сосредоточено рабочее время.': 'Kur koncentrējas darba laiks.',
        'Клавиатура и мышь': 'Tastatūra un pele',
        'Действия горячими клавишами в сравнении с действиями мышью по элементам управления':
            'Darbības ar īsinājumtaustiņiem salīdzinājumā ar peles darbībām uz vadīklām',
        Динамика: 'Dinamika',
        'Последние 12 недель, независимо от выбранного выше периода':
            'Pēdējās 12 nedēļas neatkarīgi no augstāk izvēlētā perioda',
        Подробности: 'Detalizēti',
        'Отсортировано по рабочему времени': 'Kārtots pēc darba laika',
        'Последние 12 месяцев, независимо от выбранного выше периода':
            'Pēdējie 12 mēneši neatkarīgi no augstāk izvēlētā perioda',
        Разделы: 'Sadaļas',
        [
            'Сохранение не завершилось, поэтому список мог не измениться. Откройте настройки снова, чтобы ' +
            'увидеть сохранённый список.'
        ]:
            'Saglabāšana netika pabeigta, tāpēc saraksts varēja nemainīties. Atveriet iestatījumus vēlreiz, ' +
            'lai redzētu saglabāto sarakstu.',
        'Сервер не принял список: {0}': 'Serveris nepieņēma sarakstu: {0}',
        'Список отклонён.': 'Saraksts noraidīts.',
        'Сеанс завершён. Войдите снова, чтобы сохранить.': 'Seanss ir beidzies. Piesakieties vēlreiz, lai saglabātu.',
        'Настройки Team Analytics могут менять только администраторы.':
            'Team Analytics iestatījumus var mainīt tikai administratori.',
        [
            'Техническая учётная запись — это учётная запись пользователя, которая представляет ' +
            'автоматизированный процесс, а не человека. В списки людей она не попадает, а каждый сохранённый ' +
            'ею бокс учитывается как бокс модели.'
        ]:
            'Tehniskais konts ir lietotāja konts, kas pārstāv automatizētu procesu, nevis cilvēku. Cilvēku ' +
            'sarakstos tas netiek iekļauts, un katrs tā saglabātais rāmis tiek skaitīts kā modeļa rāmis.',
        [
            'Когда аннотатор в третий раз за час делает мышью то, для чего есть горячая клавиша, в углу холста ' +
            'на несколько секунд появляется подсказка с этой клавишей: не чаще раза в час для одного действия. ' +
            'Когда аннотатор делает действие в основном горячей клавишей (за последний час нажатий клавиши ' +
            'больше половины), подсказка для него не появляется три дня.'
        ]:
            'Kad anotētājs stundas laikā trešo reizi ar peli izdara to, kam ir īsinājumtaustiņš, audekla stūrī ' +
            'uz dažām sekundēm parādās padoms ar šo taustiņu: vienai darbībai ne biežāk kā reizi stundā. Kad ' +
            'anotētājs darbību galvenokārt veic ar īsinājumtaustiņu (pēdējā stundā vairāk nekā pusē gadījumu), ' +
            'padoms viņam neparādās trīs dienas.',
        'удалённая учётная запись, ID {0}': 'dzēsts konts, ID {0}',
        'Пользователи не найдены': 'Lietotāji nav atrasti',
        'Поиск…': 'Meklē…',
        'Не удалось выполнить поиск.': 'Meklēšana neizdevās.',
        'Не удалось загрузить настройки.': 'Neizdevās ielādēt iestatījumus.',
        Повторить: 'Atkārtot',
        'Убрать из списка: {0}': 'Noņemt no saraksta: {0}',
        'Убрать из списка': 'Noņemt no saraksta',
        'Технических учётных записей нет.': 'Tehnisko kontu nav.',
        'Добавить учётную запись': 'Pievienot kontu',
        'Поиск пользователей по имени': 'Meklēt lietotājus pēc vārda',
        'уже в списке': 'jau sarakstā',
        'Настройки Team Analytics': 'Team Analytics iestatījumi',
        Сохранить: 'Saglabāt',
        Закрыть: 'Aizvērt',
        'Технические учётные записи': 'Tehniskie konti',
        'Изменение применяется ко всем прошлым периодам при следующей загрузке страницы.':
            'Izmaiņas attiecas uz visiem iepriekšējiem periodiem nākamajā lapas ielādes reizē.',
        'Подсказки о горячих клавишах': 'Īsinājumtaustiņu padomi',
        'Показывать подсказки аннотаторам': 'Rādīt padomus anotētājiem',
        'Изменение действует для каждого пользователя после следующей загрузки страницы CVAT.':
            'Izmaiņas stājas spēkā katram lietotājam pēc nākamās CVAT lapas ielādes.',
        Фигуры: 'Figūras',
        Боксы: 'Rāmji',
        'Все фигуры': 'Visas figūras',
        боксы: 'rāmji',
        'Создано боксов': 'Izveidoti rāmji',
        'Ср. время на бокс': 'Vid. laiks vienam rāmim',
        'Среднее время на бокс': 'Vidējais laiks vienam rāmim',
        'количество и среднее время на бокс': 'skaits un vidējais laiks vienam rāmim',
        'Операции с боксами': 'Operācijas ar rāmjiem',
        'Как создаются боксы': 'Kā tiek veidoti rāmji',
        Объекты: 'Objekti',
        объекты: 'objekti',
        'Создано объектов': 'Izveidoti objekti',
        'Ср. время на объект': 'Vid. laiks vienam objektam',
        'Среднее время на объект': 'Vidējais laiks vienam objektam',
        'количество и среднее время на объект': 'skaits un vidējais laiks vienam objektam',
        'Операции с объектами': 'Operācijas ar objektiem',
        'Как создаются объекты': 'Kā tiek veidoti objekti',
        'Организация {0}': 'Organizācija {0}',
        'Все организации и личные пространства': 'Visas organizācijas un personīgās darbvietas',
        'Страница Team Analytics недоступна': 'Team Analytics lapa nav pieejama',
        [
            'Эта страница только для администраторов этого экземпляра CVAT. Сервер проверяет то же самое, ' +
            'прежде чем вернуть какие-либо данные, поэтому прямая ссылка ничего не покажет.'
        ]:
            'Šī lapa ir tikai šīs CVAT instances administratoriem. Serveris pārbauda to pašu, pirms atgriež ' +
            'jebkādus datus, tāpēc tieša saite neko neparādīs.',
        'Назад к задачам': 'Atpakaļ uz uzdevumiem',
        'Сеанс завершён': 'Seanss ir beidzies',
        'Войдите снова, чтобы увидеть Team Analytics.': 'Piesakieties vēlreiz, lai redzētu Team Analytics.',
        ' · работа в заданиях': ' · darbs uzdevumos',
        Настройки: 'Iestatījumi',
        'часов в месяц': 'stundas mēnesī',
        'часов в неделю': 'stundas nedēļā',
        'нарисовано, вставлено и распространено': 'uzzīmēts, ielīmēts un izplatīts',
        'секунды, все способы аннотаторов': 'sekundes, visi anotētāju veidi',
        'Доля горячих клавиш': 'Īsinājumtaustiņu daļa',
        'процент от действий клавишами и мышью': 'procenti no tastatūras un peles darbībām',
        'работали в выбранном проекте': 'strādāja izvēlētajā projektā',
        'Активные аннотаторы': 'Aktīvie anotētāji',
        '{0} из {1}': '{0} no {1}',
        'Точное значение: {0}': 'Precīza vērtība: {0}',
        'аннотаторами · плюс {0} моделью': 'anotētāji · papildus {0} modelis',
        аннотаторами: 'anotētāji',
        'на создание одного': 'viena objekta izveidei',
        'Модель: {0}, созданные встроенным детектором.': 'Modelis: {0}, ko izveidojis iebūvētais detektors.',
        'или созданные встроенным детектором. Повторная загрузка технической учётной записью учитывается снова.':
            'vai izveidojis iebūvētais detektors. Tehniskā konta atkārtota augšupielāde tiek skaitīta vēlreiz.',
        'Каждый способ создания считается отдельно': 'Katrs izveides veids tiek skaitīts atsevišķi',
        Способ: 'Veids',
        'Ср. время': 'Vid. laiks',
        '{0}–{1} из {2}': '{0}–{1} no {2}',
        'Не удалось загрузить подробности.': 'Neizdevās ielādēt detalizētos datus.',
        'Этот период ещё не обработан.': 'Šis periods vēl nav apstrādāts.',
        'В этом периоде нет работы в заданиях': 'Šajā periodā nav darba uzdevumos',
        'Строки таблицы': 'Tabulas rindas',
        'Не удалось обновить подробности; в таблице данные для прежнего выбора.':
            'Neizdevās atjaunināt detalizētos datus; tabulā redzami iepriekšējās izvēles dati.',
        Сессии: 'Sesijas',
        'Сохранённые боксы': 'Saglabātie rāmji',
        Подгонки: 'Pielāgošanas',
        Удаления: 'Dzēšanas',
        'Ср. время создания': 'Vid. izveides laiks',
        Назад: 'Atpakaļ',
        Вперёд: 'Uz priekšu',
        [
            'Подсказка о горячей клавише появляется у аннотатора после действий мышью, для которых есть ' +
            'горячая клавиша. Подсказки не входят в действия.'
        ]:
            'Īsinājumtaustiņa padoms anotētājam parādās pēc peles darbībām, kurām ir īsinājumtaustiņš. Padomi ' +
            'netiek skaitīti kā darbības.',
        'Использование горячих клавиш в этом периоде не записывалось':
            'Īsinājumtaustiņu lietojums šajā periodā netika reģistrēts',
        [
            'Горячие клавиши и действия мышью записываются со дня запуска нового учёта действий. Чтобы увидеть ' +
            'их, выберите более поздний период.'
        ]:
            'Īsinājumtaustiņi un peles darbības tiek reģistrētas no jaunās darbību uzskaites sākuma dienas. ' +
            'Lai tās redzētu, izvēlieties vēlāku periodu.',
        'Действия мышью': 'Peles darbības',
        'Показано подсказок': 'Parādītie padomi',
        'Точное значение: {0}. {1}': 'Precīza vērtība: {0}. {1}',
        [
            'Действие мышью — это щелчок по кнопке, меню или элементу боковой панели. Щелчки по самому холсту ' +
            '— это рисование и правка, поэтому с горячими клавишами они не сравниваются.'
        ]:
            'Peles darbība ir klikšķis uz pogas, izvēlnes vai sānjoslas elementa. Klikšķi uz paša audekla ir ' +
            'zīmēšana un labošana, tāpēc ar īsinājumtaustiņiem tos nesalīdzina.',
        'Самые частые горячие клавиши': 'Biežāk lietotie īsinājumtaustiņi',
        'В этом периоде нет действий горячими клавишами': 'Šajā periodā nav darbību ar īsinājumtaustiņiem',
        '{0}, начато: ': '{0}, sākts: ',
        '{0}: {1}% горячей клавишей, {2}% мышью': '{0}: {1}% ar īsinājumtaustiņu, {2}% ar peli',
        '{0}% горячей клавишей / {1}% мышью': '{0}% ar īsinājumtaustiņu / {1}% ar peli',
        'Только мышью': 'Tikai ar peli',
        Операция: 'Operācija',
        'Общее время': 'Kopējais laiks',
        [
            'Создание охватывает нарисованные, вставленные и распространённые объекты. Полоса под каждой ' +
            'операцией показывает, как были начаты её объекты: горячей клавишей или мышью; подгонка ' +
            'выполняется на холсте, поэтому для неё горячей клавиши нет. Среднее время считается от ' +
            'предыдущего действия до конца операции; операции с паузой 100 секунд и дольше в него не входят.'
        ]:
            'Izveide aptver uzzīmētos, ielīmētos un izplatītos objektus. Josla zem katras operācijas rāda, kā ' +
            'tika sākti tās objekti: ar īsinājumtaustiņu vai peli; pielāgošana notiek uz audekla, tāpēc tai ' +
            'īsinājumtaustiņa nav. Vidējo laiku skaita no iepriekšējās darbības līdz operācijas beigām; ' +
            'operācijas ar 100 sekunžu vai ilgāku pauzi tajā neietilpst.',
        'Непрерывные интервалы работы · {0} всего': 'Nepārtraukti darba intervāli · kopā {0}',
        'в среднем {0}': 'vidēji {0}',
        'в этом периоде сессий нет': 'šajā periodā sesiju nav',
        '{0} с {1}': '{0} no {1}',
        неделя: 'nedēļa',
        Неделя: 'Nedēļa',
        '{0} из {1}\u00a0{2}': '{0} no {1}\u00a0{2}',
        'Чтобы добавить проект, уберите один из выбранных': 'Lai pievienotu projektu, noņemiet vienu no izvēlētajiem',
        'Чтобы добавить аннотатора, уберите одного из выбранных':
            'Lai pievienotu anotētāju, noņemiet vienu no izvēlētajiem',
        Значения: 'Vērtības',
        'До нового учёта действий не записывалось': 'Pirms jaunās darbību uzskaites netika reģistrēts',
        'До нового учёта действий не записывалось: {0}': 'Pirms jaunās darbību uzskaites netika reģistrēts: {0}',
        'Одновременно — не более {0}. {1}.': 'Vienlaikus ne vairāk par {0}. {1}.',
        'Ничего не найдено': 'Nekas nav atrasts',
        'Ещё совпадений: {0}. Введите текст, чтобы сузить список.':
            'Vēl atbilstību: {0}. Ievadiet tekstu, lai sašaurinātu sarakstu.',
        'Не удалось загрузить динамику.': 'Neizdevās ielādēt dinamiku.',
        'Загрузка динамики…': 'Ielādē dinamiku…',
        '{0} · последние 12 {1}': '{0} · pēdējie 12: {1}',
        месяцев: 'mēneši',
        недель: 'nedēļas',
        'Не удалось обновить динамику; на графиках данные для прежнего выбора.':
            'Neizdevās atjaunināt dinamiku; diagrammās redzami iepriekšējās izvēles dati.',
        'Не удалось загрузить динамику. Запрос повторится при смене фильтров.':
            'Neizdevās ielādēt dinamiku. Pieprasījums tiks atkārtots, kad mainīsies filtri.',
        'Шаг динамики': 'Dinamikas solis',
        Недели: 'Nedēļas',
        Месяцы: 'Mēneši',
        Сравнение: 'Salīdzinājums',
        'Показано: {0}. Сравнить:': 'Redzams: {0}. Salīdzināt:',
        'Убрать из сравнения: {0}': 'Noņemt no salīdzinājuma: {0}',
        'Добавить в сравнение: {0}': 'Pievienot salīdzinājumam: {0}',
        '{0}: {1}, без разбивки по операциям': '{0}: {1}, bez sadalījuma pa operācijām',
        'по задачам': 'pa uzdevumiem',
        ' по неделям': ' pa nedēļām',
        ' по дням': ' pa dienām',
        'Часы рабочего времени, как их считает сервер': 'Darba laika stundas, kā tās skaita serveris',
        'Куда уходит': 'Kam tiek tērēts',
        'рабочее время': 'darba laiks',
        '{0} · {1} рабочего времени': '{0} · {1} darba laika',
    },
    // the forms for 1 and for the rest, by the Russian form for 1 (plural.ts)
    forms: {
        '{0}, более {1}\u00a0минуты назад. Недавняя работа может быть не учтена.': [
            '{0}, pirms vairāk nekā {1}\u00a0minūtes. Nesenais darbs var nebūt ieskaitīts.',
            '{0}, pirms vairāk nekā {1}\u00a0minūtēm. Nesenais darbs var nebūt ieskaitīts.',
        ],
        проект: ['projekts', 'projekti'],
        аннотатор: ['anotētājs', 'anotētāji'],
        задача: ['uzdevums', 'uzdevumi'],
        подсказка: ['padoms', 'padomi'],
        'подсказка показана': ['parādīts padoms', 'parādīti padomi'],
        'горячая клавиша': ['īsinājumtaustiņš', 'īsinājumtaustiņi'],
        действие: ['darbība', 'darbības'],
        '{0}дня': ['{0}dienas', '{0}dienām'],
        день: ['diena', 'dienas'],
        'в {0}\u00a0проекте': ['{0}\u00a0projektā', '{0}\u00a0projektos'],
        'Модель: {0}, сохранённые {1}технической учётной записью {2}': [
            'Modelis: {0}, ko saglabājis {1}tehniskais konts {2}',
            'Modelis: {0}, ko saglabājuši {1}tehniskie konti {2}',
        ],
        'В этом периоде сохранён {0}\u00a0однокадровый бокс, все способы вместе.': [
            'Šajā periodā saglabāts {0}\u00a0viena kadra rāmis, visi veidi kopā.',
            'Šajā periodā saglabāti {0}\u00a0viena kadra rāmji, visi veidi kopā.',
        ],
        '{0}\u00a0техническая учётная запись не входит в списки аннотаторов': [
            '{0}\u00a0tehniskais konts nav iekļauts anotētāju sarakstos',
            '{0}\u00a0tehniskie konti nav iekļauti anotētāju sarakstos',
        ],
        '{0}\u00a0действие горячей клавишей из {1}': [
            '{0}\u00a0darbība ar īsinājumtaustiņu no {1}',
            '{0}\u00a0darbības ar īsinājumtaustiņiem no {1}',
        ],
        '{0}\u00a0другая горячая клавиша не показана': [
            'vēl {0}\u00a0īsinājumtaustiņš nav parādīts',
            'vēl {0}\u00a0īsinājumtaustiņi nav parādīti',
        ],
        месяца: ['mēneša', 'mēnešiem'],
        недели: ['nedēļas', 'nedēļām'],
        'Ещё {0}проект не показан': ['Vēl {0}projekts nav parādīts', 'Vēl {0}projekti nav parādīti'],
        'Ещё {0}задача не показана': ['Vēl {0}uzdevums nav parādīts', 'Vēl {0}uzdevumi nav parādīti'],
        'Ещё {0}аннотатор не показан': ['Vēl {0}anotētājs nav parādīts', 'Vēl {0}anotētāji nav parādīti'],
    },
};

export default messages;
