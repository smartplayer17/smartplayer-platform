"use client";

import React, { useState } from "react";
import Script from "next/script";
import type { Locale } from "@/i18n/translations";

interface MarketingWidgetsProps {
  locale: Locale;
  ga4Id?: string;
  gtmId?: string;
  metaPixelId?: string;
  crispWebsiteId?: string;
  floatingContactEnabled?: boolean;
}

export const MarketingWidgets: React.FC<MarketingWidgetsProps> = ({
  locale,
  ga4Id,
  gtmId,
  metaPixelId,
  crispWebsiteId,
  floatingContactEnabled = true,
}) => {
  const [chatOpen, setChatOpen] = useState(false);
  const isGe = locale === "ge";

  const activeGa4 = ga4Id || process.env.NEXT_PUBLIC_GA4_ID;
  const activeGtm = gtmId || process.env.NEXT_PUBLIC_GTM_ID;
  const activePixel = metaPixelId || process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const activeCrisp = crispWebsiteId || process.env.NEXT_PUBLIC_CHAT_WEBSITE_ID;

  return (
    <>
      {/* Google Analytics 4 */}
      {activeGa4 && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${activeGa4}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${activeGa4}');
            `}
          </Script>
        </>
      )}

      {/* Google Tag Manager */}
      {activeGtm && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${activeGtm}');
          `}
        </Script>
      )}

      {/* Meta Pixel */}
      {activePixel && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${activePixel}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {/* Crisp Live Chat */}
      {activeCrisp && (
        <Script id="crisp-chat-init" strategy="afterInteractive">
          {`
            window.$crisp=[];
            window.CRISP_WEBSITE_ID="${activeCrisp}";
            (function(){
              var d=document;var s=d.createElement("script");
              s.src="https://client.crisp.chat/l.js";
              s.async=1;
              d.getElementsByTagName("head")[0].appendChild(s);
            })();
          `}
        </Script>
      )}

      {/* ჩაშენებული სწრაფი B2B კონტაქტის ვიჯეტი (როცა Crisp ID ჯერ არ არის შეყვანილი) */}
      {!activeCrisp && floatingContactEnabled && (
        <div className="fixed bottom-5 right-5 z-40">
          {chatOpen && (
            <div className="mb-3 w-80 rounded-sp20 border border-sp-blue/30 bg-[#14161f] p-5 text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <div className="text-sm font-bold text-sp-blue">
                    SmartPlayer.ge B2B Support
                  </div>
                  <div className="text-xs text-white/70">
                    {isGe
                      ? "სწრაფი კონსულტაცია და მხარდაჭერა"
                      : "Quick B2B Consultation & Support"}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="text-sm text-white/60 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <div className="mt-4 space-y-2.5 text-sm">
                <a
                  href="#footer-form"
                  onClick={() => setChatOpen(false)}
                  className="block rounded-sp10 bg-sp-blue px-4 py-2.5 text-center font-semibold text-white hover:bg-white hover:text-sp-blue"
                >
                  {isGe ? "📞 მოითხოვე უკუკავშირი" : "📞 Request Callback"}
                </a>
                <a
                  href="mailto:info.smartplayer@gmail.com"
                  className="block rounded-sp10 border border-white/15 bg-white/5 px-4 py-2.5 text-center text-xs text-white/90 hover:border-sp-blue"
                >
                  ✉️ info.smartplayer@gmail.com
                </a>
                <a
                  href={`/${locale}/portal`}
                  className="block rounded-sp10 border border-white/15 bg-white/5 px-4 py-2.5 text-center text-xs text-white/90 hover:border-sp-blue"
                >
                  {isGe
                    ? "💼 კლიენტის კაბინეტი / თიქეთები"
                    : "💼 Client Portal / Support Tickets"}
                </a>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setChatOpen(!chatOpen)}
            aria-label="Online Chat"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-sp-blue text-2xl text-white shadow-xl transition-transform hover:scale-105"
          >
            💬
          </button>
        </div>
      )}
    </>
  );
};
