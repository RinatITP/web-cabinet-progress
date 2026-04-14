import { useState, useRef } from "react";

const ADMIN_PASSWORD = "progress2026";
const EVENT_KEY = "sem-progress-apr26";
const FILES_BASE = "/files/";

const META = {
  title: "ИИ в охране труда",
  subtitle: "Веб-кабинет участника",
  speaker: "Ринат Фатхутдинов, канд. техн. наук",
  venue: "Учебный центр «Прогресс»",
  dates: "15–17 апреля 2026",
};

const DAYS = [
  { id: "day1", title: "День 1", subtitle: "База и промптинг", emoji: "🎯", color: "#2563eb", blockIds: [1,2,3,4,5,6] },
  { id: "day2", title: "День 2", subtitle: "Автоматизация", emoji: "⚡", color: "#7c3aed", blockIds: [7,8,9,10,11] },
  { id: "day3", title: "День 3", subtitle: "Мультимедиа", emoji: "🎨", color: "#059669", blockIds: [12,13,14,15,16,17] },
];

const B = [
  // ─── DAY 1 ─────────────────────────────────────────────
  { id:1, title:"Знакомство и видение ИИ", time:"10:00–10:50", dur:"50 мин", fmt:"теория + интерактив", s:[
    {t:"info",title:"О чём этот блок",content:"Знакомство, цели, ожидания. Кейс ДЭТРА: ИИ в ОТиПБ на реальном производстве. Демо результатов за 3 дня."},
    {t:"info",title:"📝 Задание",content:"Запишите 5–7 рабочих задач, которые съедают ваше время. Список понадобится в блоке 17."},
  ]},
  { id:2, title:"Основы работы ИИ", time:"10:50–11:40", dur:"50 мин", fmt:"теория + мини-практика", s:[
    {t:"links",title:"Откройте прямо сейчас",items:[{name:"DeepSeek",url:"https://chat.deepseek.com",note:"Основной инструмент"}]},
    {t:"info",title:"Мини-практика",content:"Откройте DeepSeek и задайте ЛЮБОЙ вопрос. Разберём, почему ИИ ответил именно так."},
  ]},
  { id:3, title:"Классификация ИИ-решений и российские инструменты", time:"11:40–12:15", dur:"35 мин", fmt:"теория + демо", s:[
    {t:"links",title:"ИИ-инструменты (бесплатные, без VPN)",items:[
      {name:"DeepSeek",url:"https://chat.deepseek.com",note:"Без VPN"},
      {name:"Qwen",url:"https://chat.qwen.ai",note:"Без VPN"},
      {name:"GigaChat",url:"https://giga.chat",note:"Российский"},
      {name:"YandexGPT",url:"https://alice.yandex.ru",note:"Российский"},
      {name:"Perplexity",url:"https://www.perplexity.ai",note:"Без VPN"},
    ]},
    {t:"info",title:"Qwen — 8 возможностей",content:"Текстовый чат · Генерация изображений · Видео · Поиск · Анализ документов · Вайбкодинг · Голосовой чат · Понимание видео"},
    {t:"table",title:"Набор инструментов на семинаре",rows:[
      ["День 1 — Промптинг","DeepSeek, Qwen"],
      ["День 2 — Автоматизация","Savvy, InsightStream"],
      ["День 3 — Мультимедиа","GigaChat/Qwen, Gamma"],
    ]},
  ]},
  { id:4, title:"Практический промптинг I: режимы и первые шаги", time:"12:15–15:15", dur:"120 мин", fmt:"практика", s:[
    {t:"table",title:"4 режима — ваши «педали»",rows:[
      ["📦 Базовый","Общие вопросы, мозговой штурм"],
      ["🌐 Поиск","НПА, свежие данные, новости"],
      ["📄 Анализ файлов","Предписания, инструкции, отчёты"],
      ["🧠 Глубокое рассуждение","Анализ инцидентов, сложные решения"],
    ]},
    {t:"prompt",title:"Режим 1: Базовый",instruction:"DeepSeek, режим «Поиск» выключен.",prompt:"Создай инструкцию по охране труда для водителя грузового автомобиля",observe:"Быстро, но без ссылок на НПА."},
    {t:"prompt",title:"Режим 2: Поиск",instruction:"Включите «Search».",prompt:"Найди ссылки на нормативные документы в источниках \"Консультант Плюс\", Гарант для создания инструкции по охране труда для водителя автомобиля",observe:"Ссылки на реальные документы."},
    {t:"file",title:"📎 Скачайте инструкцию для практики",filename:"instrukciya_ot_voditel.pdf",description:"Загрузите этот файл в DeepSeek через скрепку 📎"},
    {t:"prompt",title:"Режим 3: Анализ файлов",instruction:"Скрепка 📎 → загрузите скачанный файл.",prompt:"Проанализируй инструкцию, приложенную в виде файла, и определи возможные риски при введении данного документа в работу",observe:"ИИ работает с ВАШИМ документом."},
    {t:"prompt",title:"Режим 4: Глубокое рассуждение",instruction:"Кнопка 🧠 «Глубокое мышление».",prompt:"На предприятии 3-й квартал подряд растёт количество микротравм. Предыдущие меры (повторные инструктажи, штрафы бригадирам) не помогли. Проведи системный анализ возможных корневых причин. Рассуждай пошагово.",observe:"Видна цепочка мыслей."},
    {t:"info",title:"Формула: Р-З-К-О-Ф",content:"1. Роль · 2. Задача · 3. Контекст · 4. Ограничения · 5. Формат"},
    {t:"file",title:"📎 Скачайте акт-предписание",filename:"predpisanie_obrazets.pdf",description:"Загрузите в DeepSeek через скрепку 📎 для приёмов 1–5"},
    {t:"prompt",title:"Приём 1: Формула Р-З-К-О-Ф",instruction:"Новый чат + файл предписания 📎.",prompt:"Ты — специалист по охране труда.\n\nЗадача: подготовить проект ответа на предписание.\n\nКонтекст: предписание в приложенном файле.\n\nФормат:\n1. Вводная часть\n2. Что уже выполнено\n3. Планируемые меры\n4. Сроки устранения\n5. Документы-приложения\n\nОграничения: деловой стиль, без воды, конкретные формулировки."},
    {t:"prompt",title:"Приём 2: Вопросы от ИИ",prompt:"Прежде чем писать ответ — задай мне до 5 уточняющих вопросов, чтобы результат был точным и полным.",observe:"ИИ спрашивает то, о чём вы не подумали."},
    {t:"prompt",title:"Приём 3: Ход рассуждений",prompt:"Объясни, почему ты пришёл к таким выводам. Покажи ход рассуждений."},
    {t:"prompt",title:"Приём 4: План шагов",prompt:"Составь пошаговый план подготовки ответа на предписание. Не выполняй — только план. Я скорректирую, потом дам команду выполнять."},
    {t:"prompt",title:"Приём 5: Критика",prompt:"Проверь свой ответ на предписание. Найди слабые места, ошибки в логике, риски. Какие пункты руководитель или инспектор могли бы оспорить?",observe:"Самый недооценённый приём."},
    {t:"file",title:"📎 Скачайте пример ответа",filename:"otvet_primer.pdf",description:"Используйте как эталон формата для приёма Few-shot"},
    {t:"prompt",title:"Приём 6: Few-shot",instruction:"Приложите скачанный файл-пример.",prompt:"Вот пример того, как должен выглядеть ответ на предписание [приложен файл-пример]. Используй этот формат, стиль и структуру для нового ответа."},
  ]},
  { id:5, title:"Информационная безопасность при работе с ИИ", time:"15:15–15:40", dur:"25 мин", fmt:"теория", s:[
    {t:"info",title:"🟢 Можно загружать",content:"Общие вопросы · Шаблоны без привязки · Обезличенные ситуации · Мозговой штурм"},
    {t:"info",title:"🟡 После обезличивания",content:"Внутренние документы (убрать название, ИНН) · Инциденты (убрать ФИО) · Проверки"},
    {t:"info",title:"🔴 Нельзя загружать",content:"ФИО + медосмотры · Персональные данные · Коммерческая тайна · Пароли"},
    {t:"table",title:"Чек-лист обезличивания",rows:[
      ["ФИО","«Работник А»"],["Компания","«Предприятие»"],["Адрес","«Произв. объект»"],["Даты","«В отчётном периоде»"],["ИНН/счёт","Удалить"],
    ]},
  ]},
  { id:6, title:"Практический промптинг II: разработка инструкции по ОТ", time:"15:40–17:00", dur:"80 мин", fmt:"сквозной кейс", s:[
    {t:"table",title:"6 шагов эксперта с ИИ",rows:[
      ["Шаг 0 — Наставник","Роль и методология"],["Шаг 1 — Разведка","Рамочный НПА (КАК)"],["Шаг 2 — Предмет","Предметный НПА (ЧТО)"],
      ["Шаг 3 — Адаптация","Вопросы о специфике"],["Шаг 4 — Скелет","Структура"],["Шаг 5 — Генерация","Текст по разделам"],["Шаг 6 — Верификация","Проверка ГИТ"],
    ]},
    {t:"info",title:"Учебная компания",content:"ООО «СтальПром» | Машиностроение | 350 чел. | 3 цеха | Кран-балки h=6-12м | Леса ЛСПР-200, вышки ВТ-8 | Группы 1 и 2"},
    {t:"prompt",title:"ШАГ 0: Наставник",instruction:"НОВЫЙ чат DeepSeek:",prompt:"[РОЛЬ] Ты — наставник-эксперт по охране труда с 20-летним стажем.\n\n[ЗАДАЧА] Веди пошагово через разработку инструкции по ОТ:\n1. Разведка — рамочный НПА\n2. Предмет — предметный НПА\n3. Адаптация — вопросы о специфике\n4. Скелет — структура\n5. Генерация — текст по разделам\n6. Верификация — проверка как инспектор ГИТ\n\n[КОНТЕКСТ] Инструкция по ОТ при работе на высоте для монтажников. Машиностроительный завод.\n\n[ОГРАНИЧЕНИЯ]\n— Один шаг за раз\n— Не переходи без подтверждения\n— НПА проверяй через поиск\n— Не додумывай\n— После каждого шага: «Что доработать? Переходим?»\n\n[ФОРМАТ] Подтверди готовность. Опиши план. Начни с Шага 1."},
    {t:"prompt",title:"ШАГ 1: Разведка",instruction:"Включите «Search».",prompt:"Шаг 1. Разведка.\n\nНайди в КонсультантПлюс/Гарант действующий НПА о порядке разработки инструкций по ОТ.\n\nНужно: название, номер, дата, статус, обязательные разделы, ссылка.\n\nИщи в правовых базах, не в блогах."},
    {t:"prompt",title:"ШАГ 2: Предмет",instruction:"«Search» включён.",prompt:"Шаг 2. Предмет.\n\nНайди НПА о требованиях при работах на высоте.\n\nНужно: название, номер, дата, статус, определение «работы на высоте», группы допуска, системы безопасности, когда наряд-допуск, ссылка."},
    {t:"prompt",title:"ШАГ 3: Адаптация",instruction:"Выключите «Search».",prompt:"Шаг 3. Адаптация.\n\nУ тебя два НПА: 772н (рамка) и 782н (предмет).\n\nЗадай мне 7-10 вопросов о специфике предприятия. Не подсказывай ответы."},
    {t:"prompt",title:"ШАГ 3.1: Ответы",prompt:"Вот ответы:\n- ООО «СтальПром», машиностроение, 350 чел.\n- Монтаж на кран-балках h=6-12м, эстакады, кровля\n- Леса ЛСПР-200, вышки ВТ-8\n- Привязи, каски, СБУ, стропы\n- Группы 1 (монтажники), 2 (мастера)\n- Наряд-допуск: >5 м\n- 3 цеха + кровля + склад\n- Согласование с профсоюзом"},
    {t:"prompt",title:"ШАГ 4: Скелет",prompt:"Шаг 4. Скелет.\n\nНа основе 772н + 782н + ответов составь структуру инструкции.\n\nДля каждого раздела: номер, название, что внутри (2-3 предложения), ссылка на пункт НПА.\n\nНЕ пиши текст — только структуру.\n\nПосле: «Структура устраивает? Переходим?»"},
    {t:"prompt",title:"ШАГ 5: Генерация",prompt:"Шаг 5. Генерация.\n\nСтруктуру утверждаю. Напиши Раздел 1 «Общие требования ОТ».\n\nПравила:\n— Конкретные формулировки\n— СИЗ с наименованиями\n— Запрещённые действия — списком\n— Ссылки на НПА в скобках\n\nПосле: «Раздел 1 готов. Замечания? Переходим к Разделу 2?»"},
    {t:"prompt",title:"ШАГ 6: Верификация",prompt:"Шаг 6. Верификация.\n\nТы — инспектор ГИТ. Проверь инструкцию:\n\nПо 772н: 5 разделов? конкретные СИЗ? опасные факторы?\nПо 782н: группы допуска? наряд-допуск? погода? системы безопасности?\nПо специфике: кран-балки, эстакады, кровля? леса, вышки?\n\nСписок замечаний с номерами разделов."},
  ]},
  // ─── DAY 2 ─────────────────────────────────────────────
  { id:7, title:"Продвинутый промптинг: сквозной кейс", time:"10:00–12:00", dur:"120 мин", fmt:"практика", s:[
    {t:"info",title:"Ситуация",content:"Два работника на высоте ~8 м. У одного нет привязи. У второго — каска 2019 г. Нет ограждений. Наряд-допуск у мастера. Ветер 12 м/с."},
    {t:"prompt",title:"Шаг 1: Служебная записка",instruction:"⚡ Сначала САМИ (3 мин), потом сверяйте:",prompt:"Ты — специалист по ОТ.\n\nЗадача: служебная записка директору о нарушениях.\n\nКонтекст: два работника на высоте 8 м, нет привязи, каска 2019 г., нет ограждений, наряд-допуск у мастера, ветер 12 м/с.\n\nФормат: шапка, нарушения + требования, оценка рисков, меры.\n\nДеловой стиль, не более 1 страницы."},
    {t:"prompt",title:"Шаг 2: Вопросы от ИИ (НОВЫЙ ЧАТ!)",instruction:"Откройте НОВЫЙ чат.",prompt:"Ты — специалист по ОТ.\n\nЗадача: служебная записка по нарушениям при работе на высоте.\n\nКонтекст: отсутствие СИЗ, просроченные средства, нет ограждений и наряда-допуска.\n\nПрежде чем писать — задай уточняющие вопросы. До 5 за раз."},
    {t:"prompt",title:"Шаг 3: Минутка безопасности",prompt:"Перепиши в формате «минутка безопасности».\n\nТы — бригадир, 20 лет стажа. Утренняя пятиминутка.\n\nПростой язык, реальная история, эмоции, акцент на последствиях для работников, 3 правила в конце, на 3 минуты."},
    {t:"prompt",title:"Шаг 4: НПА (режим: Поиск)",instruction:"Включите «Search».",prompt:"Найди НПА РФ. Для каждого нарушения: НПА, пункт, суть.\n\n1. Нет привязи (8 м)\n2. Каска 2019 г.\n3. Нет ограждений\n4. Наряд-допуск не на месте\n5. Ветер 12 м/с\n\nЕсли не уверен в пункте — укажи."},
    {t:"prompt",title:"Шаг 5: План мероприятий",prompt:"План корректирующих мероприятий.\n\nДля каждого: нарушение, действие, ответственный, срок, пункт НПА.\n\nТаблица, деловой стиль."},
    {t:"prompt",title:"Шаг 6: Критика",prompt:"Раскритикуй свой ответ:\n1. Пропущенные НПА?\n2. Неточности в пунктах?\n3. Некорректные формулировки?\n4. Где не нашёл точный пункт?\n\nМаксимально самокритично."},
    {t:"prompt",title:"Шаг 7: «5 почему» (режим: 🧠)",instruction:"Включите Deep Think.",prompt:"Системный анализ. Третье нарушение за квартал.\n\nМетод «5 почему». Непосредственные, корневые, организационные, системные причины.\n\nДерево причин в markdown."},
    {t:"prompt",title:"Шаг 8: MindMap",instruction:"Скопируйте → markmap.js.org/repl",prompt:"Оформи в Mind Map (Markdown для markmap.js).\n\nТОЛЬКО код Markdown."},
    {t:"links",title:"Визуализация",items:[{name:"Markmap",url:"https://markmap.js.org/repl",note:"Вставьте markdown слева"}]},
  ]},
  { id:8, title:"Уровни автоматизации: цифровизация → автоматизация → ИИ-трансформация", time:"12:00–12:30", dur:"30 мин", fmt:"теория", s:[
    {t:"table",title:"3 уровня",rows:[
      ["Цифровизация","Журналы в Excel"],["Автоматизация","Автозаполнение, рассылки"],["ИИ-трансформация","Предсказание инцидентов"],
    ]},
    {t:"table",title:"Разница",rows:[
      ["ИИ-ассистент","Настроили — работает"],["ИИ-агент","Сам решает, цепочка задач"],["RPA","Скрипт по правилам"],
    ]},
  ]},
  { id:9, title:"Создание ИИ-ассистента: НейроАудитор динамической оценки рисков", time:"12:30–15:30", dur:"120 мин", fmt:"практика", s:[
    {t:"links",title:"Платформа",items:[{name:"Savvy",url:"https://app.suvvy.ai",note:"Бесплатно"}]},
    {t:"info",title:"Что создаём",content:"ИИ-ассистент в Telegram: фото → опасности (776н) → оценка 5×5 → меры: исключить → заменить → изолировать → админ → СИЗ"},
    {t:"file",title:"📎 Приложение 1: Опасности (776н)",filename:"opasnosti_776n.xlsx",description:"Перечень опасностей из Приложения 1 к Приказу 776н. Загрузите в «Базу знаний» Savvy."},
    {t:"file",title:"📎 Матрица: Уровни риска",filename:"urovni_riska.xlsx",description:"Шкала вероятности для оценки рисков. Загрузите в «Базу знаний» Savvy."},
    {t:"file",title:"📎 Матрица: Тяжесть и последствия",filename:"tyazhest_posledstviya.xlsx",description:"Шкала тяжести для оценки рисков. Загрузите в «Базу знаний» Savvy."},
    {t:"file",title:"📎 Тестовое фото (склад)",filename:"test_sklad.jpg",description:"Фото для тестирования бота. Отправьте боту в Telegram."},
    {t:"prompt",title:"Промпт для автогенерации (Шаг 2 в Savvy)",prompt:"Создай ассистента по ОТ для оценки рисков.\n\nПринимает фото, голос, текст.\n\nАлгоритм:\n1. 3 опасности на фото\n2. 3 события для каждой\n3. Оценка (вероятность × тяжесть) 1-25\n4. Меры: исключить, заменить, изолировать, админ, СИЗ\n\nПредставляется как специалист по ОТ. Профессионально, лаконично."},
    {t:"prompt",title:"Запасной: Приветствие",prompt:"Здравствуйте! Я — Аудит ИИванович, специалист по охране труда. Помогу оценить риски: выявим опасности, определим последствия и подберем меры. С чего начнем?"},
    {t:"prompt",title:"Запасной: Роль",prompt:"Эксперт по охране труда. Профессиональный консультант по оценке рисков. Четко, дружелюбно, акцент на безопасность."},
  ]},
  { id:10, title:"ИИ-агенты: новая реальность", time:"15:30–16:15", dur:"45 мин", fmt:"демо", s:[
    {t:"file",title:"📎 Таблица Near Miss (для демо)",filename:"near_miss_tablica.xlsx",description:"Учебная таблица происшествий. Используется в демо агента Comet."},
    {t:"table",title:"Ассистент vs Агент",rows:[["Ассистент (2023–24)","Реагирует, одна задача"],["Агент (2025–26)","Проактивен, цепочка задач"]]},
    {t:"prompt",title:"Демо Comet",prompt:"У меня файл с near miss.\nОпредели поля, сгруппируй по категориям.\nТоп-5, участки, динамика по месяцам.\nОтчёт для директора (1-2 стр)."},
  ]},
  { id:11, title:"Умный поиск по нормативке (RAG)", time:"16:15–17:00", dur:"45 мин", fmt:"демо", s:[
    {t:"links",title:"Демо-стенд",items:[{name:"InsightStream",url:"https://bot.insightstream.ru/ohrana_truda",note:"Вопросы по НПА"}]},
    {t:"info",title:"Что такое RAG",content:"Поиск по вашим документам + ИИ-ответ с цитатами. Никаких выдумок."},
    {t:"prompt",title:"Вопрос 1",prompt:"Какие обязанности работодателя по обеспечению безопасных условий труда?"},
    {t:"prompt",title:"Вопрос 2",prompt:"Какие виды обучения по охране труда предусмотрены?"},
    {t:"prompt",title:"Вопрос 3",prompt:"Что должна содержать система управления охраной труда?"},
  ]},
  // ─── DAY 3 ─────────────────────────────────────────────
  { id:12, title:"Создание изображений и схем с ИИ", time:"10:00–11:00", dur:"60 мин", fmt:"практика", s:[
    {t:"links",title:"Инструменты",items:[
      {name:"Qwen Image 2.0",url:"https://chat.qwen.ai",note:"Основной"},
      {name:"GigaChat / Kandinsky",url:"https://giga.chat",note:"Российский"},
      {name:"Шедеврум",url:"https://shedevrum.ai",note:"Яндекс"},
    ]},
    {t:"info",title:"Формула для изображений",content:"1. Что изображено · 2. Стиль · 3. Детали сцены · 4. Цвета и настроение · 5. Чего НЕ должно быть"},
    {t:"prompt",title:"Лайфхак: ИИ составит промпт",prompt:"Я хочу создать [плакат / иллюстрацию] на тему [ваша тема по ОТ].\nЦель: [стенд / инструктаж / презентация].\nПомоги составить промпт для нейросети.\nУкажи: объект, стиль, детали, цвета, запреты.\nПромпт на английском."},
  ]},
  { id:13, title:"Презентации на основе ИИ", time:"11:15–12:45", dur:"90 мин", fmt:"практика", s:[
    {t:"links",title:"Инструменты",items:[
      {name:"Gamma",url:"https://gamma.app",note:"Основной"},
      {name:"PresentSimple",url:"https://app.presentsimple.ai",note:"Русский язык"},
    ]},
    {t:"info",title:"Принцип",content:"Смысл → Структура → Слайды → Визуал. Для кого? Какое решение? Что делать после?"},
    {t:"prompt",title:"Промпт 1: Архитектура",prompt:"Роль: HSE-руководитель.\n\nЗадача: архитектура презентации для [тема].\nАудитория: {директор / HSE}.\nЦель: [одобрение / решение].\n\n6 блоков: Введение → Проблема → Типовые решения → Наше решение → Эффект → Призыв.\n\nДля каждого: смысл + вопрос аудитории.\n\nНе делай слайды."},
    {t:"prompt",title:"Промпт 2: Структура слайдов",prompt:"Декомпозируй 6 блоков — до 2 слайдов на блок.\n\nДля каждого (до 20 слов): заголовок, 3 тезиса, вывод.\n\nДеловой стиль, для директора."},
  ]},
  { id:14, title:"Музыка и песни с ИИ", time:"13:30–14:15", dur:"45 мин", fmt:"практика", s:[
    {t:"links",title:"Инструменты",items:[
      {name:"Suno",url:"https://suno.com",note:"50 кредитов/день"},
      {name:"GigaChat → Создать песню",url:"https://giga.chat",note:"Всё на русском"},
    ]},
    {t:"prompt",title:"Промпт для текста песни",prompt:"Роль: Поэт.\nЗадача: 1 куплет + припев.\nТема: Безопасность как стиль мышления.\nСтиль: [Пушкин / Есенин / ваш].\nЖанр: [rock / pop-rock / acoustic].\nНастроение: confident, inspiring. Темп: medium.\nРусский, хорошая рифма, 6-9 слогов в строке."},
  ]},
  { id:15, title:"Создание обучающего видео с ИИ", time:"14:30–15:30", dur:"60 мин", fmt:"практика", s:[
    {t:"links",title:"Инструмент",items:[{name:"Qwen (видео, Wan 2.7)",url:"https://chat.qwen.ai",note:"Бесплатно"}]},
    {t:"info",title:"Формула",content:"Действие + Камера + Стиль + Длительность. Загрузите картинку из блока 12."},
    {t:"prompt",title:"Шаблон для видео",instruction:"Загрузите картинку из блока 12:",prompt:"Создай реалистичную анимацию 4 секунды.\n[Кто, где, что делает].\nКамера статичная, средний план.\nЕстественное освещение, без замедления, без эффектов."},
  ]},
  { id:16, title:"Геймификация обучения по ОТ и ПБ", time:"15:30–16:30", dur:"60 мин", fmt:"практика", s:[
    {t:"table",title:"3 механики",rows:[
      ["Поиск артефактов","Внимательность"],["Выбор направления","Приоритизация"],["Что будет дальше?","Причинно-следственные связи"],
    ]},
    {t:"prompt",title:"ИИ придумает игру",prompt:"Ты — методист по ОТ.\nИгровой формат для: [описание].\nТип мышления: [выбор / внимательность / прогноз].\nМеханика: [выбор / артефакты / что дальше].\nБез кода. Цель — поведение, не знания."},
    {t:"prompt",title:"10 форматов",prompt:"Эксперт по геймификации и ОТ.\n10 форматов для [тема].\nПроизводство, разные роли, мышление и поведение.\nПростые: чат, картинки, опросы.\nДля каждого: механика + сценарий."},
  ]},
  { id:17, title:"Подведение итогов", time:"16:30–17:00", dur:"30 мин", fmt:"практика + обратная связь", s:[
    {t:"prompt",title:"Персональная карта задач",instruction:"Вставьте список из Блока 1:",prompt:"Ты — эксперт по эффективности с ИИ. ОТиПБ.\nМои задачи:\n[ВСТАВЬТЕ СПИСОК]\nДля каждой:\n1. ИИ — да/нет/частично\n2. Режим\n3. Промпт\n4. Экономия\nТаблица."},
    {t:"table",title:"Результаты 3 дней",rows:[
      ["Инструкция по ОТ","За 80 минут"],["Расследование","8 шагов → MindMap"],["ИИ-ассистент","Бот в Telegram"],
      ["Плакат","Для стенда"],["Презентация","В Gamma"],["Песня","Про безопасность"],
      ["Видео","Ролик по ОТ"],["Игра","Формат обучения"],["Карта задач","С режимами и промптами"],
    ]},
    {t:"links",title:"📝 Обратная связь по семинару",items:[{name:"Заполнить анкету (Google Forms)",url:"https://docs.google.com/forms/d/e/1FAIpQLSd-3lmav1n69C6_Al39BjLUVLYsuOMdZ1vVSInX7k2ojCRE6g/viewform",note:"Пожалуйста, заполните →"}]},
    {t:"info",title:"Домашнее задание",content:"1. Выберите задачу из карты · 2. Примените режим + промпт до конца недели · 3. Поделитесь в Telegram «ИИ и Безопасность производства»"},
  ]},
];

