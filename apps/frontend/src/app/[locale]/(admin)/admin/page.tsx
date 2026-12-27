"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  apiFetch,
  getApiBaseUrl,
  isVideoUrl,
  setStoredToken,
  uploadAdminMedia,
  type HeroSlideOverride,
} from "@/lib/api";
import { ASSETS } from "@/i18n/translations";
import { ALL_INDUSTRIES } from "@/data/innerPagesData";
import { BrandLogo } from "@/components/BrandLogo";

const SECTOR_VIDEO_SLOTS = [
  { key: "pharmacy", label: "აფთიაქი" },
  { key: "horeca", label: "კაფე-ბარი" },
  { key: "market", label: "მარკეტი" },
  { key: "transport", label: "ტრანსპორტი" },
  { key: "theater", label: "თეატრი" },
  { key: "museum", label: "მუზეუმი" },
  { key: "bank", label: "ბანკი" },
  { key: "hotel", label: "სასტუმრო" },
  { key: "sport", label: "სპორტი" },
  { key: "clinic", label: "კლინიკა" },
  { key: "retail", label: "რითეილი" },
  { key: "education", label: "განათლება" },
];

const LEAD_TYPE_LABELS: Record<string, string> = {
  UNIFIED_REGISTRATION_QUIZ: "რეგისტრაცია + 6-ბიჯიანი კითხვარი",
  CALLBACK: "უკუკავშირის მოთხოვნა",
  FOOTER_DEMO: "დემო / ბიზნესის აღწერა",
  CONSULTATION: "კონსულტაციის მოთხოვნა",
};

const QUIZ_FIELD_LABELS: Record<string, string> = {
  "0": "1. ეკრანების რაოდენობა",
  "1": "2. ობიექტების / ფილიალების რაოდენობა",
  "2": "3. ინდუსტრია / სფერო",
  "3": "4. სასურველი ფუნქციონალი",
  "4": "5. ინდივიდუალური დეველოპმენტი / ინტეგრაცია",
  "5": "6. დაკავშირების სასურველი მეთოდი",
  screens: "ეკრანების რაოდენობა",
  locations: "ობიექტების რაოდენობა",
  industry: "ინდუსტრია",
  features: "სასურველი ფუნქციონალი",
  integration: "ინტეგრაცია",
  contactMethod: "დაკავშირების მეთოდი",
  message: "შეტყობინება",
  comment: "კომენტარი",
};

const ALL_26_SLUGS = [
  "home",
  "products/cms",
  "products/corptv",
  "products/templates",
  "products/player",
  "solutions/walls",
  "solutions/touchscreens",
  "solutions/menuboards",
  "solutions/navigations",
  "industries",
  "industries/retail",
  "industries/banks",
  "industries/education",
  "industries/gasstations",
  "industries/sport",
  "industries/offices",
  "industries/medicine",
  "industries/transport",
  "industries/hotels",
  "industries/malls",
  "industries/horeca",
  "industries/culture",
  "partners",
  "projects",
  "faq",
  "news",
  "about",
];

interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: string;
}

interface LeadRow {
  id: string;
  type: string;
  status: string;
  locale: string;
  name: string;
  companyName?: string | null;
  email: string;
  phone: string;
  quizAnswers?: Record<string, string[]> | null;
  createdAt: string;
  notes: { id: string; comment: string; author: { fullName: string } }[];
}

interface PartnerRow {
  id: string;
  companyName: string;
  taxId?: string | null;
  contactPerson: string;
  email: string;
  phone: string;
  businessType: string;
  status: string;
  message?: string | null;
}

interface CompanyRow {
  id: string;
  name: string;
  taxId?: string | null;
  contactEmail?: string | null;
  licenses: { id: string; licenseCode: string; screenCount: number; status: string }[];
  invoices: {
    id: string;
    invoiceNumber: string;
    documentType: string;
    amount: string | number;
    currency: string;
    status: string;
  }[];
}

interface SupportTicketRow {
  id: string;
  ticketNumber: number;
  subject: string;
  priority: string;
  status: string;
  company: { name: string };
  messages: { id: string; body: string; sender: { fullName: string } }[];
}

