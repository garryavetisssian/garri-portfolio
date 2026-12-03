"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { CaseStudy } from "@/lib/types";
import type { Locale } from "@/lib/i18n/types";
import { DICTIONARIES } from "@/lib/i18n/dictionaries";
import { meridianCopy } from "@/data/meridian";
import { soloosCopy } from "@/data/soloos";
import { vivaroCopy } from "@/data/vivaro";
import { orderCollectionItems } from "@/lib/work-order";
import { getLocalizedProject } from "@/data/projects.i18n";
import styles from "./WorkList.module.css";
import { ActionLink } from "@/components/ui/ActionButton";
import PortfolioCaseCard from "@/components/ui/PortfolioCaseCard";

export type Collection = "products" | "entertainment" | "ai-engineering";
const collections: Collection[] = ["products", "entertainment", "ai-engineering"];
const campaign = "/illustrations/case-thumbs/campaign-v2";
const showcase: Record<string, { collections: Collection[]; cover: string; entertainmentCover?: string }> = {
  keno: { collections: ["entertainment"], cover: `${campaign}/keno.webp` },
  "mars-last-stand": { collections: ["entertainment", "ai-engineering"], cover: `${campaign}/mars-last-stand.webp` },
  "xy-ecosystem": { collections: ["products", "entertainment"], cover: `${campaign}/xy-ecosystem.webp`, entertainmentCover: `${campaign}/xygo.webp` },
  "meridian-hr": { collections: ["ai-engineering"], cover: `${campaign}/meridian-hr.webp` },
  soloos: { collections: ["ai-engineering"], cover: `${campaign}/soloos.webp` },
  vivaro: { collections: ["products", "entertainment"], cover: `${campaign}/vivaro.webp` },
  balvoi: { collections: ["products"], cover: `${campaign}/balvoi.webp` },
  nexwave: { collections: ["products"], cover: `${campaign}/nexwave.webp` },
  "dispatch-center": { collections: ["products"], cover: `${campaign}/dispatch-center.webp` },
  aihive: { collections: ["products"], cover: `${campaign}/aihive.webp` },
  ineed: { collections: ["products"], cover: `${campaign}/ineed.webp` },
  "roos-ruckus": { collections: ["entertainment"], cover: `${campaign}/roos-ruckus.webp` },
  spearthrone: { collections: ["entertainment"], cover: `${campaign}/spearthrone.webp` },
  "duck-master": { collections: ["entertainment"], cover: `${campaign}/duck-master.webp` },
  "razer-ui": { collections: ["products"], cover: `${campaign}/razer-ui.webp` },
};
const labels = {
  en: { tabs: ["B2B & Enterprise Products", "iGaming & Entertainment", "AI Engineering"], hint: "Choose a collection", all: "Explore all work", designSystem: "Explore the design system", count: "projects", view: "View case" },
  ru: { tabs: ["B2B и корпоративные продукты", "iGaming и развлечения", "AI Engineering"], hint: "Выберите коллекцию", all: "Все проекты", designSystem: "Смотреть дизайн-систему", count: "проектов", view: "Смотреть кейс" },
  hy: { tabs: ["B2B և կորպորատիվ պրոդուկտներ", "iGaming և ժամանց", "AI Engineering"], hint: "Ընտրեք հավաքածուն", all: "Բոլոր նախագծերը", designSystem: "Տեսնել դիզայն համակարգը", count: "նախագիծ", view: "Դիտել նախագիծը" },
};
const stages: Record<string, Record<Locale, string>> = {
  keno: { en: "Designed game UI", ru: "Дизайн игрового UI", hy: "Խաղի UI դիզայն" },
  "mars-last-stand": { en: "Playable build · in development", ru: "Игровая сборка · в разработке", hy: "Խաղացվող տարբերակ · մշակման փուլում" },
  "duck-master": { en: "Shipped · now closed", ru: "Запущена · затем закрыта", hy: "Թողարկվել է · այժմ փակված է" },
  "xy-ecosystem": { en: "Approved pre-production", ru: "Утверждённый препродакшен", hy: "Հաստատված նախաարտադրություն" },
  ineed: { en: "Released product", ru: "Продукт выпущен", hy: "Թողարկված պրոդուկտ" },
  balvoi: { en: "Live in supported regions", ru: "Работает в доступных регионах", hy: "Գործում է հասանելի տարածաշրջաններում" },
  vivaro: { en: "Independent concept", ru: "Независимый концепт", hy: "Անկախ կոնցեպտ" },
  "roos-ruckus": { en: "Designed game concept", ru: "Игровой дизайн-концепт", hy: "Խաղի դիզայն կոնցեպտ" },
  spearthrone: { en: "Designed game concept", ru: "Игровой дизайн-концепт", hy: "Խաղի դիզայն կոնցեպտ" },
  "razer-ui": { en: "Independent concept", ru: "Независимый концепт", hy: "Անկախ կոնցեպտ" },
  soloos: { en: "Independent build", ru: "Самостоятельная разработка", hy: "Անկախ մշակում" },
  "meridian-hr": { en: "Recruitment exercise", ru: "Тестовое задание", hy: "Թեստային առաջադրանք" },
  aihive: { en: "Designed experience", ru: "Спроектированный интерфейс", hy: "Նախագծված միջերես" },
  "dispatch-center": { en: "Designed platform", ru: "Спроектированная платформа", hy: "Նախագծված հարթակ" },
  nexwave: { en: "Designed app", ru: "Спроектированное приложение", hy: "Նախագծված հավելված" },
};

