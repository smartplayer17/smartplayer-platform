import React from "react";
import type { Metadata } from "next";
import "../globals.css";
import { SHOW_PROJECTS, type Locale } from "@/i18n/translations";
import { fetchPublicSettingsSafe } from "@/lib/api";
import { MarketingWidgets } from "@/components/MarketingWidgets";
import { SnowfallOverlay } from "@/components/SnowfallOverlay";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://smartplayer.ge";

  return {
    metadataBase: new URL(siteUrl),
    title: isEn
      ? "SmartPlayer.ge — Digital Signage & Screen Management Platform"
      : "SmartPlayer.ge — ციფრული ეკრანების მართვის B2B პლატფორმა",
    description: isEn
      ? "Enterprise Digital Signage, Video Walls, Corporate TV & Screen Management Platform in Georgia by Smart Media Systems."
      : "ციფრული ეკრანების, ვიდეო კედლებისა და კორპორატიული TV-ის ერთიანი მართვის პლატფორმა საქართველოში — Smart Media Systems.",
    alternates: {
      languages: {
        ka: "/ge",
        en: "/en",
      },
    },
    openGraph: {
      title: "SmartPlayer.ge — Smart Media Systems",
      description: isEn
        ? "Unified B2B Digital Signage Platform for Georgia"
        : "ციფრული ეკრანების მართვის ერთიანი B2B პლატფორმა საქართველოში",
      images: ["/images/HeroSection1.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const normalizedLocale: Locale = locale === "en" ? "en" : "ge";
  const settings = await fetchPublicSettingsSafe(SHOW_PROJECTS);
  const widgets = settings.marketing_widgets;
  const festiveSnowEnabled = Boolean(settings.festive_snow ?? true);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SmartPlayer.ge",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Tizen, webOS, Android, Windows, Linux",
    provider: {
      "@type": "Organization",
      name: "Smart Media Systems",
      url: "https://smartplayer.ge",
      email: "info.smartplayer@gmail.com",
    },
  };

  return (
    <html lang={normalizedLocale === "en" ? "en" : "ka"}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
        <SnowfallOverlay enabled={festiveSnowEnabled} />
        <MarketingWidgets
          locale={normalizedLocale}
          ga4Id={widgets?.ga4Id}
          gtmId={widgets?.gtmId}
          metaPixelId={widgets?.metaPixelId}
          crispWebsiteId={widgets?.crispWebsiteId}
          floatingContactEnabled={widgets?.floatingContactEnabled ?? true}
        />
      </body>
    </html>
  );
}
