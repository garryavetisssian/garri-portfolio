import type { Locale } from "@/lib/i18n/types";

const brief = `Build a portfolio interface from this design system. Start with src/app/vice-theme.css for color, typography, shape, and focus tokens. Reuse src/components/ui/ViceUI.tsx, ActionButton.tsx, PortfolioCaseCard.tsx, and ViceIcon.tsx. Support both modes through semantic tokens: Night uses opaque rounded plum surfaces, pink headings, and warm reading text; Day uses opaque warm cream surfaces, deep magenta headings, and dark reading text. Green selected and primary actions need readable text in either mode. Keep original project artwork fully visible. Include keyboard focus, responsive layouts, reduced-motion support, and clear loading or error states. Inspect the existing /ui-kit and /ui-kit/structure pages before adding a new component.`;

export const designSystemJourneys: Record<Locale, {
  exploreKicker: string; exploreTitle: string; exploreIntro: string; audience: { title: string; detail: string; action: string; href: string; icon: "spark" | "systems" | "ai" | "game" }[];
  buildKicker: string; buildTitle: string; buildIntro: string; figmaTitle: string; figmaIntro: string; figmaSteps: { title: string; detail: string }[]; aiTitle: string; aiIntro: string; copy: string; copied: string; copyFailed: string; brief: string; source: string;
}> = {
  en: {
    exploreKicker: "START WHERE YOU ARE", exploreTitle: "Find your way in", exploreIntro: "Choose what you came to see. Every path leads to real components and project work.",
    audience: [
      { title: "Designer", detail: "Study type, color, components, and a practical Figma setup.", action: "Open the design path", href: "#figma-path", icon: "spark" },
      { title: "Developer", detail: "Inspect tokens, reusable React components, and their source files.", action: "Explore the source map", href: "structure", icon: "systems" },
      { title: "Recruiter", detail: "See how the system presents projects and explains their stage.", action: "See project cards", href: "#cards-heading", icon: "ai" },
      { title: "Just looking", detail: "Browse the visual language through typography, color, and icons.", action: "Browse the gallery", href: "#type-heading", icon: "game" },
    ],
    buildKicker: "MAKE IT YOUR OWN", buildTitle: "Two ways to build", buildIntro: "The system is small enough to recreate in Figma or extend with AI-assisted code. These starting points use the same foundations and component names as the live site.",
    figmaTitle: "Set it up in Figma", figmaIntro: "A practical starting recipe. This site does not claim to include a downloadable Figma file.",
    figmaSteps: [
      { title: "01 / Variables", detail: "Create Night and Day modes with semantic variables for page, surface, heading, reading text, muted text, and selected action. Start with Night #17111F / Menu #302538, then Day #FFF7EF / Surface #FFFAF6; use mode-specific pink and green values." },
      { title: "02 / Type", detail: "Create display styles with Righteous, body styles with Nunito Sans, and compact data labels with JetBrains Mono." },
      { title: "03 / Parts", detail: "Make rounded surface, pill, menu row, action, field, and project-card components. Use auto layout and reusable variants." },
      { title: "04 / States", detail: "Add selected, hover, focus, disabled, loading, success, and error variants before assembling pages." },
    ],
    aiTitle: "Start with AI-assisted code", aiIntro: "Copy this brief into your coding assistant inside the project. It points to the real sources and preserves the artwork and interaction rules.",
    copy: "Copy coding brief", copied: "Brief copied", copyFailed: "Copy unavailable — select the brief below", brief, source: "Inspect the full source map",
  },
  ru: {
    exploreKicker: "НАЧНИТЕ СО СВОЕГО", exploreTitle: "Выберите путь", exploreIntro: "Выберите, что хотите изучить. Каждый путь ведёт к реальным компонентам и проектам.",
    audience: [
      { title: "Дизайнеру", detail: "Шрифты, цвета, компоненты и понятная схема сборки в Figma.", action: "Открыть путь дизайнера", href: "#figma-path", icon: "spark" },
      { title: "Разработчику", detail: "Токены, повторно используемые React-компоненты и файлы проекта.", action: "Смотреть карту кода", href: "structure", icon: "systems" },
      { title: "Рекрутеру", detail: "Как система показывает проекты и честно обозначает их этап.", action: "Смотреть карточки", href: "#cards-heading", icon: "ai" },
      { title: "Для знакомства", detail: "Посмотреть визуальный язык: шрифты, цвета и иконки.", action: "Смотреть примеры", href: "#type-heading", icon: "game" },
    ],
    buildKicker: "СОБЕРИТЕ СВОЮ ВЕРСИЮ", buildTitle: "Два способа сборки", buildIntro: "Эту систему можно воссоздать в Figma или развивать с AI-помощником в коде. Оба пути используют основы и названия компонентов работающего сайта.",
    figmaTitle: "Сборка в Figma", figmaIntro: "Практический рецепт для начала. Готовый файл Figma здесь не предлагается.",
    figmaSteps: [
      { title: "01 / Переменные", detail: "Создайте режимы Night и Day с переменными для фона, поверхности, заголовка, текста и выбранного действия. Начните с Night #17111F / Menu #302538 и Day #FFF7EF / Surface #FFFAF6; розовый и зелёный задайте отдельно для каждого режима." },
      { title: "02 / Шрифты", detail: "Создайте стили заголовков Righteous, основного текста Nunito Sans и кратких данных JetBrains Mono." },
      { title: "03 / Детали", detail: "Соберите компоненты: поверхность, плашка, строка меню, кнопка, поле и карточка проекта. Используйте auto layout и варианты." },
      { title: "04 / Состояния", detail: "Добавьте выбранное, наведение, фокус, блокировку, загрузку, успех и ошибку до сборки страниц." },
    ],
    aiTitle: "Сборка с AI-помощником", aiIntro: "Скопируйте это задание в AI-помощник внутри проекта. Оно указывает на реальные файлы и сохраняет правила для изображений и взаимодействий.",
    copy: "Скопировать задание", copied: "Задание скопировано", copyFailed: "Копирование недоступно — выделите текст ниже", brief, source: "Открыть полную карту кода",
  },
  hy: {
    exploreKicker: "ՍԿՍԵՔ ՁԵՐ ՈՒՂՈՒՑ", exploreTitle: "Ընտրեք ուղին", exploreIntro: "Ընտրեք, թե ինչ եք ցանկանում ուսումնասիրել։ Յուրաքանչյուր ուղի տանում է իրական բաղադրիչների և նախագծերի մոտ։",
    audience: [
      { title: "Դիզայներ", detail: "Ուսումնասիրեք տառատեսակները, գույները, բաղադրիչները և Figma-ի քայլերը։", action: "Բացել դիզայնի ուղին", href: "#figma-path", icon: "spark" },
      { title: "Ծրագրավորող", detail: "Դիտեք թոքենները, React բաղադրիչները և աղբյուր ֆայլերը։", action: "Ուսումնասիրել կոդի քարտեզը", href: "structure", icon: "systems" },
      { title: "Հավաքագրող", detail: "Տեսեք, թե ինչպես են ներկայացվում նախագծերը և դրանց փուլերը։", action: "Տեսնել նախագծերի քարտերը", href: "#cards-heading", icon: "ai" },
      { title: "Պարզապես դիտող", detail: "Թերթեք տեսողական լեզուն՝ տառատեսակներ, գույներ և պատկերակներ։", action: "Դիտել օրինակները", href: "#type-heading", icon: "game" },
    ],
    buildKicker: "ՍՏԵՂԾԵՔ ՁԵՐ ՏԱՐԲԵՐԱԿԸ", buildTitle: "Կառուցելու երկու ուղի", buildIntro: "Այս համակարգը հնարավոր է վերստեղծել Figma-ում կամ ընդլայնել AI-ի օգնությամբ կոդում։ Երկու ուղիներն էլ օգտագործում են գործող կայքի հիմքերն ու բաղադրիչները։",
    figmaTitle: "Կառուցեք Figma-ում", figmaIntro: "Սկզբնական գործնական քայլեր։ Պատրաստի Figma ֆայլ այստեղ չի առաջարկվում։",
    figmaSteps: [
      { title: "01 / Փոփոխականներ", detail: "Ստեղծեք Night և Day ռեժիմներ՝ էջի, մակերեսի, վերնագրի, հիմնական տեքստի և ընտրված գործողության իմաստային փոփոխականներով։ Սկսեք Night #17111F / Menu #302538 և Day #FFF7EF / Surface #FFFAF6 գույներից, իսկ վարդագույնն ու կանաչը սահմանեք յուրաքանչյուր ռեժիմի համար։" },
      { title: "02 / Տառատեսակներ", detail: "Ստեղծեք Righteous վերնագրերի, Nunito Sans հիմնական տեքստի և JetBrains Mono կարճ տվյալների ոճեր։" },
      { title: "03 / Մասեր", detail: "Կազմեք մակերեսի, պիտակի, մենյուի տողի, կոճակի, դաշտի և նախագծի քարտի բաղադրիչներ՝ auto layout-ով ու տարբերակներով։" },
      { title: "04 / Վիճակներ", detail: "Էջերը կազմելուց առաջ ավելացրեք ընտրված, hover, focus, անջատված, բեռնման, հաջողության և սխալի վիճակները։" },
    ],
    aiTitle: "Կառուցեք AI-ի օգնությամբ", aiIntro: "Պատճենեք այս հանձնարարությունը նախագծում աշխատող կոդային օգնականին։ Այն հղում է իրական ֆայլերին և պահպանում պատկերների ու փոխազդեցությունների կանոնները։",
    copy: "Պատճենել հանձնարարությունը", copied: "Պատճենված է", copyFailed: "Չհաջողվեց պատճենել. ընտրեք ստորև բերված տեքստը", brief, source: "Դիտել ամբողջ կոդի քարտեզը",
  },
};
