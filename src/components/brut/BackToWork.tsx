"use client";
import { useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n/types";
import { ActionLink } from "@/components/ui/ActionButton";

const subscribe = () => () => {};

export default function BackToWork({ locale, slug, children }: { locale: Locale; slug: string; children: React.ReactNode }) {
  const fallback = ["meridian-hr", "soloos"].includes(slug) ? "ai-engineering" : ["keno", "mars-last-stand", "vivaro", "roos-ruckus", "spearthrone", "duck-master"].includes(slug) ? "entertainment" : "products";
  const collection = useSyncExternalStore(subscribe, () => {
    let collection: string | null = null;
    try { collection = sessionStorage.getItem(`work-collection-${locale}-${slug}`); } catch { /* Storage is optional. */ }
    return collection === "products" || collection === "entertainment" || collection === "ai-engineering" ? collection : fallback;
  }, () => fallback);
  return <ActionLink href={`/${locale}/work/${collection}`} variant="text" trailing={null}>{children}</ActionLink>;
}