interface WorkListProps {
  locale: Locale;
  items: CaseStudy[];
  showHeading?: boolean;
  heading?: string;
  eyebrow?: string;
  showViewAll?: boolean;
  totalCount?: number;
  previewLimit?: number;
  collection?: Collection;
  archive?: boolean;
}

export default function WorkList({ locale, items, showHeading = true, heading, eyebrow, showViewAll = false, previewLimit, collection = "products", archive = false }: WorkListProps) {
  const t = DICTIONARIES[locale];
  const copy = labels[locale];
  const router = useRouter();
  const [selected, setSelected] = useState<Collection>(collection);
  const active = selected;
  function selectCollection(next: Collection) {
    setSelected(next);
    if (archive) router.push(`/${locale}/work/${next}`, { scroll: false });
  }
  useEffect(() => {
    // Upgrade links shared before collections had dedicated routes.
    if (!archive) return;
    const legacy = window.location.hash.slice(1);
    if (collections.includes(legacy as Collection)) router.replace(`/${locale}/work/${legacy}`, { scroll: false });
  }, [archive, locale, router]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const filtered = orderCollectionItems(items.filter((p) => (showcase[p.slug]?.collections ?? ["products"]).includes(active)), active);
  const visible = previewLimit ? filtered.slice(0, previewLimit) : filtered;

  return <section id="work" className={styles.section}>
    <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)]">
      {showHeading && <div className={styles.heading} data-motion="settle" data-motion-intro>
        <p className="mono text-ink-mute">{eyebrow ?? `— ${t.ui.caseStudiesStrip}`}</p>
        <h2 className="headline-md text-ink">{heading ?? t.projects.heading.toUpperCase()}<span className="text-acid">.</span></h2>
      </div>}
      <div className={styles.toolbar} data-motion="settle" data-motion-intro>
        <div className={styles.tabs} role="tablist" aria-label={copy.hint}>
          {collections.map((collection, index) => <button
            key={collection} ref={(element) => { tabs.current[index] = element; }}
            id={`${id}-${collection}-tab`} role="tab" type="button"
            aria-selected={active === collection} aria-controls={`${id}-panel`}
            tabIndex={active === collection ? 0 : -1}
            onClick={() => selectCollection(collection)}
            onKeyDown={(event) => {
              let next: number | undefined;
              if (event.key === "ArrowRight") next = (index + 1) % collections.length;
              if (event.key === "ArrowLeft") next = (index + collections.length - 1) % collections.length;
              if (event.key === "Home") next = 0;
              if (event.key === "End") next = collections.length - 1;
              if (next !== undefined) { event.preventDefault(); selectCollection(collections[next]); tabs.current[next]?.focus(); }
            }} className={styles.tab}
          >{copy.tabs[index]}<span className={styles.tabCount}>{items.filter((p) => (showcase[p.slug]?.collections ?? ["products"]).includes(collection)).length}</span></button>)}
        </div>
        <span className={`mono text-ink-mute ${styles.collectionCount}`} aria-live="polite">{filtered.length} {copy.count}</span>
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${active}-tab`} tabIndex={0}>
        <ul className={`${styles.grid} ${previewLimit ? styles.previewGrid : ""}`} role="list">
          {visible.map((p, index) => {
            const asset = showcase[p.slug];
            const cover = active === "entertainment" ? asset?.entertainmentCover ?? asset?.cover : asset?.cover;
            const section = p.slug === "xy-ecosystem" ? active === "entertainment" ? "#xygo" : "#protocols" : "";
            return <li key={p.slug} data-motion="settle" data-motion-intro><PortfolioCaseCard
              href={`/${locale}/work/${p.slug}${section}`}
              onClick={() => { try { sessionStorage.setItem(`work-collection-${locale}-${p.slug}`, active); } catch { /* Navigation works without storage. */ } }}
              slug={p.slug}
              accentKey={p.slug === "xy-ecosystem" && active === "entertainment" ? "xygo" : undefined}
              cover={cover ?? p.thumbnail}
              alt={`${p.title} — project preview`}
              title={p.title}
              subtitle={p.slug === "meridian-hr" ? meridianCopy[locale].subtitle : p.slug === "soloos" ? soloosCopy[locale].subtitle : p.slug === "vivaro" ? vivaroCopy[locale].subtitle : getLocalizedProject(p.slug, locale)?.subtitle ?? p.subtitle}
              category={(Array.isArray(p.category) ? p.category : [p.category]).join(" / ")}
              stage={stages[p.slug]?.[locale]}
              year={p.year}
              index={index}
              viewLabel={copy.view}
              imageLoading={archive && index < 2 ? "eager" : "lazy"}
            /></li>;
          })}
        </ul>
        {showViewAll && <div className={styles.viewAll}><ActionLink href={`/${locale}/work/${active}`} variant="secondary">{copy.all}</ActionLink><ActionLink href={`/${locale}/ui-kit`} variant="text">{copy.designSystem}</ActionLink></div>}
      </div>
    </div>
  </section>;
}
