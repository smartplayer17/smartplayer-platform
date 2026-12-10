"use client";

import React, { useState } from "react";
import { Locale, TRANSLATIONS } from "@/i18n/translations";

interface CaseStudiesSliderProps {
  locale: Locale;
  onOpenQuickModal: () => void;
}

export const CaseStudiesSlider: React.FC<CaseStudiesSliderProps> = ({
  locale,
  onOpenQuickModal,
}) => {
  const t = TRANSLATIONS[locale].cases;
  const [current, setCurrent] = useState(0);
  const item = t.items[current] || t.items[0];

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + t.items.length) % t.items.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % t.items.length);
  };

  return (
    <section id="cases" className="bg-white py-16 lg:py-20">
      <div className="sp-container">
        <div className="text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sp-blue-light px-4 py-1 text-xs font-bold uppercase tracking-wider text-sp-blue">
            <span>🚀</span>
            <span>
              {locale === "ge"
                ? "წარმატებული პროექტები"
                : "ENTERPRISE CASE STUDIES"}
            </span>
          </div>
          <h2 className="text-[26px] font-bold leading-[1.22] text-black sm:text-[32px]">
            {t.title}
          </h2>
        </div>

        <div className="relative mt-10">
          {/* Main Case Study Card */}
          <div className="sp-card-elevated overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Image Cell (5 cols) */}
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sp20 border border-sp-blue/15 bg-sp-blue-light shadow-md">
                  <img
                    src={item.image}
                    alt={item.client}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Right Text Cell (7 cols) */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-block rounded-lg bg-sp-blue-light px-3.5 py-1 text-xs font-bold text-sp-blue">
                    {item.category}
                  </span>
                  <span className="text-xs font-bold text-black/45">
                    {current + 1} / {t.items.length}
                  </span>
                </div>

                <h3 className="mt-2.5 text-[24px] font-bold text-black">
                  {item.client}
                </h3>

                {/* Challenges & Solution Structured Boxes */}
                <div className="mt-4 grid grid-cols-1 gap-4">
                  <div className="rounded-sp15 border border-sp-blue/15 bg-[#f8fbff] p-4">
                    <h4 className="text-[15px] font-bold text-sp-blue">
                      {item.challengesTitle}
                    </h4>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14px] leading-[1.55] text-black/85">
                      {item.challenges.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-sp15 border border-sp-blue/25 bg-[#eef7ff] p-4">
                    <h4 className="text-[15px] font-bold text-sp-blue">
                      {item.solutionTitle}
                    </h4>
                    <p className="mt-1 text-[14px] font-medium leading-[1.55] text-black/90">
                      {item.solutionIntro}
                    </p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14px] leading-[1.55] text-black/85">
                      {item.solutionBullets.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Read more CTA */}
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={onOpenQuickModal}
                    className="inline-flex items-center gap-2 rounded-sp10 bg-sp-blue px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#14161f]"
                  >
                    <span>{item.readMoreLabel}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls & Pagination Dots */}
          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous project"
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-sp-blue/25 bg-sp-blue-light text-base font-bold text-black shadow-sm transition-colors hover:bg-sp-blue hover:text-white"
            >
              ←
            </button>

            <div className="flex items-center gap-2.5">
              {t.items.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Project ${idx + 1}`}
                  onClick={() => setCurrent(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === current
                      ? "w-8 bg-sp-blue"
                      : "w-2.5 bg-sp-blue/25 hover:bg-sp-blue/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next project"
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-sp-blue/25 bg-sp-blue-light text-base font-bold text-black shadow-sm transition-colors hover:bg-sp-blue hover:text-white"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