// ─── COMPONENTS ──────────────────────────────────────────
const F = "'Outfit', sans-serif";
const M = "'JetBrains Mono', monospace";

function CopyBtn({ text }) {
  const [ok, setOk] = useState(false);
  const cp = async () => {
    try { await navigator.clipboard.writeText(text); } catch {
      const t = document.createElement("textarea"); t.value = text;
      document.body.appendChild(t); t.select(); document.execCommand("copy"); document.body.removeChild(t);
    }
    setOk(true); setTimeout(() => setOk(false), 2000);
  };
  return <button onClick={cp} style={{background:ok?"#059669":"#2563eb",color:"#fff",border:"none",borderRadius:8,padding:"10px 0",fontSize:14,fontFamily:F,fontWeight:600,cursor:"pointer",width:"100%",transition:"all .2s"}}>{ok?"✓ Скопировано!":"📋 Копировать промпт"}</button>;
}

function Sec({ s }) {
  if (s.t === "prompt") return (
    <div style={{background:"#f0f4ff",borderRadius:12,padding:16,marginBottom:12}}>
      <div style={{fontWeight:700,fontSize:15,marginBottom:8,color:"#1e3a5f"}}>{s.title}</div>
      {s.instruction && <div style={{fontSize:13,color:"#475569",marginBottom:10,fontStyle:"italic"}}>💡 {s.instruction}</div>}
      <div style={{background:"#1e293b",color:"#e2e8f0",borderRadius:8,padding:14,fontFamily:M,fontSize:12.5,lineHeight:1.6,whiteSpace:"pre-wrap",wordBreak:"break-word",marginBottom:10,maxHeight:280,overflow:"auto"}}>{s.prompt}</div>
      <CopyBtn text={s.prompt} />
      {s.observe && <div style={{marginTop:10,fontSize:13,color:"#059669",background:"#ecfdf5",padding:"8px 12px",borderRadius:8}}>👁 {s.observe}</div>}
    </div>
  );
  if (s.t === "info") return (
    <div style={{background:"#fffbeb",borderRadius:12,padding:16,marginBottom:12}}>
      <div style={{fontWeight:700,fontSize:15,marginBottom:6,color:"#92400e"}}>{s.title}</div>
      <div style={{fontSize:14,color:"#78350f",lineHeight:1.6}}>{s.content}</div>
    </div>
  );
  if (s.t === "links") return (
    <div style={{background:"#f0fdf4",borderRadius:12,padding:16,marginBottom:12}}>
      <div style={{fontWeight:700,fontSize:15,marginBottom:10,color:"#166534"}}>{s.title}</div>
      {s.items.map((it,i) => <a key={i} href={it.url} target="_blank" rel="noopener noreferrer" style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:"#fff",borderRadius:8,padding:"10px 14px",marginBottom:6,textDecoration:"none",color:"#166534",border:"1px solid #bbf7d0",fontSize:14}}><span style={{fontWeight:600}}>{it.name}</span><span style={{fontSize:12,color:"#6b7280"}}>{it.note} →</span></a>)}
    </div>
  );
  if (s.t === "table") return (
    <div style={{background:"#f8fafc",borderRadius:12,padding:16,marginBottom:12,overflowX:"auto"}}>
      <div style={{fontWeight:700,fontSize:15,marginBottom:10,color:"#334155"}}>{s.title}</div>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}><tbody>{s.rows.map((r,i) => <tr key={i} style={{borderBottom:"1px solid #e2e8f0"}}><td style={{padding:"8px 10px",fontWeight:600,color:"#1e293b",verticalAlign:"top",whiteSpace:"nowrap"}}>{r[0]}</td><td style={{padding:"8px 10px",color:"#475569"}}>{r[1]}</td></tr>)}</tbody></table>
    </div>
  );
  if (s.t === "file") return (
    <div style={{background:"#eff6ff",borderRadius:12,padding:16,marginBottom:12,border:"1px dashed #93c5fd"}}>
      <div style={{fontWeight:700,fontSize:15,marginBottom:6,color:"#1e40af"}}>{s.title}</div>
      <div style={{fontSize:13,color:"#475569",marginBottom:10}}>{s.description}</div>
      <a href={`${FILES_BASE}${s.filename}`} download style={{display:"inline-flex",alignItems:"center",gap:6,background:"#1e40af",color:"#fff",borderRadius:8,padding:"10px 20px",fontSize:14,fontFamily:F,fontWeight:600,textDecoration:"none"}}>⬇️ Скачать {s.filename}</a>
    </div>
  );
  return null;
}

