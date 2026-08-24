/* ---------------------------------------------------------------------
   i18n.js — EN / RU / UA translation dictionary for the whole site.
   Flat, dotted keys map straight onto [data-i18n="..."] attributes set by
   the various build_*.py scripts. Values may contain inline HTML (e.g.
   <strong>, nested <span>) since interactions.js applies them via
   .innerHTML. Loaded before interactions.js — see build_site.py:page().

   Namespaces:
     common.*        — nav, footer role, showreel label/credit (site-wide)
     case_common.*   — labels identical on BOTH case-study pages
                        (kicker, section labels/headings, Challenge/
                        Solution, Back to projects, Next case, role meta)
     index.*         — homepage hero tagline + the two work-card blurbs
     about.*          about.html
     contact.*        contact.html
     case-bookmaker.* — full text content of case-bookmaker.html
     case-rg.*         full text content of case-rg.html

   Per-page DEFAULT language (see interactions.js PAGE_DEFAULT_LANG): the
   homepage/about/contact/work-chrome default to "en" (their baked
   language), case-bookmaker.html/case-rg.html default to "ru" (their
   baked language) — so on first visit, with no stored preference,
   applying the default causes no visible flash for chrome copy that is
   identical to the baked value. Case-study CHROME labels (kicker,
   section headings, Challenge/Solution, etc.) are, however, given a
   proper Russian translation here rather than echoing their
   already-English baked text, so that selecting RU is a genuinely full
   translation — this trades a very small one-time flash on those few
   short labels for real localization.
--------------------------------------------------------------------- */
window.SITE_I18N = {

// =========================================================================
// EN — matches the baked default on index/about/contact/nav (no flash)
// =========================================================================
en: {
  "common.nav_home": "Home",
  "common.nav_work": "Work",
  "common.nav_about": "About",
  "common.nav_contact": "Contact",
  "common.nav_menu": "Menu",
  "common.role": "Product Designer (UI/UX)",
  "common.showreel_label": 'PRODUCT DESIGN SHOWREEL <span class="dot">&middot;</span>',

  "case_common.case_kicker": "UX / UI CASE STUDY",
  "case_common.back_to_projects": "Back to projects",
  "case_common.summary_label": "01. Summary",
  "case_common.research_label": "02. Research & Design Principles",
  "case_common.design_label": "03. Design System",
  "case_common.key_pages_label": "04. Key Pages & Elements",
  "case_common.challenge_label": "Challenge",
  "case_common.solution_label": "Solution",
  "case_common.next_case_label": "Next case",
  "case_common.role_meta": "Product UI/UX Designer",
  "case_common.design_system_label": "Design System",

  "index.hero": '<span style=--framer-text-color:var(--token-99855844-6dfb-47a3-bce4-7df352157739,rgb(255,255,255)) class=framer-text>Product Designer (UI/UX). </span>I like making experience that people remember. ',
  "index.card_bookmaker_desc": "Rebuilding ratings and trust for a betting aggregator",
  "index.card_rg_desc": "Sportsbook rankings built on Responsible Gambling trust",

  "about.lede": "I design interfaces for products where trust is the product itself: betting, ratings and comparison platforms where one confusing screen costs a user's confidence, not just a click.",
  "about.section_label": "01. Experience",
  "about.exp.0.title": "Company Name, Product Designer",
  "about.exp.0.period": "2024–Present",
  "about.exp.1.title": "Company Name, Product Designer",
  "about.exp.2.title": "Company Name, UX/UI Designer",
  "about.exp_desc": "Placeholder: replace with your real role, responsibilities and impact.",
  "about.disclosure": "Placeholder work history: replace with your real experience.",

  "contact.lede": "Let's talk about your next case study.",
  "contact.email_label": "Email",

  "case-bookmaker.subtitle": "Redesigning the information architecture and rating system for a betting aggregator",
  "case-bookmaker.meta.1": "Betting aggregator · 500+ operators",
  "case-bookmaker.meta.2": "Mobile 60%+ of traffic",
  "case-bookmaker.summary.0": "Bookmaker-Ratings.ru aggregates ratings for 500+ bookmaker operators. The goal: turn the catalog into a clear tool, from ‘who's reliable’ to ‘where's the better bonus’.",
  "case-bookmaker.summary.1": "<strong>Role and focus:</strong> Product UI/UX Designer: catalog information architecture, the card-component design system, comparison patterns, and the mobile adaptation (60%+ of traffic).",
  "case-bookmaker.metric.0.label": "CTR on bookmaker cards (click-through to operator site)",
  "case-bookmaker.metric.1.label": "Time to Find Best Bonus (median)",
  "case-bookmaker.metric.2.label": "Mobile Retention Rate (7-day)",
  "case-bookmaker.metric.3.label": "CSAT (survey after clicking through to operator)",
  "case-bookmaker.research.0": "<strong>Metaratings.ru</strong> uses a 0–100 rating with a transparent trust threshold (50+ reviews), but the score itself is never broken down.",
  "case-bookmaker.research.1": "<strong>Bookmakers-rank.ru</strong> uses a card format with a ‘Blacklist’ section, but the methodology (‘7 factors’) sits in the page footer, separate from the score.",
  "case-bookmaker.research.2": "Bookmaker-ratings.ru goes further: a live ‘Complaints’ section with resolution stats (4.4) instead of a static blacklist, and a measurable ROI track record (4.3) instead of an opaque forecaster score.",
  "case-bookmaker.principle.0.title": "Trust before conversion",
  "case-bookmaker.principle.0.body": "Proof (ROI%, complaint status, activation counter) is visible before the click-through button, not after.",
  "case-bookmaker.principle.1.title": "Broken-down scoring, not a black box",
  "case-bookmaker.principle.1.body": "The score always breaks down into a measurable component, unlike Metaratings.ru.",
  "case-bookmaker.design.0": "The card system is built on a single component with three density variants (<strong>rating-card</strong>, <strong>bonus-card</strong>, <strong>review-card</strong>), sharing a common spacing grid and color tokens.",
  "case-bookmaker.design.1": "Badges are consolidated into a single status taxonomy with its own color, so 2–3 badges don't create noise. Scores map onto a shared success / neutral / warning gradient.",
  "case-bookmaker.design.2": "This gives the system scalability: the editorial team adds operators and bonuses through ready-made components without a designer, and the UI stays consistent as the catalog grows.",
  "case-bookmaker.design.3": "A single star mascot with several emotions replaces disconnected popup icons: sad/serious/dizzy soften errors, wink/surprised add feedback, UFO/‘gift’ stay rare wow-moments.",
  "case-bookmaker.flow.0.challenge": "154 offers across four dimensions created choice paralysis at the entrance.",
  "case-bookmaker.flow.0.solution": "A carousel, an editorial pick, and faceted filters split into layers that don't compete for attention.",
  "case-bookmaker.flow.1.challenge": "Text-only predictions with no track record made luck indistinguishable from skill.",
  "case-bookmaker.flow.1.solution": "A table of ROI%, forecast count, and earnings replaced bare claims of success.",
  "case-bookmaker.flow.2.challenge": "83,000+ complaints as one number hurt reliable and problematic operators alike.",
  "case-bookmaker.flow.2.solution": "Five stat segments and status badges turned the complaint pile into a resolution tool.",
  "case-bookmaker.flow.3.challenge": "Dense desktop components collapsed illegibly on mobile, where traffic already exceeded 60%.",
  "case-bookmaker.flow.3.solution": "A mobile-first component reveals details on tap, with filters and the CTA pinned in sticky panels.",

  "case-rg.subtitle": "A UX system for sportsbook and bonus rankings that puts Responsible Gambling first, for the US and Canada markets",
  "case-rg.meta.1": "US & Canada sportsbooks",
  "case-rg.meta.2": "Responsible Gambling",
  "case-rg.summary.0": "RG.org is a platform about US and Canada bookmakers: rankings, bonuses, and Responsible Gambling in one journey. The goal: combine commerce with trust, without sacrificing either.",
  "case-rg.summary.1": "<strong>Role and focus:</strong> Product UI/UX Designer: persistent navigation (left menu + Responsible Gambling rail), rating cards, the bonus catalog pattern, and mobile adaptation of the key lists.",
  "case-rg.metric.0.label": "Conversion to CTA (‘Claim Bonus’ / ‘Go to Website’)",
  "case-rg.metric.1.label": "Time to Find Recommended Sportsbook (median)",
  "case-rg.metric.2.label": "Mobile Retention Rate (30-day)",
  "case-rg.metric.3.label": "CSAT on trust in the ranking (Non-Paid List)",
  "case-rg.research.0": "<strong>Bookies.com</strong> drops a visible score: card order and a ‘flame’ badge stand in instead, nothing to game, but nothing to check either.",
  "case-rg.research.1": "<strong>Covers.com</strong> bets on expert authority and the ‘NFL Betting Combine’ metric, but content density competes for attention.",
  "case-rg.research.2": "The ‘Betting Options’ module (4.2) shows the score as checkable arithmetic, not one collapsed number. The re-sortable Top Sportsbooks (4.3) lets users pick their own criterion, unlike any competitor.",
  "case-rg.principle.0.title": "Show the math, not just the number",
  "case-rg.principle.0.body": "The weight of each sub-metric and the adjustment step are visible in the interface, not hidden away as on Covers.com and Bookies.com.",
  "case-rg.principle.1.title": "Safety content is a first-class resident, not a footnote",
  "case-rg.principle.1.body": "The Responsible Gambling rail stays alongside the ranking for the full scroll depth.",
  "case-rg.design.0": "The scoring badge and sorting panel (Featured / Rating / Bonus / Withdrawal speed) are shared components across Top Sportsbooks and Top Bonuses, with no separate UI needed per section.",
  "case-rg.design.1": "The trust layer isn't one element: the ‘NON-PAID LIST’ badge, ‘Last Verified’ dates, and the ‘Start to bet responsibly’ rail work together, so new sections launch through content alone, no new UI each time.",
  "case-rg.flow.0.challenge": "A long operator review was hard to scan, and fact-checking stayed invisible to readers.",
  "case-rg.flow.0.solution": "A sticky table of contents, a key-stats card, and a visible fact-checker byline speed up reading and trust.",
  "case-rg.flow.1.challenge": "A static aggregate score forced one hierarchy on everyone, though users care about different criteria.",
  "case-rg.flow.1.solution": "A re-sort panel turns the list into a set of cuts, and ‘Last Verified’ checks a row in place.",
  "case-rg.flow.2.challenge": "Structurally different bonuses were hard to compare by eye, and a stale promo code broke trust in the catalog.",
  "case-rg.flow.2.solution": "One card anatomy and editorial tabs make choosing between offers easier.",
  "case-rg.flow.3.challenge": "Mobile had no room for three desktop layers, so safety content got lost in a long list.",
  "case-rg.flow.3.solution": "Each layer got its own mobile pattern, with safety surfaced as a bar at the top of the menu.",
},

// =========================================================================
// RU — matches the baked default on case-bookmaker.html / case-rg.html
// (body copy only; case_common/common chrome gets a proper RU translation
// below rather than echoing the baked English labels — see file header)
// =========================================================================
ru: {
  "common.nav_home": "Главная",
  "common.nav_work": "Работы",
  "common.nav_about": "Обо мне",
  "common.nav_contact": "Контакты",
  "common.nav_menu": "Меню",
  "common.role": "Продакт-дизайнер (UI/UX)",
  "common.showreel_label": 'ПРОДАКТ-ДИЗАЙН ШОУРИЛ <span class="dot">&middot;</span>',

  "case_common.case_kicker": "UX / UI КЕЙС-СТАДИ",
  "case_common.back_to_projects": "Назад к проектам",
  "case_common.summary_label": "01. Обзор",
  "case_common.research_label": "02. Исследование и принципы дизайна",
  "case_common.design_label": "03. Дизайн-система",
  "case_common.key_pages_label": "04. Ключевые страницы и элементы",
  "case_common.challenge_label": "Проблема",
  "case_common.solution_label": "Решение",
  "case_common.next_case_label": "Следующий кейс",
  "case_common.role_meta": "Продакт-дизайнер UI/UX",
  "case_common.design_system_label": "Дизайн Система",

  "index.hero": '<span style=--framer-text-color:var(--token-99855844-6dfb-47a3-bce4-7df352157739,rgb(255,255,255)) class=framer-text>Продакт-дизайнер (UI/UX). </span>Мне нравится создавать опыт, который запоминается. ',
  "index.card_bookmaker_desc": "Редизайн рейтингов и доверия для беттинг-агрегатора",
  "index.card_rg_desc": "Рейтинги букмекеров на основе доверия Responsible Gambling",

  "about.lede": "Я проектирую интерфейсы для продуктов, где доверие и есть продукт: беттинг, рейтинги и платформы сравнения, где один запутанный экран стоит пользователю доверия.",
  "about.section_label": "01. Опыт",
  "about.exp.0.title": "Название компании, Продакт-дизайнер",
  "about.exp.0.period": "2024–настоящее время",
  "about.exp.1.title": "Название компании, Продакт-дизайнер",
  "about.exp.2.title": "Название компании, UX/UI-дизайнер",
  "about.exp_desc": "Плейсхолдер: замените на реальную роль, обязанности и результаты.",
  "about.disclosure": "Плейсхолдер опыта работы: замените на реальный опыт.",

  "contact.lede": "Давайте обсудим ваш следующий кейс.",
  "contact.email_label": "Email",

  "case-bookmaker.subtitle": "Редизайн информационной архитектуры и системы рейтингов букмекерских контор",
  "case-bookmaker.meta.1": "Betting aggregator · 500+ операторов",
  "case-bookmaker.meta.2": "Mobile 60%+ трафика",
  "case-bookmaker.summary.0": "Bookmaker-Ratings.ru, агрегатор рейтингов букмекеров с базой 500+ операторов, нужно было превратить в понятный инструмент: от «кто надёжнее» до «где выгоднее бонус».",
  "case-bookmaker.summary.1": "<strong>Роль и фокус:</strong> Product UI/UX Designer, информационная архитектура каталога, дизайн-система карточных компонентов, паттерны сравнения и мобильная адаптация (60%+ трафика).",
  "case-bookmaker.metric.0.label": "CTR по карточкам БК (переход на сайт букмекера)",
  "case-bookmaker.metric.1.label": "Time to Find Best Bonus (медиана)",
  "case-bookmaker.metric.2.label": "Mobile Retention Rate (7-day)",
  "case-bookmaker.metric.3.label": "CSAT (опрос после перехода к БК)",
  "case-bookmaker.research.0": "<strong>Metaratings.ru</strong> использует рейтинг 0–100 с прозрачным порогом доверия (50+ отзывов), но сам балл нигде не раскладывается на составляющие.",
  "case-bookmaker.research.1": "<strong>Bookmakers-rank.ru</strong> использует карточный формат с разделом «Чёрный список», но методология («7 факторов») вынесена в подвал страницы, отдельно от оценки.",
  "case-bookmaker.research.2": "Bookmaker-ratings.ru идёт дальше: «Жалобы» со статистикой разрешения (4.4) вместо статичного blacklist, и ROI-трек-рекорд (4.3) вместо непрозрачного балла прогнозиста.",
  "case-bookmaker.principle.0.title": "Доверие раньше конверсии",
  "case-bookmaker.principle.0.body": "Доказательство (ROI%, статус жалобы, счётчик активаций) видно до кнопки перехода к БК, а не после.",
  "case-bookmaker.principle.1.title": "Разложенный, а не свёрнутый скоринг",
  "case-bookmaker.principle.1.body": "Балл всегда раскладывается на измеримую составляющую, в отличие от Metaratings.ru.",
  "case-bookmaker.design.0": "Карточная система построена на одном компоненте с тремя вариантами плотности (<strong>rating-card</strong>, <strong>bonus-card</strong>, <strong>review-card</strong>), с общей сеткой отступов и токенами цвета.",
  "case-bookmaker.design.1": "Бейджи сведены в единую таксономию статусов со своим цветом, чтобы 2–3 бейджа не создавали шум. Баллы переведены на общий градиент success / neutral / warning.",
  "case-bookmaker.design.2": "Это даёт масштабируемость: редакция добавляет букмекеров и бонусы через готовые компоненты без участия дизайнера, а UI остаётся консистентным при росте каталога.",
  "case-bookmaker.design.3": "Маскот-звезда с разными эмоциями заменяет иконки попапов: sad/serious/dizzy смягчают тон ошибки, wink/surprised дают позитив, UFO и «подарок» дарят wow-моменты.",
  "case-bookmaker.flow.0.challenge": "154 оффера в четырёх измерениях выбора создавали паралич выбора на входе.",
  "case-bookmaker.flow.0.solution": "Карусель, подборка редакции и фасетные фильтры разведены по слоям и не мешают друг другу.",
  "case-bookmaker.flow.1.challenge": "Прогнозы подавались текстом без трек-рекорда, и удачу было не отличить от системы.",
  "case-bookmaker.flow.1.solution": "Таблица с ROI%, числом прогнозов и заработком заменила текстовые заявления об успехе.",
  "case-bookmaker.flow.2.challenge": "83 000+ жалоб одной цифрой одинаково били по репутации надёжных и проблемных контор.",
  "case-bookmaker.flow.2.solution": "5 сегментов статистики и статус-бейджи превратили массив жалоб в инструмент разрешения.",
  "case-bookmaker.flow.3.challenge": "Плотные desktop-компоненты нечитаемо схлопывались на мобильном при трафике 60%+.",
  "case-bookmaker.flow.3.solution": "Mobile-first компонент раскрывает детали по тапу, а фильтры и CTA закреплены в sticky-панелях.",

  "case-rg.subtitle": "UX-система рейтингов букмекерских контор и бонусов с приоритетом Responsible Gambling для рынков США и Канады",
  "case-rg.meta.1": "Букмекеры США и Канады",
  "case-rg.meta.2": "Responsible Gambling",
  "case-rg.summary.0": "RG.org, платформа о букмекерах США и Канады: рейтинги, бонусы и ответственная игра в одном пути. Нужно было совместить коммерцию с доверием, не жертвуя ни одним из них.",
  "case-rg.summary.1": "<strong>Роль и фокус:</strong> Product UI/UX Designer, навигация (левое меню + rail Responsible Gambling), карточки рейтинга, паттерн каталога бонусов и мобильная адаптация ключевых списков.",
  "case-rg.metric.0.label": "Conversion to CTA («Claim Bonus» / «Go to Website»)",
  "case-rg.metric.1.label": "Time to Find Recommended Sportsbook (медиана)",
  "case-rg.metric.2.label": "Mobile Retention Rate (30-day)",
  "case-rg.metric.3.label": "CSAT по доверию к рейтингу (Non-Paid List)",
  "case-rg.research.0": "<strong>Bookies.com</strong> отказывается от видимого балла: порядок карточек и badge-«огонёк» заменяют рейтинг, поэтому его не подделать, но и не проверить.",
  "case-rg.research.1": "<strong>Covers.com</strong> делает ставку на авторитет экспертов и метрику «NFL Betting Combine», но плотность контента конкурирует за внимание.",
  "case-rg.research.2": "В модуле «Betting Options» (4.2) балл показан как проверяемая арифметика, а не спрятан в число. В Top Sportsbooks (4.3) пользователь сам выбирает критерий, чего нет у конкурентов.",
  "case-rg.principle.0.title": "Показывай математику, а не только цифру",
  "case-rg.principle.0.body": "Вес каждой под-метрики и шаг корректировки видны в интерфейсе, а не спрятаны, как на Covers.com и Bookies.com.",
  "case-rg.principle.1.title": "Safety-контент как равноправный резидент, а не сноска",
  "case-rg.principle.1.body": "Rail Responsible Gambling держится рядом с рейтингом на всю глубину скролла.",
  "case-rg.design.0": "Скоринговый бейдж и панель сортировки (Featured / Rating / Bonus / Withdrawal speed) являются общими компонентами для Top Sportsbooks и Top Bonuses, без отдельного UI под каждый раздел.",
  "case-rg.design.1": "Trust-слой опирается не на один элемент: бейдж «NON-PAID LIST», дата «Last Verified» и rail «Start to bet responsibly» работают вместе, а разделы добавляет контент-команда без нового UI.",
  "case-rg.flow.0.challenge": "Длинный обзор оператора было сложно сканировать, а проверка фактов оставалась незаметной.",
  "case-rg.flow.0.solution": "Sticky-оглавление, карточка с ключевыми цифрами и подпись фактчекера ускоряют чтение и доверие.",
  "case-rg.flow.1.challenge": "Статичный агрегированный балл навязывал одну иерархию, хотя пользователям важны разные критерии.",
  "case-rg.flow.1.solution": "Панель пересортировки превращает список в набор срезов, а «Last Verified» проверяет строку сразу.",
  "case-rg.flow.2.challenge": "Разные по структуре бонусы сложно сравнить на глаз, а неактуальный промокод рушит доверие к каталогу.",
  "case-rg.flow.2.solution": "Единая анатомия карточки и табы редакции упрощают выбор между офферами.",
  "case-rg.flow.3.challenge": "На мобильном для трёх слоёв desktop не хватало места, и safety-контент терялся в длинном списке.",
  "case-rg.flow.3.solution": "Каждый слой получил свой мобильный паттерн, а safety вынесен строкой в верх меню.",
},

// =========================================================================
// UA — full Ukrainian translation
// =========================================================================
ua: {
  "common.nav_home": "Головна",
  "common.nav_work": "Роботи",
  "common.nav_about": "Про мене",
  "common.nav_contact": "Контакти",
  "common.nav_menu": "Меню",
  "common.role": "Продакт-дизайнер (UI/UX)",
  "common.showreel_label": 'ПРОДАКТ-ДИЗАЙН ШОУРІЛ <span class="dot">&middot;</span>',

  "case_common.case_kicker": "UX / UI КЕЙС-СТАДІ",
  "case_common.back_to_projects": "Назад до проєктів",
  "case_common.summary_label": "01. Огляд",
  "case_common.research_label": "02. Дослідження та принципи дизайну",
  "case_common.design_label": "03. Дизайн-система",
  "case_common.key_pages_label": "04. Ключові сторінки та елементи",
  "case_common.challenge_label": "Проблема",
  "case_common.solution_label": "Рішення",
  "case_common.next_case_label": "Наступний кейс",
  "case_common.role_meta": "Продакт-дизайнер UI/UX",
  "case_common.design_system_label": "Дизайн Система",

  "index.hero": '<span style=--framer-text-color:var(--token-99855844-6dfb-47a3-bce4-7df352157739,rgb(255,255,255)) class=framer-text>Продакт-дизайнер (UI/UX). </span>Мені подобається створювати досвід, який запам’ятовується. ',
  "index.card_bookmaker_desc": "Редизайн рейтингів і довіри для беттинг-агрегатора",
  "index.card_rg_desc": "Рейтинги букмекерів на основі довіри Responsible Gambling",

  "about.lede": "Я проєктую інтерфейси для продуктів, де сама довіра є продуктом: беттинг, рейтинги та порівняльні платформи, де один заплутаний екран коштує не кліка, а довіри користувача.",
  "about.section_label": "01. Досвід",
  "about.exp.0.title": "Назва компанії, Продакт-дизайнер",
  "about.exp.0.period": "2024–дотепер",
  "about.exp.1.title": "Назва компанії, Продакт-дизайнер",
  "about.exp.2.title": "Назва компанії, UX/UI-дизайнер",
  "about.exp_desc": "Плейсхолдер: замініть на реальну роль, обов'язки та результати.",
  "about.disclosure": "Плейсхолдер досвіду роботи: замініть на реальний досвід.",

  "contact.lede": "Давайте обговоримо ваш наступний кейс.",
  "contact.email_label": "Email",

  "case-bookmaker.subtitle": "Редизайн інформаційної архітектури та системи рейтингів букмекерських контор",
  "case-bookmaker.meta.1": "Беттинг-агрегатор · 500+ операторів",
  "case-bookmaker.meta.2": "Mobile 60%+ трафіку",
  "case-bookmaker.summary.0": "Bookmaker-Ratings.ru, агрегатор рейтингів букмекерів з базою 500+ операторів, потрібно було перетворити на зрозумілий інструмент: від «хто надійніший» до «де вигідніший бонус».",
  "case-bookmaker.summary.1": "<strong>Роль і фокус:</strong> Product UI/UX Designer, інформаційна архітектура каталогу, дизайн-система карткових компонентів, патерни порівняння та мобільна адаптація (60%+ трафіку).",
  "case-bookmaker.metric.0.label": "CTR по картках БК (перехід на сайт букмекера)",
  "case-bookmaker.metric.1.label": "Time to Find Best Bonus (медіана)",
  "case-bookmaker.metric.2.label": "Mobile Retention Rate (7 днів)",
  "case-bookmaker.metric.3.label": "CSAT (опитування після переходу до БК)",
  "case-bookmaker.research.0": "<strong>Metaratings.ru</strong> використовує рейтинг 0–100 з прозорим порогом довіри (50+ відгуків), але сам бал ніде не розкладається на складові.",
  "case-bookmaker.research.1": "<strong>Bookmakers-rank.ru</strong> використовує картковий формат з розділом «Чорний список», але методологія («7 факторів») винесена у підвал сторінки, окремо від оцінки.",
  "case-bookmaker.research.2": "Bookmaker-ratings.ru йде далі: «Скарги» зі статистикою вирішення (4.4) замість статичного blacklist, і ROI-трек-рекорд (4.3) замість непрозорого бала прогнозиста.",
  "case-bookmaker.principle.0.title": "Довіра раніше конверсії",
  "case-bookmaker.principle.0.body": "Доказ (ROI%, статус скарги, лічильник активацій) видно до кнопки переходу до БК, а не після.",
  "case-bookmaker.principle.1.title": "Розкладений, а не згорнутий скоринг",
  "case-bookmaker.principle.1.body": "Бал завжди розкладається на вимірювану складову, на відміну від Metaratings.ru.",
  "case-bookmaker.design.0": "Карткова система побудована на одному компоненті з трьома варіантами щільності (<strong>rating-card</strong>, <strong>bonus-card</strong>, <strong>review-card</strong>), зі спільною сіткою відступів і токенами кольору.",
  "case-bookmaker.design.1": "Бейджі зведені в єдину таксономію статусів зі своїм кольором, щоб 2–3 бейджі не створювали шум. Бали переведені на спільний градієнт success / neutral / warning.",
  "case-bookmaker.design.2": "Це дає масштабованість: редакція додає букмекерів і бонуси через готові компоненти без участі дизайнера, а UI лишається консистентним при зростанні каталогу.",
  "case-bookmaker.design.3": "Маскот-зірка з різними емоціями замінює іконки попапів: sad/serious/dizzy пом'якшують тон помилки, wink/surprised дають позитив, UFO й «подарунок» дарують wow-моменти.",
  "case-bookmaker.flow.0.challenge": "154 оффери у чотирьох вимірах вибору створювали параліч вибору на вході.",
  "case-bookmaker.flow.0.solution": "Карусель, добірка редакції та фасетні фільтри розведені по шарах і не заважають одне одному.",
  "case-bookmaker.flow.1.challenge": "Прогнози подавалися текстом без трек-рекорду, і удачу було не відрізнити від системи.",
  "case-bookmaker.flow.1.solution": "Таблиця з ROI%, кількістю прогнозів і заробітком замінила текстові заяви про успіх.",
  "case-bookmaker.flow.2.challenge": "83 000+ скарг однією цифрою однаково били по репутації надійних і проблемних контор.",
  "case-bookmaker.flow.2.solution": "5 сегментів статистики та статус-бейджі перетворили масив скарг на інструмент вирішення.",
  "case-bookmaker.flow.3.challenge": "Щільні desktop-компоненти нечитабельно схлопувалися на мобільному при трафіку 60%+.",
  "case-bookmaker.flow.3.solution": "Mobile-first компонент розкриває деталі по тапу, а фільтри й CTA закріплені у sticky-панелях.",

  "case-rg.subtitle": "UX-система рейтингів букмекерських контор і бонусів із пріоритетом Responsible Gambling для ринків США та Канади",
  "case-rg.meta.1": "Букмекери США та Канади",
  "case-rg.meta.2": "Responsible Gambling",
  "case-rg.summary.0": "RG.org, платформа про букмекерів США та Канади: рейтинги, бонуси та відповідальна гра в одному шляху. Потрібно було поєднати комерцію з довірою, не жертвуючи жодним із них.",
  "case-rg.summary.1": "<strong>Роль і фокус:</strong> Product UI/UX Designer, навігація (ліве меню + rail Responsible Gambling), картки рейтингу, патерн каталогу бонусів і мобільна адаптація ключових списків.",
  "case-rg.metric.0.label": "Conversion to CTA («Claim Bonus» / «Go to Website»)",
  "case-rg.metric.1.label": "Time to Find Recommended Sportsbook (медіана)",
  "case-rg.metric.2.label": "Mobile Retention Rate (30 днів)",
  "case-rg.metric.3.label": "CSAT за довірою до рейтингу (Non-Paid List)",
  "case-rg.research.0": "<strong>Bookies.com</strong> відмовляється від видимого бала: порядок карток і badge-«вогник» замінюють рейтинг, тому його не підробити, але й не перевірити.",
  "case-rg.research.1": "<strong>Covers.com</strong> робить ставку на авторитет експертів і метрику «NFL Betting Combine», але щільність контенту конкурує за увагу.",
  "case-rg.research.2": "Модуль «Betting Options» (4.2) показує бал як перевірювану арифметику, а не згорнуту в число. У Top Sportsbooks (4.3) користувач сам обирає критерій, чого немає в конкурентів.",
  "case-rg.principle.0.title": "Показуй математику, а не лише цифру",
  "case-rg.principle.0.body": "Вага кожної під-метрики та крок коригування видно в інтерфейсі, а не сховано, як на Covers.com і Bookies.com.",
  "case-rg.principle.1.title": "Safety-контент як рівноправний резидент, а не виноска",
  "case-rg.principle.1.body": "Rail Responsible Gambling тримається поряд із рейтингом на всю глибину скролу.",
  "case-rg.design.0": "Скоринговий бейдж і панель сортування (Featured / Rating / Bonus / Withdrawal speed) є спільними компонентами для Top Sportsbooks і Top Bonuses, без окремого UI під кожен розділ.",
  "case-rg.design.1": "Trust-шар не тримається на одному елементі: бейдж «NON-PAID LIST», дата «Last Verified» і rail «Start to bet responsibly» працюють разом. Розділи додає контент-команда, без нового UI під кожен запуск.",
  "case-rg.flow.0.challenge": "Довгий огляд оператора було складно сканувати, а перевірка фактів лишалася непомітною.",
  "case-rg.flow.0.solution": "Sticky-зміст, картка з ключовими цифрами та видима позначка фактчекера пришвидшують читання і довіру.",
  "case-rg.flow.1.challenge": "Статичний агрегований бал нав'язував одну ієрархію, хоча користувачам важливі різні критерії.",
  "case-rg.flow.1.solution": "Панель пересортування перетворює список на набір зрізів, а «Last Verified» перевіряє рядок одразу.",
  "case-rg.flow.2.challenge": "Різні за структурою бонуси складно порівняти на око, а неактуальний промокод руйнує довіру до каталогу.",
  "case-rg.flow.2.solution": "Єдина анатомія картки і таби редакції спрощують вибір між офферами.",
  "case-rg.flow.3.challenge": "На мобільному для трьох шарів desktop не вистачало місця, і safety-контент губився у довгому списку.",
  "case-rg.flow.3.solution": "Кожен шар отримав свій мобільний патерн, а safety винесено рядком у верх меню.",
}

};
