"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Locale, SHOW_PROJECTS, TRANSLATIONS } from "@/i18n/translations";
import { apiFetch } from "@/lib/api";
import { BrandLogo } from "./BrandLogo";

interface FooterProps {
  locale: Locale;
  showProjects?: boolean;
  onNavigate?: (pageKey: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  locale,
  showProjects = SHOW_PROJECTS,
  onNavigate,
}) => {
  const t = TRANSLATIONS[locale].footer;
  const nav = TRANSLATIONS[locale].nav;

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const buildHref = (rawHref: string) => {
    if (!rawHref.startsWith("/")) return rawHref;
    if (rawHref === "/" || rawHref === "/home") return `/${locale}`;
    return `/${locale}${rawHref}`;
  };

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    if (onNavigate && href.startsWith("/")) {
      e.preventDefault();
      onNavigate(href.replace(/^\//, "") || "home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg(null);
    try {
      await apiFetch("/leads", {
        method: "POST",
        body: JSON.stringify({
          type: "CALLBACK",
          locale,
          name,
          companyName: company,
          email,
          phone,
          sourcePage: typeof window !== "undefined" ? window.location.pathname : "",
        }),
      });
      setStatus("sent");
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : locale === "ge"
          ? "სერვერთან დაკავშირება ვერ მოხერხდა."
          : "Could not reach backend server."
      );
      setStatus("idle");
    }
  };

  return (
    <footer id="footer-form" className="relative bg-[#14161f]">
      {/* Overlapping Consultation Form Card */}
      <div className="bg-white pb-8 pt-4">
        <div className="sp-container">
          <div
            className="rounded-sp20 border border-white/10 p-7 shadow-2xl sm:p-10 lg:px-12 lg:py-11"
            style={{
              background:
                "linear-gradient(135deg, #1d212e 0%, #272c3d 55%, #181c27 100%)",
            }}
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sp-blue/20 px-3.5 py-1 text-xs font-bold text-sp-blue-light">
                  <span>📩</span>
                  <span>info.smartplayer@gmail.com</span>
                </div>
                <h2 className="text-[26px] font-bold leading-[1.22] text-white sm:text-[32px]">
                  {t.ctaTitle}
                </h2>
                <p className="mt-4 text-[17px] leading-[1.55] text-white/90 sm:text-[20px]">
                  {t.ctaSubtitle}
                </p>
              </div>

              <div className="lg:col-span-6">
                {status === "sent" ? (
                  <div className="rounded-sp15 border border-sp-blue bg-[#14161f] p-6 text-center text-white">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sp-blue text-xl font-bold text-white">
                      ✓
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-sp-blue">
                      {t.successTitle}
                    </h3>
                    <p className="mt-1.5 text-sm text-white/80">
                      {t.successDesc}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle");
                        setName("");
                        setCompany("");
                        setEmail("");
                        setPhone("");
                      }}
                      className="mt-4 rounded-sp10 bg-sp-blue px-5 py-2 text-xs font-semibold text-white hover:bg-white hover:text-sp-blue"
                    >
                      OK
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.formName}
                        className="h-[50px] w-full rounded-sp10 border border-white/15 bg-white px-4 text-[15px] text-black placeholder-black/45 focus:outline-none focus:ring-2 focus:ring-sp-blue"
                      />
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t.formCompany}
                        className="h-[50px] w-full rounded-sp10 border border-white/15 bg-white px-4 text-[15px] text-black placeholder-black/45 focus:outline-none focus:ring-2 focus:ring-sp-blue"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.formEmail}
                        className="h-[50px] w-full rounded-sp10 border border-white/15 bg-white px-4 text-[15px] text-black placeholder-black/45 focus:outline-none focus:ring-2 focus:ring-sp-blue"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.formPhone}
                        className="h-[50px] w-full rounded-sp10 border border-white/15 bg-white px-4 text-[15px] text-black placeholder-black/45 focus:outline-none focus:ring-2 focus:ring-sp-blue"
                      />
                    </div>
                    {errorMsg && (
                      <p className="text-xs font-semibold text-red-400">
                        ⚠️ {errorMsg}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="sp-btn-primary w-full disabled:opacity-60"
                    >
                      {status === "sending" ? t.formSubmitting : t.formSubmit}
                    </button>
                    <p className="text-[11px] leading-snug text-white/60">
                      {t.formConsent}
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dark Footer (#14161f) */}
      <div className="sp-container py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <Link
                href={buildHref("/")}
                onClick={(e) => handleLinkClick(e, "/home")}
              >
                <BrandLogo size="footer" />
              </Link>
              <div className="mt-6 space-y-2 text-sm text-white/75">
                <div className="font-semibold text-sp-blue">
                  {t.contactLabel}
                </div>
                <div>
                  <a
                    href={`mailto:${t.email}`}
                    className="font-medium text-white transition-colors hover:text-sp-blue"
                  >
                    {t.email}
                  </a>
                </div>
                <div className="text-white/60">{t.location}</div>
              </div>
            </div>

            <div className="mt-8 text-[14px] font-light text-white/60">
              {t.copyright}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-[15px] font-bold uppercase tracking-[1px] text-sp-blue">
                  {t.columns.products}
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] text-white/70">
                  {nav.productItems.map((item, idx) => (
                    <li key={idx}>
                      <Link
                        href={buildHref(item.href)}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href={buildHref("/partners")}
                      onClick={(e) => handleLinkClick(e, "/partners")}
                      className="transition-colors hover:text-white"
                    >
                      {nav.partnerBtn}
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[15px] font-bold uppercase tracking-[1px] text-sp-blue">
                  {t.columns.resources}
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] text-white/70">
                  {showProjects && (
                    <li>
                      <Link
                        href={buildHref("/projects")}
                        onClick={(e) => handleLinkClick(e, "/projects")}
                        className="transition-colors hover:text-white"
                      >
                        {nav.projects}
                      </Link>
                    </li>
                  )}
                  {nav.infoItems.map((item, idx) => (
                    <li key={idx}>
                      <Link
                        href={buildHref(item.href)}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href={`/${locale}/portal`}
                      className="font-semibold text-sp-blue transition-colors hover:text-white"
                    >
                      {locale === "ge" ? "კლიენტის პირადი კაბინეტი" : "B2B Client Portal"}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-[15px] font-bold uppercase tracking-[1px] text-sp-blue">
                  {t.columns.industries}
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] text-white/70">
                  {nav.industryItems.slice(0, 8).map((item, idx) => (
                    <li key={idx}>
                      <Link
                        href={buildHref(item.href)}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-[15px] font-bold uppercase tracking-[1px] text-sp-blue">
                  {t.columns.solutions}
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] text-white/70">
                  {nav.solutionItems.map((item, idx) => (
                    <li key={idx}>
                      <Link
                        href={buildHref(item.href)}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
