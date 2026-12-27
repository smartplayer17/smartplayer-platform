import React from "react";
import { SHOW_PROJECTS, type Locale } from "@/i18n/translations";
import { apiFetch, fetchPublicSettingsSafe } from "@/lib/api";
import { PublicSiteShell } from "@/components/PublicSiteShell";
import type { CmsPageOverride } from "@/components/InnerPageView";

export default async function PublicHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const normalizedLocale: Locale = locale === "en" ? "en" : "ge";
  const settings = await fetchPublicSettingsSafe(SHOW_PROJECTS);
  const showProjects = Boolean(settings.show_projects ?? SHOW_PROJECTS);

  let homeOverride: CmsPageOverride | null = null;
  try {
    const res = await apiFetch<{
      ok: boolean;
      data: { heroImageKey?: string | null; translation?: CmsPageOverride | null };
    }>(`/cms/pages/home?locale=${normalizedLocale}`, { revalidate: 30 });
    if (res.data?.translation || res.data?.heroImageKey) {
      homeOverride = {
        ...(res.data?.translation || {}),
        heroImageKey: res.data?.heroImageKey || null,
      };
    }
  } catch {
    homeOverride = null;
  }

  return (
    <PublicSiteShell
      locale={normalizedLocale}
      pageKey="home"
      showProjects={showProjects}
      cmsPageOverride={homeOverride}
      heroSlides={settings.hero_slides}
      sectorVideos={settings.sector_videos}
      industryMedia={settings.industry_media}
    />
  );
}
