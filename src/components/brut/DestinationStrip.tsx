import Link from "next/link";
import type { Locale } from "@/lib/i18n/types";
import ViceIcon from "@/components/ui/ViceIcon";
import styles from "./DestinationStrip.module.css";

const copy = {
  en: { label: "CHOOSE YOUR ROUTE", title: "Take a little detour", links: ["See the work", "Meet the designer", "Start a conversation"] },
  ru: { label: "ВЫБЕРИТЕ МАРШРУТ", title: "Выберите направление", links: ["Смотреть работы", "О дизайнере", "Связаться"] },
  hy: { label: "ԸՆՏՐԵՔ ՈՒՂԻՆ", title: "Ընտրեք ուղղությունը", links: ["Աշխատանքներ", "Դիզայների մասին", "Կապ հաստատել"] },
} as const;

export default function DestinationStrip({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const destinations = [
    { path: "work", icon: "game" as const, number: "01" },
    { path: "about", icon: "spark" as const, number: "02" },
    { path: "contact", icon: "arrow" as const, number: "03" },
  ];
  return <nav className={styles.strip} aria-label={c.label}>
    <div className={styles.inner}>
      <div className={styles.intro}><span>{c.label}</span><strong>{c.title}</strong></div>
      <div className={styles.links}>{destinations.map((item, i) => <Link className={styles.link} key={item.path} href={`/${locale}/${item.path}`}>
        <span className={styles.icon}><ViceIcon name={item.icon} size={22} /></span>
        <span className={styles.linkText}><small>{item.number} / {c.label}</small><strong>{c.links[i]}</strong></span>
        <ViceIcon name="arrow" size={18} className={styles.linkArrow} />
      </Link>)}</div>
    </div>
  </nav>;
}