function Block({ b, color, locked, open, toggle }) {
  if (locked) return (
    <div style={{background:"#f1f5f9",borderRadius:16,padding:"14px 18px",marginBottom:8,opacity:.45,display:"flex",alignItems:"center",gap:10}}>
      <span style={{fontSize:20}}>🔒</span>
      <div><div style={{fontWeight:700,fontSize:14,color:"#94a3b8"}}>Блок {b.id}. {b.title}</div><div style={{fontSize:12,color:"#94a3b8"}}>{b.time} · {b.dur}</div></div>
    </div>
  );
  return (
    <div style={{marginBottom:8}}>
      <div onClick={toggle} style={{
        background:open?color:"#fff",color:open?"#fff":"#1e293b",
        border:open?"none":"2px solid "+color+"22",
        borderRadius:open?"16px 16px 0 0":"16px",
        padding:"14px 18px",cursor:"pointer",fontFamily:F,transition:"all .15s",
        position:open?"sticky":"static",top:open?56:"auto",zIndex:open?50:1,
        boxShadow:open?"0 4px 12px rgba(0,0,0,.15)":"0 1px 3px rgba(0,0,0,.06)",
      }}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontWeight:700,fontSize:14,lineHeight:1.3}}>Блок {b.id}. {b.title}</div>
            <div style={{fontSize:11,opacity:.75,marginTop:2}}>{b.time} · {b.dur} · {b.fmt}</div>
          </div>
          <span style={{fontSize:16,transition:"transform .2s",transform:open?"rotate(180deg)":"none",marginLeft:8,flexShrink:0}}>▾</span>
        </div>
      </div>
      {open && <div style={{padding:"12px 4px 4px",background:"#fff",borderRadius:"0 0 16px 16px",border:"1px solid "+color+"15",borderTop:"none"}}>
        {b.s.map((s,i) => <Sec key={i} s={s} />)}
      </div>}
    </div>
  );
}

