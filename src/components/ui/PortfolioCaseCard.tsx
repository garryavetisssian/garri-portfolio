import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, MouseEventHandler } from "react";
import styles from "./PortfolioCaseCard.module.css";
import ViceIcon from "./ViceIcon";

// Accents echo existing project art; they never recolor or obscure the covers.
const caseAccents: Record<string, string> = {
  "roos-ruckus": "#ffd34f",
  "dispatch-center": "#82c7ff",
  "meridian-hr": "#cba4ff",
  keno: "#ffb24a",
  "mars-last-stand": "#ff956c",
  "xy-ecosystem": "#ffca55",
  xygo: "#65d7f1",
  soloos: "#d7a6ff",
  vivaro: "#ff80c1",
  balvoi: "#58e0b1",
  nexwave: "#83d7ff",
  aihive: "#79f0c2",
  ineed: "#ff846f",
  spearthrone: "#ffd36c",
  "duck-master": "#ffd96b",
  "razer-ui": "#9ef65f",
};

interface Props {
  href: string;
  slug: string;
  cover: string;
  alt: string;
  title: string;
  category: string;
  stage?: string;
  subtitle?: string;
  year?: string;
  index: number;
  compact?: boolean;
  accentKey?: string;
  imageLoading?: "eager" | "lazy";
  imageSizes?: string;
  viewLabel?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export default function PortfolioCaseCard({ href, slug, cover, alt, title, category, stage, subtitle, year, index, compact = false, accentKey, imageLoading = "lazy", imageSizes, viewLabel = "View case", onClick }: Props) {
  const style = { "--case-accent": caseAccents[accentKey ?? slug] ?? "#ff9ac8" } as CSSProperties;
  return <Link
    href={href}
    onClick={onClick}
    className={`${styles.card} ${compact ? styles.compact : ""}`}
    style={style}
  >
    <span className={styles.cover}>
      <Image src={cover} alt={alt} fill sizes={imageSizes ?? "(max-width: 700px) calc(100vw - 40px), (max-width: 1200px) 46vw, 30vw"} loading={imageLoading} unoptimized className={styles.image} />
    </span>
    <span className={styles.body}>
      <span className={styles.kicker}>
        <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
        <span className={styles.category}>{category}</span>
        {year && <span className={styles.year}>{year}</span>}
      </span>
      <span className={styles.titleRow}>
        <strong className={styles.title}>{title}</strong>
      </span>
      {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      <span className={styles.footer}>
        {stage && <span className={styles.stage}>{stage}</span>}
        <span className={styles.visit} aria-hidden="true"><span className={styles.visitLabel}>{viewLabel}</span><span className={styles.arrow}><ViceIcon name="arrow" size={19} /></span></span>
      </span>
    </span>
  </Link>;
}
