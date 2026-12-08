import type { Metadata } from "next";
import HomePage from "../page";
import { LOCALES, type Locale } from "@/lib/i18n/types";
import { SITE } from "@/lib/constants";

export function generateStaticParams() {
  return LOCALES.map(({ code }) => ({ locale: code }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: { canonical: `/${locale}/share` },
    robots: { index: false, follow: true },
    openGraph: {
      title: SITE.title,
      description: SITE.description,
      url: `${SITE.url}/${locale}/share`,
      siteName: SITE.name,
      locale: locale === "hy" ? "hy_AM" : locale === "ru" ? "ru_RU" : "en_US",
      type: "website",
      images: [{ url: "/opengraph-image?v=2", width: 1200, height: 630, alt: "GA — Garri Avetisyan" }],
    },
    twitter: { card: "summary_large_image", images: ["/opengraph-image?v=2"] },
  };
}

export default function SharePage({ params }: { params: Promise<{ locale: Locale }> }) {
  return <HomePage params={params} />;
}
