"use client";

import React from "react";
import { Locale, TRANSLATIONS } from "@/i18n/translations";

interface ScreensGridSectionProps {
  locale: Locale;
}

export const ScreensGridSection: React.FC<ScreensGridSectionProps> = ({
  locale,
}) => {
  const t = TRANSLATIONS[locale].screens;

  return (
    <section id="screens" className="bg-sp-gray-bg py-16 lg:py-20">
      <div className="sp-container">
        <div className="text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-sp-blue shadow-sm">
            <span>🖥️</span>
            <span>
              {locale === "ge"
                ? "ეკრანების სრული ეკოსისტემა"
                : "ALL DISPLAY FORMATS"}
            </span>
          </div>
          <h2 className="text-[26px] font-bold leading-[1.22] text-black sm:text-[32px]">
            {t.titleStart}
            <span className="text-sp-blue">{t.titleAccent}</span>
            {t.titleEnd}
          </h2>
        </div>

        {/* 4x2 Grid of 8 Framed Display Type Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((screen, idx) => (
            <div
              key={screen.id}
              className="group flex flex-col justify-between overflow-hidden rounded-sp20 border border-black/5 bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sp-blue/35 hover:shadow-sp-card"
            >
              <div className="relative h-[195px] w-full overflow-hidden rounded-sp15 bg-sp-blue-light">
                <img
                  src={screen.image}
                  alt={screen.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute right-2.5 top-2.5 rounded-md bg-black/70 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
                  0{idx + 1}
                </span>
              </div>
              <div className="px-2 pb-1.5 pt-3.5">
                <h3 className="text-[17px] font-bold leading-[1.35] text-black group-hover:text-sp-blue">
                  {screen.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
