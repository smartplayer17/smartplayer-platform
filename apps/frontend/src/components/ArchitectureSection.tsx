"use client";

import React, { useState } from "react";
import { ASSETS, Locale, TRANSLATIONS } from "@/i18n/translations";
import { LOGO_ASSETS } from "@/data/logoData";

interface ArchitectureSectionProps {
  locale: Locale;
}

export const ArchitectureSection: React.FC<ArchitectureSectionProps> = ({
  locale,
}) => {
  const t = TRANSLATIONS[locale].architecture;
  // null = closed (პატარა), "1" = zoomed Node 01, "2" = zoomed Node 02, "3" = zoomed Node 03, "all" = zoomed full diagram
  const [zoomTarget, setZoomTarget] = useState<
    null | "1" | "2" | "3" | "all"
  >(null);
  const isGe = locale === "ge";

  const renderNode01 = (large: boolean) => (
    <div
      onClick={(e) => {
        e.stopPropagation();
        setZoomTarget(large ? null : "1");
      }}
      className={`flex h-full w-full flex-col justify-center rounded-sp15 border-2 border-sp-blue bg-white p-2.5 shadow-md transition-all sm:p-3 ${
        large
          ? "mx-auto max-w-[540px] cursor-zoom-out"
          : "cursor-zoom-in hover:shadow-lg"
      }`}
    >
      <div className="overflow-hidden rounded-sp10 border border-sp-blue/20 bg-[#f6fbff]">
        <img
          src={large ? ASSETS.archDiagram1Large : ASSETS.archDiagram1Small}
          alt={t.diagram.step1Title}
          className="mx-auto block h-auto w-full object-contain"
        />
      </div>
    </div>
  );

  const renderNode02 = (large: boolean) => (
    <div
      onClick={(e) => {
        e.stopPropagation();
        setZoomTarget(large ? null : "2");
      }}
      className={`w-full rounded-sp15 border-2 border-sp-blue bg-white p-2.5 shadow-md transition-all sm:p-3 ${
        large
          ? "mx-auto max-w-[760px] cursor-zoom-out"
          : "cursor-zoom-in hover:shadow-lg"
      }`}
    >
      <div className="overflow-hidden rounded-sp10 border border-sp-blue/20 bg-[#f6fbff]">
        <img
          src={large ? ASSETS.archDiagram2Large : ASSETS.archDiagram2Small}
          alt={t.diagram.step2Title}
          className="mx-auto block h-auto w-full object-contain"
        />
      </div>
    </div>
  );

  const renderNode03 = (large: boolean) => (
    <div
      onClick={(e) => {
        e.stopPropagation();
        setZoomTarget(large ? null : "3");
      }}
      className={`flex h-full w-full flex-col justify-center rounded-sp15 border-2 border-sp-blue bg-white p-2.5 shadow-md transition-all sm:p-3 ${
        large
          ? "mx-auto max-w-[540px] cursor-zoom-out"
          : "cursor-zoom-in hover:shadow-lg"
      }`}
    >
      <div className="overflow-hidden rounded-sp10 border border-sp-blue/20 bg-[#f6fbff]">
        <img
          src={large ? ASSETS.archDiagram3Large : ASSETS.archDiagram3Small}
          alt={t.diagram.step3Title}
          className="mx-auto block h-auto w-full object-contain"
        />
      </div>
    </div>
  );

  const DiagramContent = ({ large = false }: { large?: boolean }) => (
    <div
      className={`relative flex flex-col justify-between rounded-sp20 border border-sp-blue/25 bg-[#ebf6ff] ${
        large ? "p-5 sm:p-7" : "p-4 sm:p-6"
      }`}
    >
      {/* Top Badge: როგორ მუშაობს */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-sp-blue shadow-sm">
          <span className="h-2 w-2 rounded-full bg-sp-blue" />
          {t.diagram.badge}
        </span>
        <span className="rounded-lg bg-white/90 px-2.5 py-1 text-[11px] font-bold text-sp-blue shadow-sm">
          {large
            ? isGe
              ? "✕ დააწკაპუნეთ დასაპატარავებლად"
              : "✕ Click to Shrink"
            : isGe
            ? "🔍 დააწკაპუნეთ გასადიდებლად"
            : "🔍 Click to Enlarge"}
        </span>
      </div>

      {/* Top Row: Node 01 and Node 03 Side-by-Side */}
      <div className="grid grid-cols-1 items-stretch gap-3.5 sm:grid-cols-2">
        {renderNode01(large)}
        {renderNode03(large)}
      </div>

      {/* Bottom Row (Directly below 01 & 03): Node 02 Full Width */}
      <div className="mt-3.5">{renderNode02(large)}</div>
    </div>
  );

  return (
    <section id="architecture" className="bg-[#f8fafd] py-16 lg:py-20">
      <div className="sp-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Diagram (Click to open enlarged, click again to shrink) */}
          <div className="lg:col-span-7">
            <div
              onClick={() => setZoomTarget("all")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setZoomTarget("all")}
              className="group cursor-zoom-in rounded-sp20 transition-all hover:shadow-sp-card"
            >
              <DiagramContent large={false} />
            </div>
          </div>

          {/* Right Column: Badge "როგორ მუშაობს" + H2 + Subtitle + 3 Feature Cards */}
          <div className="lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sp-blue-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sp-blue">
              <span>⚡</span>
              <span>{t.diagram.badge}</span>
            </div>

            <h2 className="text-[26px] font-bold leading-[1.22] text-black sm:text-[32px]">
              <span className="text-sp-blue">{t.titleAccent}</span>
              {t.titleEnd}
            </h2>

            <p className="mt-3.5 text-[17px] leading-[1.55] text-black/80 sm:text-[19px]">
              {t.subtitle}
            </p>

            <ul className="mt-6 space-y-3.5">
              {t.bullets.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 rounded-sp15 border border-sp-blue/15 bg-white p-4 shadow-sm"
                >
                  <img
                    src={LOGO_ASSETS.icon}
                    alt="SmartPlayer.ge"
                    className="mt-0.5 h-[22px] w-[22px] shrink-0 object-contain"
                  />
                  <span className="text-[15px] leading-[1.55] text-black/90">
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Zoom Modal: Clicking anywhere (backdrop or diagram itself) shrinks/closes it! */}
      {zoomTarget && (
        <div
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setZoomTarget(null)}
        >
          <div
            className="my-auto max-h-[92vh] w-full max-w-3xl cursor-zoom-out overflow-y-auto"
            onClick={() => setZoomTarget(null)}
          >
            {zoomTarget === "1" ? (
              <div className="rounded-sp20 border border-sp-blue/30 bg-[#ebf6ff] p-4 sm:p-6">
                {renderNode01(true)}
              </div>
            ) : zoomTarget === "2" ? (
              <div className="rounded-sp20 border border-sp-blue/30 bg-[#ebf6ff] p-4 sm:p-6">
                {renderNode02(true)}
              </div>
            ) : zoomTarget === "3" ? (
              <div className="rounded-sp20 border border-sp-blue/30 bg-[#ebf6ff] p-4 sm:p-6">
                {renderNode03(true)}
              </div>
            ) : (
              <DiagramContent large={true} />
            )}
          </div>
        </div>
      )}
    </section>
  );
};
