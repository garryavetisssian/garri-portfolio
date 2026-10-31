import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/brut/CaseStudyView";
import MeridianCase from "@/components/brut/MeridianCase";
import SoloosCase from "@/components/brut/SoloosCase";
import VivaroCase from "@/components/brut/VivaroCase";
import KenoCase from "@/components/brut/KenoCase";
import MarsCase from "@/components/brut/MarsCase";
import { getLocalizedProject } from "@/data/projects.i18n";
import {
  getCaseAssets,
  hasCaseFolder,
  getAvailableProjectSlugs,
  getNextProjectSlug,
} from "@/lib/case-assets";
import { LOCALES, type Locale } from "@/lib/i18n/types";

const localeCodes = LOCALES.map((l) => l.code) as Locale[];

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAvailableProjectSlugs();
  return localeCodes.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!localeCodes.includes(locale as Locale)) return {};
  const project = getLocalizedProject(slug, locale as Locale);
  if (!project) return {};

  const categoryString = Array.isArray(project.category)
    ? project.category.join(" · ")
    : project.category;

  return {
    title: `${project.title} — Case Study`,
    description: project.subtitle,
    alternates: {
      canonical: `/${locale}/work/${slug}`,
      languages: {
        en: `/en/work/${slug}`,
        ru: `/ru/work/${slug}`,
        hy: `/hy/work/${slug}`,
      },
    },
    openGraph: {
      title: `${project.title} — ${categoryString} Case Study`,
      description: project.subtitle,
      images: slug === "mars-last-stand" ? [{ url: project.thumbnail, width: 1672, height: 941, alt: "MARS: LAST STAND — illustrated project cover" }] : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!localeCodes.includes(locale as Locale)) notFound();
  if (!hasCaseFolder(slug)) notFound();
  const project = getLocalizedProject(slug, locale as Locale);
  if (!project) notFound();

  if (slug === "meridian-hr") return <MeridianCase locale={locale as Locale} />;
  if (slug === "soloos") return <SoloosCase locale={locale as Locale} />;
  if (slug === "vivaro") return <VivaroCase locale={locale as Locale} />;
  if (slug === "keno") return <KenoCase locale={locale as Locale} />;
  if (slug === "mars-last-stand") return <MarsCase locale={locale as Locale} />;

  const caseAssets = getCaseAssets(slug);
  const nextSlug = getNextProjectSlug(slug);
  const nextProject = nextSlug
    ? getLocalizedProject(nextSlug, locale as Locale)
    : undefined;

  return (
    <CaseStudyView
      project={project}
      caseAssets={caseAssets}
      nextProject={nextProject ?? null}
    />
  );
}
