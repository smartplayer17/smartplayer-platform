"use client";

import React, { useState, useEffect } from "react";
import { ASSETS, Locale, TRANSLATIONS } from "@/i18n/translations";
import type { HeroSlideOverride } from "@/lib/api";

interface HeroSectionProps {
  locale: Locale;
  cmsOverride?: {
    title?: string;
    subtitle?: string | null;
    badge?: string | null;
    heroImageKey?: string | null;
  } | null;
  customSlides?: HeroSlideOverride[];
  onOpenQuickModal: () => void;
  onOpenQuizModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  locale,
  cmsOverride,
  customSlides,
  onOpenQuickModal,
  onOpenQuizModal,
}) => {
  const t = TRANSLATIONS[locale].hero;
  const slides =
    customSlides && customSlides.length > 0 ? customSlides : ASSETS.heroSlides;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const safeIndex = activeSlide % slides.length;
  const currentSlide = slides[safeIndex] || slides[0];

  return (
    <section id="top" className="relative bg-white">
      {/* Dark Hero Upper Area — Completely encloses screen & CTA buttons so nothing ever overlaps the white section */}
      <div className="sp-hero-bg pt-[140px] pb-24 lg:pt-[155px] lg:pb-28">
        <div className="sp-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Hardware Bezel Screen Mockup (6 cols) */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-sp20 border-[10px] border-[#0d0f14] bg-black shadow-sp-screen">
                {slides.map((slide, idx) => (
                  <div
                    key={slide.id || idx}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      idx === safeIndex
                        ? "z-10 opacity-100"
                        : "pointer-events-none z-0 opacity-0"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={
                        locale === "ge" ? slide.captionGe : slide.captionEn
                      }
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}

                {/* Glass Reflection Overlay */}
                <div
                  className="pointer-events-none absolute inset-0 z-20 opacity-25"
                  style={{
                    backgroundImage:
                      "linear-gradient(0.43turn, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 70%)",
                  }}
                />

                {/* Left / Right Slide Arrows */}
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() =>
                    setActiveSlide(
                      (prev) =>
                        (prev - 1 + slides.length) % slides.length
                    )
                  }
                  className="absolute left-3.5 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-lg font-bold text-white backdrop-blur-sm transition-colors hover:bg-sp-blue"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() =>
                    setActiveSlide((prev) => (prev + 1) % slides.length)
                  }
                  className="absolute right-3.5 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-lg font-bold text-white backdrop-blur-sm transition-colors hover:bg-sp-blue"
                >
                  ›
                </button>

                {/* Unified Bottom Bar: Caption on Left + Dots on Right (Zero Overlap Possible) */}
                <div
                  className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 px-4 pb-3.5 pt-8"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.55) 60%, transparent 100%)",
                  }}
                >
                  <div className="truncate text-xs font-medium text-white sm:text-[13px]">
                    {locale === "ge"
                      ? currentSlide.captionGe
                      : currentSlide.captionEn}
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {slides.map((slide, idx) => (
                      <button
                        key={slide.id || idx}
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-2.5 rounded-full transition-all ${
                          idx === safeIndex
                            ? "w-7 bg-sp-blue"
                            : "w-2.5 bg-white/60 hover:bg-white"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Badge + H1 + Subtitle + 2 Distinct CTA Buttons (6 cols) */}
            <div className="flex flex-col items-start lg:col-span-6">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sp-blue/40 bg-sp-blue/15 px-4 py-1.5 text-xs font-semibold text-sp-blue-light">
                <span className="h-2 w-2 rounded-full bg-sp-blue" />
                <span>
                  {cmsOverride?.badge ||
                    (locale === "ge"
                      ? "B2B Digital Signage პლატფორმა • Cloud & On-Premise"
                      : "B2B Digital Signage Platform • Cloud & On-Premise")}
                </span>
              </div>

              <h1 className="text-[30px] font-bold leading-[1.2] text-white sm:text-[38px] lg:text-[42px]">
                {cmsOverride?.title ? (
                  cmsOverride.title
                ) : (
                  <>
                    {t.titleStart}
                    <span className="text-sp-blue">{t.titleAccent}</span>
                  </>
                )}
              </h1>

              <p className="mt-5 text-[16px] font-normal leading-[1.6] text-white/90 sm:text-[17px]">
                {cmsOverride?.subtitle ? (
                  cmsOverride.subtitle
                ) : (
                  <>
                    {t.subtitleStart}
                    <span className="font-semibold text-sp-blue">
                      {t.subtitleAccent}
                    </span>
                    {t.subtitleEnd}
                  </>
                )}
              </p>

              {/* CTA Buttons Row with Guaranteed 16px Gap */}
              <div className="sp-btn-row mt-8 w-full">
                <button
                  type="button"
                  onClick={onOpenQuickModal}
                  className="sp-btn-primary min-w-[190px] flex-1 sm:flex-none"
                >
                  <span>✦</span>
                  <span>{t.primaryCta}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenQuizModal}
                  className="sp-btn-secondary-dark min-w-[190px] flex-1 sm:flex-none"
                >
                  <span>🔐</span>
                  <span>{t.secondaryCta}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3 KPI Cards — Cleanly pulled over the dark/light boundary */}
      <div className="sp-container relative z-20 -mt-14 pb-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.kpis.map((kpi, idx) => (
            <div
              key={idx}
              className="sp-card-elevated flex min-h-[195px] flex-col justify-between p-7 transition-transform duration-200 hover:-translate-y-1"
              style={{ borderTop: "4px solid #0098ff" }}
            >
              <div className="text-[42px] font-bold leading-none text-sp-blue lg:text-[48px]">
                {kpi.value}
              </div>
              <p className="mt-4 text-[15px] leading-[1.6] text-black/85">
                {kpi.Prefix && <span>{kpi.Prefix}</span>}
                <span className="font-semibold text-sp-blue">
                  {kpi.highlight}
                </span>
                <span>{kpi.rest}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