export default function AdminDashboardPage() {
  const params = useParams<{ locale: string }>();
  const locale = params?.locale === "en" ? "en" : "ge";

  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [tab, setTab] = useState<
    "leads" | "partners" | "clients" | "tickets" | "cms" | "media"
  >("leads");

  // Login & Password Change
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [pwModalOpen, setPwModalOpen] = useState(false);
  const [curPw, setCurPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showPwFields, setShowPwFields] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSaving, setPwSaving] = useState(false);

  // Data
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [partners, setPartners] = useState<PartnerRow[]>([]);
  const [companies, setCompanies] = useState<CompanyRow[]>([]);
  const [tickets, setTickets] = useState<SupportTicketRow[]>([]);
  const [showProjects, setShowProjects] = useState(false);
  const [festiveSnow, setFestiveSnow] = useState(true);

  // Lead Note
  const [noteLeadId, setNoteLeadId] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");

  // New Company / License / Invoice
  const [cName, setCName] = useState("");
  const [cTax, setCTax] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [uEmail, setUEmail] = useState("");
  const [uName, setUName] = useState("");
  const [uPass, setUPass] = useState("SmartClient2026!");
  const [uCompId, setUCompId] = useState("");

  const [licCompId, setLicCompId] = useState("");
  const [licCode, setLicCode] = useState("");
  const [licPlan, setLicPlan] = useState("Enterprise Cloud");
  const [licScreens, setLicScreens] = useState(10);
  const [licOs, setLicOs] = useState("Samsung Tizen / LG webOS");
  const [licExp, setLicExp] = useState("2027-01-01");

  const [invCompId, setInvCompId] = useState("");
  const [invNum, setInvNum] = useState("");
  const [invType, setInvType] = useState("INVOICE");
  const [invAmount, setInvAmount] = useState(1500);
  const [invDesc, setInvDesc] = useState("");
  const [invDue, setInvDue] = useState("2026-12-31");

  // Ticket Reply
  const [replyTicketId, setReplyTicketId] = useState<string | null>(null);
  const [replyBody, setReplyBody] = useState("");

  // CMS Editor (26 Pages + News + FAQ)
  const [pageSlug, setPageSlug] = useState("products/cms");
  const [pageLocale, setPageLocale] = useState<"ge" | "en">("ge");
  const [pageTitle, setPageTitle] = useState("");
  const [pageSubtitle, setPageSubtitle] = useState("");
  const [pageBadge, setPageBadge] = useState("");
  const [pageHeroImage, setPageHeroImage] = useState("");
  const [pageSeoTitle, setPageSeoTitle] = useState("");
  const [pageSeoDesc, setPageSeoDesc] = useState("");
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  // Hero Slider & 12 Sector Videos
  const [heroSlides, setHeroSlides] = useState<HeroSlideOverride[]>(
    ASSETS.heroSlides
  );
  const [sectorVideos, setSectorVideos] = useState<Record<string, string>>({});
  const [industryMedia, setIndustryMedia] = useState<Record<string, string>>({});

  const [newsSlug, setNewsSlug] = useState("");
  const [newsTitleGe, setNewsTitleGe] = useState("");
  const [newsExcerptGe, setNewsExcerptGe] = useState("");
  const [newsTitleEn, setNewsTitleEn] = useState("");
  const [newsExcerptEn, setNewsExcerptEn] = useState("");

  const [faqQGe, setFaqQGe] = useState("");
  const [faqAGe, setFaqAGe] = useState("");
  const [faqQEn, setFaqQEn] = useState("");
  const [faqAEn, setFaqAEn] = useState("");

  // Media & Marketing Settings
  const [ga4Id, setGa4Id] = useState("");
  const [gtmId, setGtmId] = useState("");
  const [metaPixelId, setMetaPixelId] = useState("");
  const [crispWebsiteId, setCrispWebsiteId] = useState("");
  const [newsList, setNewsList] = useState<
    { id: string; slug: string; translations: { locale: string; title: string }[] }[]
  >([]);
  const [faqList, setFaqList] = useState<
    { id: string; translations: { locale: string; question: string }[] }[]
  >([]);
  const [mediaAssets, setMediaAssets] = useState<
    { id: string; fileName: string; fileKey: string; publicUrl?: string | null; category: string }[]
  >([]);

  const downloadExport = async (format: "xlsx" | "csv") => {
    const res = await fetch(
      `${getApiBaseUrl()}/leads/admin/export?format=${format}`,
      {
        credentials: "include",
      }
    );
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `smartplayer-leads-${Date.now()}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const refreshAll = async () => {
    setLoading(true);
    try {
      const me = await apiFetch<{ ok: boolean; data: AdminUser }>("/auth/me");
      setAdmin(me.data);

      const [leadsRes, partnersRes, compRes, tickRes, setRes, newsRes, faqRes, mediaRes] =
        await Promise.allSettled([
          apiFetch<{ ok: boolean; data: LeadRow[] }>("/leads/admin"),
          apiFetch<{ ok: boolean; data: PartnerRow[] }>("/partners/admin"),
          apiFetch<{ ok: boolean; data: CompanyRow[] }>("/portal/admin/companies"),
          apiFetch<{ ok: boolean; data: SupportTicketRow[] }>("/portal/admin/tickets"),
          apiFetch<{
            ok: boolean;
            data: {
              show_projects?: boolean;
              festive_snow?: boolean;
              hero_slides?: HeroSlideOverride[];
              sector_videos?: Record<string, string>;
              industry_media?: Record<string, string>;
              marketing_widgets?: {
                ga4Id?: string;
                gtmId?: string;
                metaPixelId?: string;
                crispWebsiteId?: string;
              };
            };
          }>("/cms/settings"),
          apiFetch<{
            ok: boolean;
            data: { id: string; slug: string; translations: { locale: string; title: string }[] }[];
          }>("/cms/admin/news"),
          apiFetch<{
            ok: boolean;
            data: { id: string; translations: { locale: string; question: string }[] }[];
          }>("/cms/faq?locale=ge"),
          apiFetch<{
            ok: boolean;
            data: { id: string; fileName: string; fileKey: string; publicUrl?: string | null; category: string }[];
          }>("/media/public"),
        ]);

      if (leadsRes.status === "fulfilled") setLeads(leadsRes.value.data);
      if (partnersRes.status === "fulfilled") setPartners(partnersRes.value.data);
      if (compRes.status === "fulfilled") setCompanies(compRes.value.data);
      if (tickRes.status === "fulfilled") setTickets(tickRes.value.data);
      if (newsRes.status === "fulfilled") setNewsList(newsRes.value.data);
      if (faqRes.status === "fulfilled") setFaqList(faqRes.value.data);
      if (mediaRes.status === "fulfilled") setMediaAssets(mediaRes.value.data);
      if (setRes.status === "fulfilled") {
        setShowProjects(Boolean(setRes.value.data?.show_projects));
        setFestiveSnow(Boolean(setRes.value.data?.festive_snow ?? true));
        if (
          Array.isArray(setRes.value.data?.hero_slides) &&
          setRes.value.data.hero_slides.length > 0
        ) {
          setHeroSlides(setRes.value.data.hero_slides);
        }
        if (
          setRes.value.data?.sector_videos &&
          typeof setRes.value.data.sector_videos === "object"
        ) {
          setSectorVideos(setRes.value.data.sector_videos);
        }
        if (
          setRes.value.data?.industry_media &&
          typeof setRes.value.data.industry_media === "object"
        ) {
          setIndustryMedia(setRes.value.data.industry_media);
        }
        const mw = setRes.value.data?.marketing_widgets;
        if (mw) {
          setGa4Id(mw.ga4Id || "");
          setGtmId(mw.gtmId || "");
          setMetaPixelId(mw.metaPixelId || "");
          setCrispWebsiteId(mw.crispWebsiteId || "");
        }
      }
    } catch {
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshAll();
  }, []);

  useEffect(() => {
    if (!admin) return;
    apiFetch<{
      ok: boolean;
      data: {
        heroImageKey?: string | null;
        translation?: {
          title?: string;
          subtitle?: string;
          badge?: string;
          seoTitle?: string;
          seoDescription?: string;
        } | null;
      };
    }>(`/cms/pages/${pageSlug}?locale=${pageLocale}`)
      .then((res) => {
        const tr = res.data?.translation;
        setPageHeroImage(res.data?.heroImageKey || "");
        setPageTitle(tr?.title || "");
        setPageSubtitle(tr?.subtitle || "");
        setPageBadge(tr?.badge || "");
        setPageSeoTitle(tr?.seoTitle || "");
        setPageSeoDesc(tr?.seoDescription || "");
      })
      .catch(() => {
        setPageHeroImage("");
        setPageTitle("");
        setPageSubtitle("");
        setPageBadge("");
        setPageSeoTitle("");
        setPageSeoDesc("");
      });
  }, [admin, pageSlug, pageLocale]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    try {
      await apiFetch<{
        ok: boolean;
        data: { user: AdminUser };
      }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setStoredToken(null);
      await refreshAll();
    } catch (err) {
      setLoginError(
        err instanceof Error ? err.message : "ავტორიზაციის შეცდომა."
      );
    }
  };

  const handleLogout = async () => {
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } catch {
      // ignore
    }
    setStoredToken(null);
    setAdmin(null);
  };

  const toggleShowProjects = async () => {
    const nextVal = !showProjects;
    await apiFetch("/cms/admin/settings", {
      method: "PUT",
      body: JSON.stringify({
        key: "show_projects",
        value: nextVal,
        description: "პროექტების სექციისა და გვერდის ჩვენება",
      }),
    });
    setShowProjects(nextVal);
    notify(
      nextVal
        ? "პროექტების სექცია ჩაირთო საიტზე!"
        : "პროექტების სექცია დაიმალა საიტზე!"
    );
  };

  const toggleFestiveSnow = async () => {
    const nextVal = !festiveSnow;
    await apiFetch("/cms/admin/settings", {
      method: "PUT",
      body: JSON.stringify({
        key: "festive_snow",
        value: nextVal,
        description: "საახალწლო თოვლის ფიფქების ანიმაცია საიტზე",
      }),
    });
    setFestiveSnow(nextVal);
    notify(
      nextVal
        ? "❄️ საახალწლო თოვლის ფიფქები ჩაირთო საიტზე!"
        : "საახალწლო თოვლის ფიფქები გამოირთო საიტზე!"
    );
  };

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingKey("library");
    try {
      const category = file.type.startsWith("video/")
        ? "SECTOR_VIDEO"
        : "PAGE_IMAGE";
      const asset = await uploadAdminMedia(file, category);
      notify(`ფაილი აიტვირთა S3 საცავში: ${asset.fileName}`);
    } catch (err) {
      notify(err instanceof Error ? err.message : "ატვირთვის შეცდომა");
    } finally {
      setUploadingKey(null);
      e.target.value = "";
    }
  };

  const handleUploadPageHero = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingKey("page-hero");
    try {
      const category = file.type.startsWith("video/")
        ? "SECTOR_VIDEO"
        : "PAGE_IMAGE";
      const asset = await uploadAdminMedia(file, category);
      if (asset.publicUrl) {
        setPageHeroImage(asset.publicUrl);
      }
      notify("მედია აიტვირთა — დააჭირეთ „გვერდის ცვლილებების შენახვა“!");
    } catch (err) {
      notify(err instanceof Error ? err.message : "მედიის ატვირთვის შეცდომა");
    } finally {
      setUploadingKey(null);
      e.target.value = "";
    }
  };

  const handleUploadSlideImage = async (
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingKey(`slide-${idx}`);
    try {
      const asset = await uploadAdminMedia(file, "HERO_SLIDE");
      if (asset.publicUrl) {
        setHeroSlides((prev) =>
          prev.map((s, i) =>
            i === idx ? { ...s, image: asset.publicUrl as string } : s
          )
        );
      }
      notify("სლაიდის სურათი აიტვირთა — დააჭირეთ „სლაიდერის შენახვა“!");
    } catch (err) {
      notify(err instanceof Error ? err.message : "სურათის ატვირთვის შეცდომა");
    } finally {
      setUploadingKey(null);
      e.target.value = "";
    }
  };

  const handleSaveHeroSlides = async () => {
    await apiFetch("/cms/admin/settings", {
      method: "PUT",
      body: JSON.stringify({
        key: "hero_slides",
        value: heroSlides,
        description: "მთავარი გვერდის ჰერო სლაიდერის სურათები",
      }),
    });
    notify("მთავარი გვერდის ჰერო სლაიდერი შენახულია!");
  };

  const handleUploadSectorVideo = async (
    sectorKey: string,
    sectorLabel: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingKey(`sector-${sectorKey}`);
    try {
      const asset = await uploadAdminMedia(file, "SECTOR_VIDEO", sectorKey);
      if (asset.publicUrl) {
        const nextMap = { ...sectorVideos, [sectorKey]: asset.publicUrl };
        setSectorVideos(nextMap);
        await apiFetch("/cms/admin/settings", {
          method: "PUT",
          body: JSON.stringify({
            key: "sector_videos",
            value: nextMap,
            description: "12 სექტორის ვიდეო-ბმულები (S3)",
          }),
        });
        notify(`„${sectorLabel}“ სექტორის ვიდეო განახლდა საიტზე!`);
        await refreshAll();
      }
    } catch (err) {
      notify(err instanceof Error ? err.message : "ვიდეოს ატვირთვის შეცდომა");
    } finally {
      setUploadingKey(null);
      e.target.value = "";
    }
  };

  const handleResetSectorVideo = async (
    sectorKey: string,
    sectorLabel: string
  ) => {
    const nextMap = { ...sectorVideos };
    delete nextMap[sectorKey];
    setSectorVideos(nextMap);
    await apiFetch("/cms/admin/settings", {
      method: "PUT",
      body: JSON.stringify({
        key: "sector_videos",
        value: nextMap,
        description: "12 სექტორის ვიდეო-ბმულები (S3)",
      }),
    });
    notify(`„${sectorLabel}“ დაბრუნდა სტანდარტულ ვიდეოზე.`);
  };

  const handleUploadIndustryMedia = async (
    slug: string,
    title: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingKey(`industry-${slug}`);
    try {
      const category = file.type.startsWith("video/")
        ? "SECTOR_VIDEO"
        : "PAGE_IMAGE";
      const asset = await uploadAdminMedia(file, category, `industry_${slug}`);
      if (asset.publicUrl) {
        const nextMap = { ...industryMedia, [slug]: asset.publicUrl };
        setIndustryMedia(nextMap);
        await apiFetch("/cms/admin/settings", {
          method: "PUT",
          body: JSON.stringify({
            key: "industry_media",
            value: nextMap,
            description: "12 ინდუსტრიის ვიდეო/ფოტო მედია (/industries და შიდა გვერდები)",
          }),
        });
        notify(
          `„${title}“ განახლდა! გამოჩნდება /industries კატალოგშიც და /industries/${slug} გვერდზეც.`
        );
        await refreshAll();
      }
    } catch (err) {
      notify(err instanceof Error ? err.message : "ატვირთვის შეცდომა");
    } finally {
      setUploadingKey(null);
      e.target.value = "";
    }
  };

  const handleResetIndustryMedia = async (slug: string, title: string) => {
    const nextMap = { ...industryMedia };
    delete nextMap[slug];
    setIndustryMedia(nextMap);
    await apiFetch("/cms/admin/settings", {
      method: "PUT",
      body: JSON.stringify({
        key: "industry_media",
        value: nextMap,
        description: "12 ინდუსტრიის ვიდეო/ფოტო მედია (/industries და შიდა გვერდები)",
      }),
    });
    notify(`„${title}“ დაბრუნდა სტანდარტულ ფოტოზე.`);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#14161f] text-white">
        <div className="text-sm font-bold text-sp-blue">
          იტვირთება SmartPlayer.ge ადმინ-პანელი...
        </div>
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#14161f] p-4">
        <div className="w-full max-w-md rounded-sp20 bg-white p-8 shadow-2xl">
          <span className="rounded-full bg-sp-blue-light px-3 py-1 text-xs font-bold text-sp-blue">
            SmartPlayer.ge • Admin CMS & CRM
          </span>
          <h1 className="mt-3 text-2xl font-bold text-black">
            ადმინ-პანელში შესვლა
          </h1>
          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ადმინის ელ-ფოსტა (admin@smartplayer.ge)"
              className="h-[48px] w-full rounded-sp10 border border-slate-300 px-4 text-sm"
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="პაროლი"
              className="h-[48px] w-full rounded-sp10 border border-slate-300 px-4 text-sm"
            />
            {loginError && (
              <p className="text-xs font-semibold text-red-600">
                ⚠️ {loginError}
              </p>
            )}
            <button type="submit" className="sp-btn-primary w-full">
              სისტემაში შესვლა
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f6f9]">
      {/* Header */}
      <header className="bg-[#14161f] px-6 py-4 text-white shadow">
        <div className="sp-container flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href={`/${locale}`}>
              <BrandLogo size="header" />
            </Link>
            <span className="rounded bg-sp-blue px-2.5 py-0.5 text-xs font-bold">
              {admin.role} • {admin.fullName}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => downloadExport("xlsx")}
              className="rounded-lg bg-emerald-600 px-3.5 py-2 font-bold text-white hover:bg-emerald-500"
            >
              📥 Excel (.xlsx) ექსპორტი
            </button>
            <button
              type="button"
              onClick={() => downloadExport("csv")}
              className="rounded-lg border border-white/20 px-3.5 py-2 font-bold text-white hover:bg-white/10"
            >
              📥 CSV
            </button>
            <button
              type="button"
              onClick={() => {
                setPwError(null);
                setCurPw("");
                setNewPw("");
                setConfirmPw("");
                setPwModalOpen(true);
              }}
              className="rounded-lg border border-sp-blue/60 bg-sp-blue/20 px-3.5 py-2 font-bold text-white hover:bg-sp-blue"
            >
              🔑 პაროლის შეცვლა
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-red-400/50 px-3 py-2 text-red-300 hover:bg-red-500/20"
            >
              გამოსვლა
            </button>
          </div>
        </div>
      </header>

      {pwModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setPwModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-sp20 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-black">
                🔑 ადმინის პაროლის შეცვლა
              </h3>
              <button
                type="button"
                onClick={() => setPwModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-black hover:bg-sp-blue hover:text-white"
              >
                ✕
              </button>
            </div>
            <p className="mt-1 text-xs text-black/65">
              ანგარიში: <strong>{admin.email}</strong> (ახალი პაროლი მინიმუმ 8 სიმბოლო)
            </p>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setPwError(null);
                if (newPw.length < 8) {
                  setPwError("ახალი პაროლი უნდა შეიცავდეს მინიმუმ 8 სიმბოლოს.");
                  return;
                }
                if (newPw !== confirmPw) {
                  setPwError("ახალი პაროლები ერთმანეთს არ ემთხვევა.");
                  return;
                }
                setPwSaving(true);
                try {
                  await apiFetch("/auth/change-password", {
                    method: "POST",
                    body: JSON.stringify({
                      currentPassword: curPw,
                      newPassword: newPw,
                    }),
                  });
                  setPwModalOpen(false);
                  setCurPw("");
                  setNewPw("");
                  setConfirmPw("");
                  notify("პაროლი წარმატებით შეიცვალა!");
                } catch (err) {
                  setPwError(
                    err instanceof Error
                      ? err.message
                      : "პაროლის შეცვლა ვერ მოხერხდა."
                  );
                } finally {
                  setPwSaving(false);
                }
              }}
              className="mt-4 space-y-3"
            >
              <input
                type={showPwFields ? "text" : "password"}
                required
                value={curPw}
                onChange={(e) => setCurPw(e.target.value)}
                placeholder="მიმდინარე პაროლი *"
                className="h-[44px] w-full rounded-lg border border-slate-300 px-3.5 text-sm"
              />
              <input
                type={showPwFields ? "text" : "password"}
                required
                minLength={8}
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                placeholder="ახალი პაროლი (მინ. 8 სიმბოლო) *"
                className="h-[44px] w-full rounded-lg border border-slate-300 px-3.5 text-sm"
              />
              <input
                type={showPwFields ? "text" : "password"}
                required
                minLength={8}
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
                placeholder="გაიმეორეთ ახალი პაროლი *"
                className="h-[44px] w-full rounded-lg border border-slate-300 px-3.5 text-sm"
              />

              <label className="flex cursor-pointer items-center gap-2 text-xs text-black/70">
                <input
                  type="checkbox"
                  checked={showPwFields}
                  onChange={(e) => setShowPwFields(e.target.checked)}
                />
                <span>პაროლების ჩვენება</span>
              </label>

              {pwError && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600">
                  ⚠️ {pwError}
                </p>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPwModalOpen(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-bold text-black/75 hover:bg-slate-100"
                >
                  გაუქმება
                </button>
                <button
                  type="submit"
                  disabled={pwSaving}
                  className="rounded-lg bg-sp-blue px-5 py-2.5 text-xs font-bold text-white hover:bg-black disabled:opacity-50"
                >
                  {pwSaving ? "ინახება..." : "პაროლის შენახვა"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed right-6 top-20 z-50 rounded-xl bg-sp-blue px-5 py-3 text-sm font-bold text-white shadow-xl">
          ✓ {toast}
        </div>
      )}

      <div className="sp-container py-8 space-y-6">
        {/* Module Navigation */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("leads")}
            className={`sp-pill ${tab === "leads" ? "sp-pill-active" : ""}`}
          >
            📩 B2B ლიდები ({leads.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("partners")}
            className={`sp-pill ${tab === "partners" ? "sp-pill-active" : ""}`}
          >
            🤝 პარტნიორები ({partners.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("clients")}
            className={`sp-pill ${tab === "clients" ? "sp-pill-active" : ""}`}
          >
            🏢 კლიენტები, ლიცენზიები & ინვოისები ({companies.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("tickets")}
            className={`sp-pill ${tab === "tickets" ? "sp-pill-active" : ""}`}
          >
            🛠️ თიქეთები ({tickets.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("cms")}
            className={`sp-pill ${tab === "cms" ? "sp-pill-active" : ""}`}
          >
            📝 26 გვერდის CMS, სიახლეები & FAQ
          </button>
          <button
            type="button"
            onClick={() => setTab("media")}
            className={`sp-pill ${tab === "media" ? "sp-pill-active" : ""}`}
          >
            🎬 მედია (S3) & მარკეტინგი
          </button>
        </div>

        {/* 1. B2B Leads */}
        {tab === "leads" && (
          <div className="space-y-4">
            {leads.map((lead) => (
              <div key={lead.id} className="sp-card-elevated p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sp-blue-light px-2.5 py-0.5 text-xs font-bold text-sp-blue">
                      <span>{LEAD_TYPE_LABELS[lead.type] || lead.type}</span>
                      <span className="opacity-50">•</span>
                      <span>{lead.createdAt.slice(0, 16).replace("T", " ")}</span>
                    </span>
                    <h3 className="text-lg font-bold">
                      {lead.name} — {lead.companyName || "ინდივიდუალური"}
                    </h3>
                    <p className="text-sm text-black/70">
                      📧 {lead.email} • 📞 {lead.phone}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={lead.status}
                      onChange={async (e) => {
                        await apiFetch(`/leads/admin/${lead.id}/status`, {
                          method: "PATCH",
                          body: JSON.stringify({ status: e.target.value }),
                        });
                        await refreshAll();
                      }}
                      className="h-[38px] rounded-lg border border-sp-blue/40 px-3 text-xs font-bold"
                    >
                      <option value="NEW">ახალი (NEW)</option>
                      <option value="CONTACTED">დაკავშირებული</option>
                      <option value="DEMO_SCHEDULED">დემო ჩანიშნულია</option>
                      <option value="PROPOSAL_SENT">შეთავაზება გაგზავნილია</option>
                      <option value="WON">გაფორმდა (WON)</option>
                      <option value="ARCHIVED">არქივი</option>
                    </select>

                    <button
                      type="button"
                      onClick={async () => {
                        await apiFetch(`/leads/admin/${lead.id}/convert`, {
                          method: "POST",
                          body: JSON.stringify({}),
                        });
                        notify("ლიდი წარმატებით გარდაიქმნა B2B კლიენტ კომპანიად!");
                        await refreshAll();
                      }}
                      className="rounded-lg bg-sp-blue px-3.5 py-2 text-xs font-bold text-white hover:bg-black"
                    >
                      ⚡ კლიენტად ქცევა
                    </button>
                  </div>
                </div>

                {lead.quizAnswers && Object.keys(lead.quizAnswers).length > 0 && (
                  <div className="mt-4 rounded-xl border border-sp-blue/20 bg-[#f4f9ff] p-4">
                    <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-sp-blue">
                      კითხვარისა და პროექტის დეტალები
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {Object.entries(lead.quizAnswers).map(([fieldKey, rawVal]) => {
                        const values = Array.isArray(rawVal)
                          ? rawVal
                          : rawVal !== null && rawVal !== undefined
                          ? [String(rawVal)]
                          : [];
                        if (values.length === 0) return null;
                        return (
                          <div
                            key={fieldKey}
                            className="rounded-lg border border-sp-blue/15 bg-white p-3 shadow-sm"
                          >
                            <div className="text-[11px] font-semibold text-black/55">
                              {QUIZ_FIELD_LABELS[fieldKey] || fieldKey}
                            </div>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {values.map((val, i) => (
                                <span
                                  key={i}
                                  className="inline-block rounded-md bg-sp-blue-light px-2.5 py-1 text-xs font-bold text-sp-blue"
                                >
                                  {val}
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-3 space-y-1.5">
                  {lead.notes.map((n) => (
                    <div key={n.id} className="rounded bg-slate-100 px-3 py-1.5 text-xs">
                      <strong>{n.author.fullName}:</strong> {n.comment}
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={noteLeadId === lead.id ? noteText : ""}
                    onFocus={() => setNoteLeadId(lead.id)}
                    onChange={(e) => {
                      setNoteLeadId(lead.id);
                      setNoteText(e.target.value);
                    }}
                    placeholder="მენეჯერის კომენტარის დამატება..."
                    className="h-[38px] flex-1 rounded-lg border border-slate-300 px-3 text-xs"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (!noteText.trim()) return;
                      await apiFetch(`/leads/admin/${lead.id}/notes`, {
                        method: "POST",
                        body: JSON.stringify({ comment: noteText }),
                      });
                      setNoteText("");
                      await refreshAll();
                    }}
                    className="rounded-lg bg-[#14161f] px-4 text-xs font-bold text-white"
                  >
                    შენახვა
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. Partners */}
        {tab === "partners" && (
          <div className="space-y-4">
            {partners.map((p) => (
              <div
                key={p.id}
                className="sp-card-elevated flex flex-wrap items-center justify-between gap-4 p-6"
              >
                <div>
                  <span className="text-xs font-bold text-sp-blue">
                    {p.businessType} • ს/კ: {p.taxId || "—"}
                  </span>
                  <h3 className="text-lg font-bold">{p.companyName}</h3>
                  <p className="text-sm text-black/70">
                    {p.contactPerson} • {p.email} • {p.phone}
                  </p>
                  {p.message && (
                    <p className="mt-1 text-xs text-black/65">{p.message}</p>
                  )}
                </div>
                <select
                  value={p.status}
                  onChange={async (e) => {
                    await apiFetch(`/partners/admin/${p.id}`, {
                      method: "PATCH",
                      body: JSON.stringify({ status: e.target.value }),
                    });
                    await refreshAll();
                  }}
                  className="h-[38px] rounded-lg border border-sp-blue/40 px-3 text-xs font-bold"
                >
                  <option value="PENDING">მოლოდინში</option>
                  <option value="IN_REVIEW">განხილვაში</option>
                  <option value="APPROVED">დადასტურებული</option>
                  <option value="REJECTED">უარყოფილი</option>
                </select>
              </div>
            ))}
          </div>
        )}

        {/* 3. Clients, Licenses & Invoices */}
        {tab === "clients" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Create Company */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await apiFetch("/portal/admin/companies", {
                    method: "POST",
                    body: JSON.stringify({
                      name: cName,
                      taxId: cTax,
                      contactEmail: cEmail,
                    }),
                  });
                  setCName("");
                  setCTax("");
                  setCEmail("");
                  notify("კომპანია შეიქმნა!");
                  await refreshAll();
                }}
                className="sp-card-elevated space-y-3 p-6"
              >
                <h3 className="font-bold">1. ახალი კლიენტი კომპანია</h3>
                <input
                  required
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                  placeholder="კომპანიის სახელი *"
                  className="h-[40px] w-full rounded-lg border px-3 text-xs"
                />
                <input
                  value={cTax}
                  onChange={(e) => setCTax(e.target.value)}
                  placeholder="საიდენტიფიკაციო კოდი (ს/კ)"
                  className="h-[40px] w-full rounded-lg border px-3 text-xs"
                />
                <input
                  value={cEmail}
                  onChange={(e) => setCEmail(e.target.value)}
                  placeholder="საკონტაქტო მეილი"
                  className="h-[40px] w-full rounded-lg border px-3 text-xs"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-sp-blue py-2.5 text-xs font-bold text-white"
                >
                  კომპანიის დამატება
                </button>
              </form>

              {/* Invite Client User */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await apiFetch("/auth/admin/users", {
                    method: "POST",
                    body: JSON.stringify({
                      email: uEmail,
                      password: uPass,
                      fullName: uName,
                      role: "CLIENT_OWNER",
                      companyId: uCompId,
                    }),
                  });
                  setUEmail("");
                  setUName("");
                  notify("კლიენტის ანგარიში შეიქმნა და გაიგზავნა მოწვევა!");
                  await refreshAll();
                }}
                className="sp-card-elevated space-y-3 p-6"
              >
                <h3 className="font-bold">2. კლიენტის კაბინეტის მომხმარებელი</h3>
                <select
                  required
                  value={uCompId}
                  onChange={(e) => setUCompId(e.target.value)}
                  className="h-[40px] w-full rounded-lg border px-3 text-xs"
                >
                  <option value="">აირჩიეთ კომპანია *</option>
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  required
                  value={uName}
                  onChange={(e) => setUName(e.target.value)}
                  placeholder="სრული სახელი *"
                  className="h-[40px] w-full rounded-lg border px-3 text-xs"
                />
                <input
                  required
                  type="email"
                  value={uEmail}
                  onChange={(e) => setUEmail(e.target.value)}
                  placeholder="ელ-ფოსტა *"
                  className="h-[40px] w-full rounded-lg border px-3 text-xs"
                />
                <input
                  required
                  value={uPass}
                  onChange={(e) => setUPass(e.target.value)}
                  placeholder="დროებითი პაროლი *"
                  className="h-[40px] w-full rounded-lg border px-3 text-xs"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-sp-blue py-2.5 text-xs font-bold text-white"
                >
                  ანგარიშის გახსნა
                </button>
              </form>

              {/* Issue License & Invoice */}
              <div className="sp-card-elevated space-y-4 p-6">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await apiFetch("/portal/admin/licenses", {
                      method: "POST",
                      body: JSON.stringify({
                        companyId: licCompId,
                        licenseCode: licCode,
                        planName: licPlan,
                        screenCount: Number(licScreens),
                        osPlatform: licOs,
                        startsAt: new Date().toISOString(),
                        expiresAt: new Date(licExp).toISOString(),
                      }),
                    });
                    setLicCode("");
                    notify("ლიცენზია დაემატა!");
                    await refreshAll();
                  }}
                  className="space-y-2"
                >
                  <h3 className="font-bold">3. ლიცენზიის გაცემა</h3>
                  <select
                    required
                    value={licCompId}
                    onChange={(e) => setLicCompId(e.target.value)}
                    className="h-[36px] w-full rounded border px-2 text-xs"
                  >
                    <option value="">კომპანია *</option>
                    {companies.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      value={licCode}
                      onChange={(e) => setLicCode(e.target.value)}
                      placeholder="კოდი (SP-2026-X)"
                      className="h-[36px] rounded border px-2 text-xs"
                    />
                    <input
                      type="number"
                      min={1}
                      value={licScreens}
                      onChange={(e) => setLicScreens(Number(e.target.value))}
                      placeholder="ეკრანები"
                      className="h-[36px] rounded border px-2 text-xs"
                    />
                  </div>
                  <input
                    type="date"
                    value={licExp}
                    onChange={(e) => setLicExp(e.target.value)}
                    className="h-[36px] w-full rounded border px-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full rounded bg-[#14161f] py-2 text-xs font-bold text-white"
                  >
                    + ლიცენზიის შენახვა
                  </button>
                </form>

                <button
                  type="button"
                  onClick={async () => {
                    const res = await apiFetch<{
                      ok: boolean;
                      data: { sentCount: number };
                    }>("/portal/admin/licenses/send-reminders", {
                      method: "POST",
                    });
                    notify(
                      `გაიგზავნა ვადის გასვლის შეხსენება: ${res.data.sentCount}`
                    );
                  }}
                  className="w-full rounded border border-sp-blue py-1.5 text-xs font-bold text-sp-blue"
                >
                  🔔 ვადის შეხსენებების გაგზავნა (30/14/3 დღე)
                </button>
              </div>
            </div>

            {/* Issue Invoice / Contract */}
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await apiFetch("/portal/admin/invoices", {
                  method: "POST",
                  body: JSON.stringify({
                    companyId: invCompId,
                    invoiceNumber: invNum,
                    documentType: invType,
                    amount: Number(invAmount),
                    currency: "GEL",
                    description: invDesc,
                    dueAt: new Date(invDue).toISOString(),
                  }),
                });
                setInvNum("");
                setInvDesc("");
                notify("ფინანსური დოკუმენტი გამოიწერა კლიენტის კაბინეტში!");
                await refreshAll();
              }}
              className="sp-card-elevated grid grid-cols-1 gap-3 p-6 sm:grid-cols-6"
            >
              <select
                required
                value={invCompId}
                onChange={(e) => setInvCompId(e.target.value)}
                className="h-[40px] rounded border px-3 text-xs"
              >
                <option value="">კომპანია *</option>
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <select
                value={invType}
                onChange={(e) => setInvType(e.target.value)}
                className="h-[40px] rounded border px-3 text-xs"
              >
                <option value="INVOICE">ინვოისი</option>
                <option value="CONTRACT">ხელშეკრულება</option>
                <option value="ACT">მიღება-ჩაბარების აქტი</option>
              </select>
              <input
                required
                value={invNum}
                onChange={(e) => setInvNum(e.target.value)}
                placeholder="ნომერი (INV-2026-02)"
                className="h-[40px] rounded border px-3 text-xs"
              />
              <input
                required
                type="number"
                value={invAmount}
                onChange={(e) => setInvAmount(Number(e.target.value))}
                placeholder="თანხა (GEL)"
                className="h-[40px] rounded border px-3 text-xs"
              />
              <input
                value={invDesc}
                onChange={(e) => setInvDesc(e.target.value)}
                placeholder="დანიშნულება"
                className="h-[40px] rounded border px-3 text-xs"
              />
              <button
                type="submit"
                className="h-[40px] rounded bg-sp-blue text-xs font-bold text-white"
              >
                + დოკუმენტის გამოწერა
              </button>
            </form>

            {/* Companies List */}
            <div className="space-y-4">
              {companies.map((comp) => (
                <div key={comp.id} className="sp-card-elevated p-6">
                  <h3 className="text-lg font-bold">
                    {comp.name}{" "}
                    <span className="text-xs font-normal text-black/60">
                      (ს/კ: {comp.taxId || "—"})
                    </span>
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    {comp.invoices.map((inv) => (
                      <div
                        key={inv.id}
                        className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5"
                      >
                        <span className="font-bold">{inv.invoiceNumber}</span>
                        <span>
                          {Number(inv.amount).toFixed(2)} {inv.currency}
                        </span>
                        <select
                          value={inv.status}
                          onChange={async (e) => {
                            await apiFetch(
                              `/portal/admin/invoices/${inv.id}/status`,
                              {
                                method: "PATCH",
                                body: JSON.stringify({ status: e.target.value }),
                              }
                            );
                            await refreshAll();
                          }}
                          className="rounded border px-1.5 py-0.5 text-[11px] font-bold"
                        >
                          <option value="ISSUED">გამოწერილი</option>
                          <option value="PAID">გადახდილი (PAID)</option>
                          <option value="OVERDUE">ვადაგადაცილებული</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Support Tickets */}
        {tab === "tickets" && (
          <div className="space-y-4">
            {tickets.map((tk) => (
              <div key={tk.id} className="sp-card-elevated p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold text-sp-blue">
                      #{tk.ticketNumber} • {tk.company.name} • {tk.priority}
                    </span>
                    <h3 className="text-base font-bold">{tk.subject}</h3>
                  </div>
                  <select
                    value={tk.status}
                    onChange={async (e) => {
                      await apiFetch(`/portal/admin/tickets/${tk.id}/status`, {
                        method: "PATCH",
                        body: JSON.stringify({ status: e.target.value }),
                      });
                      await refreshAll();
                    }}
                    className="h-[36px] rounded-lg border px-3 text-xs font-bold"
                  >
                    <option value="OPEN">OPEN</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="WAITING_ON_CLIENT">WAITING_ON_CLIENT</option>
                    <option value="RESOLVED">RESOLVED</option>
                    <option value="CLOSED">CLOSED</option>
                  </select>
                </div>

                <div className="mt-3 space-y-2">
                  {tk.messages.map((m) => (
                    <div key={m.id} className="rounded bg-slate-50 p-2.5 text-xs">
                      <strong>{m.sender.fullName}:</strong> {m.body}
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex gap-2">
                  <input
                    value={replyTicketId === tk.id ? replyBody : ""}
                    onFocus={() => setReplyTicketId(tk.id)}
                    onChange={(e) => {
                      setReplyTicketId(tk.id);
                      setReplyBody(e.target.value);
                    }}
                    placeholder="საპორტის პასუხი კლიენტს..."
                    className="h-[38px] flex-1 rounded border px-3 text-xs"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (!replyBody.trim()) return;
                      await apiFetch(`/portal/tickets/${tk.id}/messages`, {
                        method: "POST",
                        body: JSON.stringify({ body: replyBody }),
                      });
                      setReplyBody("");
                      await refreshAll();
                    }}
                    className="rounded bg-sp-blue px-4 text-xs font-bold text-white"
                  >
                    გაგზავნა
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 5. Dynamic CMS (26 Pages, SHOW_PROJECTS, News, FAQ) */}
        {tab === "cms" && (
          <div className="space-y-8">
            <div className="sp-card-elevated flex flex-wrap items-center justify-between gap-4 p-6">
              <div>
                <h3 className="text-lg font-bold">
                  პროექტების სექციისა და `/projects` გვერდის მართვა (`SHOW_PROJECTS`)
                </h3>
                <p className="text-xs text-black/65">
                  აკონტროლებს მთავარი გვერდის სლაიდერის, ჰედერისა და ფუტერის ბმულების გამოჩენას.
                </p>
              </div>
              <button
                type="button"
                onClick={toggleShowProjects}
                className={`rounded-xl px-6 py-3 text-sm font-bold text-white ${
                  showProjects ? "bg-emerald-600" : "bg-slate-700"
                }`}
              >
                {showProjects
                  ? "ჩართულია (დააჭირეთ დასამალად)"
                  : "დამალულია (დააჭირეთ გამოსაჩენად)"}
              </button>
            </div>

            <div className="sp-card-elevated flex flex-wrap items-center justify-between gap-4 p-6">
              <div>
                <h3 className="text-lg font-bold">
                  ❄️ საახალწლო რეჟიმი — თოვლის ფიფქები (`FESTIVE_SNOW`)
                </h3>
                <p className="text-xs text-black/65">
                  რთავს ან თიშავს რბილი თოვლის ფიფქების ანიმაციას მთელ საჯარო საიტზე (ადმინ პანელში არ ჩანს).
                </p>
              </div>
              <button
                type="button"
                onClick={toggleFestiveSnow}
                className={`rounded-xl px-6 py-3 text-sm font-bold text-white transition-colors ${
                  festiveSnow
                    ? "bg-sp-blue hover:bg-black"
                    : "bg-slate-700 hover:bg-black"
                }`}
              >
                {festiveSnow
                  ? "❄️ ჩართულია (დააჭირეთ გამოსართავად)"
                  : "გამორთულია (დააჭირეთ ჩასართავად)"}
              </button>
            </div>

            {/* 26 Pages Editor */}
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await apiFetch("/cms/admin/pages", {
                  method: "PUT",
                  body: JSON.stringify({
                    slug: pageSlug,
                    category: pageSlug.split("/")[0] || "company",
                    locale: pageLocale,
                    heroImageKey: pageHeroImage,
                    title: pageTitle,
                    subtitle: pageSubtitle,
                    badge: pageBadge,
                    seoTitle: pageSeoTitle,
                    seoDescription: pageSeoDesc,
                  }),
                });
                notify(`გვერდი (${pageSlug} / ${pageLocale.toUpperCase()}) განახლდა!`);
              }}
              className="sp-card-elevated space-y-4 p-6"
            >
              <h3 className="text-lg font-bold">
                26 გვერდის დინამიკური ტექსტების, სურათებისა და SEO-ს რედაქტორი (GE / EN)
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <select
                  value={pageSlug}
                  onChange={(e) => setPageSlug(e.target.value)}
                  className="h-[42px] rounded-lg border px-3 text-sm font-semibold"
                >
                  {ALL_26_SLUGS.map((s) => (
                    <option key={s} value={s}>
                      /{s}
                    </option>
                  ))}
                </select>
                <select
                  value={pageLocale}
                  onChange={(e) => setPageLocale(e.target.value as "ge" | "en")}
                  className="h-[42px] rounded-lg border px-3 text-sm font-bold"
                >
                  <option value="ge">ქართული (GE)</option>
                  <option value="en">English (EN)</option>
                </select>
                <input
                  value={pageBadge}
                  onChange={(e) => setPageBadge(e.target.value)}
                  placeholder="ბეჯი (არასავალდებულო)"
                  className="h-[42px] rounded-lg border px-3 text-sm"
                />
              </div>

              {/* Hero Image Upload for Page */}
              <div className="rounded-xl border border-sp-blue/20 bg-sp-blue-light/30 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-black">
                      გვერდის მთავარი მედია (Hero სურათი ან MP4/WebM ვიდეო)
                    </div>
                    <p className="text-xs text-black/65">
                      ატვირთეთ JPG/PNG სურათი ან MP4/WebM ვიდეო ამ გვერდისთვის (ცარიელის შემთხვევაში გამოჩნდება სტანდარტული).
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="cursor-pointer rounded-lg bg-sp-blue px-4 py-2 text-xs font-bold text-white hover:bg-black">
                      {uploadingKey === "page-hero"
                        ? "იტვირთება..."
                        : "📷 / 🎬 მედიის ატვირთვა"}
                      <input
                        type="file"
                        accept="image/*,video/mp4,video/webm"
                        onChange={handleUploadPageHero}
                        className="hidden"
                      />
                    </label>
                    {pageHeroImage && (
                      <button
                        type="button"
                        onClick={() => setPageHeroImage("")}
                        className="rounded-lg border border-red-300 bg-white px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50"
                      >
                        ↩ სტანდარტული
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {pageHeroImage &&
                    (isVideoUrl(pageHeroImage) ? (
                      <video
                        src={pageHeroImage}
                        muted
                        playsInline
                        className="h-16 w-28 rounded-lg border border-slate-200 object-cover bg-black"
                      />
                    ) : (
                      <img
                        src={pageHeroImage}
                        alt="Hero preview"
                        className="h-16 w-28 rounded-lg border border-slate-200 object-cover bg-black"
                      />
                    ))}
                  <input
                    value={pageHeroImage}
                    onChange={(e) => setPageHeroImage(e.target.value)}
                    placeholder="სურათის ან ვიდეოს ბმული (ივსება ავტომატურად ატვირთვისას)"
                    className="h-[38px] flex-1 rounded-lg border bg-white px-3 text-xs"
                  />
                </div>
              </div>
              <input
                required
                value={pageTitle}
                onChange={(e) => setPageTitle(e.target.value)}
                placeholder="გვერდის მთავარი სათაური (H1) *"
                className="h-[42px] w-full rounded-lg border px-3 text-sm"
              />
              <textarea
                rows={2}
                value={pageSubtitle}
                onChange={(e) => setPageSubtitle(e.target.value)}
                placeholder="სუბტიტრი / აღწერა"
                className="w-full rounded-lg border p-3 text-sm"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  value={pageSeoTitle}
                  onChange={(e) => setPageSeoTitle(e.target.value)}
                  placeholder="SEO Title"
                  className="h-[42px] rounded-lg border px-3 text-sm"
                />
                <input
                  value={pageSeoDesc}
                  onChange={(e) => setPageSeoDesc(e.target.value)}
                  placeholder="SEO Meta Description"
                  className="h-[42px] rounded-lg border px-3 text-sm"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-sp-blue px-6 py-3 text-sm font-bold text-white"
              >
                გვერდის ცვლილებების შენახვა
              </button>
            </form>

            {/* Add News & FAQ */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await apiFetch("/cms/admin/news", {
                    method: "POST",
                    body: JSON.stringify({
                      slug: newsSlug || `news-${Date.now()}`,
                      isPublished: true,
                      titleGe: newsTitleGe,
                      excerptGe: newsExcerptGe,
                      bodyHtmlGe: `<p>${newsExcerptGe}</p>`,
                      titleEn: newsTitleEn || newsTitleGe,
                      excerptEn: newsExcerptEn || newsExcerptGe,
                      bodyHtmlEn: `<p>${newsExcerptEn || newsExcerptGe}</p>`,
                    }),
                  });
                  setNewsSlug("");
                  setNewsTitleGe("");
                  setNewsExcerptGe("");
                  setNewsTitleEn("");
                  setNewsExcerptEn("");
                  notify("ახალი სიახლე გამოქვეყნდა `/news` გვერდზე!");
                  await refreshAll();
                }}
                className="sp-card-elevated space-y-3 p-6"
              >
                <h3 className="font-bold">ახალი სიახლის დამატება (`/news`)</h3>
                <input
                  value={newsSlug}
                  onChange={(e) => setNewsSlug(e.target.value)}
                  placeholder="URL Slug (მაგ: tizen-7-release)"
                  className="h-[40px] w-full rounded border px-3 text-xs"
                />
                <input
                  required
                  value={newsTitleGe}
                  onChange={(e) => setNewsTitleGe(e.target.value)}
                  placeholder="სათაური (GE) *"
                  className="h-[40px] w-full rounded border px-3 text-xs"
                />
                <textarea
                  rows={2}
                  value={newsExcerptGe}
                  onChange={(e) => setNewsExcerptGe(e.target.value)}
                  placeholder="მოკლე ტექსტი (GE)"
                  className="w-full rounded border p-2.5 text-xs"
                />
                <input
                  value={newsTitleEn}
                  onChange={(e) => setNewsTitleEn(e.target.value)}
                  placeholder="Title (EN)"
                  className="h-[40px] w-full rounded border px-3 text-xs"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-sp-blue py-2.5 text-xs font-bold text-white"
                >
                  + სიახლის გამოქვეყნება
                </button>
                <div className="space-y-1.5 pt-2">
                  {newsList.map((n) => (
                    <div
                      key={n.id}
                      className="flex items-center justify-between rounded bg-slate-50 px-3 py-1.5 text-xs"
                    >
                      <span>{n.translations[0]?.title || n.slug}</span>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiFetch(`/cms/admin/news/${n.id}`, {
                            method: "DELETE",
                          });
                          await refreshAll();
                        }}
                        className="font-bold text-red-600"
                      >
                        წაშლა
                      </button>
                    </div>
                  ))}
                </div>
              </form>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await apiFetch("/cms/admin/faq", {
                    method: "POST",
                    body: JSON.stringify({
                      questionGe: faqQGe,
                      answerGe: faqAGe,
                      questionEn: faqQEn || faqQGe,
                      answerEn: faqAEn || faqAGe,
                    }),
                  });
                  setFaqQGe("");
                  setFaqAGe("");
                  setFaqQEn("");
                  setFaqAEn("");
                  notify("ახალი FAQ კითხვა დაემატა `/faq` გვერდს!");
                  await refreshAll();
                }}
                className="sp-card-elevated space-y-3 p-6"
              >
                <h3 className="font-bold">ახალი კითხვა-პასუხის დამატება (`/faq`)</h3>
                <input
                  required
                  value={faqQGe}
                  onChange={(e) => setFaqQGe(e.target.value)}
                  placeholder="კითხვა (GE) *"
                  className="h-[40px] w-full rounded border px-3 text-xs"
                />
                <textarea
                  required
                  rows={2}
                  value={faqAGe}
                  onChange={(e) => setFaqAGe(e.target.value)}
                  placeholder="პასუხი (GE) *"
                  className="w-full rounded border p-2.5 text-xs"
                />
                <input
                  value={faqQEn}
                  onChange={(e) => setFaqQEn(e.target.value)}
                  placeholder="Question (EN)"
                  className="h-[40px] w-full rounded border px-3 text-xs"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#14161f] py-2.5 text-xs font-bold text-white"
                >
                  + FAQ-ის დამატება
                </button>
                <div className="space-y-1.5 pt-2">
                  {faqList.map((fq) => (
                    <div
                      key={fq.id}
                      className="flex items-center justify-between rounded bg-slate-50 px-3 py-1.5 text-xs"
                    >
                      <span>{fq.translations[0]?.question}</span>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiFetch(`/cms/admin/faq/${fq.id}`, {
                            method: "DELETE",
                          });
                          await refreshAll();
                        }}
                        className="font-bold text-red-600"
                      >
                        წაშლა
                      </button>
                    </div>
                  ))}
                </div>
              </form>
            </div>
          </div>
        )}

        {/* 6. Media (S3/MinIO) & Marketing Settings */}
        {tab === "media" && (
          <div className="space-y-8">
            {/* 12 Industries Media Manager (/industries + /industries/* + Homepage) */}
            <div className="sp-card-elevated space-y-4 p-6">
              <div>
                <h3 className="text-lg font-bold">
                  🎬 ინდუსტრიების ვიდეო/ფოტო მართვა (`/industries` + თითოეული ინდუსტრიის გვერდი)
                </h3>
                <p className="text-xs text-black/65">
                  ატვირთეთ MP4/WebM ვიდეო (ან ფოტო) სასურველი ინდუსტრიისთვის — ავტომატურად შეიცვლება `/ge/industries` კატალოგშიც, თითოეული ინდუსტრიის შიდა გვერდზეც (`/industries/...`) და მთავარი გვერდის ინდუსტრიების სექციაშიც.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ALL_INDUSTRIES.map((ind) => {
                  const customUrl = industryMedia[ind.slug];
                  const activeUrl = customUrl || ind.image;
                  const isVid = isVideoUrl(activeUrl);
                  return (
                    <div
                      key={ind.slug}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4"
                    >
                      <div className="space-y-2.5">
                        <div className="relative h-28 w-full overflow-hidden rounded-lg border bg-black">
                          {isVid ? (
                            <video
                              key={activeUrl}
                              src={activeUrl}
                              poster={ind.image}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <img
                              src={activeUrl}
                              alt={ind.titleGe}
                              className="h-full w-full object-cover"
                            />
                          )}
                          <span
                            className={`absolute right-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              customUrl
                                ? isVid
                                  ? "bg-emerald-600 text-white"
                                  : "bg-sp-blue text-white"
                                : "bg-black/70 text-white"
                            }`}
                          >
                            {customUrl
                              ? isVid
                                ? "🎬 ვიდეო (S3)"
                                : "📷 ფოტო (S3)"
                              : "სტანდარტული ფოტო"}
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-black">
                            {ind.titleGe}
                          </div>
                          <div className="text-[11px] font-medium text-black/55">
                            /industries/{ind.slug}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label className="cursor-pointer rounded-lg bg-sp-blue px-3 py-1.5 text-xs font-bold text-white hover:bg-black">
                          {uploadingKey === `industry-${ind.slug}`
                            ? "იტვირთება..."
                            : "🎬 ვიდეო / ფოტო ატვირთვა"}
                          <input
                            type="file"
                            accept="video/mp4,video/webm,image/*"
                            onChange={(e) =>
                              handleUploadIndustryMedia(ind.slug, ind.titleGe, e)
                            }
                            className="hidden"
                          />
                        </label>
                        {customUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              handleResetIndustryMedia(ind.slug, ind.titleGe)
                            }
                            className="rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                          >
                            ↩ სტანდარტული
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Hero Slider Manager */}
            <div className="sp-card-elevated space-y-4 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">
                    🖼️ მთავარი გვერდის ჰერო სლაიდერი ({heroSlides.length} სლაიდი)
                  </h3>
                  <p className="text-xs text-black/65">
                    შეცვალეთ სლაიდების სურათები და წარწერები, დაამატეთ ან წაშალეთ სლაიდი და დააჭირეთ „სლაიდერის შენახვა“.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setHeroSlides((prev) => [
                        ...prev,
                        {
                          id: `slide-${Date.now()}`,
                          image: "/images/hero-slide-1.jpg",
                          captionGe: "ახალი სლაიდი",
                          captionEn: "New Slide",
                        },
                      ])
                    }
                    className="rounded-lg border border-sp-blue px-4 py-2 text-xs font-bold text-sp-blue hover:bg-sp-blue-light"
                  >
                    + ახალი სლაიდი
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveHeroSlides}
                    className="rounded-lg bg-sp-blue px-5 py-2 text-xs font-bold text-white hover:bg-black"
                  >
                    სლაიდერის შენახვა
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {heroSlides.map((slide, idx) => (
                  <div
                    key={slide.id || idx}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={slide.image}
                        alt={slide.captionGe}
                        className="h-16 w-28 shrink-0 rounded-lg border bg-black object-cover"
                      />
                      <div className="flex flex-1 flex-wrap items-center gap-2">
                        <label className="cursor-pointer rounded-lg bg-[#14161f] px-3 py-2 text-xs font-bold text-white hover:bg-sp-blue">
                          {uploadingKey === `slide-${idx}`
                            ? "იტვირთება..."
                            : "📷 სურათის შეცვლა"}
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleUploadSlideImage(idx, e)}
                            className="hidden"
                          />
                        </label>
                        {heroSlides.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setHeroSlides((prev) =>
                                prev.filter((_, i) => i !== idx)
                              )
                            }
                            className="rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50"
                          >
                            წაშლა
                          </button>
                        )}
                      </div>
                    </div>
                    <input
                      value={slide.captionGe}
                      onChange={(e) =>
                        setHeroSlides((prev) =>
                          prev.map((s, i) =>
                            i === idx ? { ...s, captionGe: e.target.value } : s
                          )
                        )
                      }
                      placeholder="წარწერა (ქართული)"
                      className="h-[36px] w-full rounded border bg-white px-3 text-xs"
                    />
                    <input
                      value={slide.captionEn}
                      onChange={(e) =>
                        setHeroSlides((prev) =>
                          prev.map((s, i) =>
                            i === idx ? { ...s, captionEn: e.target.value } : s
                          )
                        )
                      }
                      placeholder="Caption (English)"
                      className="h-[36px] w-full rounded border bg-white px-3 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* 12 Sector Videos Manager */}
            <div className="sp-card-elevated space-y-4 p-6">
              <div>
                <h3 className="text-lg font-bold">
                  🎬 12 სექტორის ვიდეოების მართვა (მთავარი გვერდის ღილაკები)
                </h3>
                <p className="text-xs text-black/65">
                  აირჩიეთ MP4 ვიდეო სასურველი სექტორისთვის — ფაილი აიტვირთება S3 საცავში და ავტომატურად ჩანაცვლდება საიტზე.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {SECTOR_VIDEO_SLOTS.map((slot) => {
                  const customUrl = sectorVideos[slot.key];
                  return (
                    <div
                      key={slot.key}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-sp-blue/20 bg-[#f4f9ff] p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-sp-blue">
                            {slot.label}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              customUrl
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {customUrl ? "S3 ვიდეო" : "სტანდარტული"}
                          </span>
                        </div>
                        {customUrl && (
                          <a
                            href={customUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1 block truncate text-[11px] text-black/60 underline"
                          >
                            {customUrl}
                          </a>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="cursor-pointer rounded-lg bg-sp-blue px-3 py-1.5 text-xs font-bold text-white hover:bg-black">
                          {uploadingKey === `sector-${slot.key}`
                            ? "იტვირთება..."
                            : "🎬 MP4 ატვირთვა"}
                          <input
                            type="file"
                            accept="video/mp4,video/*"
                            onChange={(e) =>
                              handleUploadSectorVideo(slot.key, slot.label, e)
                            }
                            className="hidden"
                          />
                        </label>
                        {customUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              handleResetSectorVideo(slot.key, slot.label)
                            }
                            className="rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                          >
                            ↩ სტანდარტული
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="sp-card-elevated space-y-4 p-6">
                <h3 className="text-lg font-bold">
                  S3 / MinIO საერთო მედია-ბიბლიოთეკა
                </h3>
                <p className="text-xs text-black/65">
                  ატვირთეთ ნებისმიერი JPG/PNG/SVG/MP4 ფაილი და დააკოპირეთ მისი ბმული.
                </p>
                <input
                  type="file"
                  onChange={async (e) => {
                    await handleUploadFile(e);
                    await refreshAll();
                  }}
                  className="block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-sp-blue file:px-4 file:py-2.5 file:text-xs file:font-bold file:text-white"
                />
                {uploadingKey === "library" && (
                  <p className="text-xs font-bold text-sp-blue">იტვირთება ფაილი...</p>
                )}
                <div className="space-y-1.5 pt-2">
                  {mediaAssets.map((asset) => (
                    <div
                      key={asset.id}
                      className="flex items-center justify-between gap-2 rounded bg-slate-50 px-3 py-1.5 text-xs"
                    >
                      <span className="truncate pr-2">
                        [{asset.category}] {asset.fileName}
                      </span>
                      <div className="flex shrink-0 items-center gap-2">
                        {asset.publicUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(asset.publicUrl || "");
                              notify("ბმული დაკოპირდა!");
                            }}
                            className="font-bold text-sp-blue"
                          >
                            ბმული
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={async () => {
                            await apiFetch(`/media/admin/${asset.id}`, {
                              method: "DELETE",
                            });
                            await refreshAll();
                          }}
                          className="font-bold text-red-600"
                        >
                          წაშლა
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await apiFetch("/cms/admin/settings", {
                    method: "PUT",
                    body: JSON.stringify({
                      key: "marketing_widgets",
                      value: {
                        ga4Id,
                        gtmId,
                        metaPixelId,
                        chatProvider: "crisp",
                        crispWebsiteId,
                        floatingContactEnabled: true,
                      },
                    }),
                  });
                  notify("ანალიტიკისა და ონლაინ ჩატის პარამეტრები შენახულია!");
                }}
                className="sp-card-elevated space-y-3 p-6"
              >
                <h3 className="text-lg font-bold">
                  ანალიტიკა (GA4 / GTM / Meta Pixel) და ონლაინ ჩატი (Crisp)
                </h3>
                <input
                  value={ga4Id}
                  onChange={(e) => setGa4Id(e.target.value)}
                  placeholder="Google Analytics 4 ID (მაგ: G-XXXXXXXXXX)"
                  className="h-[40px] w-full rounded border px-3 text-xs"
                />
                <input
                  value={gtmId}
                  onChange={(e) => setGtmId(e.target.value)}
                  placeholder="Google Tag Manager ID (მაგ: GTM-XXXXXXX)"
                  className="h-[40px] w-full rounded border px-3 text-xs"
                />
                <input
                  value={metaPixelId}
                  onChange={(e) => setMetaPixelId(e.target.value)}
                  placeholder="Meta Pixel ID"
                  className="h-[40px] w-full rounded border px-3 text-xs"
                />
                <input
                  value={crispWebsiteId}
                  onChange={(e) => setCrispWebsiteId(e.target.value)}
                  placeholder="Crisp Chat Website ID (ცარიელის შემთხვევაში მუშაობს ჩაშენებული ვიჯეტი)"
                  className="h-[40px] w-full rounded border px-3 text-xs"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-sp-blue py-2.5 text-xs font-bold text-white"
                >
                  პარამეტრების შენახვა
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
