import type { CaseStudy } from '@/lib/types';
import type { Locale } from '@/lib/i18n/types';

type MarsCopy = {
  back: string;
  stage: string;
  role: string;
  subtitle: string;
  lead: string;
  scopeLabel: string;
  scope: [string, string, string];
  scopeNote: string;
  nav: [string, string, string, string];
  caseFile: string;
  browserGame: string;
  decisionLine: [string, string, string];
  challengeLabel: string;
  challengeTitle: string;
  challengeText: string;
  actualGameplay: string;
  threatLabel: string;
  threatTitle: string;
  threatText: string;
  castCaption: string;
  roles: [string, string][];
  pacingLabel: string;
  pacingTitle: string;
  pacingText: string;
  flow: [string, string, string];
  upgradeCaption: string;
  worldLabel: string;
  worldTitle: string;
  worldText: string;
  collapseCaption: string;
  bossLabel: string;
  bossTitle: string;
  bossText: string;
  bossCaption: string;
  multiCaption: string;
  blackoutCaption: string;
  artLabel: string;
  artTitle: string;
  artText: string;
  illustrationCaption: string;
  menuCaption: string;
  roleLabel: string;
  roleTitle: string;
  roleText: string;
  authorship: string;
  statusLabel: string;
  statusTitle: string;
  statusText: string;
  validation: string;
  limitation: string;
  rights: string;
  close: string;
  watch: string;
  source: string;
  play: string;
  repositoryAccess: string;
  playVideo: string;
  fullscreenVideo: string;
  videoError: string;
  footageLabel: string;
  footage: {
    showcase: [string, string];
    hive: [string, string];
    blackout: [string, string];
    blackoutBoss: [string, string];
    destruction: [string, string];
  };
  blackoutLabel: string;
  blackoutTitle: string;
  blackoutText: string;
  blackoutBossLabel: string;
  blackoutBossTitle: string;
  blackoutBossText: string;
};

// Source access and the public playable deployment are separate destinations.
export const marsRepository: { url: string; visibility: 'private' | 'public' } = {
  url: 'https://github.com/garryavetisssian/mars-last-stand',
  visibility: 'private',
};

export const marsPlayUrl: string | null = 'https://mars-last-stand.vercel.app/';

