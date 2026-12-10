"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Locale, SHOW_PROJECTS, TRANSLATIONS } from "@/i18n/translations";
import { BrandLogo } from "./BrandLogo";

interface HeaderProps {
  locale: Locale;
  showProjects?: boolean;
  onLocaleChange?: (locale: Locale) => void;
  onOpenQuickModal?: () => void;
  onOpenQuizModal?: () => void;
  onNavigate?: (pageKey: string) => void;
}

// დროებით დამალულია „სისტემაში შესვლა“ (cms.smartplayer.org/#/login) მთავარი მენიუდან
const SHOW_CMS_LOGIN_BTN = false;

export const Header: React.FC<HeaderProps> = ({
  locale,
  showProjects = SHOW_PROJECTS,
  onLocaleChange,
  onNavigate,
}) => {
  const t = TRANSLATIONS[locale];
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const buildHref = (rawHref: string) => {
    if (!rawHref.startsWith("/")) return rawHref;
    if (rawHref === "/" || rawHref === "/home") return `/${locale}`;
    return `/${locale}${rawHref}`;
  };

  const switchLocale = (targetLocale: Locale) => {
    if (onLocaleChange) {
      onLocaleChange(targetLocale);
      return;
    }
    if (!pathname) {
      router.push(`/${targetLocale}`);
      return;
    }
    const stripped = pathname.replace(/^\/(ge|en)(\/|$)/, "/");
    const nextPath =
      stripped === "/" ? `/${targetLocale}` : `/${targetLocale}${stripped}`;
    router.push(nextPath);
  };

  const handleLinkClick = (e: React.MouseEvent, rawHref: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    if (onNavigate && rawHref.startsWith("/")) {
      e.preventDefault();
      const key = rawHref.replace(/^\//, "");
      onNavigate(key || "home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      style={{ backgroundColor: "#14161f" }}
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-white/15 bg-[#14161f] shadow-2xl"
          : "border-white/10 bg-[#14161f]"
      }`}
    >
      {/* Top Utility Bar: Contact + Client Portal Link + Language Switcher */}
      <div className="border-b border-white/10 bg-[#0d0f15] py-1.5 text-xs text-white/80">
        <div className="sp-container flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-[11px] text-white/75">
            <span className="font-bold tracking-wide text-sp-blue">
              smartplayer.ge
            </span>
            <span className="text-white/30">•</span>
            <a
              href="mailto:info.smartplayer@gmail.com"
              className="hover:text-white"
            >
              📧 info.smartplayer@gmail.com
            </a>
            <span className="hidden text-white/30 sm:inline">•</span>
            <span className="hidden text-white/60 sm:inline">
              📍 {t.footer.location}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 p-0.5">
              <button
                type="button"
                onClick={() => switchLocale("ge")}
                className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  locale === "ge"
                    ? "bg-sp-blue text-white shadow-sm"
                    : "text-white/70 hover:text-white"
                }`}
              >
                GE
              </button>
              <button
                type="button"
                onClick={() => switchLocale("en")}
                className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  locale === "en"
                    ? "bg-sp-blue text-white shadow-sm"
                    : "text-white/70 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="sp-container flex h-[76px] items-center justify-between gap-4">
        <Link
          href={buildHref("/")}
          onClick={(e) => handleLinkClick(e, "/home")}
          className="shrink-0 focus:outline-none"
        >
          <BrandLogo size="header" />
        </Link>

        <nav className="hidden lg:flex lg:items-center lg:gap-1.5 xl:gap-2.5">
          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("products")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href={buildHref("/products/cms")}
              onClick={(e) => handleLinkClick(e, "/products/cms")}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-[14px] font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-sp-blue"
            >
              <span>{t.nav.products}</span>
              <span className="text-[10px] opacity-70">▾</span>
            </Link>
            {openDropdown === "products" && (
              <div className="absolute left-0 top-full z-50 w-[260px] pt-2">
                <div className="rounded-sp15 border border-white/15 bg-[#181b26] p-2.5 shadow-2xl">
                  {t.nav.productItems.map((item, idx) => (
                    <Link
                      key={idx}
                      href={buildHref(item.href)}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="block rounded-lg px-3.5 py-2.5 text-[14px] font-medium text-white/90 transition-colors hover:bg-sp-blue hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Industries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("industries")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href={buildHref("/industries")}
              onClick={(e) => handleLinkClick(e, "/industries")}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-[14px] font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-sp-blue"
            >
              <span>{t.nav.industries}</span>
              <span className="text-[10px] opacity-70">▾</span>
            </Link>
            {openDropdown === "industries" && (
              <div className="absolute left-0 top-full z-50 w-[520px] pt-2">
                <div className="grid grid-cols-2 gap-1.5 rounded-sp15 border border-white/15 bg-[#181b26] p-3 shadow-2xl">
                  {t.nav.industryItems.map((item, idx) => (
                    <Link
                      key={idx}
                      href={buildHref(item.href)}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="block rounded-lg px-3 py-2 text-[13px] font-medium text-white/90 transition-colors hover:bg-sp-blue hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("solutions")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href={buildHref("/solutions/walls")}
              onClick={(e) => handleLinkClick(e, "/solutions/walls")}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-[14px] font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-sp-blue"
            >
              <span>{t.nav.solutions}</span>
              <span className="text-[10px] opacity-70">▾</span>
            </Link>
            {openDropdown === "solutions" && (
              <div className="absolute left-0 top-full z-50 w-[260px] pt-2">
                <div className="rounded-sp15 border border-white/15 bg-[#181b26] p-2.5 shadow-2xl">
                  {t.nav.solutionItems.map((item, idx) => (
                    <Link
                      key={idx}
                      href={buildHref(item.href)}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="block rounded-lg px-3.5 py-2.5 text-[14px] font-medium text-white/90 transition-colors hover:bg-sp-blue hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {showProjects && (
            <Link
              href={buildHref("/projects")}
              onClick={(e) => handleLinkClick(e, "/projects")}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-[14px] font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-sp-blue"
            >
              {t.nav.projects}
            </Link>
          )}

          {/* Information Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("info")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href={buildHref("/faq")}
              onClick={(e) => handleLinkClick(e, "/faq")}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-[14px] font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-sp-blue"
            >
              <span>{t.nav.information}</span>
              <span className="text-[10px] opacity-70">▾</span>
            </Link>
            {openDropdown === "info" && (
              <div className="absolute left-0 top-full z-50 w-[250px] pt-2">
                <div className="rounded-sp15 border border-white/15 bg-[#181b26] p-2.5 shadow-2xl">
                  {t.nav.infoItems.map((item, idx) => (
                    <Link
                      key={idx}
                      href={buildHref(item.href)}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="block rounded-lg px-3.5 py-2.5 text-[14px] font-medium text-white/90 transition-colors hover:bg-sp-blue hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Side: Partner Button + Client Portal (CMS Login temporarily hidden) */}
        <div className="hidden shrink-0 items-center gap-3.5 lg:flex">
          <Link
            href={buildHref("/partners")}
            onClick={(e) => handleLinkClick(e, "/partners")}
            className="inline-flex h-[42px] items-center justify-center whitespace-nowrap rounded-sp10 border border-white/25 bg-white/10 px-4 text-[13px] font-semibold text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-sp-blue"
          >
            {t.nav.partnerBtn}
          </Link>
          <Link
            href={`/${locale}/portal`}
            onClick={() => {
              setOpenDropdown(null);
              setMobileOpen(false);
            }}
            className="inline-flex h-[42px] items-center justify-center whitespace-nowrap rounded-sp10 bg-sp-blue px-4 text-[13px] font-semibold text-white shadow-md transition-all duration-200 hover:bg-white hover:text-sp-blue"
          >
            {locale === "ge" ? "კლიენტის კაბინეტი" : "Client Portal"}
          </Link>
          {SHOW_CMS_LOGIN_BTN && (
            <a
              href="https://cms.smartplayer.org/#/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[42px] items-center justify-center whitespace-nowrap rounded-sp10 bg-sp-blue px-4 text-[13px] font-semibold text-white shadow-md transition-all duration-200 hover:bg-white hover:text-sp-blue"
            >
              {t.nav.demoBtn}
            </a>
          )}
        </div>

        {/* Mobile Burger */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="flex h-10 w-10 items-center justify-center rounded-sp10 border border-white/15 bg-white/10 text-white"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#14161f] px-5 py-6 lg:hidden">
          <div className="flex flex-col space-y-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-sp-blue">
                {t.nav.products}
              </div>
              <div className="mt-2 grid grid-cols-1 gap-1.5 pl-2">
                {t.nav.productItems.map((item, idx) => (
                  <Link
                    key={idx}
                    href={buildHref(item.href)}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="py-1 text-sm text-white/85 hover:text-sp-blue"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-sp-blue">
                {t.nav.industries}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5 pl-2">
                {t.nav.industryItems.map((item, idx) => (
                  <Link
                    key={idx}
                    href={buildHref(item.href)}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="py-1 text-xs text-white/85 hover:text-sp-blue"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row">
              <Link
                href={buildHref("/partners")}
                onClick={(e) => handleLinkClick(e, "/partners")}
                className="flex h-[46px] flex-1 items-center justify-center rounded-sp10 border border-white/25 bg-white/10 text-sm font-semibold text-white"
              >
                {t.nav.partnerBtn}
              </Link>
              <Link
                href={`/${locale}/portal`}
                onClick={() => setMobileOpen(false)}
                className="flex h-[46px] flex-1 items-center justify-center rounded-sp10 bg-sp-blue text-sm font-semibold text-white"
              >
                {locale === "ge" ? "კლიენტის კაბინეტი" : "Client Portal"}
              </Link>
              {SHOW_CMS_LOGIN_BTN && (
                <a
                  href="https://cms.smartplayer.org/#/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-[46px] flex-1 items-center justify-center rounded-sp10 bg-sp-blue text-sm font-semibold text-white"
                >
                  {t.nav.demoBtn}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
