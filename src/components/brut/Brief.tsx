"use client";

/**
 * Brief — bespoke case-summary section that replaces the old TL;DR strip.
 *
 * Each case authors a short narrative + a mixed grid of tiles (stat / label /
 * quote / tags). The grid spans a 12-column track with author-supplied spans.
 *
 * The summary is fully readable on first paint. Scroll-linked case presentation
 * elsewhere remains separate from this static content.
 */

import type { BriefTile, CaseBrief } from "@/lib/types";
import { useLanguage } from "@/lib/i18n/LanguageContext";

/* ─── Static stats ──────────────────────────────────────────────── */

function CountUp({ value }: { value: string }) {
  return <span>{value}</span>;
}

/* ─── Tile wrapper ──────────────────────────────────────────────── */

function MagneticTile({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}

/* ─── Tile chrome ────────────────────────────────────────────────── */

function CornerMark({ kind, index }: { kind: BriefTile["kind"]; index: number }) {
  const glyph =
    kind === "stat" ? "×" : kind === "label" ? "→" : kind === "quote" ? "“" : "#";
  return (
    <div className="flex items-center justify-between text-ink-faint mono">
      <span
        className="text-acid"
        style={{ display: "inline-block", fontSize: "14px", lineHeight: 1 }}
        aria-hidden
      >
        {glyph}
      </span>
      <span>{String(index + 1).padStart(2, "0")}</span>
    </div>
  );
}

function TileShell({
  children,
  span,
  kind,
  index,
}: {
  children: React.ReactNode;
  span: number;
  kind: BriefTile["kind"];
  index: number;
}) {
  // Spans are carried as CSS custom properties and applied per-breakpoint in
  // globals.css (.brief-grid / .brief-tile): stacked on mobile, a 6-col tablet
  // track, then the author's 12-col layout on desktop. Tablet span ≈ half the
  // desktop span, clamped to the 6-col track.
  const tabletSpan = Math.max(1, Math.min(6, Math.round(span / 2)));
  return (
    <MagneticTile
      className="brief-tile group/tile relative bg-paper p-7 flex flex-col gap-5 min-h-[180px]"
      style={{ "--span-d": span, "--span-t": tabletSpan } as React.CSSProperties}
    >
      <CornerMark kind={kind} index={index} />
      {children}
    </MagneticTile>
  );
}

/* ─── Tile renderers ─────────────────────────────────────────────── */

function StatTile({ tile, index }: { tile: Extract<BriefTile, { kind: "stat" }>; index: number }) {
  // Word-like suffixes (e.g. " weeks", " months") shrink so they don't blow
  // out the cell width; symbol suffixes ("+", "%") render at full size.
  const suffix = tile.suffix ?? "";
  const isWordSuffix = /[a-z]/i.test(suffix);
  return (
    <TileShell span={tile.span ?? 3} kind="stat" index={index}>
      <div className="mt-auto">
        <div
          className="text-acid serif-num"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)",
            letterSpacing: "-0.04em",
            lineHeight: 0.92,
            display: "flex",
            alignItems: "baseline",
            flexWrap: "wrap",
            columnGap: "0.18em",
          }}
        >
          <span>
            {tile.prefix}
            <CountUp value={tile.value} />
            {!isWordSuffix && suffix}
          </span>
          {isWordSuffix && (
            <span
              style={{
                fontSize: "0.42em",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                textTransform: "lowercase",
              }}
            >
              {suffix.trim()}
            </span>
          )}
        </div>
        <p className="mono text-ink-mute mt-4">{tile.label}</p>
      </div>
    </TileShell>
  );
}

function LabelTile({ tile, index }: { tile: Extract<BriefTile, { kind: "label" }>; index: number }) {
  return (
    <TileShell span={tile.span ?? 4} kind="label" index={index}>
      <div className="mt-auto">
        <p className="mono text-ink-mute mb-3">{tile.key}</p>
        <p
          className="text-ink"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(1.15rem, 1.6vw, 1.55rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}
        >
          {tile.value}
        </p>
      </div>
    </TileShell>
  );
}

