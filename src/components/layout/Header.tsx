"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Locale } from "@/lib/i18n/types";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";
import ViceIcon from "@/components/ui/ViceIcon";

interface HeaderProps {
  locale: Locale;
}

export default function Header({ locale }: HeaderProps) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    let travel = 0;
    let compact = lastY > 12;
    const initialFrame = window.requestAnimationFrame(() => setScrolled(compact));
    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;
      lastY = currentY;
      if (currentY <= 12) {
        travel = 0;
        if (compact) { compact = false; setScrolled(false); }
        return;
      }
      if (Math.abs(delta) < 1) return;
      travel = Math.sign(travel) === Math.sign(delta) ? travel + delta : delta;
      if (Math.abs(travel) < 28) return;
      const nextCompact = travel > 0;
      travel = 0;
      if (nextCompact !== compact) { compact = nextCompact; setScrolled(compact); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navItems = [
    { href: `/${locale}/work`, label: t.nav.work },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/cv`, label: t.nav.cv },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === `/${locale}`) return pathname === `/${locale}`;
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={cn(
          "site-header fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled ? "site-header-scrolled" : ""
        )}
      >
        <div className="site-header-inner mx-auto flex h-[var(--nav-h)] max-w-[var(--max)] items-center justify-between px-[var(--gutter)]">
          <Link href={`/${locale}`} className="site-brand-link group flex min-h-11 items-center gap-2.5" aria-label={t.hero.name}>
            <span className="site-brand-art" aria-hidden="true" />
            <span className="site-brand-name mono text-ink" aria-hidden="true">
              {(() => {
                const parts = t.hero.name.toUpperCase().split(" ");
                const first = parts[0];
                const last = parts.slice(1).join(" ");
                return (
                  <>
                    {first} <span className="text-ink-faint">/</span> {last}
                  </>
                );
              })()}
            </span>
          </Link>

          <nav className="site-header-nav hidden md:flex items-center gap-3 lg:gap-7">
            {navItems.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "mono inline-flex min-h-11 items-center transition-colors",
                  isActive(item.href) ? "text-acid" : "text-ink-mute hover:text-ink"
                )}
              >
                <span className="relative inline-flex items-baseline after:absolute after:left-0 after:right-0 after:-bottom-1.5 after:h-px after:bg-current after:content-[''] after:transition-transform after:duration-300 after:origin-left after:scale-x-0 hover:after:scale-x-100">
                  <span className="text-ink-faint mr-1.5">{String(i + 1).padStart(2, "0")}</span>
                  <span>{item.label}</span>
                  {isActive(item.href) && <span aria-hidden="true" className="absolute left-0 right-0 -bottom-1.5 h-px bg-current" />}
                </span>
              </Link>
            ))}
            <span className="h-4 w-px bg-line-strong" aria-hidden />
            <LanguageSwitcher />
            <ThemeToggle locale={locale} />
          </nav>

          <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle locale={locale} />
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden mono text-ink inline-flex min-h-11 min-w-11 items-center justify-center"
            aria-label={open ? t.nav.close : t.nav.menu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            <ViceIcon name={open ? "close" : "menu"} size={24} />
          </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-navigation"
        inert={!open}
        className={cn(
          "fixed inset-0 z-30 bg-paper transition-opacity duration-300 md:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex h-full flex-col px-[var(--gutter)] pt-[calc(var(--nav-h)+2rem)]">
          <p className="mono text-ink-mute mb-6">— {t.footer.navigateCol}</p>
          <ul className="space-y-1">
            {navItems.map((item, i) => (
              <li key={item.href} className="hairline-t">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-baseline justify-between py-5 headline-sm transition-colors",
                    isActive(item.href) ? "text-acid" : "text-ink hover:text-acid"
                  )}
                >
                  <span>{item.label}</span>
                  <span className="mono text-ink-mute">
                    {String(i + 1).padStart(2, "0")} <ViceIcon name="arrow" size={17} />
                  </span>
                </Link>
              </li>
            ))}
            <li className="hairline-t pt-4">
              <LanguageSwitcher variant="mobile" onSelect={() => setOpen(false)} />
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
