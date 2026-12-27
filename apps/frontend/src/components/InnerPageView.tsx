"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ASSETS, Locale, SHOW_PROJECTS, TRANSLATIONS } from "@/i18n/translations";
import {
  ALL_INDUSTRIES,
  COMPANY_PAGES,
  getPageDataByKey,
} from "@/data/innerPagesData";
import { apiFetch, isVideoUrl } from "@/lib/api";
import { OsCompatibilitySection } from "./OsCompatibilitySection";
import { CaseStudiesSlider } from "./CaseStudiesSlider";

export interface CmsPageOverride {
  title?: string;
  subtitle?: string | null;
  badge?: string | null;
  heroImageKey?: string | null;
  kpiBlocks?: { value: string; label: string }[] | null;
}

export interface CmsNewsItem {
  id: string;
  slug: string;
  coverKey?: string | null;
  publishedAt?: string | null;
  translations: {
    title: string;
    excerpt?: string | null;
    bodyHtml: string;
  }[];
}

export interface CmsFaqItem {
  id: string;
  translations: {
    question: string;
    answer: string;
  }[];
}

interface InnerPageViewProps {
  pageKey: string;
  locale: Locale;
  showProjects?: boolean;
  cmsPageOverride?: CmsPageOverride | null;
  cmsNews?: CmsNewsItem[];
  cmsFaqs?: CmsFaqItem[];
  industryMedia?: Record<string, string>;
  onNavigate?: (pageKey: string) => void;
  onOpenQuickModal: () => void;
  onOpenQuizModal: () => void;
}

