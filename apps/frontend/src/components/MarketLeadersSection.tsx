"use client";

import React, { useState } from "react";
import { Locale, TRANSLATIONS } from "@/i18n/translations";

interface MarketLeadersSectionProps {
  locale: Locale;
  sectorVideos?: Record<string, string>;
}

function getSectorKeyFromVideoPath(videoPath: string): string {
  const match = videoPath.match(/\/([^/]+)\.mp4$/i);
  return match ? match[1].toLowerCase() : videoPath;
}

export const MarketLeadersSection: React.FC<MarketLeadersSectionProps> = ({
  locale,
  sectorVideos,
}) => {
  const t = TRANSLATIONS[locale].marketLeaders;
  const [activeVideo, setActiveVideo] = useState<{
    label: string;
    video: string;
  } | null>(null);

  return (
    <section id="market-leaders" className="bg-white py-16 lg:py-20">
      <div className="sp-container">
        <div className="text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sp-blue-light px-4 py-1 text-xs font-bold uppercase tracking-wider text-sp-blue">
            <span>🏆</span>
            <span>
              {locale === "ge"
                ? "სანდოობა და მასშტაბი"
                : "PROVEN ENTERPRISE SCALE"}
            </span>
          </div>
          <h2 className="text-[26px] font-bold leading-[1.22] text-black sm:text-[32px]">
            {t.title}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Bento Stats Column (5 cols) */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            {/* Top Wide Card: 50 000+ */}
            <div className="flex min-h-[142px] flex-col justify-center rounded-sp20 border border-sp-blue/20 bg-[#f4f9ff] px-7 py-6 shadow-sm">
              <div className="text-[34px] font-bold leading-none text-sp-blue sm:text-[38px]">
                {t.stat1Value}
              </div>
              <p className="mt-2.5 text-[16px] font-medium leading-[1.45] text-black/85 sm:text-[18px]">
                {t.stat1Label}
              </p>
            </div>

            {/* Bottom 2 Split Cards: 1500 & 400 */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex min-h-[140px] flex-col justify-center rounded-sp20 border border-sp-blue/20 bg-[#f4f9ff] px-6 py-5 shadow-sm">
                <div className="text-[28px] font-bold leading-none text-sp-blue sm:text-[32px]">
                  {t.stat2Value}
                </div>
                <p className="mt-2.5 text-[15px] font-medium leading-[1.4] text-black/85 sm:text-[16px]">
                  {t.stat2Label}
                </p>
              </div>

              <div className="flex min-h-[140px] flex-col justify-center rounded-sp20 border border-sp-blue/20 bg-[#f4f9ff] px-6 py-5 shadow-sm">
                <div className="text-[28px] font-bold leading-none text-sp-blue sm:text-[32px]">
                  {t.stat3Value}
                </div>
                <p className="mt-2.5 text-[15px] font-medium leading-[1.4] text-black/85 sm:text-[16px]">
                  {t.stat3Label}
                </p>
              </div>
            </div>
          </div>

          {/* Right 12 Sector Buttons Grid (3x4, fits in the exact footprint of the old 9 cards) */}
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:col-span-7">
            {t.sectors.map((item) => {
              const sectorKey = getSectorKeyFromVideoPath(item.video);
              const resolvedVideo =
                (sectorVideos && sectorVideos[sectorKey]) || item.video;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() =>
                    setActiveVideo({ label: item.label, video: resolvedVideo })
                  }
                  className="flex min-h-[66px] cursor-pointer items-center justify-center overflow-hidden rounded-sp20 border border-sp-blue/20 bg-[#f4f9ff] px-4 py-3 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sp-blue hover:shadow-md"
                >
                  <span className="text-[20px] font-bold leading-none text-sp-blue sm:text-[22px]">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Centered Quarter-Screen Video Popup Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-sp20 border-2 border-sp-blue bg-[#14161f] shadow-2xl"
            style={{ width: "min(92vw, 720px)" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar with Label & Top-Right X Close Button */}
            <div className="flex items-center justify-between border-b border-white/15 bg-[#14161f] px-5 py-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-sp-blue" />
                <span className="text-base font-bold text-white">
                  {activeVideo.label}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close Video"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-base font-bold text-white transition-colors hover:bg-sp-blue hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Video Player */}
            <div className="relative bg-black" style={{ aspectRatio: "16/9" }}>
              <video
                key={activeVideo.video}
                src={activeVideo.video}
                autoPlay
                controls
                playsInline
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
