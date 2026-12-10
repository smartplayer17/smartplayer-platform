"use client";

import React from "react";
import { Locale, TRANSLATIONS } from "@/i18n/translations";

interface CtaBannerProps {
  locale: Locale;
  onOpenQuickModal: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  locale,
  onOpenQuickModal,
}) => {
  const t = TRANSLATIONS[locale].ctaBanner;

  return (
    <section className="relative py-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#f8fafd]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-sp-gray-bg" />

      <div className="sp-container relative z-10">
        <div
          className="flex min-h-[148px] flex-col items-center justify-between gap-6 rounded-sp20 border border-sp-blue/30 px-7 py-9 shadow-xl sm:px-12 lg:flex-row"
          style={{
            background:
              "linear-gradient(120deg, #10131c 0%, #192236 55%, #0c2b4b 100%)",
          }}
        >
          <p className="text-center text-[20px] font-semibold leading-[1.45] text-white sm:text-[23px] lg:text-left">
            {t.text}
          </p>
          <button
            type="button"
            onClick={onOpenQuickModal}
            className="sp-btn-primary min-w-[230px] shrink-0"
          >
            <span>✦</span>
            <span>{t.button}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