function QuoteTile({ tile, index }: { tile: Extract<BriefTile, { kind: "quote" }>; index: number }) {
  return (
    <TileShell span={tile.span ?? 6} kind="quote" index={index}>
      <div className="mt-auto">
        <blockquote
          className="text-ink"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: "clamp(1.25rem, 2vw, 1.85rem)",
            letterSpacing: "-0.025em",
            lineHeight: 1.18,
          }}
        >
          <span className="text-acid pr-1">“</span>
          {tile.text}
          <span className="text-acid pl-1">”</span>
        </blockquote>
        {tile.cite && (
          <p className="mono text-ink-mute mt-5">— {tile.cite}</p>
        )}
      </div>
    </TileShell>
  );
}

function TagsTile({ tile, index }: { tile: Extract<BriefTile, { kind: "tags" }>; index: number }) {
  return (
    <TileShell span={tile.span ?? 12} kind="tags" index={index}>
      <div className="mt-auto">
        <p className="mono text-ink-mute mb-4">{tile.label}</p>
        <div className="flex flex-wrap gap-2">
          {tile.items.map((item) => (
            <span
              key={item}
              className="brief-chip mono inline-flex items-center px-2.5 py-1 border border-line-strong text-ink hover:border-acid"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </TileShell>
  );
}

function renderTile(tile: BriefTile, index: number) {
  switch (tile.kind) {
    case "stat":
      return <StatTile tile={tile} index={index} key={`t-${index}`} />;
    case "label":
      return <LabelTile tile={tile} index={index} key={`t-${index}`} />;
    case "quote":
      return <QuoteTile tile={tile} index={index} key={`t-${index}`} />;
    case "tags":
      return <TagsTile tile={tile} index={index} key={`t-${index}`} />;
  }
}

/* ─── Main section ───────────────────────────────────────────────── */

export default function Brief({
  brief,
  slug,
}: {
  brief: CaseBrief;
  slug: string;
}) {
  const { t } = useLanguage();
  return (
    <section className="brief-section relative py-20 border-t border-line-strong overflow-hidden">
      <div className="mx-auto max-w-[var(--max)] px-[var(--gutter)]">
        {/* Header strip — label · scrubbed hairline · count */}
        <div className="flex items-baseline gap-4 mb-10">
          <span className="mono text-ink-mute whitespace-nowrap">
            — {t.caseStudy.brief}
          </span>
          <span aria-hidden className="flex-1 h-px bg-line-strong" />
          <span className="mono text-ink-mute whitespace-nowrap">
            {slug.toUpperCase()} · {String(brief.tiles.length).padStart(2, "0")}
          </span>
        </div>

        {/* Narrative */}
        <div className="brief-narrative-wrap max-w-[58ch] mb-14">
          <h2
            className="text-ink h-break"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.18,
            }}
          >
            {brief.narrative}
          </h2>
          <div aria-hidden className="brief-narrative-rule mt-5 h-px bg-acid" style={{ width: "min(120px, 24%)" }} />
        </div>

        {/* Tile grid — column track is owned by .brief-grid (globals.css):
            stacked → 6-col (≥640px) → 12-col (≥768px). */}
        <div className="brief-grid grid gap-px bg-line-strong hairline-t hairline-b">
          {brief.tiles.map((tile, i) => renderTile(tile, i))}
        </div>
      </div>

      {/* Decorative crosshair */}
      <div
        aria-hidden
        className="brief-crosshair absolute right-6 top-6 text-ink-faint"
        style={{ fontSize: "12px", lineHeight: 1 }}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 1V21" stroke="currentColor" strokeWidth="0.8" />
          <path d="M1 11H21" stroke="currentColor" strokeWidth="0.8" />
        </svg>
      </div>
    </section>
  );
}