export const marsCopy: Record<Locale, MarsCopy> = {
  en: {
    back: 'Back to work', stage: 'Playable build · in development',
    role: 'Creative direction / Game systems / UI & UX',
    subtitle: 'Hold the line on a world that keeps breaking beneath you.',
    lead: 'A browser-based sci-fi survival shooter where alien pressure, limited resources and destructible cover change the shape of every encounter.',
    scopeLabel: 'Designed system scope', scope: ['5 enemy roles', '8 firearms + grenade', '3-card upgrade choice'],
    scopeNote: 'Game parameters, not player or business outcomes.',
    nav: ['Challenge', 'Systems', 'Art direction', 'Status'],
    caseFile: 'MARS / Case file', browserGame: 'Type / Browser game',
    decisionLine: ['Threat', 'Choice', 'Changing cover'],
    challengeLabel: '01 / The design challenge', challengeTitle: 'Keep the fight readable as the arena changes.',
    challengeText: 'An escalating wave game can become visual noise: enemies arrive from different angles, cover disappears, ammunition runs down and a boss may occupy much of the screen. I directed the experience around three questions: what is threatening me, what choice can I make now, and which parts of the battlefield can I still trust?',
    actualGameplay: 'Actual browser gameplay, controlled Wave 17 scene. This capture is not evidence of sustained high-wave performance.',
    threatLabel: '02 / Threat grammar', threatTitle: 'Five species. Five kinds of pressure.',
    threatText: 'Color, silhouette and attack preparation work together. The Ravager closes in; the Phantom relocates; the Spitter projects a ranged threat; the Bombardier claims space with lobs; the Reaper establishes a firing lane. Their differences are meant to be recognized before reading a HUD label.',
    castCaption: 'Blender production previews of supplied character meshes. This historical montage predates later animation corrections; it is not a claim of original hand-sculpting.',
    roles: [['Ravager', 'Close pressure'], ['Phantom', 'Relocation'], ['Spitter', 'Ranged shot'], ['Bombardier', 'Area denial'], ['Reaper', 'Firing lane']],
    pacingLabel: '03 / Decision pacing', pacingTitle: 'A deliberate pause between assaults.',
    pacingText: 'The upgrade moment is intentionally not a one-click reward. Three cards are presented, one can be inspected, and a separate confirmation installs it. That small pause gives the player a chance to compare mobility, firepower and survival against the next wave.',
    flow: ['Review three', 'Select one', 'Confirm install'],
    upgradeCaption: 'Actual upgrade UI capture from an earlier build. The selected card still requires explicit confirmation; card art is illustration, not an in-game model render.',
    worldLabel: '04 / Evolving cover', worldTitle: 'The battlefield should remember the fight.',
    worldText: 'Industrial structures move from intact cover to damage and collapse. The design distinguishes meaningful structural wreckage from tiny decorative fragments: large pieces can alter movement and fire lanes, while chips and particles should not trap the Marine. Destruction also changes support and navigation rather than leaving invisible intact walls behind.',
    collapseCaption: 'Focused structural-collapse test in the browser. It shows one development moment, not a complete before-to-after demolition sequence.',
    bossLabel: '05 / Encounter scale', bossTitle: 'The Hive Tyrant changes the reading order.',
    bossText: 'A huge body, artillery warnings, cannon bursts, minion release and melee telegraphs demand a different hierarchy from ordinary waves. Later controlled encounters can place multiple bosses on screen, each with its own projected health bar. Blackout narrows visibility but keeps attack cues legible.',
    bossCaption: 'Historical browser capture from boss development, showing artillery scale against the Marine.',
    multiCaption: 'Controlled Wave 60 developer encounter with three Hive Tyrants and independent health bars; not a performance claim.',
    blackoutCaption: 'Historical Wave 30 Blackout capture. The darker scene is an encounter constraint, not a missing-lighting claim.',
    artLabel: '08 / Art direction & interface', artTitle: 'Industrial restraint around biological spectacle.',
    artText: 'Worn pale armor, gunmetal UI and orange industrial signals stay quiet enough for colored alien organs and attack cues to lead. The menu artwork establishes atmosphere; the actual game uses an elevated perspective camera and a compact combat HUD. These are deliberately shown as different kinds of image.',
    illustrationCaption: 'AI-assisted cinematic menu illustration, not gameplay. Original generation/source terms still require confirmation for public use.',
    menuCaption: 'Actual browser main-menu UI. The illustration behind the controls is the same AI-assisted art shown above.',
    roleLabel: '09 / Ownership & method', roleTitle: 'Direction, systems and critical review.',
    roleText: 'I directed the concept, visual references, enemy and weapon identities, gameplay priorities and acceptance criteria. I reviewed models and interface changes, playtested builds and used recorded gameplay to catch failures that a passing build missed.',
    authorship: 'Implementation was AI-assisted through Codex. Blender/Python automation supported asset preparation, rigging and export. Supplied character and boss meshes were not all manually modeled by me; menu/card artwork and candidate sound effects used generative tools.',
    statusLabel: '10 / Current status', statusTitle: 'Playable is not the same as release-ready.',
    statusText: 'The build connects movement, combat, five alien roles, eight firearms, upgrades, destruction, Blackout and repeated Hive encounters. It is an evolving playable project, not a shipped commercial game. No audience, revenue or retention results are asserted.',
    validation: 'As of 27 Oct 2026: 156 automated checks and 73 combined browser checks were recorded as passing, plus separate wreckage/collapse tests. These are development checks, not user outcomes.',
    limitation: 'HIGH-preset checkpoints were recorded at roughly 11–31 FPS; later intervals in a prolonged multi-boss run fell to roughly 8–12 FPS, with aim delays under load. The runs used different viewports, so they do not establish a clean before/after improvement. Sustained performance and final visual acceptance remain open.',
    rights: 'Publication boundary: supplied/source mesh rights and generated-art terms still need owner confirmation. The latest candidate audio is not commercially cleared, so all five gameplay recordings are silent. The source repository is private; its link requires repository access.',
    close: 'Explore more entertainment work',
    watch: 'Watch gameplay', source: 'GitHub source', play: 'Play game', repositoryAccess: 'Source access requires permission to the private repository.', playVideo: 'Play footage', fullscreenVideo: 'Fullscreen', videoError: 'Video could not load.', footageLabel: 'Actual gameplay · silent capture',
    footage: {
      showcase: ['The battlefield in motion', 'Actual Wave 17 browser capture: movement, gunfire and enemy pressure. Recorded on LOW at 720p; the clip is not proof of sustained high-wave performance.'],
      hive: ['The Hive Tyrant encounter', 'Actual Wave 20 capture: the Tyrant approaches, its cannons and brood chambers animate, and the Marine fights at close range. This excerpt does not show a completed boss kill or all attack phases.'],
      blackout: ['Blackout Protocol', 'Actual Wave 10 capture: emergency lighting narrows the visible arena while combat continues. This excerpt does not certify every special-wave effect.'],
      blackoutBoss: ['Blackout meets the Tyrant', 'Actual Wave 30 capture: the Tyrant and Marine fight inside the reduced-visibility arena. It does not show a complete boss defeat.'],
      destruction: ['Cover becomes wreckage', 'New Wave 17 capture: repeated rifle hits damage a cargo container before it breaks into flying panels and persistent wreckage. The Marine keeps moving under alien pressure.'],
    },
    blackoutLabel: '06 / Special-wave rule', blackoutTitle: 'Visibility becomes a resource.',
    blackoutText: 'Blackout Protocol reduces the visible field without removing the need to read enemy and attack cues. The lighting change is a gameplay constraint, not a decorative filter.',
    blackoutBossLabel: '07 / Combined pressure', blackoutBossTitle: 'The same boss reads differently in the dark.',
    blackoutBossText: 'The Wave 30 combination puts the Hive Tyrant inside the Blackout rule. I treated it as a separate readability problem: a huge threat and a restricted view must coexist without asking the player to guess where danger is.',
  },
  ru: {
    back: 'Назад к проектам', stage: 'Играбельная сборка · в разработке',
    role: 'Креативное направление / Игровые системы / UI и UX',
    subtitle: 'Удержать рубеж на планете, где поле боя меняется под ногами.',
    lead: 'Браузерный научно-фантастический шутер на выживание: давление инопланетян, ограниченные ресурсы и разрушаемое укрытие меняют каждый бой.',
    scopeLabel: 'Масштаб игровых систем', scope: ['5 типов врагов', '8 видов оружия + граната', 'Выбор из 3 улучшений'],
    scopeNote: 'Параметры игры, а не продуктовые результаты.',
    nav: ['Задача', 'Системы', 'Арт-дирекшн', 'Статус'],
    caseFile: 'MARS / Кейс', browserGame: 'Формат / Браузерная игра',
    decisionLine: ['Угроза', 'Выбор', 'Изменение укрытий'],
    challengeLabel: '01 / Дизайн-задача', challengeTitle: 'Сохранить читаемость боя, когда арена меняется.',
    challengeText: 'По мере роста волн экран легко превращается в шум: враги идут с разных сторон, укрытия исчезают, боеприпасы кончаются, а босс занимает большую часть кадра. Я строил опыт вокруг трёх вопросов: что мне угрожает, какое решение я могу принять сейчас и какому укрытию ещё можно доверять?',
    actualGameplay: 'Реальный браузерный геймплей, контролируемая сцена 17-й волны. Кадр не подтверждает стабильную производительность на поздних волнах.',
    threatLabel: '02 / Язык угроз', threatTitle: 'Пять видов. Пять типов давления.',
    threatText: 'Цвет, силуэт и подготовка атаки работают вместе. Ravager сближается, Phantom меняет позицию, Spitter атакует издали, Bombardier захватывает пространство навесными снарядами, Reaper удерживает линию огня. Разницу должно быть видно до чтения HUD.',
    castCaption: 'Производственные превью предоставленных моделей в Blender. Исторический монтаж создан до поздних исправлений анимации; это не заявление о ручном моделировании с нуля.',
    roles: [['Ravager', 'Ближний бой'], ['Phantom', 'Смена позиции'], ['Spitter', 'Дальний выстрел'], ['Bombardier', 'Контроль зоны'], ['Reaper', 'Линия огня']],
    pacingLabel: '03 / Темп решений', pacingTitle: 'Осмысленная пауза между атаками.',
    pacingText: 'Улучшение не устанавливается одним нажатием. Игрок видит три карточки, изучает выбранную и отдельно подтверждает установку. Эта пауза помогает сравнить мобильность, огневую мощь и выживаемость перед следующей волной.',
    flow: ['Изучить три', 'Выбрать одно', 'Подтвердить'],
    upgradeCaption: 'Реальный интерфейс улучшений из более ранней сборки. Выбранная карточка требует подтверждения; иллюстрация карточки не является рендером игровой модели.',
    worldLabel: '04 / Меняющееся укрытие', worldTitle: 'Поле боя хранит историю схватки.',
    worldText: 'Индустриальные сооружения проходят путь от целого укрытия до повреждения и обрушения. Крупные конструктивные обломки могут менять маршрут и линию огня, мелкие декоративные частицы не должны запирать игрока. Разрушение также обновляет опору и навигацию.',
    collapseCaption: 'Контролируемый тест обрушения в браузере. Один этап разработки, а не полная последовательность разрушения.',
    bossLabel: '05 / Масштаб столкновения', bossTitle: 'Hive Tyrant меняет порядок внимания.',
    bossText: 'Огромное тело, предупреждения артиллерии, очереди пушек, появление миньонов и ближние атаки требуют другой иерархии, чем обычные волны. В контролируемых поздних сценах может быть несколько боссов, у каждого своя шкала здоровья. Blackout ограничивает обзор, сохраняя сигналы угроз.',
    bossCaption: 'Исторический браузерный кадр разработки босса: масштаб относительно Marine и артиллерийская атака.',
    multiCaption: 'Контролируемая сцена 60-й волны с тремя Hive Tyrant и отдельными шкалами здоровья; не доказательство производительности.',
    blackoutCaption: 'Исторический кадр Blackout на 30-й волне. Темнота — ограничение сценария боя.',
    artLabel: '08 / Арт-дирекшн и UI', artTitle: 'Индустриальная сдержанность и биологический масштаб.',
    artText: 'Потёртая светлая броня, тёмный металл интерфейса и оранжевые сигналы оставляют место цветным органам врагов и предупреждениям атак. Иллюстрация меню задаёт настроение; сама игра использует приподнятую перспективную камеру и компактный боевой HUD.',
    illustrationCaption: 'Кинематографическая иллюстрация меню создана с помощью AI, это не геймплей. Условия исходного инструмента ещё требуют подтверждения для публикации.',
    menuCaption: 'Реальный интерфейс главного меню в браузере. Фоновая иллюстрация создана с помощью AI.',
    roleLabel: '09 / Роль и метод', roleTitle: 'Направление, системы и критическая проверка.',
    roleText: 'Я определял концепт, визуальные референсы, образы врагов и оружия, игровые приоритеты и критерии приёмки. Проверял модели и интерфейс, тестировал сборки и находил ошибки на записи геймплея, которые пропускала автоматическая проверка.',
    authorship: 'Реализация выполнена с помощью Codex. Автоматизация Blender/Python использовалась для подготовки ассетов, риггинга и экспорта. Не все предоставленные модели персонажей и босса созданы мной вручную; иллюстрации меню/карточек и кандидаты звуков сделаны с генеративными инструментами.',
    statusLabel: '10 / Текущий статус', statusTitle: 'Играбельно — не значит готово к релизу.',
    statusText: 'Сборка объединяет движение, бой, пять видов врагов, восемь видов оружия, улучшения, разрушение, Blackout и повторные встречи с боссом. Это развивающийся играбельный проект, не выпущенная коммерческая игра. Метрики аудитории, выручки и удержания не заявляются.',
    validation: 'На 27 октября 2026 года зафиксированы 156 пройденных автоматических и 73 браузерных проверки, плюс отдельные тесты обломков и обрушения. Это проверки разработки, не пользовательские результаты.',
    limitation: 'На HIGH в контрольных волнах зафиксировано примерно 11–31 FPS; в поздних отрезках длительного боя с несколькими боссами — около 8–12 FPS и задержки прицеливания. Измерения сделаны при разных размерах окна, поэтому не доказывают улучшение до/после. Производительность и финальная визуальная приёмка остаются открытыми.',
    rights: 'Граница публикации: права на предоставленные модели и условия использования генеративной графики требуют подтверждения. Последние кандидаты звуков не разрешены для коммерческого использования; все пять записей геймплея немые. Репозиторий исходного кода закрыт; ссылка требует доступа к нему.',
    close: 'Другие игровые проекты',
    watch: 'Смотреть геймплей', source: 'Код на GitHub', play: 'Играть', repositoryAccess: 'Для доступа к исходному коду нужно разрешение на закрытый репозиторий.', playVideo: 'Смотреть видео', fullscreenVideo: 'На весь экран', videoError: 'Не удалось загрузить видео.', footageLabel: 'Реальный геймплей · без звука',
    footage: {
      showcase: ['Поле боя в движении', 'Реальная запись 17-й волны: движение, стрельба и давление врагов. Снято на LOW в 720p; запись не доказывает стабильность поздних волн.'],
      hive: ['Столкновение с Hive Tyrant', 'Реальная запись 20-й волны: босс приближается, его пушки и камеры выводка анимированы, Marine сражается вблизи. Фрагмент не показывает победу над боссом или все фазы атак.'],
      blackout: ['Blackout Protocol', 'Реальная запись 10-й волны: аварийный свет ограничивает обзор во время боя. Фрагмент не подтверждает каждый эффект особой волны.'],
      blackoutBoss: ['Blackout и Hive Tyrant', 'Реальная запись 30-й волны: босс и Marine сражаются при ограниченной видимости. Полное поражение босса не показано.'],
      destruction: ['Укрытие становится обломками', 'Новая запись 17-й волны: серия попаданий повреждает контейнер, затем его панели разлетаются и остаются на земле. Marine двигается под атаками пришельцев.'],
    },
    blackoutLabel: '06 / Правило особой волны', blackoutTitle: 'Видимость становится ресурсом.',
    blackoutText: 'Blackout Protocol сокращает видимую область, но сохраняет необходимость читать врагов и сигналы атак. Изменение освещения — игровое ограничение, а не декоративный фильтр.',
    blackoutBossLabel: '07 / Совмещённое давление', blackoutBossTitle: 'Тот же босс иначе воспринимается в темноте.',
    blackoutBossText: 'На 30-й волне Hive Tyrant появляется в условиях Blackout. Я рассматривал это как отдельную задачу читаемости: огромная угроза и ограниченный обзор должны сосуществовать, не заставляя игрока угадывать опасность.',
  },
  hy: {
    back: 'Վերադառնալ նախագծերին', stage: 'Խաղացվող տարբերակ · մշակման փուլում',
    role: 'Ստեղծագործական ուղղություն / Խաղային համակարգեր / UI և UX',
    subtitle: 'Պահպանել դիրքը մի աշխարհում, որտեղ մարտադաշտը փոխվում է ոտքերի տակ։',
    lead: 'Բրաուզերային գիտաֆանտաստիկ survival shooter, որտեղ այլմոլորակայինների ճնշումը, սահմանափակ պաշարներն ու քանդվող ծածկը փոխում են յուրաքանչյուր բախումը։',
    scopeLabel: 'Խաղային համակարգերի ծավալ', scope: ['5 թշնամու տեսակ', '8 հրազեն + նռնակ', '3 քարտից ընտրություն'],
    scopeNote: 'Խաղի պարամետրեր են, ոչ օգտատերերի կամ բիզնեսի արդյունքներ։',
    nav: ['Խնդիր', 'Համակարգեր', 'Արտ ուղղություն', 'Կարգավիճակ'],
    caseFile: 'MARS / Դեպք', browserGame: 'Ձևաչափ / Բրաուզերային խաղ',
    decisionLine: ['Սպառնալիք', 'Ընտրություն', 'Փոփոխվող ծածկ'],
    challengeLabel: '01 / Դիզայնի խնդիր', challengeTitle: 'Պահպանել մարտի ընթեռնելիությունը, երբ արենան փոխվում է։',
    challengeText: 'Աճող ալիքների ժամանակ պատկերը կարող է լցվել աղմուկով. թշնամիները մոտենում են տարբեր ուղղություններից, ծածկը փլվում է, փամփուշտները վերջանում են, իսկ բոսը զբաղեցնում է էկրանի մեծ մասը։ Փորձառությունը կառուցել եմ երեք հարցի շուրջ՝ ի՞նչն է սպառնում, ի՞նչ որոշում կարող եմ ընդունել հիմա և ո՞ր ծածկին դեռ կարելի է վստահել։',
    actualGameplay: 'Իրական բրաուզերային խաղի կադր՝ վերահսկվող 17-րդ ալիքից։ Սա բարձր ալիքներում կայուն կատարողականության ապացույց չէ։',
    threatLabel: '02 / Սպառնալիքի լեզու', threatTitle: 'Հինգ տեսակ։ Հինգ ձևի ճնշում։',
    threatText: 'Գույնը, ուրվագիծը և հարձակման նախապատրաստումը գործում են միասին։ Ravager-ը մոտենում է, Phantom-ը փոխում է դիրքը, Spitter-ը կրակում է հեռվից, Bombardier-ը վերահսկում է տարածքը, Reaper-ը պահում է կրակի գիծը։ Տարբերությունները պետք է հասկանալի լինեն առանց HUD-ի պիտակները կարդալու։',
    castCaption: 'Blender-ում պատրաստված՝ տրամադրված կերպարների արտադրական նախադիտումներ։ Պատմական հավաքածուն նախորդում է անիմացիայի վերջին շտկումներին և չի նշանակում, որ բոլոր մոդելները ձեռքով եմ քանդակել։',
    roles: [['Ravager', 'Մոտ մարտ'], ['Phantom', 'Դիրքի փոփոխություն'], ['Spitter', 'Հեռահար կրակ'], ['Bombardier', 'Տարածքի վերահսկում'], ['Reaper', 'Կրակի գիծ']],
    pacingLabel: '03 / Որոշման ռիթմ', pacingTitle: 'Գիտակցված դադար գրոհների միջև։',
    pacingText: 'Բարելավումը մեկ սեղմումով չի կիրառվում։ Խաղացողը տեսնում է երեք քարտ, ուսումնասիրում ընտրվածը և առանձին հաստատում տեղադրումը։ Այս դադարը հնարավորություն է տալիս համեմատել շարժունակությունը, կրակային ուժն ու դիմացկունությունը մինչև հաջորդ ալիքը։',
    flow: ['Դիտել երեքը', 'Ընտրել մեկը', 'Հաստատել'],
    upgradeCaption: 'Ավելի վաղ տարբերակի իրական բարելավումների UI։ Ընտրված քարտը դեռ պահանջում է հաստատում. քարտի նկարը խաղային մոդելի ռենդեր չէ։',
    worldLabel: '04 / Փոփոխվող ծածկ', worldTitle: 'Մարտադաշտը պահպանում է բախման հետքը։',
    worldText: 'Արդյունաբերական կառույցներն անցնում են ամբողջական ծածկից վնասման ու փլուզման։ Մեծ կառուցվածքային բեկորները կարող են փոխել շարժման ու կրակի ուղին, իսկ փոքր դեկորատիվ մասնիկները չպետք է փակեն խաղացողին։ Փլուզումը փոխում է նաև հենման ու նավիգացիայի վիճակը։',
    collapseCaption: 'Բրաուզերում կառույցի փլուզման վերահսկվող փորձարկում։ Սա մեկ պահ է, ոչ ամբողջական քանդման հաջորդականություն։',
    bossLabel: '05 / Բախման մասշտաբ', bossTitle: 'Hive Tyrant-ը փոխում է ուշադրության հերթականությունը։',
    bossText: 'Հսկայական մարմինը, հրետանային զգուշացումները, թնդանոթների կրակը, նոր թշնամիների հայտնվելն ու մոտ հարվածները պահանջում են այլ հիերարխիա։ Վերահսկվող ուշ ալիքներում միաժամանակ կարող են լինել մի քանի բոս՝ առանձին առողջության սանդղակներով։ Blackout-ը նեղացնում է տեսադաշտը՝ պահպանելով սպառնալիքի ազդանշանները։',
    bossCaption: 'Բոսի մշակման պատմական բրաուզերային կադր՝ հրետանային գրոհի մասշտաբով։',
    multiCaption: '60-րդ ալիքի վերահսկվող տեսարան՝ երեք Hive Tyrant-ով և առանձին առողջության սանդղակներով. կատարողականության ապացույց չէ։',
    blackoutCaption: '30-րդ ալիքի Blackout-ի պատմական կադր։ Մթությունը բախման պայման է։',
    artLabel: '08 / Արտ ուղղություն և UI', artTitle: 'Արդյունաբերական զսպվածություն և կենսաբանական մասշտաբ։',
    artText: 'Մաշված բաց զրահը, մուգ մետաղական UI-ն և նարնջագույն ազդանշանները տեղ են թողնում այլմոլորակայինների գունավոր օրգանների ու հարձակման նշանների համար։ Մենյուի նկարը տրամադրություն է ստեղծում, իսկ խաղը օգտագործում է բարձրացված հեռանկարային տեսախցիկ ու կոմպակտ HUD։',
    illustrationCaption: 'AI-ի աջակցությամբ ստեղծված կինեմատոգրաֆիկ մենյուի նկար, ոչ խաղի կադր։ Սկզբնաղբյուրի օգտագործման պայմանները դեռ պետք է հաստատվեն հանրային հրապարակման համար։',
    menuCaption: 'Բրաուզերի իրական գլխավոր մենյուն։ Հետնապատկերի նկարը ստեղծվել է AI-ի աջակցությամբ։',
    roleLabel: '09 / Դեր և մեթոդ', roleTitle: 'Ուղղություն, համակարգեր և քննադատական ստուգում։',
    roleText: 'Ես սահմանել եմ կոնցեպտը, տեսողական հղումները, թշնամիների և զենքերի կերպարները, խաղային առաջնահերթություններն ու ընդունման չափանիշները։ Ստուգել եմ մոդելներն ու UI-ն, խաղացել տարբերակները և ձայնագրված խաղում գտել սխալներ, որոնք անցել էին ավտոմատ ստուգումները։',
    authorship: 'Իրականացումը կատարվել է Codex-ի աջակցությամբ։ Blender/Python ավտոմատացումը օգնել է ակտիվների պատրաստմանը, rigging-ին ու արտահանմանը։ Տրամադրված կերպարների և բոսի ոչ բոլոր մոդելներն եմ անձամբ ստեղծել. մենյուի/քարտերի նկարներն ու ձայնային թեկնածուները պատրաստվել են գեներատիվ գործիքներով։',
    statusLabel: '10 / Ընթացիկ կարգավիճակ', statusTitle: 'Խաղացվողը դեռ թողարկման պատրաստ չէ։',
    statusText: 'Տարբերակը միավորում է շարժումը, մարտը, հինգ թշնամու տեսակ, ութ հրազեն, բարելավումներ, ավերում, Blackout և կրկնվող բոս-հանդիպումներ։ Սա զարգացող խաղացվող նախագիծ է, ոչ հրապարակված կոմերցիոն խաղ։ Չկան հաստատված լսարանի, եկամտի կամ վերադարձի չափումներ։',
    validation: '2026 թ. հոկտեմբերի 27-ի դրությամբ գրանցվել է 156 անցած ավտոմատ և 73 բրաուզերային ստուգում, ինչպես նաև առանձին բեկորների ու փլուզման թեստեր։ Սրանք մշակման ստուգումներ են, ոչ օգտատերերի արդյունքներ։',
    limitation: 'HIGH կարգավորման ստուգումներում գրանցվել է մոտ 11–31 FPS, իսկ երկարատև բազմաբոս մարտի ուշ հատվածներում՝ մոտ 8–12 FPS և նշանառության ուշացում։ Պատուհանի չափերը տարբեր են եղել, ուստի դրանք մաքուր մինչև/հետո բարելավում չեն ապացուցում։ Կատարողականությունն ու վերջնական տեսողական ընդունումը բաց են։',
    rights: 'Հրապարակման սահման. տրամադրված մոդելների իրավունքներն ու գեներատիվ պատկերների պայմանները դեռ պետք է հաստատվեն։ Վերջին ձայնային տարբերակները կոմերցիոն օգտագործման թույլտվություն չունեն, ուստի բոլոր հինգ խաղային տեսագրություններն առանց ձայնի են։ Աղբյուրի պահոցը մասնավոր է. հղումը պահանջում է պահոցի հասանելիություն։',
    close: 'Դիտել այլ խաղային նախագծեր',
    watch: 'Դիտել խաղը', source: 'Կոդը GitHub-ում', play: 'Խաղալ', repositoryAccess: 'Աղբյուրի կոդը հասանելի է մասնավոր պահոցի թույլտվությամբ։', playVideo: 'Նվագարկել', fullscreenVideo: 'Ամբողջ էկրանով', videoError: 'Տեսանյութը չի բեռնվել։', footageLabel: 'Իրական խաղ · առանց ձայնի',
    footage: {
      showcase: ['Մարտադաշտը շարժման մեջ', '17-րդ ալիքի իրական բրաուզերային տեսագրություն՝ շարժում, կրակ և թշնամիների ճնշում։ Նկարահանվել է LOW/720p պայմաններում. ուշ ալիքների կայունությունը չի ապացուցում։'],
      hive: ['Hive Tyrant-ի հետ բախումը', '20-րդ ալիքի իրական տեսագրություն. բոսը մոտենում է, թնդանոթներն ու ձագերի խցերը շարժվում են, Marine-ը կռվում է մոտիկից։ Բոսի վերջնական պարտությունը կամ բոլոր փուլերը չեն ցուցադրվում։'],
      blackout: ['Blackout Protocol', '10-րդ ալիքի իրական տեսագրություն. վթարային լուսավորությունը նեղացնում է տեսադաշտը մարտի ընթացքում։ Բոլոր հատուկ էֆեկտները չեն հաստատվում այս հատվածով։'],
      blackoutBoss: ['Blackout և Hive Tyrant', '30-րդ ալիքի իրական տեսագրություն. բոսն ու Marine-ը կռվում են սահմանափակ տեսանելիությամբ։ Բոսի ամբողջական պարտությունը չի երևում։'],
      destruction: ['Ծածկը դառնում է բեկոր', '17-րդ ալիքի նոր տեսագրություն. կրկնվող կրակից բեռնարկղը վնասվում և քանդվում է՝ թողնելով թռչող վահանակներ ու բեկորներ։ Marine-ը շարժվում է այլմոլորակայինների հարձակումների ներքո։'],
    },
    blackoutLabel: '06 / Հատուկ ալիքի կանոն', blackoutTitle: 'Տեսանելիությունը դառնում է ռեսուրս։',
    blackoutText: 'Blackout Protocol-ը նեղացնում է տեսանելի տարածքը, բայց թշնամիների և հարձակման ազդանշանների ընթեռնելիությունը մնում է անհրաժեշտ։ Լույսի փոփոխությունը խաղային սահմանափակում է, ոչ դեկորատիվ ֆիլտր։',
    blackoutBossLabel: '07 / Համակցված ճնշում', blackoutBossTitle: 'Նույն բոսը մթության մեջ այլ կերպ է ընկալվում։',
    blackoutBossText: '30-րդ ալիքում Hive Tyrant-ը հայտնվում է Blackout-ի պայմաններում։ Սա դիտարկել եմ որպես առանձին ընթեռնելիության խնդիր. մեծ սպառնալիքն ու սահմանափակ տեսադաշտը պետք է համատեղվեն առանց խաղացողին ստիպելու գուշակել վտանգը։',
  },
};

export function getMarsProject(locale: Locale = 'en'): CaseStudy {
  const c = marsCopy[locale];
  return {
    slug: 'mars-last-stand', title: 'MARS: LAST STAND', subtitle: c.lead,
    category: ['Gaming', 'AI', 'Experimental'], year: '2026', role: c.role,
    duration: '', team: c.stage,
    thumbnail: '/cases/mars-last-stand/cover-20261031.webp', color: '#d88252',
    brief: { narrative: c.lead, tiles: [] }, overview: c.challengeText,
    sections: [], reflection: c.statusText,
  };
}
