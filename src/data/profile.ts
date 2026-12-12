export type Locale = 'en' | 'ru';

export type Work = {
  id: string;
  title: string;
  focus: string;
  summary: string;
  contribution: string;
  outcome: string;
  outcomeLabel: string;
  technologies: string[];
};

export type Experience = {
  dates: string;
  employer: string;
  title: string;
  description: string;
  details: string[];
};

export type SkillCategory = {
  title: string;
  tags: string[];
  note?: string;
};

export type LanguageItem = {
  name: string;
  level: string;
};

export type PrintCv = {
  sectionTitles: {
    experience: string;
    skills: string;
    education: string;
    languages: string;
  };
  jobs: {
    company: string;
    role: string;
    dates: string;
    meta: string;
    highlights: { label: string; text: string }[];
  }[];
  skills: {
    category: string;
    items: string;
  }[];
  education: {
    school: string;
    faculty: string;
    degrees: string[];
  };
  languagesAndProjects: {
    languages: string;
    project: string;
    projectUrl: string;
  };
};

export type Profile = {
  name: string;
  headline: string;
  roleShort: string;
  description: string;
  remote: string;
  location: string;
  avatarUrl: string;
  summaryLead: string;
  summaryTagline: string;
  highlights: { id: string; text: string }[];
  labels: {
    skip: string;
    language: string;
    contact: string;
    work: string;
    contribution: string;
    experience: string;
    skills: string;
    education: string;
    projects: string;
    languages: string;
    email: string;
    top: string;
    pdf: string;
    rtf: string;
    updated: string;
  };
  work: Work[];
  experience: Experience[];
  skills: SkillCategory[];
  university: string;
  faculty: string;
  degrees: { year: string; degree: string; program: string }[];
  research: string;
  languages: LanguageItem[];
  projects: { title: string; description: string; url?: string }[];
  contactTitle: string;
  contactDescription: string;
  printCv: PrintCv;
};

export const contact = {
  website: 'https://valentinshishkin.dev',
  email: 'valentinnsh@gmail.com',
  telegram: 'https://t.me/valentinnsh',
  github: 'https://github.com/valentinnsh',
};

