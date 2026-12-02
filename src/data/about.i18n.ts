import type { Locale } from "@/lib/i18n/types";

export interface BioContent {
  headline: string;
  bio: string[];
  collaboration: string;
}

export const BIO: Record<Locale, BioContent> = {
  en: {
    headline: "Design is a business function, not an aesthetic one.",
    bio: [
      "I'm Garri Avetisyan, a Product Designer based in Yerevan. Over 5+ years I have worked across a Telegram game that launched and later closed, a two-sided service marketplace, an AI-assisted news product and connected Web3 experiences. I am now focused on senior product-design roles in iGaming.",
      "My strength is giving complex systems a usable shape: making a game round understandable in seconds, connecting two sides of a service request, or letting an editor inspect and revise an AI suggestion. I design both the interaction model and the visual system behind it.",
      "Before every pixel, I ask: what's the business goal? Who's the user? What does success look like? This thinking shapes everything from information architecture to micro-interactions.",
    ],
    collaboration:
      "I work best when embedded in cross-functional teams. I partner closely with PMs to define scope, with engineers to understand constraints, and with stakeholders to align on priorities. I communicate through artifacts — flows, prototypes, and documented decisions — not slide decks. I believe in strong opinions loosely held, and I'd rather be proven wrong early than right too late.",
  },
  ru: {
    headline: "Дизайн — это бизнес-функция, а не эстетика.",
    bio: [
      "Я Гарри Аветисян, продуктовый дизайнер из Еревана. За 5+ лет работал над Telegram-игрой, которая запустилась и позже закрылась, двусторонним маркетплейсом услуг, новостным AI-продуктом и связанными Web3-сценариями. Сейчас ищу роль Senior Product Designer в iGaming.",
      "Моя сильная сторона — придать сложной системе понятную форму: сделать игровой раунд ясным за секунды, связать две стороны сервисного заказа или дать редактору возможность проверить и изменить подсказку AI. Проектирую и механику взаимодействия, и визуальную систему.",
      "Перед каждым пикселем задаю себе вопросы: какая бизнес-цель? Кто пользователь? Как выглядит успех? Это мышление определяет всё — от архитектуры информации до микровзаимодействий.",
    ],
    collaboration:
      "Лучше всего работаю в кросс-функциональных командах. Тесно сотрудничаю с продактами — по скоупу, с инженерами — по ограничениям, со стейкхолдерами — по приоритетам. Коммуницирую через артефакты — флоу, прототипы, задокументированные решения, а не слайды. Верю в сильные мнения, которые легко отпустить: лучше ошибиться рано, чем оказаться правым слишком поздно.",
  },
  hy: {
    headline: "Դիզայնը բիզնես գործառույթ է, ոչ թե էսթետիկ։",
    bio: [
      "Ես Գարրի Ավետիսյանն եմ՝ պրոդուկտի դիզայներ Երևանից։ 5+ տարվա ընթացքում աշխատել եմ Telegram խաղի վրա, որը թողարկվեց և հետո փակվեց, ինչպես նաև երկկողմ ծառայության, AI լրատվական պրոդուկտի և կապված Web3 փորձառությունների վրա։ Այժմ կենտրոնացած եմ iGaming-ում Senior Product Designer դերի վրա։",
      "Իմ ուժեղ կողմը բարդ համակարգերը հասկանալի դարձնելն է՝ խաղային փուլը պարզեցնել վայրկյանների ընթացքում, կապել ծառայության երկու կողմերին կամ խմբագրին տալ AI առաջարկը ստուգելու և փոխելու հնարավորություն։ Նախագծում եմ և փոխազդեցությունը, և տեսողական համակարգը։",
      "Մինչև ամեն պիքսել հարցնում եմ. ո՞րն է բիզնեսի նպատակը, ո՞վ է օգտատերը, ինչպիսի՞ն է հաջողության պատկերը։ Այս մտածողությունը ձևավորում է ամեն ինչ՝ տեղեկատվական ճարտարապետությունից մինչև միկրո-փոխազդեցություններ։",
    ],
    collaboration:
      "Լավագույնս աշխատում եմ միջգործառույթային թիմերում։ Սերտ համագործակցում եմ PM-ների հետ՝ շրջանակը սահմանելու համար, ինժեներների հետ՝ սահմանափակումները հասկանալու, շահագրգիռների հետ՝ առաջնահերթությունները համաձայնեցնելու համար։ Հաղորդակցվում եմ արտեֆակտերի միջոցով՝ հոսքեր, նախատիպեր և փաստագրված որոշումներ, ոչ թե սլայդներ։ Հավատում եմ ամուր, բայց թեթև պահվող կարծիքներին. ավելի լավ է շուտ սխալ լինել, քան ուշ ճիշտ։",
  },
};

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILLS_I18N: Record<Locale, SkillGroup[]> = {
  en: [
    {
      category: "What I do",
      items: [
        "UX Strategy",
        "Product Thinking",
        "User Research",
        "Information Architecture",
        "Interaction Design",
        "Wireframing & Prototyping",
        "UI Design",
        "Design Systems",
        "Vibe Coding",
      ],
    },
    {
      category: "What I use",
      items: ["Figma", "Adobe Creative Suite", "Midjourney", "ChatGPT", "Claude Code", "Whimsical", "Maze", "Notion", "Linear"],
    },
  ],
  ru: [
    {
      category: "Что я делаю",
      items: [
        "UX-стратегия",
        "Продуктовое мышление",
        "Исследование пользователей",
        "Информационная архитектура",
        "Дизайн взаимодействия",
        "Вайрфреймы и прототипы",
        "UI-дизайн",
        "Дизайн-системы",
        "Вайб-кодинг",
      ],
    },
    {
      category: "Чем пользуюсь",
      items: ["Figma", "Adobe Creative Suite", "Midjourney", "ChatGPT", "Claude Code", "Whimsical", "Maze", "Notion", "Linear"],
    },
  ],
  hy: [
    {
      category: "Ինչ եմ անում",
      items: [
        "UX ռազմավարություն",
        "Պրոդուկտային մտածողություն",
        "Օգտատերերի հետազոտում",
        "Տեղեկատվական ճարտարապետություն",
        "Փոխազդեցության դիզայն",
        "Վայրֆրեյմինգ և պրոտոտիպավորում",
        "UI դիզայն",
        "Դիզայն համակարգեր",
        "Վայբ կոդինգ",
      ],
    },
    {
      category: "Ինչով եմ աշխատում",
      items: ["Figma", "Adobe Creative Suite", "Midjourney", "ChatGPT", "Claude Code", "Whimsical", "Maze", "Notion", "Linear"],
    },
  ],
};