export const InnerPageView: React.FC<InnerPageViewProps> = ({
  pageKey,
  locale,
  showProjects = SHOW_PROJECTS,
  cmsPageOverride,
  cmsNews,
  cmsFaqs,
  industryMedia,
  onNavigate,
  onOpenQuickModal,
  onOpenQuizModal,
}) => {
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState<number>(0);

  // პარტნიორობის განაცხადის ფორმის სტეიტი (/partners)
  const [pCompany, setPCompany] = useState("");
  const [pTaxId, setPTaxId] = useState("");
  const [pContact, setPContact] = useState("");
  const [pEmail, setPEmail] = useState("");
  const [pPhone, setPPhone] = useState("");
  const [pWebsite, setPWebsite] = useState("");
  const [pType, setPType] = useState("SYSTEM_INTEGRATOR");
  const [pMessage, setPMessage] = useState("");
  const [pStatus, setPStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [pError, setPError] = useState<string | null>(null);

  const isGe = locale === "ge";
  const backLabel = isGe ? "← მთავარ გვერდზე დაბრუნება" : "← Back to Homepage";

  const goTo = (targetKey: string) => {
    if (onNavigate) {
      onNavigate(targetKey);
      return;
    }
    if (!targetKey || targetKey === "home") {
      router.push(`/${locale}`);
    } else {
      router.push(`/${locale}/${targetKey}`);
    }
  };

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPStatus("sending");
    setPError(null);
    try {
      await apiFetch("/partners/apply", {
        method: "POST",
        body: JSON.stringify({
          companyName: pCompany,
          taxId: pTaxId,
          contactPerson: pContact,
          email: pEmail,
          phone: pPhone,
          website: pWebsite,
          businessType: pType,
          message: pMessage,
          locale,
        }),
      });
      setPStatus("sent");
    } catch (err) {
      setPError(
        err instanceof Error
          ? err.message
          : isGe
          ? "განაცხადის გაგზავნა ვერ მოხერხდა."
          : "Failed to submit application."
      );
      setPStatus("idle");
    }
  };

  // 1. პროდუქტებისა და გადაწყვეტების გვერდები (products/* ან solutions/*)
  const prodOrSol = getPageDataByKey(pageKey, locale);
  if (prodOrSol) {
    const activeBadge = cmsPageOverride?.badge || prodOrSol.badge;
    const activeSubtitle = cmsPageOverride?.subtitle || prodOrSol.subtitle;
    const activeKpis =
      cmsPageOverride?.kpiBlocks && cmsPageOverride.kpiBlocks.length > 0
        ? cmsPageOverride.kpiBlocks
        : prodOrSol.kpis;

    return (
      <div className="bg-white">
        <section className="sp-hero-bg pt-[145px] pb-24 lg:pt-[160px] lg:pb-28">
          <div className="sp-container">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goTo("home")}
                className="inline-flex items-center gap-2 rounded-sp10 border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sp-blue"
              >
                {backLabel}
              </button>
              <span className="rounded-full border border-sp-blue bg-sp-blue/20 px-3.5 py-1 text-xs font-semibold text-sp-blue-light">
                {activeBadge}
              </span>
            </div>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sp20 border-[10px] border-[#0d0f14] bg-black shadow-sp-screen">
                  {isVideoUrl(cmsPageOverride?.heroImageKey) ? (
                    <video
                      key={cmsPageOverride?.heroImageKey || prodOrSol.heroImage}
                      src={cmsPageOverride?.heroImageKey || ""}
                      poster={prodOrSol.heroImage}
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <img
                        src={cmsPageOverride?.heroImageKey || prodOrSol.heroImage}
                        alt={prodOrSol.titleAccent}
                        className="h-full w-full object-cover"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 opacity-25"
                        style={{
                          backgroundImage:
                            "linear-gradient(0.43turn, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 70%)",
                        }}
                      />
                    </>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <h1 className="text-[28px] font-bold leading-[1.2] text-white sm:text-[38px]">
                  {cmsPageOverride?.title ? (
                    cmsPageOverride.title
                  ) : (
                    <>
                      {prodOrSol.titleStart}
                      <span className="text-sp-blue">{prodOrSol.titleAccent}</span>
                    </>
                  )}
                </h1>
                <p className="mt-5 text-[16px] leading-[1.6] text-white/90">
                  {activeSubtitle}
                </p>
                <div className="sp-btn-row mt-8">
                  <button
                    type="button"
                    onClick={onOpenQuickModal}
                    className="sp-btn-primary min-w-[190px]"
                  >
                    <span>✦</span>
                    <span>{TRANSLATIONS[locale].hero.primaryCta}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenQuizModal}
                    className="sp-btn-secondary-dark min-w-[190px]"
                  >
                    <span>🔐</span>
                    <span>{TRANSLATIONS[locale].hero.secondaryCta}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="sp-container relative z-20 -mt-14 pb-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {activeKpis.map((k, idx) => (
              <div
                key={idx}
                className="sp-card-elevated flex min-h-[155px] flex-col justify-center p-7"
                style={{ borderTop: "4px solid #0098ff" }}
              >
                <div className="text-[36px] font-bold leading-none text-sp-blue">
                  {k.value}
                </div>
                <p className="mt-3 text-[15px] font-medium text-black/85">
                  {k.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <section className="bg-sp-gray-bg py-16 lg:py-20">
          <div className="sp-container">
            <h2 className="text-center text-[26px] font-bold text-black sm:text-[32px]">
              {prodOrSol.featuresTitle}
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {prodOrSol.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="sp-card-elevated flex flex-col justify-between p-7 transition-transform hover:-translate-y-1"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-sp10 bg-sp-blue-light font-bold text-sp-blue">
                      0{idx + 1}
                    </div>
                    <h3 className="mt-4 text-[19px] font-bold text-black">
                      {feat.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.6] text-black/75">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-16">
          <div className="sp-container">
            <div className="rounded-sp20 border border-sp-blue/20 bg-[#eef7ff] p-8 sm:p-10">
              <h2 className="text-[24px] font-bold text-black sm:text-[28px]">
                {prodOrSol.useCasesTitle}
              </h2>
              <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {prodOrSol.useCases.map((u, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 rounded-sp15 border border-sp-blue/15 bg-white p-4 shadow-sm"
                  >
                    <img
                      src={ASSETS.bulletSvg}
                      alt=""
                      className="mt-1 h-5 w-5 shrink-0"
                    />
                    <span className="text-[15px] font-medium text-black">
                      {u}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <OsCompatibilitySection locale={locale} />
      </div>
    );
  }

  // 2. ერთი კონკრეტული ინდუსტრიის გვერდი (industries/*)
  if (pageKey.startsWith("industries/")) {
    const slug = pageKey.replace("industries/", "");
    const ind =
      ALL_INDUSTRIES.find((i) => i.slug === slug) || ALL_INDUSTRIES[0];
    const activeMediaUrl =
      industryMedia?.[ind.slug] || cmsPageOverride?.heroImageKey || ind.image;

    return (
      <div className="bg-white">
        <section className="sp-hero-bg pt-[145px] pb-16 lg:pt-[160px]">
          <div className="sp-container">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="sp-btn-row">
                <button
                  type="button"
                  onClick={() => goTo("home")}
                  className="rounded-sp10 border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-sp-blue"
                >
                  {backLabel}
                </button>
                <button
                  type="button"
                  onClick={() => goTo("industries")}
                  className="rounded-sp10 border border-sp-blue bg-sp-blue/20 px-4 py-2 text-xs font-semibold text-sp-blue-light hover:bg-sp-blue hover:text-white"
                >
                  {isGe ? "ყველა ინდუსტრია (12)" : "All Industries (12)"}
                </button>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-sp-blue">
                SmartPlayer.ge •{" "}
                {isGe ? "ინდუსტრიული გადაწყვეტა" : "Industry Solution"}
              </span>
            </div>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-sp20 border-[10px] border-[#0d0f14] bg-black shadow-sp-screen">
                  {isVideoUrl(activeMediaUrl) ? (
                    <video
                      key={activeMediaUrl}
                      src={activeMediaUrl}
                      poster={ind.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls
                      className="aspect-[16/10] w-full object-cover"
                    />
                  ) : (
                    <img
                      src={activeMediaUrl}
                      alt={isGe ? ind.titleGe : ind.titleEn}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  )}
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="inline-block rounded-sp10 bg-sp-blue px-3.5 py-1 text-sm font-bold text-white">
                  {ind.kpiValue} — {isGe ? ind.kpiLabelGe : ind.kpiLabelEn}
                </div>
                <h1 className="mt-4 text-[28px] font-bold leading-[1.2] text-white sm:text-[38px]">
                  {cmsPageOverride?.title || (isGe ? ind.titleGe : ind.titleEn)}
                </h1>
                <p className="mt-4 text-[16px] leading-[1.6] text-white/90">
                  {cmsPageOverride?.subtitle ||
                    (isGe ? ind.subtitleGe : ind.subtitleEn)}
                </p>

                <ul className="mt-6 space-y-3">
                  {(isGe ? ind.bulletsGe : ind.bulletsEn).map((b, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[15px] text-white/90"
                    >
                      <img
                        src={ASSETS.bulletSvg}
                        alt=""
                        className="mt-1 h-5 w-5 shrink-0"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="sp-btn-row mt-8">
                  <button
                    type="button"
                    onClick={onOpenQuickModal}
                    className="sp-btn-primary min-w-[190px]"
                  >
                    <span>✦</span>
                    <span>{TRANSLATIONS[locale].hero.primaryCta}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenQuizModal}
                    className="sp-btn-secondary-dark min-w-[190px]"
                  >
                    <span>🔐</span>
                    <span>{TRANSLATIONS[locale].hero.secondaryCta}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-sp-gray-bg py-14">
          <div className="sp-container">
            <h2 className="text-[24px] font-bold text-black">
              {isGe ? "სხვა ინდუსტრიები" : "Explore Other Industries"}
            </h2>
            <div className="sp-pill-group mt-6">
              {ALL_INDUSTRIES.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => goTo(`industries/${item.slug}`)}
                  className={`sp-pill ${
                    item.slug === slug ? "sp-pill-active" : ""
                  }`}
                >
                  {isGe ? item.titleGe : item.titleEn}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // 3. ყველა 12 ინდუსტრიის კატალოგი (industries)
  if (pageKey === "industries") {
    return (
      <div className="bg-sp-gray-bg pt-[145px] pb-16">
        <div className="sp-container">
          <button
            type="button"
            onClick={() => goTo("home")}
            className="mb-6 rounded-sp10 bg-[#14161f] px-4 py-2 text-xs font-semibold text-white hover:bg-sp-blue"
          >
            {backLabel}
          </button>
          <h1 className="text-[30px] font-bold text-black sm:text-[38px]">
            {isGe
              ? "SmartPlayer ყველა ინდუსტრიისთვის (12 სფერო)"
              : "SmartPlayer Across All Industries (12 Sectors)"}
          </h1>
          <p className="mt-3 max-w-3xl text-[17px] text-black/75">
            {isGe
              ? "აირჩიეთ თქვენი ბიზნეს-სფერო და გაეცანით სპეციალიზებულ Digital Signage სცენარებს."
              : "Select your industry to explore tailored Digital Signage workflows and ROI metrics."}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_INDUSTRIES.map((ind) => {
              const cardMediaUrl = industryMedia?.[ind.slug] || ind.image;
              const isVideo = isVideoUrl(cardMediaUrl);
              return (
                <div
                  key={ind.slug}
                  onClick={() => goTo(`industries/${ind.slug}`)}
                  className="sp-card-elevated group flex cursor-pointer flex-col justify-between overflow-hidden transition-all hover:-translate-y-1"
                >
                  <div>
                    <div className="relative h-[200px] w-full overflow-hidden bg-black">
                      {isVideo ? (
                        <video
                          src={cardMediaUrl}
                          poster={ind.image}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <img
                          src={cardMediaUrl}
                          alt={isGe ? ind.titleGe : ind.titleEn}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      )}
                      <span className="absolute right-3 top-3 rounded-md bg-sp-blue px-2.5 py-1 text-xs font-bold text-white">
                        {ind.kpiValue}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-[20px] font-bold text-black group-hover:text-sp-blue">
                        {isGe ? ind.titleGe : ind.titleEn}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-black/75">
                        {isGe ? ind.subtitleGe : ind.subtitleEn}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <span className="text-sm font-semibold text-sp-blue">
                      {isGe ? "დეტალურად ➞" : "Learn more ➞"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // 4. პარტნიორული პროგრამა (partners) + B2B განაცხადის ფორმა
  if (pageKey === "partners") {
    const p = COMPANY_PAGES.partners;
    const benefits = isGe ? p.benefitsGe : p.benefitsEn;
    return (
      <div className="bg-white">
        <section className="sp-hero-bg pt-[145px] pb-16">
          <div className="sp-container">
            <button
              type="button"
              onClick={() => goTo("home")}
              className="mb-6 rounded-sp10 border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-sp-blue"
            >
              {backLabel}
            </button>
            <div className="inline-block rounded-full border border-sp-blue bg-sp-blue/20 px-3.5 py-1 text-xs font-semibold text-sp-blue-light">
              {isGe ? p.badgeGe : p.badgeEn}
            </div>
            <h1 className="mt-4 text-[30px] font-bold text-white sm:text-[40px]">
              {isGe ? p.titleGe : p.titleEn}
              <span className="text-sp-blue">
                {isGe ? p.titleAccentGe : p.titleAccentEn}
              </span>
            </h1>
            <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-white/90">
              {isGe ? p.subtitleGe : p.subtitleEn}
            </p>
            <div className="mt-8">
              <a href="#partner-apply-form" className="sp-btn-primary">
                <span>✦</span>
                <span>
                  {isGe ? "პარტნიორობის განაცხადი" : "Apply for Partnership"}
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="bg-sp-gray-bg py-16">
          <div className="sp-container">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {benefits.map((b, idx) => (
                <div key={idx} className="sp-card-elevated p-8">
                  <div className="text-2xl font-bold text-sp-blue">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-3 text-[20px] font-bold text-black">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-black/75">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* პარტნიორობის რეესტრის პირდაპირი ფორმა */}
            <div
              id="partner-apply-form"
              className="sp-card-elevated mt-12 p-8 sm:p-10"
            >
              <h2 className="text-[24px] font-bold text-black sm:text-[28px]">
                {isGe
                  ? "შეავსეთ პარტნიორობის განაცხადი"
                  : "Submit Partnership Application"}
              </h2>
              <p className="mt-2 text-sm text-black/70">
                {isGe
                  ? "განაცხადი ფიქსირდება SmartPlayer.ge-ის პარტნიორთა რეესტრში და ეგზავნება B2B დეპარტამენტს."
                  : "Your application will be registered in SmartPlayer.ge Partner Portal."}
              </p>

              {pStatus === "sent" ? (
                <div className="mt-6 rounded-sp15 border border-sp-blue bg-sp-blue-light/40 p-6 text-center">
                  <div className="text-lg font-bold text-sp-blue">
                    {isGe
                      ? "✓ პარტნიორობის განაცხადი წარმატებით გაიგზავნა!"
                      : "✓ Partnership application submitted!"}
                  </div>
                  <p className="mt-1 text-sm text-black/75">
                    {isGe
                      ? "ჩვენი პარტნიორული ქსელის მენეჯერი მალე დაგიკავშირდებათ."
                      : "Our partner manager will contact you shortly."}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handlePartnerSubmit}
                  className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  <input
                    type="text"
                    required
                    value={pCompany}
                    onChange={(e) => setPCompany(e.target.value)}
                    placeholder={isGe ? "კომპანიის დასახელება *" : "Company Name *"}
                    className="h-[48px] rounded-sp10 border border-sp-blue/30 bg-white px-4 text-sm"
                  />
                  <input
                    type="text"
                    value={pTaxId}
                    onChange={(e) => setPTaxId(e.target.value)}
                    placeholder={isGe ? "საიდენტიფიკაციო კოდი (ს/კ)" : "Tax ID"}
                    className="h-[48px] rounded-sp10 border border-sp-blue/30 bg-white px-4 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={pContact}
                    onChange={(e) => setPContact(e.target.value)}
                    placeholder={isGe ? "საკონტაქტო პირი *" : "Contact Person *"}
                    className="h-[48px] rounded-sp10 border border-sp-blue/30 bg-white px-4 text-sm"
                  />
                  <select
                    value={pType}
                    onChange={(e) => setPType(e.target.value)}
                    className="h-[48px] rounded-sp10 border border-sp-blue/30 bg-white px-4 text-sm"
                  >
                    <option value="SYSTEM_INTEGRATOR">
                      {isGe ? "სისტემური ინტეგრატორი" : "System Integrator"}
                    </option>
                    <option value="AV_SUPPLIER">
                      {isGe ? "AV აღჭურვილობის მომწოდებელი" : "AV Equipment Supplier"}
                    </option>
                    <option value="AD_AGENCY">
                      {isGe ? "სარეკლამო სააგენტო" : "Advertising Agency"}
                    </option>
                    <option value="OTHER">{isGe ? "სხვა" : "Other"}</option>
                  </select>
                  <input
                    type="email"
                    required
                    value={pEmail}
                    onChange={(e) => setPEmail(e.target.value)}
                    placeholder={isGe ? "ელ-ფოსტა *" : "Email *"}
                    className="h-[48px] rounded-sp10 border border-sp-blue/30 bg-white px-4 text-sm"
                  />
                  <input
                    type="tel"
                    required
                    value={pPhone}
                    onChange={(e) => setPPhone(e.target.value)}
                    placeholder={isGe ? "ტელეფონი *" : "Phone *"}
                    className="h-[48px] rounded-sp10 border border-sp-blue/30 bg-white px-4 text-sm"
                  />
                  <input
                    type="text"
                    value={pWebsite}
                    onChange={(e) => setPWebsite(e.target.value)}
                    placeholder={isGe ? "ვებსაიტი (არასავალდებულო)" : "Website (optional)"}
                    className="h-[48px] rounded-sp10 border border-sp-blue/30 bg-white px-4 text-sm sm:col-span-2"
                  />
                  <textarea
                    rows={3}
                    value={pMessage}
                    onChange={(e) => setPMessage(e.target.value)}
                    placeholder={
                      isGe
                        ? "მოკლედ აღწერეთ თქვენი მიმდინარე პროექტები ან ინტერესი..."
                        : "Briefly describe your projects or partnership goals..."
                    }
                    className="rounded-sp10 border border-sp-blue/30 bg-white p-4 text-sm sm:col-span-2"
                  />
                  {pError && (
                    <p className="text-xs font-semibold text-red-600 sm:col-span-2">
                      ⚠️ {pError}
                    </p>
                  )}
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={pStatus === "sending"}
                      className="sp-btn-primary w-full sm:w-auto"
                    >
                      {pStatus === "sending"
                        ? isGe
                          ? "იგზავნება..."
                          : "Submitting..."
                        : isGe
                        ? "განაცხადის გაგზავნა"
                        : "Submit Application"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // 5. პროექტები (projects — მოწმდება showProjects)
  if (showProjects && pageKey === "projects") {
    return (
      <div className="bg-white pt-[135px]">
        <div className="sp-container">
          <button
            type="button"
            onClick={() => goTo("home")}
            className="rounded-sp10 bg-[#14161f] px-4 py-2 text-xs font-semibold text-white hover:bg-sp-blue"
          >
            {backLabel}
          </button>
        </div>
        <CaseStudiesSlider
          locale={locale}
          onOpenQuickModal={onOpenQuickModal}
        />
      </div>
    );
  }

  // 6. FAQ გვერდი (faq — დინამიკური CMS + საბაზისო ჩანაწერები)
  if (pageKey === "faq") {
    const f = COMPANY_PAGES.faq;
    const staticItems = isGe ? f.itemsGe : f.itemsEn;
    const dynamicItems =
      cmsFaqs && cmsFaqs.length > 0
        ? cmsFaqs
            .filter((item) => item.translations[0])
            .map((item) => ({
              q: item.translations[0].question,
              a: item.translations[0].answer,
            }))
        : [];
    const items = [...dynamicItems, ...staticItems];

    return (
      <div className="bg-sp-gray-bg pt-[145px] pb-20">
        <div className="sp-container">
          <button
            type="button"
            onClick={() => goTo("home")}
            className="mb-6 rounded-sp10 bg-[#14161f] px-4 py-2 text-xs font-semibold text-white hover:bg-sp-blue"
          >
            {backLabel}
          </button>
          <h1 className="text-[30px] font-bold text-black sm:text-[38px]">
            {isGe ? f.titleGe : f.titleEn}
            <span className="text-sp-blue">
              {isGe ? f.titleAccentGe : f.titleAccentEn}
            </span>
          </h1>

          <div className="mt-8 space-y-4">
            {items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="sp-card-elevated overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left text-[18px] font-bold text-black hover:text-sp-blue"
                  >
                    <span>{item.q}</span>
                    <span className="ml-4 text-2xl font-bold text-sp-blue">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-sp-blue-light px-6 py-5 text-[15px] leading-relaxed text-black/80">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // 7. სიახლეები (news — დინამიკური CMS + საბაზისო ჩანაწერები)
  if (pageKey === "news") {
    const n = COMPANY_PAGES.news;
    const staticPosts = isGe ? n.postsGe : n.postsEn;
    const dynamicPosts =
      cmsNews && cmsNews.length > 0
        ? cmsNews
            .filter((item) => item.translations[0])
            .map((item) => ({
              title: item.translations[0].title,
              excerpt: item.translations[0].excerpt || "",
              date: item.publishedAt ? item.publishedAt.slice(0, 10) : "2026",
              tag: isGe ? "სიახლე" : "News",
              image: item.coverKey || "/images/HeroSection1.jpg",
            }))
        : [];
    const posts = [...dynamicPosts, ...staticPosts];

    return (
      <div className="bg-sp-gray-bg pt-[145px] pb-20">
        <div className="sp-container">
          <button
            type="button"
            onClick={() => goTo("home")}
            className="mb-6 rounded-sp10 bg-[#14161f] px-4 py-2 text-xs font-semibold text-white hover:bg-sp-blue"
          >
            {backLabel}
          </button>
          <h1 className="text-[30px] font-bold text-black sm:text-[38px]">
            {isGe ? n.titleGe : n.titleEn}
            <span className="text-sp-blue">
              {isGe ? n.titleAccentGe : n.titleAccentEn}
            </span>
          </h1>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {posts.map((post, idx) => (
              <div
                key={idx}
                className="sp-card-elevated flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-[200px] w-full object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs font-semibold text-sp-blue">
                      <span>{post.tag}</span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="mt-2.5 text-[18px] font-bold text-black">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-black/75">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={onOpenQuickModal}
                    className="text-sm font-semibold text-sp-blue hover:underline"
                  >
                    {isGe
                      ? "კონსულტაციის მოთხოვნა ➞"
                      : "Request Consultation ➞"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 8. ჩვენ შესახებ (about)
  const a = COMPANY_PAGES.about;
  const pillars = isGe ? a.pillarsGe : a.pillarsEn;
  return (
    <div className="bg-white">
      <section className="sp-hero-bg pt-[145px] pb-16">
        <div className="sp-container">
          <button
            type="button"
            onClick={() => goTo("home")}
            className="mb-6 rounded-sp10 border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-sp-blue"
          >
            {backLabel}
          </button>
          <div className="inline-block rounded-full border border-sp-blue bg-sp-blue/20 px-3.5 py-1 text-xs font-semibold text-sp-blue-light">
            {isGe ? a.badgeGe : a.badgeEn}
          </div>
          <h1 className="mt-4 text-[30px] font-bold text-white sm:text-[40px]">
            {isGe ? a.titleGe : a.titleEn}
            <span className="text-sp-blue">
              {isGe ? a.titleAccentGe : a.titleAccentEn}
            </span>
          </h1>
          <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-white/90">
            {isGe ? a.subtitleGe : a.subtitleEn}
          </p>

          <div className="sp-btn-row mt-8">
            <div className="rounded-sp15 border border-white/15 bg-white/10 px-5 py-3 text-white">
              <div className="text-xs text-sp-blue-light">Email</div>
              <a
                href="mailto:info.smartplayer@gmail.com"
                className="text-base font-bold hover:text-sp-blue"
              >
                info.smartplayer@gmail.com
              </a>
            </div>
            <div className="rounded-sp15 border border-white/15 bg-white/10 px-5 py-3 text-white">
              <div className="text-xs text-sp-blue-light">
                {isGe ? "ლოკაცია" : "Location"}
              </div>
              <div className="text-base font-bold">
                {TRANSLATIONS[locale].footer.location}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sp-gray-bg py-16">
        <div className="sp-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {pillars.map((pil, idx) => (
              <div key={idx} className="sp-card-elevated p-7">
                <div className="text-2xl font-bold text-sp-blue">
                  0{idx + 1}
                </div>
                <h3 className="mt-3 text-[20px] font-bold text-black">
                  {pil.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-black/75">
                  {pil.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OsCompatibilitySection locale={locale} />
    </div>
  );
};