export const profiles: Record<Locale, Profile> = {
  en: {
    name: 'Valentine Shishkin',
    headline: 'Senior Fullstack Developer',
    roleShort: 'Senior Fullstack Developer · .NET · React',
    description: 'C#/.NET · React/TypeScript · Python',
    remote: 'Remote',
    location: 'Remote · Worldwide',
    avatarUrl: 'https://avatars.githubusercontent.com/valentinnsh',
    summaryLead: 'Senior fullstack developer and tech lead at versta.io, a B2B logistics platform. I own the platform’s top-level architecture, core evolution, and production reliability.',
    summaryTagline: 'Four years of professional experience with C#/.NET and React. In 2026, I launched the company’s centralized auth and SSO service, rolled out agentic development backed by strict static analysis, and established delivery workflows across a 10-person team before focusing full-time on technical leadership.',
    highlights: [
      { id: 'identity', text: 'Centralized Auth & SSO: OAuth 2.0/OIDC, AD FS, 2FA' },
      { id: 'applied-ai', text: 'Applied AI: review tooling, MCP server for customers' },
      { id: 'frontend', text: 'Frontend releases at any time, with no lost work' },
    ],
    labels: {
      skip: 'Skip to content',
      language: 'Language selector',
      contact: 'Get in touch',
      work: 'Selected work',
      contribution: 'My work',
      experience: 'Work Experience',
      skills: 'Skills',
      education: 'Education',
      projects: 'Beyond work',
      languages: 'Languages',
      email: 'Email me',
      top: 'Back to top',
      pdf: 'PDF',
      rtf: 'RTF',
      updated: 'Updated Dec 2026',
    },
    work: [
      {
        id: 'identity',
        title: 'Centralized auth & SSO service',
        focus: 'Architecture, backend, frontend',
        summary: 'Sign-in and access management for the platform, its customers, and internal tools, built on ASP.NET Core Identity, OpenIddict, and PostgreSQL.',
        contribution: 'Designed the service and built it end to end. It covers OAuth 2.0 and OpenID Connect flows, an admin BFF with a React UI for users and roles, self-service integration credentials (client apps, API keys, secret rotation), corporate sign-in through AD FS, and TOTP two-factor authentication that individual clients can require. It provides single sign-on across the platform’s services and the company’s other products, as well as GitLab and Grafana.',
        outcomeLabel: 'In production',
        outcome: 'Migrated all existing users without disruption. Zero-downtime deployments keep sign-in available during releases.',
        technologies: ['C#', 'ASP.NET Core', 'OpenIddict', 'OAuth 2.0 / OIDC', 'AD FS', 'React', 'TypeScript'],
      },
      {
        id: 'applied-ai',
        title: 'Applied AI',
        focus: 'Agentic development and product',
        summary: 'Transitioned the team to AI-assisted engineering workflows and shipped LLM features in the product.',
        contribution: 'Prepared the repositories for coding agents with architecture notes, standards, skills, and a non-interactive CLI for parallel builds and test environments. Built internal review tools that check changes against team conventions, backed by strict static checks: custom Roslyn analyzers, banned APIs, architecture tests, and builds that fail on warnings. Wrote an on-call bot where an AI agent diagnoses critical Grafana alerts and posts root-cause findings with suggested fixes to Telegram.',
        outcomeLabel: 'In the product',
        outcome: 'Shipped an MCP server that lets customers calculate delivery, track shipments, and place orders from their own AI assistants using SSO, plus automated order parsing and creation from free-form text.',
        technologies: ['MCP', 'Roslyn analyzers', 'Claude Code', 'OpenCode', 'TypeScript'],
      },
      {
        id: 'frontend',
        title: 'Build and deployment',
        focus: 'Releases',
        summary: 'Every frontend release broke open tabs and lost unsaved data, so shipping during the day was risky and hotfixes annoyed users.',
        contribution: 'Migrated the frontend build to Vite and cut the initial bundle size severalfold. Rebuilt deployment around immutable versioned releases on S3/CDN with atomic switching and fast rollback; open tabs move to the new version without losing data.',
        outcomeLabel: 'Result',
        outcome: 'Frontend updates can go out at any time of day.',
        technologies: ['React', 'Vite', 'S3', 'CDN', 'Kubernetes'],
      },
      {
        id: 'reliability',
        title: 'Production reliability and observability',
        focus: 'Operations',
        summary: 'Own production deployments, telemetry, and incident response across the platform.',
        contribution: 'Added readiness and liveness probes, graceful shutdown, and zero-downtime rolling updates to the auth service and the public API. Standardized logs, distributed traces, and metrics on OpenTelemetry with Grafana Alloy, Loki, Tempo, and Prometheus.',
        outcomeLabel: 'Result',
        outcome: 'Eliminated recurring post-release disruptions; platform stability improved across both operational metrics and user feedback.',
        technologies: ['Kubernetes', 'OpenTelemetry', 'Grafana', 'Loki', 'Tempo', 'Prometheus'],
      },
    ],
    experience: [
      {
        dates: 'June 2024 — present',
        employer: 'versta.io',
        title: 'Senior Fullstack Developer',
        description: 'B2B platform connecting 30 logistics carriers and 4 EDI providers: delivery comparison, order placement and tracking, customer-specific workflow automation, and electronic shipping documents.',
        details: [
          'Designed the centralized auth and SSO service, built new and evolved existing API integrations with logistics carriers and EDI providers, and moved pickup-point search to a PostGIS service. Resolved recurring Kafka consumer overloads by fixing client-wrapper and configuration issues, isolating heavy workloads, adding DLQs, and switching critical services to manual offset commits.',
          'Rebuilt frontend and public API delivery for zero-downtime releases, unified observability on OpenTelemetry, and introduced AI tooling into engineering workflows and the product. From February to September 2026, led a cross-functional team (6 developers, 2 QA, 2 analysts), established review and QA workflows, and hired two engineers.',
        ],
      },
      {
        dates: 'June 2022 — January 2024',
        employer: 'Studio Mobile / Qoden',
        title: 'Backend Developer',
        description: 'Trading software for a cryptocurrency exchange.',
        details: [
          'Developed backend modules, API endpoints, and Blazor administration panels.',
          'Implemented service interactions using IObservable/ReactiveX and wrote automated tests.',
          'Investigated PostgreSQL queries and execution plans; documented architecture with UML.',
        ],
      },
    ],
    skills: [
      {
        title: 'Backend',
        tags: ['C#', '.NET', 'ASP.NET Core', 'gRPC', 'REST', 'Python'],
        note: 'Commercial work is mostly C#/.NET; Python for automation and research.',
      },
      {
        title: 'Frontend',
        tags: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Blazor'],
      },
      {
        title: 'Identity & Access',
        tags: ['OAuth 2.0', 'OpenID Connect', 'OpenIddict', 'AD FS', '2FA', 'SSO'],
      },
      {
        title: 'Data & Messaging',
        tags: ['PostgreSQL', 'PostGIS', 'Entity Framework', 'Dapper', 'Redis', 'Apache Kafka'],
      },
      {
        title: 'Infrastructure & Observability',
        tags: ['Kubernetes', 'CI/CD', 'S3', 'CDN', 'OpenTelemetry', 'Grafana', 'Loki', 'Tempo', 'Prometheus'],
      },
      {
        title: 'Engineering Practices',
        tags: ['System design', 'Code review', 'Automated testing', 'Agentic development'],
      },
    ],
    university: 'Saint Petersburg State University',
    faculty: 'Faculty of Applied Mathematics and Control Processes',
    degrees: [
      { year: '2024', degree: 'Master’s degree', program: 'Artificial Intelligence and Big Data Technologies' },
      { year: '2021', degree: 'Bachelor’s degree', program: 'Programming and Information Technology' },
    ],
    research: 'My master’s thesis focused on training neural networks to study edge-on galaxies, and I continue to follow research in machine learning.',
    languages: [
      { name: 'Russian', level: 'Native' },
      { name: 'English', level: 'C1' },
    ],
    projects: [
      {
        title: 'Astronomy bot',
        url: 'https://github.com/valentinnsh/SkyHelperV2',
        description: 'A Telegram bot in Go that monitors astronomical events for the Laboratory of Observational Astrophysics at Saint Petersburg State University.',
      },
    ],
    contactTitle: 'Open to remote roles',
    contactDescription: 'I’m interested in senior backend or fullstack roles (as well as hands-on tech lead positions), mainly with .NET; Python works too. Alongside strong .NET fundamentals, I put a lot of weight on system design and a practical approach to new tools. I learn fast and like testing new ideas in practice. If you value that alongside solid production experience, I think we’ll work well together.',
    printCv: {
      sectionTitles: {
        experience: 'Work Experience',
        skills: 'Technical Skills',
        education: 'Education',
        languages: 'Languages & Projects',
      },
      jobs: [
        {
          company: 'versta.io',
          role: 'Senior Fullstack Developer',
          dates: 'June 2024 — Present',
          meta: 'B2B logistics platform (30 carriers, 4 EDI providers): delivery comparison, ordering, tracking, and shipping EDI',
          highlights: [
            {
              label: 'Auth & SSO service',
              text: 'Designed and launched a centralized OAuth 2.0/OIDC service on ASP.NET Core Identity and OpenIddict: user/role admin UI, self-service integration credentials, AD FS sign-in, TOTP 2FA, and SSO across the platform, other company products, GitLab, and Grafana.',
            },
            {
              label: 'Integrations & Kafka',
              text: 'Built new and evolved existing API integrations with logistics carriers and EDI providers; moved pickup-point search to PostGIS. Fixed recurring Kafka consumer overloads via client-wrapper/config fixes, workload isolation, DLQs, and manual offset commits.',
            },
            {
              label: 'Applied AI',
              text: 'Prepared the codebase for agentic development, built AI review tooling, and enforced static checks including custom Roslyn analyzers. Shipped a customer-facing MCP server, free-text order parsing, and AI diagnostics for on-call alerts.',
            },
            {
              label: 'Build & deployment',
              text: 'Migrated the frontend to Vite and cut initial bundle size severalfold. Immutable versioned releases on S3/CDN with atomic switching and fast rollback let us ship frontend updates at any time without losing user data.',
            },
            {
              label: 'Reliability',
              text: 'Zero-downtime rollouts with health probes and graceful shutdown; unified OpenTelemetry logs, traces, and metrics in Grafana. Eliminated recurring post-release disruptions.',
            },
            {
              label: 'Processes & team',
              text: 'Led a cross-functional team (6 developers, 2 QA, 2 analysts) from February to September 2026: set up code review, analysis, and QA workflows, and hired two engineers.',
            },
          ],
        },
        {
          company: 'Studio Mobile / Qoden',
          role: 'Backend Developer',
          dates: 'June 2022 — January 2024',
          meta: 'Trading software for a cryptocurrency exchange',
          highlights: [
            {
              label: 'Trading platform',
              text: 'Developed backend modules, APIs, and Blazor administration panels. Implemented service interactions using IObservable/ReactiveX.',
            },
            {
              label: 'Database & testing',
              text: 'Investigated PostgreSQL queries and execution plans; wrote automated tests; documented architecture with UML.',
            },
          ],
        },
      ],
      skills: [
        {
          category: 'Backend',
          items: 'C#/.NET, ASP.NET Core, gRPC, REST; Python',
        },
        {
          category: 'Frontend',
          items: 'React, TypeScript, JavaScript, Vite, Blazor',
        },
        {
          category: 'Auth & Access',
          items: 'OAuth 2.0, OpenID Connect, OpenIddict, AD FS, 2FA, SSO',
        },
        {
          category: 'Data & Messaging',
          items: 'PostgreSQL, PostGIS, Entity Framework, Dapper, Redis, Apache Kafka',
        },
        {
          category: 'Infrastructure',
          items: 'Kubernetes, CI/CD, S3, CDN, OpenTelemetry, Grafana, Loki, Tempo, Prometheus',
        },
      ],
      education: {
        school: 'Saint Petersburg State University',
        faculty: 'Faculty of Applied Mathematics and Control Processes',
        degrees: [
          'Master’s in AI and Big Data Technologies (2024) · Thesis: neural networks for studying edge-on galaxies',
          'Bachelor’s in Programming and Information Technology (2021)',
        ],
      },
      languagesAndProjects: {
        languages: 'Russian: Native · English: C1',
        project: 'Go Telegram bot monitoring astronomical events for SPbU’s Laboratory of Observational Astrophysics.',
        projectUrl: 'https://github.com/valentinnsh/SkyHelperV2',
      },
    },
  },
  ru: {
    name: 'Валентин Шишкин',
    headline: 'Ведущий fullstack-разработчик',
    roleShort: 'Ведущий разработчик · Fullstack · .NET · React',
    description: 'C#/.NET · React/TypeScript · Python',
    remote: 'Удалённо',
    location: 'Удалённая работа',
    avatarUrl: 'https://avatars.githubusercontent.com/valentinnsh',
    summaryLead: 'Ведущий разработчик в versta.io, B2B-платформе для логистики. Определяю развитие ядра платформы, отвечаю за верхнеуровневую архитектуру и за продакшен.',
    summaryTagline: 'Четыре года коммерческой разработки на C#/.NET и React. В 2026 году запустил единый сервис аутентификации и SSO, внедрил разработку с ИИ-агентами под контролем статического анализа и выстроил процессы в команде из 10 человек, после чего сосредоточился на техническом лидерстве.',
    highlights: [
      { id: 'identity', text: 'Единый сервис входа и SSO: OAuth 2.0/OIDC, AD FS, 2FA' },
      { id: 'applied-ai', text: 'Прикладной ИИ: инструменты ревью, MCP-сервер для клиентов' },
      { id: 'frontend', text: 'Фронтенд выкатывается в любое время без потери данных' },
    ],
    labels: {
      skip: 'К содержимому',
      language: 'Переключатель языка',
      contact: 'Связаться',
      work: 'Проекты',
      contribution: 'Моя работа',
      experience: 'Опыт работы',
      skills: 'Навыки',
      education: 'Образование',
      projects: 'Личные проекты',
      languages: 'Языки',
      email: 'Написать на почту',
      top: 'Наверх',
      pdf: 'PDF',
      rtf: 'RTF',
      updated: 'Обновлено: декабрь 2026',
    },
    work: [
      {
        id: 'identity',
        title: 'Единый сервис аутентификации и SSO',
        focus: 'Архитектура, backend, frontend',
        summary: 'Вход и управление доступом для платформы, клиентов и внутренних инструментов. ASP.NET Core Identity, OpenIddict, PostgreSQL.',
        contribution: 'Спроектировал сервис и разработал его целиком. В нём потоки OAuth 2.0 и OpenID Connect, BFF и интерфейс на React для управления пользователями и ролями, самостоятельный выпуск и ротация ключей для интеграций (клиентские приложения, API-ключи), корпоративный вход через AD FS и двухфакторная аутентификация TOTP, которую можно сделать обязательной для отдельных клиентов. Через сервис работает единый вход (SSO) во все сервисы платформы и другие продукты компании, а также в GitLab и Grafana.',
        outcomeLabel: 'В продакшене',
        outcome: 'Перевёл всех пользователей на новый сервис без простоя и сброса активных сессий. Релизы проходят без прерывания входа.',
        technologies: ['C#', 'ASP.NET Core', 'OpenIddict', 'OAuth 2.0 / OIDC', 'AD FS', 'React', 'TypeScript'],
      },
      {
        id: 'applied-ai',
        title: 'Прикладной ИИ',
        focus: 'Разработка с агентами и продукт',
        summary: 'Перевёл команду на разработку с ИИ-агентами и внедрил LLM-функции в продукт.',
        contribution: 'Подготовил репозитории к работе агентов: описания архитектуры, стандарты, навыки и неинтерактивный CLI для параллельных сборок и стендов. Сделал собственные инструменты ревью по стандартам команды и выстроил жёсткие статические проверки: свои Roslyn-анализаторы, запреты опасных API, архитектурные тесты, падение сборки на предупреждениях. Написал бота для дежурных: ИИ-агент разбирает критические алерты из Grafana и присылает в Telegram выводы и варианты исправления.',
        outcomeLabel: 'В продукте',
        outcome: 'Запустил MCP-сервер, через который клиенты из своих ИИ-ассистентов считают доставку, отслеживают и создают заказы с авторизацией через единый сервис входа, а также оформление заказов из свободного текста.',
        technologies: ['MCP', 'Roslyn-анализаторы', 'Claude Code', 'OpenCode', 'TypeScript'],
      },
      {
        id: 'frontend',
        title: 'Сборка и деплой',
        focus: 'Релизы',
        summary: 'Каждый релиз фронтенда ломал открытые вкладки и сбрасывал несохранённые данные, поэтому выкатываться днём было рискованно, а хотфиксы вызывали недовольство пользователей.',
        contribution: 'Перевёл сборку фронтенда на Vite и сократил стартовый бандл в несколько раз. Перестроил деплой на неизменяемые версионированные релизы в S3/CDN с атомарным переключением и быстрым откатом; открытые вкладки переходят на новую версию без потери данных.',
        outcomeLabel: 'Результат',
        outcome: 'Обновления фронтенда теперь можно выкатывать в любое время.',
        technologies: ['React', 'Vite', 'S3', 'CDN', 'Kubernetes'],
      },
      {
        id: 'reliability',
        title: 'Надёжность и наблюдаемость',
        focus: 'Эксплуатация',
        summary: 'Отвечаю за продакшен: выкладки, телеметрию и разбор инцидентов.',
        contribution: 'Настроил readiness- и liveness-пробы, корректное завершение запросов и rolling update без простоя для сервиса аутентификации и публичного API. Привёл логи, распределённые трейсы и метрики к единому стеку на OpenTelemetry: Grafana Alloy, Loki, Tempo, Prometheus.',
        outcomeLabel: 'Результат',
        outcome: 'Ушли регулярные сбои после релизов, работа платформы стабилизировалась как по фактическим метрикам, так и по обратной связи пользователей.',
        technologies: ['Kubernetes', 'OpenTelemetry', 'Grafana', 'Loki', 'Tempo', 'Prometheus'],
      },
    ],
    experience: [
      {
        dates: 'Июнь 2024 — настоящее время',
        employer: 'versta.io / ООО «Цифровая логистика»',
        title: 'Ведущий fullstack-разработчик',
        description: 'B2B-платформа, объединяющая 30 транспортных компаний и 4 операторов ЭДО: сравнение условий доставки, оформление и отслеживание заказов, автоматизация процессов под клиента и электронный документооборот по перевозкам.',
        details: [
          'Спроектировал единый сервис аутентификации и SSO, разрабатывал новые и развивал существующие API-интеграции с транспортными компаниями и операторами ЭДО, вынес поиск пунктов выдачи в геосервис на PostGIS. Устранил регулярные перегрузки консьюмеров Kafka: исправил конфигурацию и внутреннюю обёртку клиента, изолировал тяжёлые нагрузки, добавил DLQ и перевёл критичные сервисы на ручной коммит оффсетов.',
          'Перестроил сборку и zero-downtime деплой фронтенда и публичного API, перевёл сервисы на единый стек телеметрии (OpenTelemetry) и внедрил ИИ-инструменты в разработку и продукт. С февраля по сентябрь 2026 года руководил кросс-функциональной командой (6 разработчиков, 2 QA, 2 аналитика): выстроил процессы ревью и тестирования и нанял двух разработчиков.',
        ],
      },
      {
        dates: 'Июнь 2022 — январь 2024',
        employer: 'Studio Mobile / Qoden',
        title: 'Backend-разработчик',
        description: 'Торговая платформа криптовалютной биржи.',
        details: [
          'Разрабатывал backend-модули, API и панели администрирования на Blazor.',
          'Реализовывал взаимодействие сервисов через IObservable/ReactiveX и писал автотесты.',
          'Анализировал запросы и планы выполнения PostgreSQL, документировал архитектуру с помощью UML.',
        ],
      },
    ],
    skills: [
      {
        title: 'Backend',
        tags: ['C#', '.NET', 'ASP.NET Core', 'gRPC', 'REST', 'Python'],
        note: 'Основной коммерческий опыт: C#/.NET. Python: автоматизация и исследования.',
      },
      {
        title: 'Frontend',
        tags: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Blazor'],
      },
      {
        title: 'Аутентификация и доступ',
        tags: ['OAuth 2.0', 'OpenID Connect', 'OpenIddict', 'AD FS', '2FA', 'SSO'],
      },
      {
        title: 'Данные и события',
        tags: ['PostgreSQL', 'PostGIS', 'Entity Framework', 'Dapper', 'Redis', 'Apache Kafka'],
      },
      {
        title: 'Инфраструктура и наблюдаемость',
        tags: ['Kubernetes', 'CI/CD', 'S3', 'CDN', 'OpenTelemetry', 'Grafana', 'Loki', 'Tempo', 'Prometheus'],
      },
      {
        title: 'Инженерные практики',
        tags: ['Проектирование систем', 'Код-ревью', 'Автотесты', 'Разработка с ИИ-агентами'],
      },
    ],
    university: 'Санкт-Петербургский государственный университет',
    faculty: 'Факультет прикладной математики — процессов управления',
    degrees: [
      { year: '2024', degree: 'Магистратура', program: 'Технологии искусственного интеллекта и Big Data' },
      { year: '2021', degree: 'Бакалавриат', program: 'Программирование и информационные технологии' },
    ],
    research: 'В магистратуре обучал нейросети для исследования галактик, видимых с ребра. Продолжаю следить за исследованиями и развитием машинного обучения.',
    languages: [
      { name: 'Русский', level: 'Родной' },
      { name: 'Английский', level: 'C1' },
    ],
    projects: [
      {
        title: 'Бот для астрономов',
        url: 'https://github.com/valentinnsh/SkyHelperV2',
        description: 'Telegram-бот на Go, который отслеживает астрономические события для лаборатории наблюдательной астрофизики СПбГУ.',
      },
    ],
    contactTitle: 'Открыт к удалённой работе',
    contactDescription: 'Рассматриваю позиции ведущего или senior backend- и fullstack-разработчика, в первую очередь на .NET, также подходит Python. Наряду с глубоким знанием основной платформы опираюсь на системный дизайн и практический интерес к новым технологиям. Постоянно учусь и проверяю новые инструменты в деле. Если для вас это важно наравне с опытом, думаю, мы сработаемся.',
    printCv: {
      sectionTitles: {
        experience: 'Опыт работы',
        skills: 'Технические навыки',
        education: 'Образование',
        languages: 'Языки и проекты',
      },
      jobs: [
        {
          company: 'versta.io / ООО «Цифровая логистика»',
          role: 'Ведущий fullstack-разработчик',
          dates: 'Июнь 2024 — настоящее время',
          meta: 'B2B-платформа логистики (30 транспортных компаний, 4 оператора ЭДО): сравнение доставки, заказы, ЭДО',
          highlights: [
            {
              label: 'Аутентификация и SSO',
              text: 'Спроектировал и запустил единый сервис OAuth 2.0/OIDC на ASP.NET Core Identity и OpenIddict: админка пользователей и ролей, самостоятельный выпуск и ротация ключей для интеграций, вход через AD FS, TOTP 2FA, SSO для сервисов платформы, других продуктов компании, GitLab и Grafana.',
            },
            {
              label: 'Интеграции и Kafka',
              text: 'Разрабатывал новые и развивал существующие API-интеграции с перевозчиками и операторами ЭДО; перенёс геопоиск ПВЗ на PostGIS. Устранил перегрузки консьюмеров Kafka: исправил конфигурацию и обёртку клиента, изолировал тяжёлые нагрузки, добавил DLQ и ручной коммит оффсетов.',
            },
            {
              label: 'Прикладной ИИ',
              text: 'Подготовил кодовую базу к работе с агентами, сделал инструменты ИИ-ревью и выстроил статические проверки, включая свои Roslyn-анализаторы. Запустил MCP-сервер для клиентов, создание заказа из свободного текста и ИИ-диагностику алертов для дежурных.',
            },
            {
              label: 'Сборка и деплой',
              text: 'Перевёл фронтенд на Vite и сократил стартовый бандл в несколько раз. Неизменяемые версионированные релизы в S3/CDN с атомарным переключением и быстрым откатом позволяют выкатывать фронтенд в любое время без потери данных.',
            },
            {
              label: 'Надёжность',
              text: 'Rolling update без простоя, health-пробы и корректное завершение запросов; единый стек логов, трейсов и метрик на OpenTelemetry в Grafana. Ушли регулярные сбои после релизов.',
            },
            {
              label: 'Процессы и команда',
              text: 'С февраля по сентябрь 2026 руководил кросс-функциональной командой (6 разработчиков, 2 QA, 2 аналитика): выстроил процессы код-ревью, аналитики и тестирования, нанял двух разработчиков.',
            },
          ],
        },
        {
          company: 'Studio Mobile / Qoden',
          role: 'Backend-разработчик',
          dates: 'Июнь 2022 — январь 2024',
          meta: 'Торговая платформа криптовалютной биржи',
          highlights: [
            {
              label: 'Торговая платформа',
              text: 'Разрабатывал backend-модули, API и панели администрирования на Blazor. Реализовывал взаимодействие сервисов через IObservable/ReactiveX.',
            },
            {
              label: 'Базы данных и тесты',
              text: 'Анализировал запросы и планы выполнения PostgreSQL, писал автотесты, документировал архитектуру с помощью UML.',
            },
          ],
        },
      ],
      skills: [
        {
          category: 'Backend',
          items: 'C#/.NET, ASP.NET Core, gRPC, REST; Python',
        },
        {
          category: 'Frontend',
          items: 'React, TypeScript, JavaScript, Vite, Blazor',
        },
        {
          category: 'Доступ и SSO',
          items: 'OAuth 2.0, OpenID Connect, OpenIddict, AD FS, 2FA, SSO',
        },
        {
          category: 'Данные и брокеры',
          items: 'PostgreSQL, PostGIS, Entity Framework, Dapper, Redis, Apache Kafka',
        },
        {
          category: 'Инфраструктура',
          items: 'Kubernetes, CI/CD, S3, CDN, OpenTelemetry, Grafana, Loki, Tempo, Prometheus',
        },
      ],
      education: {
        school: 'Санкт-Петербургский государственный университет',
        faculty: 'Факультет прикладной математики — процессов управления',
        degrees: [
          'Магистратура: Технологии ИИ и Big Data (2024) · Диплом: нейросети для исследования галактик, видимых с ребра',
          'Бакалавриат: Программирование и информационные технологии (2021)',
        ],
      },
      languagesAndProjects: {
        languages: 'Русский: Родной · Английский: C1',
        project: 'Telegram-бот на Go для мониторинга астрономических событий для лаборатории наблюдательной астрофизики СПбГУ.',
        projectUrl: 'https://github.com/valentinnsh/SkyHelperV2',
      },
    },
  },
};