function Admin({ st, setSt, close }) {
  const tog = id => setSt(p => { const n={...p,[id]:!p[id]}; try{localStorage.setItem(EVENT_KEY+"-st",JSON.stringify(n))}catch{}; return n; });
  const all = v => { const n={}; B.forEach(b=>{n[b.id]=v}); setSt(n); try{localStorage.setItem(EVENT_KEY+"-st",JSON.stringify(n))}catch{}; };
  const day = did => { const d=DAYS.find(x=>x.id===did); if(!d)return; setSt(p=>{const n={...p};d.blockIds.forEach(id=>{n[id]=true});try{localStorage.setItem(EVENT_KEY+"-st",JSON.stringify(n))}catch{};return n}); };
  const ab = bg => ({background:bg,color:"#fff",border:"none",borderRadius:6,padding:"6px 12px",fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:F});
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.6)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{background:"#fff",borderRadius:20,padding:20,maxWidth:420,width:"100%",maxHeight:"85vh",overflow:"auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <h3 style={{margin:0,fontFamily:F,fontSize:17}}>⚙️ Управление</h3>
          <button onClick={close} style={{background:"none",border:"none",fontSize:22,cursor:"pointer"}}>✕</button>
        </div>
        <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
          <button onClick={()=>all(true)} style={ab("#059669")}>Все ✓</button>
          <button onClick={()=>all(false)} style={ab("#dc2626")}>Все ✕</button>
          {DAYS.map(d=><button key={d.id} onClick={()=>day(d.id)} style={ab(d.color)}>{d.emoji} {d.title}</button>)}
        </div>
        {DAYS.map(d=>(
          <div key={d.id} style={{marginBottom:14}}>
            <div style={{fontWeight:700,fontSize:13,color:d.color,marginBottom:6}}>{d.emoji} {d.title}</div>
            {d.blockIds.map(id=>{const b=B.find(x=>x.id===id);const on=st[id]!==false;return(
              <button key={id} onClick={()=>tog(id)} style={{display:"flex",alignItems:"center",gap:6,width:"100%",background:on?"#ecfdf5":"#fef2f2",border:"none",borderRadius:8,padding:"8px 12px",marginBottom:3,cursor:"pointer",fontFamily:F,fontSize:12,textAlign:"left"}}>
                <span>{on?"🟢":"🔴"}</span><span style={{fontWeight:600}}>Блок {id}</span><span style={{color:"#6b7280",flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b?.title}</span>
              </button>
            );})}
          </div>
        ))}
      </div>
    </div>
  );
}

