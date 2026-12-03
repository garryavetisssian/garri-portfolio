import { notFound } from "next/navigation";
import { LOCALES } from "@/lib/i18n/types";
import type { Locale } from "@/lib/i18n/types";
import Link from "next/link";
import { ActionButton, ActionLink } from "@/components/ui/ActionButton";
import PortfolioCaseCard from "@/components/ui/PortfolioCaseCard";
import { ViceInput, ViceKicker, ViceMenuDemo, VicePill, ViceSurface, ViceTextarea } from "@/components/ui/ViceUI";
import styles from "./ui-kit.module.css";
import SignatureMark from "@/components/ui/SignatureMark";
import ViceIcon, { type ViceIconName } from "@/components/ui/ViceIcon";
import { showcaseCopy } from "@/lib/design-system-showcase";
import { designSystemJourneys } from "@/lib/design-system-journeys";
import CopyDesignBrief from "@/components/ui/CopyDesignBrief";

export const metadata = { title: "Vice-inspired UI Kit — Garri Avetisyan" };

export default async function UiKitPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!LOCALES.some((item) => item.code === locale)) notFound();
  const c = showcaseCopy[locale as Locale];
  const journey = designSystemJourneys[locale as Locale];
  const menuLabels = {
    en: ["Products", "Entertainment", "AI engineering"],
    ru: ["Продукты", "Развлечения", "AI-разработка"],
    hy: ["Պրոդուկտներ", "Ժամանց", "AI մշակում"],
  }[locale as Locale];
  const cardLabels = {
    en: { game: "Entertainment", gameStage: "Designed slot concept", product: "Enterprise", productStage: "Logistics product design", view: "View case" },
    ru: { game: "Развлечения", gameStage: "Концепция слот-игры", product: "Корпоративный продукт", productStage: "Дизайн логистической платформы", view: "Смотреть кейс" },
    hy: { game: "Ժամանց", gameStage: "Սլոթ խաղի կոնցեպտ", product: "Կորպորատիվ պրոդուկտ", productStage: "Լոգիստիկ հարթակի դիզայն", view: "Դիտել նախագիծը" },
  }[locale as Locale];

  return <div className={styles.page}>
    <div className={styles.wrap}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={`${styles.script} vice-script`}><SignatureMark /> Garri</p>
          <ViceKicker>{c.kicker}</ViceKicker>
          <h1 className="vice-title">{c.titleA} <em>{c.titleB}</em></h1>
          <p className="vice-body">{c.intro}</p>
          <div className={styles.pills}><VicePill>{c.local}</VicePill><VicePill tone="green">{c.choose}</VicePill></div>
        </div>
        <ViceSurface className={styles.heroMenu}>
          <ViceKicker>{c.menuTitle}</ViceKicker>
          <ViceMenuDemo labels={menuLabels} />
          <p className={styles.menuHint}>{c.menuHint}</p>
        </ViceSurface>
      </header>

      <section className={styles.explore} aria-labelledby="explore-heading">
        <ViceKicker>{journey.exploreKicker}</ViceKicker>
        <h2 id="explore-heading" className="vice-title">{journey.exploreTitle}</h2>
        <p className="vice-body">{journey.exploreIntro}</p>
        <div className={styles.audienceGrid}>
          {journey.audience.map((audience) => <Link key={audience.title} className={styles.audienceCard} href={audience.href === "structure" ? `/${locale}/ui-kit/structure` : audience.href}>
            <span className={styles.audienceIcon}><ViceIcon name={audience.icon} size={25} /></span>
            <strong>{audience.title}</strong>
            <span>{audience.detail}</span>
            <span className={styles.audienceAction}>{audience.action}<ViceIcon name="arrow" size={17} /></span>
          </Link>)}
        </div>
      </section>

      <nav className={styles.sectionNav} aria-label={c.choose}>
        <a href="#explore-heading">{journey.exploreTitle}</a><a href="#type-heading">01 {c.typeTitle}</a><a href="#color-heading">02 {c.colorTitle}</a><a href="#icon-heading">03 {c.iconTitle}</a><a href="#controls-heading">04 {c.controlsTitle}</a><a href="#cards-heading">05 {c.cardsTitle}</a><a href="#figma-path">{journey.buildTitle}</a><a href="#code-heading">06 {c.codeTitle}</a>
      </nav>

      <section className={styles.section} aria-labelledby="type-heading">
        <ViceKicker>{c.typeKicker}</ViceKicker>
        <h2 id="type-heading" className="vice-title">{c.typeTitle}</h2>
        <div className={styles.typeGrid}>
          <ViceSurface className={styles.typeCard}>
            <p className={styles.label}>{c.display}</p>
            <p className={`${styles.displaySample} vice-title`}>{locale === "en" ? <>Make it <span>memorable.</span></> : locale === "ru" ? <>Создавай <span>яркое.</span></> : <>Ստեղծիր <span>վառը։</span></>}</p>
            <p className={styles.label}>{c.script}</p>
            <p className={`${styles.scriptSample} vice-script`}>Go explore</p>
          </ViceSurface>
          <ViceSurface className={styles.typeCard}>
            <p className={styles.label}>{c.reading}</p>
            <p className="vice-body">{c.readingSample}</p>
            <p className={styles.label}>{c.data}</p>
            <p className="mono">01 / PROJECT STAGE / 2026</p>
          </ViceSurface>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="color-heading">
        <ViceKicker>{c.colorKicker}</ViceKicker>
        <h2 id="color-heading" className="vice-title">{c.colorTitle}</h2>
        <div className={styles.swatches}>
          {[
            ["Night ink", "#17111F", "night"], ["Night panel", "#302538", "menu"], ["Night pink", "#FFA4D8", "candy"],
            ["Day paper", "#FFF7EF", "daylight"], ["Day panel", "#FFFAF6", "dayMenu"],
            ["Day ink", "#2B2035", "dayInk"], ["Day magenta", "#922459", "dayMagenta"], ["Selected", "#29B875", "selected"],
          ].map(([label, hex, tone]) => <div className={styles.swatch} key={label}>
            <div className={`${styles.swatchColor} ${styles[tone]}`} aria-hidden="true" />
            <strong>{label}</strong><span>{hex}</span>
          </div>)}
        </div>
        <div className={styles.themePair}>
          <div className={styles.nightExample}><span>01 / {c.themeNight}</span><strong>{c.themeNight}</strong><p>{c.themeNightDetail}</p></div>
          <div className={styles.dayExample}><span>02 / {c.themeDay}</span><strong>{c.themeDay}</strong><p>{c.themeDayDetail}</p></div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="icon-heading">
        <ViceKicker>{c.iconKicker}</ViceKicker>
        <h2 id="icon-heading" className="vice-title">{c.iconTitle}</h2>
        <ViceSurface className={styles.iconPanel}>
          <div className={styles.markSample}><SignatureMark width={76} height={76} /><span className="vice-script">Garri</span></div>
          <div className={styles.iconGrid}>{(["arrow", "down", "copy", "check", "warning", "sun", "moon", "menu", "close", "spark", "game", "systems", "ai"] as ViceIconName[]).map(name => <div key={name} className={styles.iconSample}><ViceIcon name={name} size={26} /><span>{name}</span></div>)}</div>
        </ViceSurface>
      </section>

      <section className={styles.section} aria-labelledby="controls-heading">
        <ViceKicker>{c.controlsKicker}</ViceKicker>
        <h2 id="controls-heading" className="vice-title">{c.controlsTitle}</h2>
        <ViceSurface className={styles.controls}>
          <div>
            <p className={styles.label}>{c.actions}</p>
            <div className={styles.actions}>
              <ActionLink href={`/${locale}/work`} variant="accent">{c.choose}</ActionLink>
              <ActionButton variant="primary">{c.primary}</ActionButton>
              <ActionButton variant="secondary">{c.secondary}</ActionButton>
              <ActionButton variant="primary" disabled>{c.disabled}</ActionButton>
            </div>
          </div>
          <div className={styles.fields}>
            <label htmlFor="kit-email">{c.email}</label>
            <ViceInput id="kit-email" type="email" placeholder="you@example.com" />
            <label htmlFor="kit-message">{c.message}</label>
            <ViceTextarea id="kit-message" rows={3} placeholder="…" />
            <p>{c.focusHint}</p>
          </div>
        </ViceSurface>
        <div className={styles.feedback} aria-label={c.controlsTitle}><span className={styles.feedbackSuccess}><ViceIcon name="check" size={20} /> {c.sent}</span><span className={styles.feedbackError}><ViceIcon name="warning" size={20} /> {c.invalid}</span><span className={styles.feedbackSending}><ViceIcon name="spark" size={20} /> {c.sending}</span></div>
      </section>

      <section className={styles.section} aria-labelledby="cards-heading">
        <ViceKicker>{c.cardsKicker}</ViceKicker>
        <h2 id="cards-heading" className="vice-title">{c.cardsTitle}</h2>
        <div className={styles.cards}>
          <PortfolioCaseCard href={`/${locale}/work/roos-ruckus`} slug="roos-ruckus" cover="/illustrations/case-thumbs/campaign-v2/roos-ruckus.webp" alt="Roo's Ruckus game artwork" title="Roo's Ruckus" category={cardLabels.game} stage={cardLabels.gameStage} viewLabel={cardLabels.view} index={0} />
          <PortfolioCaseCard href={`/${locale}/work/dispatch-center`} slug="dispatch-center" cover="/illustrations/case-thumbs/campaign-v2/dispatch-center.webp" alt="Dispatch Center case cover" title="Dispatch Center" category={cardLabels.product} stage={cardLabels.productStage} viewLabel={cardLabels.view} index={1} />
        </div>
      </section>
      <section className={styles.section} aria-labelledby="figma-path">
        <ViceKicker>{journey.buildKicker}</ViceKicker>
        <h2 id="figma-path" className="vice-title">{journey.buildTitle}</h2>
        <p className="vice-body">{journey.buildIntro}</p>
        <div className={styles.buildGrid}>
          <div className={styles.buildPath}>
            <h3>{journey.figmaTitle}</h3>
            <p>{journey.figmaIntro}</p>
            <ol>{journey.figmaSteps.map(step => <li key={step.title}><strong>{step.title}</strong><span>{step.detail}</span></li>)}</ol>
          </div>
          <div className={styles.buildPath}>
            <h3>{journey.aiTitle}</h3>
            <p>{journey.aiIntro}</p>
            <CopyDesignBrief className={styles.copyBrief} brief={journey.brief} label={journey.copy} copiedLabel={journey.copied} failedLabel={journey.copyFailed} />
            <pre className={styles.brief} tabIndex={0}><code>{journey.brief}</code></pre>
            <Link className={styles.sourceLink} href={`/${locale}/ui-kit/structure`}>{journey.source}<ViceIcon name="arrow" size={17} /></Link>
          </div>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="code-heading">
        <ViceKicker>{c.codeKicker}</ViceKicker>
        <h2 id="code-heading" className="vice-title">{c.codeTitle}</h2>
        <p className="vice-body">{c.codeIntro}</p>
        <div className={styles.codeIntro}>
          <ViceSurface><span className={styles.codeNumber}>01 / CSS</span><h3>{c.codeCardA}</h3><code>src/app/vice-theme.css</code><pre tabIndex={0}>{`:root { --vice-pink: #ffa4d8; }\n:root[data-theme="light"] { --vice-pink: #922459; }`}</pre></ViceSurface>
          <ViceSurface><span className={styles.codeNumber}>02 / REACT</span><h3>{c.codeCardB}</h3><code>src/components/ui/ViceUI.tsx</code><pre tabIndex={0}>{`<ViceSurface>\n  <ViceMenuRow active>…</ViceMenuRow>\n</ViceSurface>`}</pre></ViceSurface>
        </div>
        <Link href={`/${locale}/ui-kit/structure`} className={styles.structureLink}>{c.structureLink}<ViceIcon name="arrow" size={20} /></Link>
      </section>
      <p className={styles.back}><Link href={`/${locale}`}>← {c.back}</Link></p>
    </div>
  </div>;
}
