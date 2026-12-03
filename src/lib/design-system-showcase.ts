import type { Locale } from "@/lib/i18n/types";

export const designSystemLayers = [
  {
    id: "foundations",
    name: "01 / Foundations",
    files: [
      { path: "src/app/vice-theme.css", role: "Color, typography, shape, focus and motion tokens" },
      { path: "src/app/layout.tsx", role: "Font loading and the shared stylesheet order" },
    ],
    code: `:root {\n  --vice-ink: #17111f;\n  --vice-panel: #302538;\n  --vice-pink: #ffa4d8;\n  --vice-green: #29b875;\n  --vice-radius: 28px;\n}\n\n:root[data-theme="light"] {\n  --vice-panel: #fffaf6;\n  --vice-pink: #922459;\n  --vice-cream: #2b2035;\n}`,
  },
  {
    id: "primitives",
    name: "02 / Primitives",
    files: [
      { path: "src/components/ui/ViceUI.tsx", role: "Surface, kicker, pill, menu row and fields" },
      { path: "src/components/ui/ViceIcon.tsx", role: "The shared bold rounded SVG icon family" },
      { path: "src/components/ui/SignatureMark.tsx", role: "Original sunset and palm accent mark" },
    ],
    code: `<ViceSurface>\n  <ViceKicker>Choose a collection</ViceKicker>\n  <ViceMenuRow active>Entertainment</ViceMenuRow>\n</ViceSurface>`,
  },
  {
    id: "components",
    name: "03 / Components",
    files: [
      { path: "src/components/ui/ActionButton.tsx", role: "Action links and buttons with shared states" },
      { path: "src/components/ui/PortfolioCaseCard.tsx", role: "Readable, image-first project cards" },
      { path: "src/components/brut/ContactForm.tsx", role: "Validation, sending, success and error states" },
    ],
    code: `<ActionLink href="/en/work" variant="accent">\n  Explore work\n</ActionLink>`,
  },
  {
    id: "compositions",
    name: "04 / Compositions",
    files: [
      { path: "src/components/brut/Hero.tsx", role: "Opening story and selected work" },
      { path: "src/components/brut/WorkList.tsx", role: "Collection tabs and card grid" },
      { path: "src/components/brut/DestinationStrip.tsx", role: "The homepage route selector" },
      { path: "src/components/brut/CaseStudyView.tsx", role: "Shared case-study navigation and media" },
    ],
    code: `<Hero locale={locale} />\n<DestinationStrip locale={locale} />\n<WorkList locale={locale} items={projects} />`,
  },
  {
    id: "showcase",
    name: "05 / Showcase",
    files: [
      { path: "src/app/[locale]/ui-kit/page.tsx", role: "Visual tokens and live component examples" },
      { path: "src/app/[locale]/ui-kit/structure/page.tsx", role: "Source map and implementation examples" },
      { path: "src/lib/design-system-journeys.ts", role: "Audience paths and Figma or AI coding guides" },
      { path: "src/components/ui/CopyDesignBrief.tsx", role: "Copyable AI coding brief interaction" },
      { path: "docs/vice-inspired-redesign.md", role: "Design rationale and verification notes" },
    ],
    code: `/{locale}/ui-kit\n/{locale}/ui-kit/structure`,
  },
] as const;

