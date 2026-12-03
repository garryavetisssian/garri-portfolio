"use client";

import { ActionLink } from "@/components/ui/ActionButton";
import PortfolioCaseCard from "@/components/ui/PortfolioCaseCard";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Locale } from "@/lib/i18n/types";
import styles from "./Hero.module.css";
import SignatureMark from "@/components/ui/SignatureMark";

const projects = [
  { slug: "roos-ruckus", cover: "/illustrations/case-thumbs/campaign-v2/roos-ruckus.webp" },
  { slug: "dispatch-center", cover: "/illustrations/case-thumbs/campaign-v2/dispatch-center.webp" },
  { slug: "meridian-hr", cover: "/illustrations/case-thumbs/campaign-v2/meridian-hr.webp" },
] as const;

const copy = {
  en: {
    name: "GARRI AVETISYAN",
    role: "SENIOR PRODUCT DESIGNER",
    mobileName: "Garri Avetisyan",
    mobileRole: "Senior product designer",
    availableShort: "Open to work",
    headline: ["I design", "play, complexity", "and intelligence."],
    introLabel: "THREE WORLDS / ONE PRACTICE",
    introFocus: "Slot games. Enterprise tools. AI workflows.",
    introDetail: "From interaction logic to visual craft.",
    primary: "Explore work",
    view: "View case",
    selected: "SELECTED WORK / THREE FIELDS",
    mobileSelected: "SELECTED WORK",
    cases: [
      { category: "01 / IGAMING", title: "Roo’s Ruckus", stage: "Designed slot concept", alt: "Roo’s Ruckus game artwork" },
      { category: "02 / ENTERPRISE", title: "Dispatch Center", stage: "Logistics product design", alt: "Dispatch Center case cover" },
      { category: "03 / AI", title: "Meridian HR", stage: "Recruitment exercise", alt: "Meridian HR case cover" },
    ],
  },
  ru: {
    name: "GARRI AVETISYAN",
    role: "СТАРШИЙ ПРОДУКТОВЫЙ ДИЗАЙНЕР",
    mobileName: "Garri Avetisyan",
    mobileRole: "Старший продуктовый дизайнер",
    availableShort: "Доступен",
    headline: ["Проектирую", "игры и сложные", "AI-продукты."],
    introLabel: "ТРИ НАПРАВЛЕНИЯ / ОДИН ПОДХОД",
    introFocus: "Слот-игры. B2B-инструменты. AI-процессы.",
    introDetail: "От сценариев взаимодействия до визуального языка.",
    primary: "Смотреть работы",
    view: "Смотреть кейс",
    selected: "ИЗБРАННЫЕ РАБОТЫ / ТРИ НАПРАВЛЕНИЯ",
    mobileSelected: "ИЗБРАННОЕ",
    cases: [
      { category: "01 / ИГРЫ", title: "Roo’s Ruckus", stage: "Концепция слот-игры", alt: "Иллюстрация игры Roo’s Ruckus" },
      { category: "02 / B2B", title: "Dispatch Center", stage: "Логистический продукт", alt: "Обложка Dispatch Center" },
      { category: "03 / AI", title: "Meridian HR", stage: "Тестовое задание", alt: "Обложка Meridian HR" },
    ],
  },
  hy: {
    name: "GARRI AVETISYAN",
    role: "ԱՎԱԳ ՊՐՈԴՈՒԿՏ ԴԻԶԱՅՆԵՐ",
    mobileName: "Garri Avetisyan",
    mobileRole: "Ավագ պրոդուկտ դիզայներ",
    availableShort: "Հասանելի եմ",
    headline: ["Նախագծում եմ", "խաղեր, բարդ", "AI պրոդուկտներ։"],
    introLabel: "ԵՐԵՔ ՈՒՂՂՈՒԹՅՈՒՆ / ՄԵԿ ՄՈՏԵՑՈՒՄ",
    introFocus: "Սլոթ խաղեր։ B2B գործիքներ։ AI գործընթացներ։",
    introDetail: "Փոխազդեցությունից մինչև տեսողական համակարգ։",
    primary: "Տեսնել աշխատանքները",
    view: "Դիտել նախագիծը",
    selected: "ԸՆՏՐՎԱԾ ԱՇԽԱՏԱՆՔՆԵՐ / ԵՐԵՔ ՈԼՈՐՏ",
    mobileSelected: "ԸՆՏՐՎԱԾ ԿԵՅՍԵՐ",
    cases: [
      { category: "01 / ԽԱՂԵՐ", title: "Roo’s Ruckus", stage: "Սլոթ խաղի կոնցեպտ", alt: "Roo’s Ruckus խաղի նկարազարդում" },
      { category: "02 / B2B", title: "Dispatch Center", stage: "Լոգիստիկ պրոդուկտ", alt: "Dispatch Center շապիկ" },
      { category: "03 / AI", title: "Meridian HR", stage: "Թեստային առաջադրանք", alt: "Meridian HR շապիկ" },
    ],
  },
} as const;