export interface LanguageRow {
  name: string;
  level: string;
}

export const LANGUAGES_I18N: Record<Locale, LanguageRow[]> = {
  en: [
    { name: "Armenian", level: "Native" },
    { name: "Russian", level: "Fluent" },
    { name: "English", level: "Professional" },
  ],
  ru: [
    { name: "Армянский", level: "Родной" },
    { name: "Русский", level: "Свободно" },
    { name: "Английский", level: "Профессиональный" },
  ],
  hy: [
    { name: "Հայերեն", level: "Մայրենի" },
    { name: "Ռուսերեն", level: "Ազատ" },
    { name: "Անգլերեն", level: "Մասնագիտական" },
  ],
};

export interface WorkExperienceI18n {
  company: string;
  location: string;
  role: string;
  period: string;
  bullets: string[];
}

export const WORK_EXPERIENCE_I18N: Record<Locale, WorkExperienceI18n[]> = {
  en: [
    {
      company: "Freelance",
      location: "Armenia · Remote",
      role: "Product Designer",
      period: "2026 – Present",
      bullets: ["Independent product design for client projects, from UX flows and prototypes to UI and developer handoff."],
    },
    {
      company: "ANUNA LLC",
      location: "Armenia",
      role: "Product Designer",
      period: "Dec 2025 – May 2026",
      bullets: [
        "Conceptualize and execute end-to-end design strategies that harmonize user requirements with core business objectives.",
        "Translate complex ideas into high-fidelity interactive prototypes and visual assets to validate product architecture prior to engineering.",
        "Facilitate cross-functional synergy by partnering with engineering and product leads to streamline the handoff and implementation process.",
        "Leverage qualitative and quantitative insights—including user interviews and competitive analysis—to steer the product roadmap.",
        "Drive product evolution through a rigorous cycle of testing and data-driven refinements to maximize engagement and resolve friction points.",
      ],
    },
    {
      "company": "WMS Gaming",
      "location": "Armenia · Remote",
      "role": "Game Designer",
      "period": "Jun 2025 – Nov 2025",
      "bullets": [
        "Designed slot games, characters and 2D visual assets, including animations and motion design.",
        "Wrote game design documents (GDDs), game concepts, paytables and game rules, feature specifications, art and animation briefs, UX/UI specifications and sound design briefs."
      ]
    },
    {
      company: "Duck Master",
      location: "Russia",
      role: "Creative Director",
      period: "Sep 2024 - May 2025",
      bullets: [
        "Develop intuitive, user-focused design solutions for products, ensuring functionality, usability, and aesthetic appeal align with both business goals and user needs.",
        "Create wireframes, prototypes, and mockups to communicate design concepts and test product functionality before development.",
        "Work closely with product managers, developers, and other stakeholders to ensure seamless communication and alignment throughout the product development process.",
        "Gather and analyze user feedback, perform usability testing, and conduct market research to inform and improve design decisions.",
        "Continuously iterate on product designs based on user feedback, analytics, and performance data to enhance the product experience.",
      ],
    },
    {
      "company": "Slotegrator",
      "location": "Armenia · Remote",
      "role": "Senior Product Designer",
      "period": "Jun 2024 – Aug 2024",
      "bullets": [
        "Supported internal products through UX/UI design and ongoing design-system work.",
        "Created and maintained reusable components and variables for consistent product interfaces."
      ]
    },
    {
      company: "Ineed Inc",
      location: "Armenia",
      role: "Product Designer",
      period: "May 2022 - May 2024",
      bullets: [
        "Played a key role in shaping the user experience and interface design for both the mobile app and landing page.",
        "Created intuitive, user-friendly interfaces to enhance the user journey and ensure seamless interaction with app features.",
        "Designed the landing page to effectively communicate Ineed's value proposition and attract users.",
        "Conducted user research and usability testing to refine designs and ensure they meet user needs.",
        "Collaborated with developers to ensure successful implementation of design elements.",
      ],
    },
    {
      company: "TIRSoft LLC",
      location: "Armenia",
      role: "UX/UI Designer",
      period: "Oct 2020 – May 2024",
      bullets: [
        "Gathering and evaluating user requirements in collaboration with product managers and engineers.",
        "Illustrate design ideas using storyboards, process flows and sitemaps.",
        "Develop UI mockups and prototypes.",
        "Identify and troubleshoot UX problems.",
        "Prepare and present rough drafts to internal teams and stakeholders.",
      ],
    },
  ],
  ru: [
    {
      company: "Фриланс",
      location: "Армения · Удалённо",
      role: "Продуктовый дизайнер",
      period: "2026 – настоящее время",
      bullets: ["Независимый продуктовый дизайн для клиентов: UX-сценарии, прототипы, UI и передача в разработку."],
    },
    {
      company: "ANUNA LLC",
      location: "Армения",
      role: "Продуктовый дизайнер",
      period: "Дек 2025 – Май 2026",
      bullets: [
        "Разрабатываю и реализую end-to-end дизайн-стратегии, гармонизируя потребности пользователей с ключевыми бизнес-целями.",
        "Превращаю сложные идеи в высокодетализированные интерактивные прототипы и визуальные активы для валидации продуктовой архитектуры до разработки.",
        "Настраиваю кросс-функциональное взаимодействие с инженерными и продуктовыми лидами, упрощая передачу и имплементацию.",
        "Использую качественные и количественные инсайты — пользовательские интервью и конкурентный анализ — чтобы направлять продуктовый роадмап.",
        "Развиваю продукт через системный цикл тестирования и data-driven улучшений, увеличивая вовлечённость и устраняя точки трения.",
      ],
    },
    {
      "company": "WMS Gaming",
      "location": "Армения · Удалённо",
      "role": "Геймдизайнер",
      "period": "Июн 2025 – Ноя 2025",
      "bullets": [
        "Проектировал слот-игры, создавал персонажей, 2D-графику, анимацию и моушн-дизайн.",
        "Готовил GDD, концепции игр, таблицы выплат и правила, спецификации функций и UX/UI, брифы по графике, анимации и звуковому дизайну."
      ]
    },
    {
      company: "Duck Master",
      location: "Россия",
      role: "Креативный директор",
      period: "Сен 2024 - Май 2025",
      bullets: [
        "Разрабатываю интуитивные пользовательские дизайн-решения, балансируя функциональность, удобство и визуальное качество с целями бизнеса и запросами пользователей.",
        "Создаю вайрфреймы, прототипы и макеты для коммуникации концепций и проверки продуктовых гипотез до разработки.",
        "Тесно работаю с продактами, разработчиками и стейкхолдерами для бесшовной коммуникации на всех этапах создания продукта.",
        "Собираю и анализирую фидбек пользователей, провожу юзабилити-тесты и маркет-ресерч для информированных дизайн-решений.",
        "Итеративно улучшаю дизайн на основе фидбека, аналитики и данных о производительности.",
      ],
    },
    {
      "company": "Slotegrator",
      "location": "Армения · Удалённо",
      "role": "Старший продуктовый дизайнер",
      "period": "Июн 2024 – Авг 2024",
      "bullets": [
        "Поддерживал внутренние продукты: UX/UI-дизайн и развитие дизайн-системы.",
        "Создавал и поддерживал переиспользуемые компоненты и переменные для единообразных интерфейсов."
      ]
    },
    {
      company: "Ineed Inc",
      location: "Армения",
      role: "Продуктовый дизайнер",
      period: "Май 2022 - Май 2024",
      bullets: [
        "Ключевая роль в формировании пользовательского опыта и UI мобильного приложения и лендинга.",
        "Создавал интуитивные интерфейсы для улучшения пользовательского пути и бесшовного взаимодействия с функциями.",
        "Спроектировал лендинг для эффективной коммуникации ценностного предложения Ineed и привлечения пользователей.",
        "Проводил пользовательские исследования и юзабилити-тестирования для уточнения дизайна.",
        "Сотрудничал с разработчиками для корректной реализации дизайн-элементов.",
      ],
    },
    {
      company: "TIRSoft LLC",
      location: "Армения",
      role: "UX/UI дизайнер",
      period: "Окт 2020 – Май 2024",
      bullets: [
        "Сбор и анализ пользовательских требований вместе с продактами и инженерами.",
        "Иллюстрация дизайн-идей через сторибоарды, потоки процессов и карты сайтов.",
        "Разработка UI-макетов и прототипов.",
        "Поиск и устранение UX-проблем.",
        "Подготовка и презентация набросков внутренним командам и стейкхолдерам.",
      ],
    },
  ],
  hy: [
    {
      company: "Ֆրիլանս",
      location: "Հայաստան · Հեռավար",
      role: "Պրոդուկտի դիզայներ",
      period: "2026 – առ այսօր",
      bullets: ["Անկախ պրոդուկտային դիզայն հաճախորդների համար՝ UX հոսքերից և նախատիպերից մինչև UI և փոխանցում մշակողներին։"],
    },
    {
      company: "ANUNA LLC",
      location: "Հայաստան",
      role: "Պրոդուկտի դիզայներ",
      period: "Դեկ 2025 – Մայիս 2026",
      bullets: [
        "Մշակում և իրականացնում եմ end-to-end դիզայն ռազմավարություններ՝ ներդաշնակելով օգտատերերի պահանջները բիզնեսի հիմնական նպատակների հետ։",
        "Բարդ գաղափարները վերածում եմ բարձր մանրամասնությամբ ինտերակտիվ նախատիպերի՝ ստուգելու պրոդուկտի ճարտարապետությունը դեռ զարգացման փուլից առաջ։",
        "Ապահովում եմ միջգործառույթային համագործակցություն ինժեներական և պրոդուկտային առաջնորդների հետ՝ պարզեցնելով փոխանցման և իրականացման գործընթացը։",
        "Օգտագործում եմ որակական և քանակական տվյալներ՝ օգտատերերի հարցազրույցներ և մրցակցային վերլուծություն՝ պրոդուկտի ուղու ձևավորման համար։",
        "Զարգացնում եմ պրոդուկտը թեստերի և տվյալների հիմքով կատարելագործումների շարունակական ցիկլով՝ մեծացնելով ներգրավվածությունը և լուծելով խնդիրները։",
      ],
    },
    {
      "company": "WMS Gaming",
      "location": "Հայաստան · Հեռավար",
      "role": "Խաղերի դիզայներ",
      "period": "Հուն 2025 – Նոյ 2025",
      "bullets": [
        "Նախագծել եմ սլոթ խաղեր, ստեղծել կերպարներ, 2D գրաֆիկա, անիմացիաներ և շարժական դիզայն։",
        "Պատրաստել եմ GDD, խաղերի կոնցեպտներ, վճարումների աղյուսակներ ու կանոններ, գործառույթների և UX/UI բնութագրեր, գրաֆիկայի, անիմացիայի և ձայնային դիզայնի բրիֆեր։"
      ]
    },
    {
      company: "Duck Master",
      location: "Ռուսաստան",
      role: "Կրեատիվ տնօրեն",
      period: "Սեպ 2024 – Մայիս 2025",
      bullets: [
        "Մշակում եմ ինտուիտիվ, օգտատիրոջը կենտրոնացված դիզայն լուծումներ՝ ապահովելով, որ ֆունկցիոնալությունն ու գեղագիտությունը համաձայն են բիզնեսի ու օգտատերերի կարիքների հետ։",
        "Ստեղծում եմ վայրֆրեյմեր, նախատիպեր և մոկափներ՝ գաղափարների փոխանցման և պրոդուկտի վավերացման համար մինչև մշակումը։",
        "Սերտ համագործակցում եմ պրոդուկտային մենեջերների, մշակողների և շահագրգիռների հետ։",
        "Հավաքում և վերլուծում եմ օգտատերերի արձագանքը, անցկացնում ուզաբիլիթի թեստեր և շուկայի ուսումնասիրություններ։",
        "Շարունակաբար բարելավում եմ դիզայնը՝ հիմնվելով տվյալների և վերլուծությունների վրա։",
      ],
    },
    {
      "company": "Slotegrator",
      "location": "Հայաստան · Հեռավար",
      "role": "Ավագ պրոդուկտի դիզայներ",
      "period": "Հուն 2024 – Օգս 2024",
      "bullets": [
        "Աջակցել եմ ներքին պրոդուկտներին՝ UX/UI դիզայնով և դիզայն համակարգի զարգացմամբ։",
        "Ստեղծել և պահպանել եմ վերօգտագործվող բաղադրիչներ ու փոփոխականներ՝ ինտերֆեյսների միասնականության համար։"
      ]
    },
    {
      company: "Ineed Inc",
      location: "Հայաստան",
      role: "Պրոդուկտի դիզայներ",
      period: "Մայիս 2022 – Մայիս 2024",
      bullets: [
        "Առանցքային դեր եմ խաղացել մոբայլ հավելվածի և լենդինգի UX/UI ձևավորման մեջ։",
        "Ստեղծել եմ ինտուիտիվ ինտերֆեյսներ՝ օգտատիրոջ ճանապարհը բարելավելու համար։",
        "Դիզայն եմ անել լենդինգը՝ Ineed-ի արժեքային առաջարկը արդյունավետ հաղորդելու համար։",
        "Իրականացրել եմ օգտատերերի հետազոտություններ և ուզաբիլիթի թեստեր։",
        "Համագործակցել եմ մշակողների հետ՝ դիզայն էլեմենտների ճիշտ իրականացման համար։",
      ],
    },
    {
      company: "TIRSoft LLC",
      location: "Հայաստան",
      role: "UX/UI դիզայներ",
      period: "Հոկ 2020 – Մայիս 2024",
      bullets: [
        "Հավաքել և գնահատել եմ օգտատերերի պահանջները պրոդակթ մենեջերների և ինժեներների հետ։",
        "Պատկերել եմ դիզայն գաղափարները սթորիբորդների, պրոցեսների հոսքերի և սայթ-մափերի միջոցով։",
        "Մշակել եմ UI մոկափներ և նախատիպեր։",
        "Բացահայտել և լուծել եմ UX խնդիրներ։",
        "Ներկայացրել եմ սև նախագծեր ներքին թիմերին և շահագրգիռներին։",
      ],
    },
  ],
};