export const showcaseCopy: Record<Locale, {
  kicker: string; titleA: string; titleB: string; intro: string; local: string; choose: string;
  menuTitle: string; menuHint: string; typeKicker: string; typeTitle: string; display: string;
  script: string; reading: string; readingSample: string; data: string; colorKicker: string;
  colorTitle: string; themeNight: string; themeDay: string; themeNightDetail: string; themeDayDetail: string; iconKicker: string; iconTitle: string; controlsKicker: string;
  controlsTitle: string; actions: string; primary: string; secondary: string; disabled: string;
  email: string; message: string; focusHint: string; sent: string; invalid: string; sending: string;
  cardsKicker: string; cardsTitle: string; codeKicker: string; codeTitle: string; codeIntro: string;
  structureLink: string; codeCardA: string; codeCardB: string; back: string; structureKicker: string;
  structureTitle: string; structureIntro: string; sourceMap: string; viewCode: string;
  treeTitle: string; treeIntro: string; backToKit: string;
}> = {
  en: {
    kicker: "PORTFOLIO INTERFACE / STYLE GUIDE 01", titleA: "A little more", titleB: "play.", intro: "A menu with personality for a portfolio about games, products, and intelligent systems. Expressive type sets the mood; calm rounded surfaces keep the work in focus.", local: "Design system preview", choose: "Choose your path", menuTitle: "Choose a collection", menuHint: "Select a row to see the shared menu state.", typeKicker: "01 / TYPOGRAPHY", typeTitle: "The voice of the city", display: "Display / Righteous", script: "Script accent / Pacifico", reading: "Reading / Nunito Sans", readingSample: "Complex work deserves simple language. A warm, open typeface makes the story comfortable to read and gives the display letters room to be expressive.", data: "Small data / JetBrains Mono", colorKicker: "02 / COLOR & SHAPE", colorTitle: "Color that chooses a side", themeNight: "After dark", themeDay: "In daylight", themeNightDetail: "Plum surfaces and bright pink type echo the city after sunset.", themeDayDetail: "Cream surfaces, ink text and deep magenta bring the same character into daylight.", iconKicker: "03 / SIGNATURE & ICONS", iconTitle: "One bold family", controlsKicker: "04 / CONTROLS & FEEDBACK", controlsTitle: "Small moments of delight", actions: "Actions", primary: "Primary", secondary: "Secondary", disabled: "Disabled", email: "Email", message: "Message", focusHint: "Tab through to see keyboard focus.", sent: "Message sent", invalid: "Please check the required fields", sending: "Sending your message", cardsKicker: "05 / PROJECT CARDS", cardsTitle: "The work leads", codeKicker: "06 / BEHIND THE INTERFACE", codeTitle: "Design you can inspect", codeIntro: "The visual language is built from CSS tokens, small React primitives and reusable page components. Explore the source map to see what owns each decision and how the pieces fit together.", structureLink: "View full system structure", codeCardA: "One source for color and type", codeCardB: "Components compose the pages", back: "Back to the portfolio", structureKicker: "DESIGN SYSTEM / SOURCE MAP", structureTitle: "How the system fits together", structureIntro: "A complete map of this portfolio’s visual system, from foundational tokens to page compositions. The paths below name the actual source files in this project.", sourceMap: "Choose a layer", viewCode: "View example code", treeTitle: "Full structure", treeIntro: "Each layer builds on the one above it. Case artwork and project-specific visual evidence remain their own content.", backToKit: "Back to the UI kit",
  },
  ru: {
    kicker: "ИНТЕРФЕЙС ПОРТФОЛИО / СТИЛЬ 01", titleA: "Больше", titleB: "игры.", intro: "Выразительное меню для портфолио об играх, продуктах и интеллектуальных системах. Характерный шрифт задаёт настроение, а спокойные округлые поверхности не отвлекают от работ.", local: "Дизайн-система", choose: "Выберите путь", menuTitle: "Выберите коллекцию", menuHint: "Выберите строку, чтобы увидеть состояние меню.", typeKicker: "01 / ТИПОГРАФИКА", typeTitle: "Голос города", display: "Заголовки / Righteous", script: "Рукописный акцент / Pacifico", reading: "Текст / Nunito Sans", readingSample: "Сложную работу стоит объяснять простым языком. Тёплый открытый шрифт помогает читать истории проектов и оставляет выразительным заголовкам достаточно пространства.", data: "Краткие данные / JetBrains Mono", colorKicker: "02 / ЦВЕТ И ФОРМА", colorTitle: "Цвет с характером", themeNight: "После заката", themeDay: "При дневном свете", themeNightDetail: "Сливовые поверхности и ярко-розовые заголовки напоминают ночной город.", themeDayDetail: "Кремовые поверхности, тёмный текст и насыщенный маджента сохраняют характер днём.", iconKicker: "03 / ЗНАК И ИКОНКИ", iconTitle: "Один выразительный набор", controlsKicker: "04 / УПРАВЛЕНИЕ И СОСТОЯНИЯ", controlsTitle: "Детали взаимодействия", actions: "Действия", primary: "Основная", secondary: "Вторичная", disabled: "Недоступно", email: "Почта", message: "Сообщение", focusHint: "Нажмите Tab, чтобы увидеть фокус клавиатуры.", sent: "Сообщение отправлено", invalid: "Проверьте обязательные поля", sending: "Отправляем сообщение", cardsKicker: "05 / КАРТОЧКИ ПРОЕКТОВ", cardsTitle: "Главное — работы", codeKicker: "06 / ВНУТРИ ИНТЕРФЕЙСА", codeTitle: "Дизайн, который можно изучить", codeIntro: "Визуальный язык строится из CSS-токенов, небольших React-компонентов и повторно используемых частей страниц. Карта исходников показывает, где находятся решения и как всё связано.", structureLink: "Вся структура системы", codeCardA: "Единый источник цвета и шрифтов", codeCardB: "Компоненты собирают страницы", back: "Вернуться в портфолио", structureKicker: "ДИЗАЙН-СИСТЕМА / КАРТА КОДА", structureTitle: "Как устроена система", structureIntro: "Полная карта визуальной системы портфолио: от базовых токенов до составных частей страниц. Здесь указаны реальные файлы проекта.", sourceMap: "Выберите уровень", viewCode: "Показать пример кода", treeTitle: "Полная структура", treeIntro: "Каждый уровень опирается на предыдущий. Арт и визуальные материалы проектов сохраняют собственный язык.", backToKit: "Назад к UI-киту",
  },
  hy: {
    kicker: "ՊՈՐՏՖՈԼԻՈՅԻ ՄԻՋԵՐԵՍ / ՈՃ 01", titleA: "Մի քիչ ավելի", titleB: "խաղ։", intro: "Բնավորությամբ մենյու՝ խաղերի, պրոդուկտների և խելացի համակարգերի մասին պորտֆոլիոյի համար։ Արտահայտիչ տառատեսակը ստեղծում է տրամադրություն, իսկ կլորացված մակերեսները պահում են ուշադրությունը աշխատանքների վրա։", local: "Դիզայն համակարգ", choose: "Ընտրեք ուղին", menuTitle: "Ընտրեք հավաքածուն", menuHint: "Ընտրեք տողը՝ մենյուի վիճակը տեսնելու համար։", typeKicker: "01 / ՏԱՌԱՏԵՍԱԿՆԵՐ", typeTitle: "Քաղաքի ձայնը", display: "Վերնագրեր / Righteous", script: "Ձեռագիր շեշտ / Pacifico", reading: "Հիմնական տեքստ / Nunito Sans", readingSample: "Բարդ աշխատանքը արժե բացատրել պարզ լեզվով։ Ջերմ և բաց տառատեսակը հեշտացնում է նախագծերի պատմությունների ընթերցումը։", data: "Կարճ տվյալներ / JetBrains Mono", colorKicker: "02 / ԳՈՒՅՆ ԵՎ ՁԵՎ", colorTitle: "Բնավորությամբ գույն", themeNight: "Գիշերային", themeDay: "Ցերեկային", themeNightDetail: "Սալորագույն մակերեսներն ու վառ վարդագույն վերնագրերը հիշեցնում են գիշերային քաղաքը։", themeDayDetail: "Կրեմագույն մակերեսները, մուգ տեքստն ու խոր մանուշակագույնը պահպանում են նույն բնավորությունը ցերեկը։", iconKicker: "03 / ՆՇԱՆ ԵՎ ՊԱՏԿԵՐԱԿՆԵՐ", iconTitle: "Մեկ ամբողջական շարք", controlsKicker: "04 / ԿԱՌԱՎԱՐՈՒՄ ԵՎ ՎԻՃԱԿՆԵՐ", controlsTitle: "Փոքր, հաճելի պահեր", actions: "Գործողություններ", primary: "Հիմնական", secondary: "Երկրորդական", disabled: "Անհասանելի", email: "Էլ․ հասցե", message: "Հաղորդագրություն", focusHint: "Սեղմեք Tab՝ ստեղնաշարի ֆոկուսը տեսնելու համար։", sent: "Հաղորդագրությունն ուղարկված է", invalid: "Ստուգեք պարտադիր դաշտերը", sending: "Հաղորդագրությունն ուղարկվում է", cardsKicker: "05 / ՆԱԽԱԳԾԵՐԻ ՔԱՐՏԵՐ", cardsTitle: "Աշխատանքն է գլխավոր", codeKicker: "06 / ՄԻՋԵՐԵՍԻ ՆԵՐՍՈՒՄ", codeTitle: "Դիզայն, որը կարելի է ուսումնասիրել", codeIntro: "Տեսողական լեզուն կառուցված է CSS թոքեններից, փոքր React բաղադրիչներից և էջերի կրկնակի օգտագործվող մասերից։ Աղբյուրների քարտեզը ցույց է տալիս յուրաքանչյուր որոշման տեղը։", structureLink: "Տեսնել ամբողջ կառուցվածքը", codeCardA: "Գույների և տառատեսակների մեկ աղբյուր", codeCardB: "Բաղադրիչները կազմում են էջերը", back: "Վերադառնալ պորտֆոլիո", structureKicker: "ԴԻԶԱՅՆ ՀԱՄԱԿԱՐԳ / ԿՈԴԻ ՔԱՐՏԵԶ", structureTitle: "Ինչպես է կառուցված համակարգը", structureIntro: "Պորտֆոլիոյի տեսողական համակարգի ամբողջական քարտեզը՝ հիմնական թոքեններից մինչև էջերի կազմությունը։ Նշված են նախագծի իրական ֆայլերը։", sourceMap: "Ընտրեք շերտը", viewCode: "Տեսնել կոդի օրինակը", treeTitle: "Ամբողջ կառուցվածքը", treeIntro: "Յուրաքանչյուր շերտ հենվում է նախորդի վրա։ Նախագծերի պատկերները պահպանում են իրենց սեփական տեսողական լեզուն։", backToKit: "Վերադառնալ UI կիտ",
  },
};
