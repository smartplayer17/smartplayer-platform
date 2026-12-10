"use client";

import React from "react";
import { ASSETS, Locale, TRANSLATIONS } from "@/i18n/translations";

interface OsCompatibilitySectionProps {
  locale: Locale;
}

export const OsCompatibilitySection: React.FC<OsCompatibilitySectionProps> = ({
  locale,
}) => {
  const t = TRANSLATIONS[locale].osCompatibility;

  return (
    <section id="os-compatibility" className="bg-sp-gray-bg py-14 lg:py-16">
      <div className="sp-container">
        <div className="sp-card-elevated p-7 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left 5x2 Grid of 10 OS/Hardware Brand Cards */}
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-5 lg:col-span-7">
              {ASSETS.osLogos.map((os) => (
                <div
                  key={os.name}
                  className="flex h-[82px] items-center justify-center overflow-hidden rounded-sp15 border border-sp-blue/15 bg-[#f9fcff] p-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sp-blue hover:bg-white hover:shadow-md"
                >
                  <img
                    src={os.image}
                    alt={os.name}
                    title={os.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ))}
            </div>

            {/* Right H2 Title & Subtitle */}
            <div className="lg:col-span-5 lg:pl-4">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sp-blue-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sp-blue">
                <span>🔌</span>
                <span>95% SoC & OS Support</span>
              </div>
              <h2 className="text-[24px] font-bold leading-[1.25] text-black sm:text-[28px]">
                {t.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-black/75">
                {t.subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