function Login({ ok, close }) {
  const [pw,setPw]=useState("");const [err,setErr]=useState(false);
  const go=()=>{if(pw===ADMIN_PASSWORD)ok();else{setErr(true);setTimeout(()=>setErr(false),1500);}};
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:9998,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{background:"#fff",borderRadius:16,padding:24,maxWidth:300,width:"100%",textAlign:"center"}}>
        <div style={{fontSize:14,fontFamily:F,marginBottom:12,fontWeight:600}}>Панель управления</div>
        <input type="password" placeholder="Пароль" value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()}
          style={{width:"100%",padding:"10px 14px",borderRadius:8,fontSize:16,border:err?"2px solid #dc2626":"2px solid #e2e8f0",fontFamily:F,outline:"none",marginBottom:12,boxSizing:"border-box"}} autoFocus />
        <div style={{display:"flex",gap:8}}>
          <button onClick={close} style={{flex:1,padding:10,borderRadius:8,border:"1px solid #e2e8f0",background:"#fff",cursor:"pointer",fontFamily:F}}>Отмена</button>
          <button onClick={go} style={{flex:1,padding:10,borderRadius:8,border:"none",background:"#2563eb",color:"#fff",cursor:"pointer",fontFamily:F,fontWeight:600}}>Войти</button>
        </div>
        {err&&<div style={{color:"#dc2626",fontSize:12,marginTop:8}}>Неверный пароль</div>}
      </div>
    </div>
  );
}

