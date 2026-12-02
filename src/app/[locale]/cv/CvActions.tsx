"use client";

import Link from "next/link";
import { LOCALES, type Locale } from "@/lib/i18n/types";

type CvStyle = "simple" | "creative";

const copy = {
  en: { view: "CV view", simple: "Simple", creative: "Creative", simplePdf: "Simple PDF", creativePdf: "Creative PDF" },
  ru: { view: "Вид резюме", simple: "Простой", creative: "Креативный", simplePdf: "Простой PDF", creativePdf: "Креативный PDF" },
  hy: { view: "CV-ի տեսքը", simple: "Պարզ", creative: "Ստեղծագործական", simplePdf: "Պարզ PDF", creativePdf: "Ստեղծագործական PDF" },
} as const;

interface Props {
  locale: Locale;
  style: CvStyle;
  labels: { downloadPdf: string; print: string };
}

export default function CvActions({ locale, style, labels }: Props) {
  const c = copy[locale];
  return <div className="cv-actions">
    <div className="cv-actions-locales" aria-label="Language">
      {LOCALES.map((l) => <Link
        key={l.code}
        href={`/${l.code}/cv${style === "creative" ? "?style=creative" : ""}`}
        className={"cv-locale-pill" + (l.code === locale ? " cv-locale-pill-active" : "")}
        aria-current={l.code === locale ? "page" : undefined}
      >{l.nativeLabel}</Link>)}
    </div>
    <div className="cv-style-switch" role="group" aria-label={c.view}>
      <Link href={`/${locale}/cv`} className={"cv-style-option" + (style === "simple" ? " cv-style-option-active" : "")} aria-current={style === "simple" ? "page" : undefined}>{c.simple}</Link>
      <Link href={`/${locale}/cv?style=creative`} className={"cv-style-option" + (style === "creative" ? " cv-style-option-active" : "")} aria-current={style === "creative" ? "page" : undefined}>{c.creative}</Link>
    </div>
    <details className="cv-download-menu">
      <summary className="cv-download-btn">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M7 1v9.5M3 6.5L7 10.5l4-4M1.5 13h11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {labels.downloadPdf}<span aria-hidden="true">⌄</span>
      </summary>
      <div className="cv-download-options">
        <a href={`/cv/garri-avetisyan-cv-${locale}.pdf`} download={`Garri-Avetisyan-CV-${locale.toUpperCase()}.pdf`}>{c.simplePdf}</a>
        <a href={`/cv/garri-avetisyan-cv-${locale}-creative.pdf`} download={`Garri-Avetisyan-CV-${locale.toUpperCase()}-Creative.pdf`}>{c.creativePdf}</a>
      </div>
    </details>
  </div>;
}
