"use client";

import React, { useState } from "react";
import { Locale, TRANSLATIONS } from "@/i18n/translations";
import { isVideoUrl } from "@/lib/api";

interface IndustriesSectionProps {
  locale: Locale;
  industryMedia?: Record<string, string>;
  onOpenQuickModal: () => void;
  onNavigate?: (pageKey: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  locale,
  industryMedia,
  onOpenQuickModal,
  onNavigate,
}) => {
  const t = TRANSLATIONS[locale].industries;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndustry = t.items[activeIndex] || t.items[0];
  const activeMediaUrl =
    industryMedia?.[activeIndustry.slug] || activeIndustry.image;

  return (
    <section id="industries" className="bg-white py-16 lg:py-20">
      <div className="sp-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: H2 + Subtitle + 11 Well-Spaced Filter Pills + Callout + CTA */}
          <div className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sp-blue-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sp-blue">
              <span>🏢</span>
              <span>
                {locale === "ge"
                  ? "11+ ბიზნეს მიმართულება"
                  : "11+ Industry Verticals"}
              </span>
            </div>

            <h2 className="text-[26px] font-bold leading-[1.22] text-black sm:text-[32px]">
              {t.titleStart}
              <span className="text-sp-blue">{t.titleAccent}</span>
            </h2>

            <p className="mt-3.5 text-[17px] leading-[1.55] text-black/80 sm:text-[19px]">
              {t.subtitleStart}
              <span className="font-semibold text-sp-blue">
                {t.subtitleAccent}
              </span>
              {t.subtitleEnd}
            </p>

            {/* 11 Interactive Pill Buttons with Guaranteed 12px+ Spacing */}
            <div className="sp-pill-group mt-6">
              {t.items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`sp-pill ${isActive ? "sp-pill-active" : ""}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Active Industry Context Description Card */}
            <div className="mt-6 rounded-sp15 border border-sp-blue/25 bg-[#f0f8ff] p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-bold uppercase tracking-wider text-sp-blue">
                  {activeIndustry.badge}
                </div>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(`industries/${activeIndustry.slug}`)
                    }
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-sp-blue/30 bg-white px-3 py-1 text-xs font-bold text-sp-blue transition-colors hover:bg-sp-blue hover:text-white"
                  >
                    {locale === "ge" ? "გვერდზე გადასვლა ➞" : "Open Page ➞"}
                  </button>
                )}
              </div>
              <p className="mt-2.5 text-[14px] leading-relaxed text-black/85">
                {activeIndustry.description}
              </p>
            </div>

            {/* Bottom CTA Button */}
            <div className="mt-6">
              <button
                type="button"
                onClick={() =>
                  onNavigate ? onNavigate("industries") : onOpenQuickModal()
                }
                className="inline-flex h-[52px] min-w-[260px] items-center justify-center rounded-sp15 bg-[#14161f] px-8 text-[16px] font-semibold text-white shadow-md transition-all duration-200 hover:bg-sp-blue"
              >
                {t.seeAllBtn}
              </button>
            </div>
          </div>

          {/* Right Column: Framed Dynamic Preview Card */}
          <div className="lg:col-span-6">
            <div className="sp-card-elevated overflow-hidden p-3.5">
              <div className="relative aspect-[5/3] w-full overflow-hidden rounded-sp15 bg-sp-blue-light">
                {isVideoUrl(activeMediaUrl) ? (
                  <video
                    key={activeMediaUrl}
                    src={activeMediaUrl}
                    poster={activeIndustry.image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    key={activeIndustry.id}
                    src={activeMediaUrl}
                    alt={activeIndustry.label}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                )}
              </div>

              {/* Clean Footer Bar Below Image (Never covers the photo) */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-sp15 bg-[#14161f] px-5 py-3.5 text-white">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-sp-blue">
                    SmartPlayer.ge • {activeIndustry.badge}
                  </span>
                  <h3 className="mt-0.5 text-base font-bold text-white">
                    {activeIndustry.label}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + t.items.length) % t.items.length
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-sm font-bold text-white hover:bg-sp-blue"
                  >
                    ‹
                  </button>
                  <span className="rounded-lg bg-sp-blue px-3 py-1 text-xs font-bold">
                    {activeIndex + 1} / {t.items.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % t.items.length)
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-sm font-bold text-white hover:bg-sp-blue"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
