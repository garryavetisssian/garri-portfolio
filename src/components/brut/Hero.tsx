"use client";

import { ActionLink } from "@/components/ui/ActionButton";
import PortfolioCaseCard from "@/components/ui/PortfolioCaseCard";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Locale } from "@/lib/i18n/types";
import styles from "./Hero.module.css";

const projects = [
  { slug: "roos-ruckus", cover: "/illustrations/case-thumbs/campaign-v2/roos-ruckus.webp" },
  { slug: "dispatch-center", cover: "/illustrations/case-thumbs/campaign-v2/dispatch-center.webp" },
  { slug: "meridian-hr", cover: "/illustrations/case-thumbs/campaign-v2/meridian-hr.webp" },
] as const;

const copy = {
  en: {
    eyebrow: "GARRI AVETISYAN / SENIOR PRODUCT DESIGNER",
    headline: ["I DESIGN", "PLAY, COMPLEXITY", "& INTELLIGENCE."],
    introFocus: "Slot games. Enterprise tools. AI workflows.",
    introDetail: "From interaction logic to visual craft.",
    primary: "Explore work",
    selected: "SELECTED WORK / THREE FIELDS",
    cases: [
      { category: "01 / IGAMING", title: "Roo’s Ruckus", stage: "Designed slot concept", alt: "Roo’s Ruckus game artwork" },
      { category: "02 / ENTERPRISE", title: "Dispatch Center", stage: "Logistics product design", alt: "Dispatch Center case cover" },
      { category: "03 / AI", title: "Meridian HR", stage: "Recruitment exercise", alt: "Meridian HR case cover" },
    ],
  },
  ru: {
    eyebrow: "GARRI AVETISYAN / SENIOR PRODUCT DESIGNER",
    headline: ["ПРОЕКТИРУЮ", "ИГРЫ И СЛОЖНЫЕ", "AI-ПРОДУКТЫ."],
    introFocus: "Слот-игры. B2B-инструменты. AI-процессы.",
    introDetail: "От сценариев взаимодействия до визуального языка.",
    primary: "Смотреть работы",
    selected: "ИЗБРАННЫЕ РАБОТЫ / ТРИ НАПРАВЛЕНИЯ",
    cases: [
      { category: "01 / ИГРЫ", title: "Roo’s Ruckus", stage: "Концепция слот-игры", alt: "Иллюстрация игры Roo’s Ruckus" },
      { category: "02 / B2B", title: "Dispatch Center", stage: "Логистический продукт", alt: "Обложка Dispatch Center" },
      { category: "03 / AI", title: "Meridian HR", stage: "Тестовое задание", alt: "Обложка Meridian HR" },
    ],
  },
  hy: {
    eyebrow: "GARRI AVETISYAN / SENIOR PRODUCT DESIGNER",
    headline: ["ՆԱԽԱԳԾՈՒՄ ԵՄ", "ԽԱՂԵՐ, ԲԱՐԴ", "AI ՊՐՈԴՈՒԿՏՆԵՐ։"],
    introFocus: "Սլոթ խաղեր։ B2B գործիքներ։ AI գործընթացներ։",
    introDetail: "Փոխազդեցությունից մինչև տեսողական համակարգ։",
    primary: "Տեսնել աշխատանքները",
    selected: "ԸՆՏՐՎԱԾ ԱՇԽԱՏԱՆՔՆԵՐ / ԵՐԵՔ ՈԼՈՐՏ",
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
          <span>{c.eyebrow}</span>
          <span className={styles.availability}><span className={styles.availableDot} />{t.hero.available.toUpperCase()}</span>
        </div>

        <div className={styles.editorial}>
          <h1 id="hero-heading" className={styles.headline}>
            <span>{c.headline[0]}</span>
            <span>{c.headline[1]}</span>
            <span className={styles.headlineAccent}>{c.headline[2]}</span>
          </h1>
          <div className={styles.introRow}>
            <div className={styles.introCopy}>
              <p className={styles.introFocus}>{c.introFocus}</p>
              <p className={styles.introDetail}>{c.introDetail}</p>
            </div>
            <ActionLink href={"/" + locale + "/work"} variant="primary" className={styles.primaryAction}>{c.primary}</ActionLink>
          </div>
        </div>

        <div className={styles.caseGroup}>
          <div className={styles.caseHeader}><span>{c.selected}</span><span aria-hidden="true">01 — 03</span></div>
          <div className={styles.caseRail}>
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
                compact
                imageLoading="eager"
                imageSizes="(max-width: 700px) 30vw, (max-width: 1100px) 28vw, 320px"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
