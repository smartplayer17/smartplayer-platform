"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Locale, SHOW_PROJECTS } from "@/i18n/translations";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { IndustriesSection } from "./IndustriesSection";
import { ArchitectureSection } from "./ArchitectureSection";
import { CtaBanner } from "./CtaBanner";
import { ScreensGridSection } from "./ScreensGridSection";
import { MarketLeadersSection } from "./MarketLeadersSection";
import { OsCompatibilitySection } from "./OsCompatibilitySection";
import { CaseStudiesSlider } from "./CaseStudiesSlider";
import { Footer } from "./Footer";
import { LeadModals } from "./LeadModals";
import {
  CmsFaqItem,
  CmsNewsItem,
  CmsPageOverride,
  InnerPageView,
} from "./InnerPageView";
import type { HeroSlideOverride } from "@/lib/api";

interface PublicSiteShellProps {
  locale: Locale;
  pageKey: string;
  showProjects?: boolean;
  cmsPageOverride?: CmsPageOverride | null;
  cmsNews?: CmsNewsItem[];
  cmsFaqs?: CmsFaqItem[];
  heroSlides?: HeroSlideOverride[];
  sectorVideos?: Record<string, string>;
  industryMedia?: Record<string, string>;
}

export const PublicSiteShell: React.FC<PublicSiteShellProps> = ({
  locale,
  pageKey,
  showProjects = SHOW_PROJECTS,
  cmsPageOverride,
  cmsNews,
  cmsFaqs,
  heroSlides,
  sectorVideos,
  industryMedia,
}) => {
  const router = useRouter();
  const [quickModalOpen, setQuickModalOpen] = useState(false);
  const [quizModalOpen, setQuizModalOpen] = useState(false);

  const handleNavigate = (targetKey: string) => {
    if (!targetKey || targetKey === "home") {
      router.push(`/${locale}`);
    } else {
      router.push(`/${locale}/${targetKey}`);
    }
  };

  return (
    <main className="min-h-screen bg-white text-black">
      <Header
        locale={locale}
        showProjects={showProjects}
        onOpenQuickModal={() => setQuickModalOpen(true)}
        onOpenQuizModal={() => setQuizModalOpen(true)}
      />

      {pageKey === "home" ? (
        <>
          <HeroSection
            locale={locale}
            cmsOverride={cmsPageOverride}
            customSlides={heroSlides}
            onOpenQuickModal={() => setQuickModalOpen(true)}
            onOpenQuizModal={() => setQuizModalOpen(true)}
          />

          <IndustriesSection
            locale={locale}
            industryMedia={industryMedia}
            onOpenQuickModal={() => setQuickModalOpen(true)}
            onNavigate={handleNavigate}
          />

          <ArchitectureSection locale={locale} />

          <CtaBanner
            locale={locale}
            onOpenQuickModal={() => setQuickModalOpen(true)}
          />

          <ScreensGridSection locale={locale} />

          <MarketLeadersSection locale={locale} sectorVideos={sectorVideos} />

          <OsCompatibilitySection locale={locale} />

          {showProjects && (
            <CaseStudiesSlider
              locale={locale}
              onOpenQuickModal={() => setQuickModalOpen(true)}
            />
          )}
        </>
      ) : (
        <InnerPageView
          pageKey={pageKey}
          locale={locale}
          showProjects={showProjects}
          cmsPageOverride={cmsPageOverride}
          cmsNews={cmsNews}
          cmsFaqs={cmsFaqs}
          industryMedia={industryMedia}
          onOpenQuickModal={() => setQuickModalOpen(true)}
          onOpenQuizModal={() => setQuizModalOpen(true)}
        />
      )}

      <Footer locale={locale} showProjects={showProjects} />

      <LeadModals
        locale={locale}
        quickModalOpen={quickModalOpen}
        onCloseQuickModal={() => setQuickModalOpen(false)}
        quizModalOpen={quizModalOpen}
        onCloseQuizModal={() => setQuizModalOpen(false)}
        onSwitchToAuth={() => {
          setQuickModalOpen(false);
          setQuizModalOpen(true);
        }}
        onSwitchToRegister={() => {
          setQuizModalOpen(false);
          setQuickModalOpen(true);
        }}
      />
    </main>
  );
};
