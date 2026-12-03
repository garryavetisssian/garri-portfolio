"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n/types";
import ViceIcon from "./ViceIcon";

const labels = {
  en: { light: "Switch to light theme", dark: "Switch to dark theme" },
  ru: { light: "Включить светлую тему", dark: "Включить тёмную тему" },
  hy: { light: "Միացնել բաց թեման", dark: "Միացնել մուգ թեման" },
};
function subscribe(callback: () => void) {
  // React may recover a legacy case's whole document during hydration.
  // Reapply appearance if that recovery removes the pre-paint root attribute.
  function restore() {
    if (document.documentElement.dataset.theme) return;
    let saved: string | null = null;
    try { saved = localStorage.getItem("portfolio-theme"); } catch { /* Storage is optional. */ }
    document.documentElement.dataset.theme = saved === "light" ? "light" : "dark";
  }
  restore();
  const observer = new MutationObserver(() => { restore(); callback(); });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
export default function ThemeToggle({ locale }: { locale: Locale }) {
  const light = useSyncExternalStore(subscribe, () => document.documentElement.dataset.theme === "light", () => false);
  const label = labels[locale][light ? "dark" : "light"];
  return <button type="button" className="theme-toggle" aria-label={label} title={label} onClick={() => {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("portfolio-theme", theme); } catch { /* Storage is optional. */ }
  }}>
    <ViceIcon name={light ? "moon" : "sun"} size={20} />
  </button>;
}
