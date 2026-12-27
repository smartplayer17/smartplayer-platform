import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SHOW_PROJECTS, type Locale } from "@/i18n/translations";
import { ALL_INDUSTRIES, getPageDataByKey } from "@/data/innerPagesData";
import { apiFetch, fetchPublicSettingsSafe } from "@/lib/api";
import { PublicSiteShell } from "@/components/PublicSiteShell";
import type {
  CmsFaqItem,
  CmsNewsItem,
  CmsPageOverride,
} from "@/components/InnerPageView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const normalizedLocale: Locale = locale === "en" ? "en" : "ge";
  const isGe = normalizedLocale === "ge";
  const pageKey = (slug || []).join("/");

  // ჯერ ვამოწმებთ CMS-ის დინამიკურ SEO მეტამონაცემებს
  try {
    const cmsRes = await apiFetch<{
      ok: boolean;
      data: {
        translation?: {
          title?: string;
          subtitle?: string;
          seoTitle?: string;
          seoDescription?: string;
        } | null;
      };
    }>(`/cms/pages/${pageKey}?locale=${normalizedLocale}`, { revalidate: 60 });

    const tr = cmsRes.data?.translation;
    if (tr?.seoTitle || tr?.title) {
      return {
        title: `${tr.seoTitle || tr.title} | SmartPlayer.ge`,
        description: tr.seoDescription || tr.subtitle || undefined,
      };
    }
  } catch {
    // სტატიკურ მონაცემებზე გადასვლა
  }

  const prodOrSol = getPageDataByKey(pageKey, normalizedLocale);
  if (prodOrSol) {
    return {
      title: `${prodOrSol.titleStart}${prodOrSol.titleAccent} | SmartPlayer.ge`,
      description: prodOrSol.subtitle,
      openGraph: {
        images: [prodOrSol.heroImage],
      },
    };
  }

  if (pageKey.startsWith("industries/")) {
    const indSlug = pageKey.replace("industries/", "");
    const ind = ALL_INDUSTRIES.find((i) => i.slug === indSlug);
    if (ind) {
      return {
        title: `${isGe ? ind.titleGe : ind.titleEn} | SmartPlayer.ge`,
        description: isGe ? ind.subtitleGe : ind.subtitleEn,
        openGraph: {
          images: [ind.image],
        },
      };
    }
  }

  return {
    title: `SmartPlayer.ge — ${pageKey.toUpperCase()}`,
  };
}

export default async function DynamicInnerPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  const normalizedLocale: Locale = locale === "en" ? "en" : "ge";
  const pageKey = (slug || []).join("/");

  const settings = await fetchPublicSettingsSafe(SHOW_PROJECTS);
  const showProjects = Boolean(settings.show_projects ?? SHOW_PROJECTS);

  if (!showProjects && pageKey === "projects") {
    redirect(`/${normalizedLocale}`);
  }

  let cmsPageOverride: CmsPageOverride | null = null;
  let cmsNews: CmsNewsItem[] = [];
  let cmsFaqs: CmsFaqItem[] = [];

  try {
    const pageRes = await apiFetch<{
      ok: boolean;
      data: { heroImageKey?: string | null; translation?: CmsPageOverride | null };
    }>(`/cms/pages/${pageKey}?locale=${normalizedLocale}`, { revalidate: 30 });
    if (pageRes.data?.translation || pageRes.data?.heroImageKey) {
      cmsPageOverride = {
        ...(pageRes.data?.translation || {}),
        heroImageKey: pageRes.data?.heroImageKey || null,
      };
    }
  } catch {
    cmsPageOverride = null;
  }

  if (pageKey === "news") {
    try {
      const newsRes = await apiFetch<{ ok: boolean; data: CmsNewsItem[] }>(
        `/cms/news?locale=${normalizedLocale}`,
        { revalidate: 30 }
      );
      cmsNews = newsRes.data || [];
    } catch {
      cmsNews = [];
    }
  }

  if (pageKey === "faq") {
    try {
      const faqRes = await apiFetch<{ ok: boolean; data: CmsFaqItem[] }>(
        `/cms/faq?locale=${normalizedLocale}`,
        { revalidate: 30 }
      );
      cmsFaqs = faqRes.data || [];
    } catch {
      cmsFaqs = [];
    }
  }

  return (
    <PublicSiteShell
      locale={normalizedLocale}
      pageKey={pageKey}
      showProjects={showProjects}
      cmsPageOverride={cmsPageOverride}
      cmsNews={cmsNews}
      cmsFaqs={cmsFaqs}
      industryMedia={settings.industry_media}
    />
  );
}
