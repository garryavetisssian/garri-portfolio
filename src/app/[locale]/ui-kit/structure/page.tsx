import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/i18n/types";
import { designSystemLayers, showcaseCopy } from "@/lib/design-system-showcase";
import ViceIcon from "@/components/ui/ViceIcon";
import styles from "./structure.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!LOCALES.some((item) => item.code === locale)) return {};
  return { title: `${showcaseCopy[locale as Locale].structureTitle} — Garri Avetisyan` };
}

export default async function StructurePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!LOCALES.some((item) => item.code === locale)) notFound();
  const c = showcaseCopy[locale as Locale];
  const layerTitles = {
    en: ["Foundations", "Primitives", "Components", "Compositions", "Showcase"],
    ru: ["Основы", "Примитивы", "Компоненты", "Композиции", "Витрина"],
    hy: ["Հիմքեր", "Պարզ բաղադրիչներ", "Բաղադրիչներ", "Կոմպոզիցիաներ", "Ցուցադրություն"],
  }[locale as Locale];
  return <main className={styles.page}>
    <div className={styles.wrap}>
      <Link className={styles.back} href={`/${locale}/ui-kit`}><ViceIcon name="arrow" size={18} />{c.backToKit}</Link>
      <header className={styles.hero}>
        <p className="vice-kicker">{c.structureKicker}</p>
        <h1 className="vice-title">{c.structureTitle}</h1>
        <p className="vice-body">{c.structureIntro}</p>
      </header>

      <nav className={styles.layerNav} aria-label={c.sourceMap}>
        {designSystemLayers.map((layer, i) => <a key={layer.id} href={`#${layer.id}`}><span>{String(i + 1).padStart(2, "0")}</span>{layerTitles[i]}</a>)}
      </nav>

      <section className={styles.map} aria-labelledby="map-title">
        <p className="vice-kicker">{c.sourceMap}</p>
        <h2 id="map-title" className="vice-title">{c.treeTitle}</h2>
        <p className={styles.mapIntro}>{c.treeIntro}</p>
        <div className={styles.layers}>
          {designSystemLayers.map((layer, i) => <article className={styles.layer} id={layer.id} key={layer.id}>
            <div className={styles.layerHeading}><span className={styles.layerNumber}>{String(i + 1).padStart(2, "0")}</span><h3>{layerTitles[i]}</h3><span className={styles.fileCount}>{layer.files.length} {locale === "en" ? "files" : locale === "ru" ? "файла" : "ֆայլ"}</span></div>
            <ul className={styles.files}>{layer.files.map(file => <li key={file.path}><code>{file.path}</code><span>{file.role}</span></li>)}</ul>
            <details className={styles.codeDetails}><summary>{c.viewCode}<ViceIcon name="down" size={17} /></summary><pre><code>{layer.code}</code></pre></details>
          </article>)}
        </div>
      </section>

      <Link className={styles.endLink} href={`/${locale}/ui-kit`}>{c.backToKit}<ViceIcon name="arrow" size={19} /></Link>
    </div>
  </main>;
}