export default function Hero({ locale }: { locale: Locale }) {
  const { t } = useLanguage();
  const c = copy[locale];

  return (
    <section className={styles.heroSection} aria-labelledby="hero-heading">
      <div className={styles.scene} aria-hidden="true" />
      <div className={styles.heroInner}>
        <div className={styles.topline}>
          <span className={styles.identity}>
            <strong><span className={styles.desktopIdentity}>{c.name}</span><span className={styles.mobileIdentity}>{c.mobileName}</span></strong>
            <span className={styles.identityDivider} aria-hidden="true" />
            <span className={styles.role}><span className={styles.desktopIdentity}>{c.role}</span><span className={styles.mobileIdentity}>{c.mobileRole}</span></span>
          </span>
          <span className={styles.availability} role="status" aria-label={t.hero.available}>
            <span className={styles.desktopIdentity} aria-hidden="true">{t.hero.available.toUpperCase()}</span>
            <span className={styles.mobileIdentity} aria-hidden="true">{c.availableShort}</span>
          </span>
        </div>

        <div className={styles.editorial}>
          <span className={styles.signature}><SignatureMark /><span className={`${styles.script} vice-script`} aria-hidden="true">Garri</span></span>
          <h1 id="hero-heading" className={styles.headline}>
            <span>{c.headline[0]}{" "}</span>
            <span>{c.headline[1]}{" "}</span>
            <span className={styles.headlineAccent}>{c.headline[2]}</span>
          </h1>
          <div className={styles.introRow}>
            <p className={styles.introLabel}>{c.introLabel}</p>
            <div className={styles.introCopy}>
              <p className={styles.introFocus}>{c.introFocus}</p>
              <p className={styles.introDetail}>{c.introDetail}</p>
            </div>
            <ActionLink href={"/" + locale + "/work"} variant="accent" className={styles.primaryAction}>{c.primary}</ActionLink>
          </div>
        </div>

        <div className={styles.caseGroup}>
          <div className={styles.caseHeader}><span><span className={styles.desktopIdentity}>{c.selected}</span><span className={styles.mobileIdentity}>{c.mobileSelected}</span></span><span aria-hidden="true">01 — 03</span></div>
          <div className={styles.caseRail} aria-label={c.selected} tabIndex={0}>
            {c.cases.map((item, index) => (
              <PortfolioCaseCard
                key={projects[index].slug}
                href={"/" + locale + "/work/" + projects[index].slug}
                slug={projects[index].slug}
                cover={projects[index].cover}
                alt={item.alt}
                title={item.title}
                category={item.category.replace(/^\d+\s*\/\s*/, "")}
                stage={item.stage}
                index={index}
                viewLabel={c.view}
                compact
                imageLoading="eager"
                imageSizes="(max-width: 700px) 72vw, (max-width: 1100px) 28vw, 320px"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
