"use client";

import React from "react";
import { ASSETS, Locale, TRANSLATIONS } from "@/i18n/translations";

interface OnboardingBannerProps {
  locale: Locale;
  onOpenQuickModal: () => void;
}

export const OnboardingBanner: React.FC<OnboardingBannerProps> = ({
  locale,
  onOpenQuickModal,
}) => {
  const t = TRANSLATIONS[locale].onboarding;

  return (
    <section className="relative py-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-sp-gray-bg" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-white" />

      <div className="sp-container relative z-10">
        <div
          className="relative overflow-hidden rounded-sp20 border border-white/10 p-6 shadow-2xl sm:p-10"
          style={{
            background:
              "linear-gradient(135deg, #10131c 0%, #191d2b 55%, #111520 100%)",
          }}
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Step 01 */}
            <div className="flex flex-col justify-between rounded-sp15 border border-sp-blue/30 bg-white/[0.05] p-6 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="select-none text-[46px] font-bold leading-none text-sp-blue lg:text-[54px]">
                    01
                  </span>
                  <img
                    src={ASSETS.stepArrowSvg}
                    alt=""
                    className="hidden h-[20px] w-[34px] lg:block"
                  />
                </div>
                <h3 className="mt-4 text-[20px] font-bold text-white">
                  {t.step1Title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-white/85">
                  {t.step1Desc}
                </p>
              </div>
              <div className="mt-6 pt-2">
                <button
                  type="button"
                  onClick={onOpenQuickModal}
                  className="sp-btn-primary w-full"
                >
                  <span>✦</span>
                  <span>{t.step1Cta}</span>
                </button>
              </div>
            </div>

            {/* Step 02 */}
            <div className="flex flex-col justify-between rounded-sp15 border border-white/10 bg-white/[0.04] p-6 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="select-none text-[46px] font-bold leading-none text-sp-blue/50 lg:text-[54px]">
                    02
                  </span>
                  <img
                    src={ASSETS.stepArrowSvg}
                    alt=""
                    className="hidden h-[20px] w-[34px] lg:block"
                  />
                </div>
                <h3 className="mt-4 text-[20px] font-bold text-white">
                  {t.step2Title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-white/85">
                  {t.step2Desc}
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-3 text-xs font-semibold text-sp-blue-light">
                {locale === "ge"
                  ? "✓ უფასო ტექნიკური კონსულტაცია"
                  : "✓ Free Technical Consultation"}
              </div>
            </div>

            {/* Step 03 */}
            <div className="flex flex-col justify-between rounded-sp15 border border-white/10 bg-white/[0.04] p-6 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="select-none text-[46px] font-bold leading-none text-sp-blue/50 lg:text-[54px]">
                    03
                  </span>
                  <span className="rounded-full bg-sp-blue/20 px-3 py-1 text-xs font-bold text-sp-blue">
                    LIVE
                  </span>
                </div>
                <h3 className="mt-4 text-[20px] font-bold text-white">
                  {t.step3Title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-white/85">
                  {t.step3Desc}
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-3 text-xs font-semibold text-sp-blue-light">
                {locale === "ge"
                  ? "✓ 24/7 მონიტორინგი და მხარდაჭერა"
                  : "✓ 24/7 Monitoring & Support"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
