"use client";

import React from "react";
import { LOGO_ASSETS } from "@/data/logoData";

export type LogoVariantId = "v1";

interface BrandLogoProps {
  variant?: LogoVariantId;
  size?: "header" | "footer";
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = "header",
  className = "",
}) => {
  const isFooter = size === "footer";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src={LOGO_ASSETS.icon}
        alt="SmartPlayer.ge / Smart Media Systems"
        className={
          isFooter ? "h-14 w-auto object-contain" : "h-10 w-auto object-contain"
        }
      />
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1">
          <span
            className={`font-bold tracking-tight text-sp-blue ${
              isFooter ? "text-2xl" : "text-lg"
            }`}
          >
            SMART
          </span>
          <span
            className={`font-bold tracking-tight text-white ${
              isFooter ? "text-2xl" : "text-lg"
            }`}
          >
            PLAYER
          </span>
          <span
            className={`ml-0.5 rounded bg-sp-blue px-1.5 py-0.5 font-bold text-white ${
              isFooter ? "text-xs" : "text-[10px]"
            }`}
          >
            .GE
          </span>
        </div>
        <span
          className={`mt-1 font-semibold uppercase tracking-[0.22em] text-sp-blue-light/70 ${
            isFooter ? "text-[11px]" : "text-[9px]"
          }`}
        >
          SMART MEDIA SYSTEMS
        </span>
      </div>
    </div>
  );
};