export interface FreelanceProjectI18n {
  name: string;
  tag: string;
  tagColor: string;
  period: string;
  description: string;
  details: string[];
}

export const FREELANCE_PROJECTS_I18N: Record<Locale, FreelanceProjectI18n[]> = {
  en: [
    {
      name: "BalVoi",
      tag: "AI",
      tagColor: "#00D4AA",
      period: "2025",
      description:
        "Designing an AI-powered news platform focused on debiasing articles using a variety of large language models and a custom-trained AI.",
      details: [
        "End-to-end product design from research to high-fidelity UI",
        "Designed AI-assisted editorial workflows for journalists",
        "Built a design system with 40+ components for the platform",
        "Focused on trust calibration — designing for when AI gets it wrong",
      ],
    },
    {
      name: "XYGO",
      tag: "Web3",
      tagColor: "#A78BFA",
      period: "2025",
      description: "Creating the interface and NFT structure for a Web3 lottery and marketplace.",
      details: [
        "Designed dual-track UX for crypto-native and mainstream users",
        "Built progressive Web3 onboarding that hides blockchain complexity",
        "Designed NFT marketplace browse and trading experience",
        "Achieved 68% non-crypto-native user ratio through UX simplification",
      ],
    },
  ],
  ru: [
    {
      name: "BalVoi",
      tag: "AI",
      tagColor: "#00D4AA",
      period: "2025",
      description:
        "Проектирование AI-платформы новостей, устраняющей предвзятость статей с помощью LLM-моделей и кастомно обученного AI.",
      details: [
        "End-to-end продуктовый дизайн — от ресерча до финального UI",
        "Спроектированы AI-ассистированные редакционные флоу для журналистов",
        "Собрана дизайн-система на 40+ компонентов",
        "Фокус на калибровке доверия — дизайн для ситуаций, когда AI ошибается",
      ],
    },
    {
      name: "XYGO",
      tag: "Web3",
      tagColor: "#A78BFA",
      period: "2025",
      description: "Создание интерфейса и NFT-структуры для Web3-лотереи и маркетплейса.",
      details: [
        "Двутрековый UX: для крипто-продвинутых и для массового пользователя",
        "Прогрессивный Web3-онбординг, скрывающий сложность блокчейна",
        "Дизайн браузинга и торговли в NFT-маркетплейсе",
        "Доля некрипто-пользователей достигла 68% благодаря упрощению UX",
      ],
    },
  ],
  hy: [
    {
      name: "BalVoi",
      tag: "AI",
      tagColor: "#00D4AA",
      period: "2025",
      description:
        "AI-հիմնված լուրերի հարթակի դիզայն՝ հոդվածների կողմնակալության մաքրման համար, օգտագործելով բազմաթիվ LLM-ներ և մասնագիտացված վարժեցված AI։",
      details: [
        "End-to-end պրոդուկտի դիզայն՝ հետազոտությունից մինչև բարձր որակի UI",
        "AI-աջակցվող խմբագրական հոսքեր լրագրողների համար",
        "40+ բաղադրիչով դիզայն-համակարգ",
        "Վստահության կալիբրացիա՝ դիզայն այն դեպքերի համար, երբ AI-ն սխալվում է",
      ],
    },
    {
      name: "XYGO",
      tag: "Web3",
      tagColor: "#A78BFA",
      period: "2025",
      description: "Web3-լատարեայի և շուկայահրապարակի ինտերֆեյսի և NFT կառուցվածքի ստեղծում։",
      details: [
        "Երկակի UX՝ crypto-native և սովորական օգտատերերի համար",
        "Պրոգրեսիվ Web3 օնբորդինգ՝ թաքցնելով բլոկչեյնի բարդությունը",
        "NFT շուկայահրապարակի զննման և առևտրի դիզայն",
        "Ոչ-crypto օգտատերերի 68% հարաբերակցություն՝ UX-ի պարզեցման շնորհիվ",
      ],
    },
  ],
};