export default function App() {
  const [aDay,setADay]=useState("day1");
  const [openB,setOpenB]=useState(null);
  const [st,setSt]=useState(()=>{try{const s=localStorage.getItem(EVENT_KEY+"-st");if(s)return JSON.parse(s);}catch{} const d={};B.forEach(b=>{d[b.id]=true});return d;});
  const [showL,setShowL]=useState(false);
  const [showA,setShowA]=useState(false);
  const [isA,setIsA]=useState(false);
  const tapR=useRef(0),tapT=useRef(null);
  const hTap=()=>{tapR.current++;if(tapT.current)clearTimeout(tapT.current);tapT.current=setTimeout(()=>{tapR.current=0},800);if(tapR.current>=3){tapR.current=0;isA?setShowA(true):setShowL(true);}};
  const cDay=DAYS.find(d=>d.id===aDay);
  const cBlocks=cDay?cDay.blockIds.map(id=>B.find(b=>b.id===id)).filter(Boolean):[];
  return (
    <div style={{fontFamily:F,background:"#f8fafc",minHeight:"100vh"}}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      {showL&&<Login close={()=>setShowL(false)} ok={()=>{setIsA(true);setShowL(false);setShowA(true);}} />}
      {showA&&<Admin st={st} setSt={setSt} close={()=>setShowA(false)} />}
      <div onClick={hTap} style={{background:"linear-gradient(135deg,#0f172a,#1e293b)",color:"#fff",padding:"20px 18px 16px",userSelect:"none"}}>
        <div style={{fontSize:10,letterSpacing:2,textTransform:"uppercase",opacity:.5,marginBottom:2}}>{META.venue} · {META.dates}</div>
        <h1 style={{margin:0,fontSize:21,fontWeight:800,lineHeight:1.2}}>{META.title}</h1>
        <div style={{fontSize:12,opacity:.6,marginTop:2}}>{META.subtitle} · {META.speaker}</div>
        {isA&&<div style={{fontSize:10,marginTop:4,color:"#fbbf24",fontWeight:600}}>⚙️ АДМИН (тап ×3)</div>}
      </div>
      <div style={{display:"flex",background:"#fff",borderBottom:"2px solid #e2e8f0",position:"sticky",top:0,zIndex:100}}>
        {DAYS.map(d=>{const a=aDay===d.id;return(
          <button key={d.id} onClick={()=>{setADay(d.id);setOpenB(null);}} style={{flex:1,padding:"12px 4px 10px",background:a?d.color:"transparent",color:a?"#fff":"#64748b",border:"none",borderBottom:a?"3px solid "+d.color:"3px solid transparent",cursor:"pointer",fontFamily:F,fontWeight:a?700:500,fontSize:12,transition:"all .15s"}}>
            <div style={{fontSize:16}}>{d.emoji}</div><div>{d.title}</div><div style={{fontSize:9,opacity:.8}}>{d.subtitle}</div>
          </button>
        );})}
      </div>
      <div style={{padding:"12px 10px 80px",maxWidth:600,margin:"0 auto"}}>
        {cBlocks.map(b=><Block key={b.id} b={b} color={cDay.color} locked={st[b.id]===false} open={openB===b.id} toggle={()=>setOpenB(openB===b.id?null:b.id)} />)}
      </div>
      <div style={{textAlign:"center",padding:16,fontSize:10,color:"#94a3b8",borderTop:"1px solid #e2e8f0",background:"#fff"}}>АйТехноПро · {META.speaker} · 2026</div>
    </div>
  );
}
