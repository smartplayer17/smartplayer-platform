"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { apiFetch, getApiBaseUrl, getStoredToken, setStoredToken } from "@/lib/api";
import { BrandLogo } from "@/components/BrandLogo";

interface PortalUser {
  id: string;
  email: string;
  fullName: string;
  role: string;
  companyId?: string | null;
  companyName?: string | null;
  cmsServerType?: "CLOUD" | "ON_PREMISE";
  cmsCustomUrl?: string | null;
}

interface LicenseItem {
  id: string;
  licenseCode: string;
  planName: string;
  screenCount: number;
  osPlatform?: string | null;
  status: string;
  startsAt: string;
  expiresAt?: string | null;
}

interface InvoiceItem {
  id: string;
  invoiceNumber: string;
  documentType: "INVOICE" | "CONTRACT" | "ACT";
  amount: string | number;
  currency: string;
  description?: string | null;
  status: string;
  issuedAt: string;
  dueAt: string;
  pdfFileKey?: string | null;
}

interface TicketItem {
  id: string;
  ticketNumber: number;
  subject: string;
  screenLocation?: string | null;
  osPlatform?: string | null;
  priority: string;
  status: string;
  createdAt: string;
  messages: {
    id: string;
    body: string;
    createdAt: string;
    sender: { fullName: string; role: string };
  }[];
}

interface OverviewResponse {
  company: {
    id: string;
    name: string;
    taxId?: string | null;
    industry?: string | null;
    cmsServerType: "CLOUD" | "ON_PREMISE";
    cmsCustomUrl?: string | null;
  } | null;
  canSeeBilling: boolean;
  licenses: LicenseItem[];
  invoices: InvoiceItem[];
  tickets: TicketItem[];
}

export default function ClientPortalPage() {
  const params = useParams<{ locale: string }>();
  const locale = params?.locale === "en" ? "en" : "ge";
  const isGe = locale === "ge";

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<PortalUser | null>(null);
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [activeTab, setActiveTab] = useState<
    "overview" | "licenses" | "invoices" | "tickets"
  >("overview");

  // Login State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  // New Ticket State
  const [tSubject, setTSubject] = useState("");
  const [tLocation, setTLocation] = useState("");
  const [tOs, setTOs] = useState("Samsung Tizen");
  const [tPriority, setTPriority] = useState("MEDIUM");
  const [tMessage, setTMessage] = useState("");
  const [tSending, setTSending] = useState(false);

  // Reply State
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");

  const loadPortalData = async () => {
    setLoading(true);
    try {
      const meRes = await apiFetch<{ ok: boolean; data: PortalUser }>("/auth/me");
      setUser(meRes.data);
      if (meRes.data.companyId) {
        const ovRes = await apiFetch<{ ok: boolean; data: OverviewResponse }>(
          "/portal/me/overview"
        );
        setOverview(ovRes.data);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPortalData();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const res = await apiFetch<{
        ok: boolean;
        data: { accessToken: string; user: PortalUser };
      }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setStoredToken(res.data.accessToken);
      await loadPortalData();
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : isGe
          ? "ავტორიზაცია ვერ მოხერხდა."
          : "Authentication failed."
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
    setUser(null);
    setOverview(null);
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setTSending(true);
    try {
      await apiFetch("/portal/tickets", {
        method: "POST",
        body: JSON.stringify({
          subject: tSubject,
          screenLocation: tLocation,
          osPlatform: tOs,
          priority: tPriority,
          message: tMessage,
        }),
      });
      setTSubject("");
      setTLocation("");
      setTMessage("");
      await loadPortalData();
    } finally {
      setTSending(false);
    }
  };

  const handleSendReply = async (ticketId: string) => {
    if (!replyText.trim()) return;
    await apiFetch(`/portal/tickets/${ticketId}/messages`, {
      method: "POST",
      body: JSON.stringify({ body: replyText }),
    });
    setReplyText("");
    await loadPortalData();
  };

  const openPrintableInvoice = async (invoiceId: string) => {
    const token = getStoredToken();
    const res = await fetch(
      `${getApiBaseUrl()}/portal/invoices/${invoiceId}/print`,
      {
        credentials: "include",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }
    );
    const html = await res.text();
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#14161f] text-white">
        <div className="text-sm font-semibold text-sp-blue">
          {isGe ? "იტვირთება კლიენტის კაბინეტი..." : "Loading Client Portal..."}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col bg-[#14161f] px-4 py-12 text-white">
        <div className="mx-auto w-full max-w-md space-y-6">
          <div className="flex items-center justify-between">
            <Link href={`/${locale}`}>
              <BrandLogo size="header" />
            </Link>
            <Link
              href={`/${locale}`}
              className="text-xs font-semibold text-sp-blue hover:underline"
            >
              {isGe ? "← საიტზე დაბრუნება" : "← Back to site"}
            </Link>
          </div>

          <div className="rounded-sp20 border border-white/10 bg-white p-8 text-black shadow-2xl">
            <span className="rounded-full bg-sp-blue-light px-3 py-1 text-xs font-bold text-sp-blue">
              SmartPlayer.ge • B2B Portal
            </span>
            <h1 className="mt-3 text-2xl font-bold">
              {isGe ? "კლიენტის პირადი კაბინეტი" : "B2B Client Portal"}
            </h1>
            <p className="mt-1.5 text-xs text-black/65">
              {isGe
                ? "ლიცენზიების აღრიცხვა, ინვოისები/ხელშეკრულებები და ტექნიკური მხარდაჭერის თიქეთები."
                : "Manage active screen licenses, invoices & technical support tickets."}
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isGe ? "კორპორატიული ელ-ფოსტა" : "Corporate Email"}
                className="h-[48px] w-full rounded-sp10 border border-sp-blue/35 px-4 text-sm"
              />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isGe ? "პაროლი" : "Password"}
                className="h-[48px] w-full rounded-sp10 border border-sp-blue/35 px-4 text-sm"
              />
              {authError && (
                <p className="text-xs font-semibold text-red-600">
                  ⚠️ {authError}
                </p>
              )}
              <button type="submit" className="sp-btn-primary w-full">
                {isGe ? "კაბინეტში შესვლა" : "Sign In"}
              </button>
            </form>

            <div className="mt-5 border-t border-slate-100 pt-4 text-center">
              <a
                href="https://cms.smartplayer.org/#/login"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-sp-blue hover:underline"
              >
                {isGe
                  ? "📺 პირდაპირ ეკრანების CMS-ში გადასვლა (cms.smartplayer.org) ➞"
                  : "📺 Go directly to Screen CMS (cms.smartplayer.org) ➞"}
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const totalScreens =
    overview?.licenses.reduce((acc, l) => acc + l.screenCount, 0) || 0;
  const cmsLink =
    overview?.company?.cmsServerType === "ON_PREMISE" &&
    overview?.company?.cmsCustomUrl
      ? overview.company.cmsCustomUrl
      : "https://cms.smartplayer.org/#/login";

  return (
    <div className="min-h-screen bg-[#f4f6f9]">
      {/* Top Bar */}
      <header className="bg-[#14161f] px-6 py-4 text-white shadow-md">
        <div className="sp-container flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href={`/${locale}`}>
              <BrandLogo size="header" />
            </Link>
            <span className="rounded-md bg-sp-blue/20 px-2.5 py-1 text-xs font-bold text-sp-blue">
              {overview?.company?.name || user.fullName}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <a
              href={cmsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-sp-blue px-4 py-2 font-semibold text-white hover:bg-white hover:text-sp-blue"
            >
              {isGe ? "📺 ეკრანების CMS გახსნა" : "📺 Open Screen CMS"}
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-white/20 px-3 py-2 text-white/80 hover:border-red-400 hover:text-red-300"
            >
              {isGe ? "გამოსვლა" : "Log out"}
            </button>
          </div>
        </div>
      </header>

      <div className="sp-container py-8 space-y-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`sp-pill ${activeTab === "overview" ? "sp-pill-active" : ""}`}
          >
            {isGe ? "📊 მიმოხილვა" : "📊 Overview"}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("licenses")}
            className={`sp-pill ${activeTab === "licenses" ? "sp-pill-active" : ""}`}
          >
            {isGe
              ? `🖥️ ლიცენზიები (${overview?.licenses.length || 0})`
              : `🖥️ Licenses (${overview?.licenses.length || 0})`}
          </button>
          {overview?.canSeeBilling && (
            <button
              type="button"
              onClick={() => setActiveTab("invoices")}
              className={`sp-pill ${activeTab === "invoices" ? "sp-pill-active" : ""}`}
            >
              {isGe
                ? `📄 ინვოისები და ხელშეკრულებები (${overview?.invoices.length || 0})`
                : `📄 Invoices & Contracts (${overview?.invoices.length || 0})`}
            </button>
          )}
          <button
            type="button"
            onClick={() => setActiveTab("tickets")}
            className={`sp-pill ${activeTab === "tickets" ? "sp-pill-active" : ""}`}
          >
            {isGe
              ? `🛠️ ტექნიკური მხარდაჭერა (${overview?.tickets.length || 0})`
              : `🛠️ Support Tickets (${overview?.tickets.length || 0})`}
          </button>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="sp-card-elevated p-6">
              <div className="text-xs font-bold uppercase text-black/50">
                {isGe ? "აქტიური ეკრანები" : "Licensed Screens"}
              </div>
              <div className="mt-2 text-4xl font-bold text-sp-blue">
                {totalScreens}
              </div>
              <p className="mt-2 text-xs text-black/65">
                {isGe
                  ? `კომპანია: ${overview?.company?.name || "—"} (ს/კ: ${
                      overview?.company?.taxId || "—"
                    })`
                  : `Company: ${overview?.company?.name || "—"}`}
              </p>
            </div>

            <div className="sp-card-elevated p-6">
              <div className="text-xs font-bold uppercase text-black/50">
                {isGe ? "დოკუმენტები და ინვოისები" : "Invoices & Contracts"}
              </div>
              <div className="mt-2 text-4xl font-bold text-sp-blue">
                {overview?.invoices.length || 0}
              </div>
              <p className="mt-2 text-xs text-black/65">
                {isGe
                  ? "ბეჭდვადი ინვოისები, ხელშეკრულებები და აქტები"
                  : "Printable invoices, contracts & acts"}
              </p>
            </div>

            <div className="sp-card-elevated p-6">
              <div className="text-xs font-bold uppercase text-black/50">
                {isGe ? "მხარდაჭერის თიქეთები" : "Support Tickets"}
              </div>
              <div className="mt-2 text-4xl font-bold text-sp-blue">
                {overview?.tickets.length || 0}
              </div>
              <p className="mt-2 text-xs text-black/65">
                {isGe
                  ? "პირდაპირი ხაზი SmartPlayer.ge-ის ინჟინრებთან"
                  : "Direct channel with SmartPlayer.ge engineers"}
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Licenses */}
        {activeTab === "licenses" && (
          <div className="sp-card-elevated overflow-x-auto p-6">
            <h2 className="text-lg font-bold">
              {isGe ? "ლიცენზიების რეესტრი" : "Active Licenses"}
            </h2>
            <table className="mt-4 w-full text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-black/55">
                  <th className="py-3">{isGe ? "კოდი" : "Code"}</th>
                  <th className="py-3">{isGe ? "პაკეტი" : "Plan"}</th>
                  <th className="py-3">{isGe ? "ეკრანები" : "Screens"}</th>
                  <th className="py-3">OS</th>
                  <th className="py-3">{isGe ? "ვადა" : "Expires"}</th>
                  <th className="py-3">{isGe ? "სტატუსი" : "Status"}</th>
                </tr>
              </thead>
              <tbody>
                {(overview?.licenses || []).map((lic) => (
                  <tr key={lic.id} className="border-b last:border-0">
                    <td className="py-3 font-mono font-semibold text-sp-blue">
                      {lic.licenseCode}
                    </td>
                    <td className="py-3 font-medium">{lic.planName}</td>
                    <td className="py-3 font-bold">{lic.screenCount}</td>
                    <td className="py-3">{lic.osPlatform || "—"}</td>
                    <td className="py-3">
                      {lic.expiresAt ? lic.expiresAt.slice(0, 10) : "უვადო"}
                    </td>
                    <td className="py-3">
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                        {lic.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Invoices & Contracts */}
        {activeTab === "invoices" && overview?.canSeeBilling && (
          <div className="sp-card-elevated overflow-x-auto p-6">
            <h2 className="text-lg font-bold">
              {isGe
                ? "ინვოისები, ხელშეკრულებები და მიღება-ჩაბარების აქტები"
                : "Invoices, Contracts & Acts"}
            </h2>
            <table className="mt-4 w-full text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-black/55">
                  <th className="py-3">#</th>
                  <th className="py-3">{isGe ? "ტიპი" : "Type"}</th>
                  <th className="py-3">{isGe ? "დანიშნულება" : "Description"}</th>
                  <th className="py-3">{isGe ? "თანხა" : "Amount"}</th>
                  <th className="py-3">{isGe ? "ვადა" : "Due Date"}</th>
                  <th className="py-3">{isGe ? "სტატუსი" : "Status"}</th>
                  <th className="py-3">{isGe ? "დოკუმენტი" : "Document"}</th>
                </tr>
              </thead>
              <tbody>
                {(overview?.invoices || []).map((inv) => (
                  <tr key={inv.id} className="border-b last:border-0">
                    <td className="py-3 font-mono font-bold">
                      {inv.invoiceNumber}
                    </td>
                    <td className="py-3 text-xs font-semibold text-sp-blue">
                      {inv.documentType}
                    </td>
                    <td className="py-3">{inv.description || "—"}</td>
                    <td className="py-3 font-bold">
                      {Number(inv.amount).toFixed(2)} {inv.currency}
                    </td>
                    <td className="py-3">{inv.dueAt.slice(0, 10)}</td>
                    <td className="py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          inv.status === "PAID"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <button
                        type="button"
                        onClick={() => openPrintableInvoice(inv.id)}
                        className="rounded-lg bg-sp-blue-light px-3 py-1.5 text-xs font-bold text-sp-blue hover:bg-sp-blue hover:text-white"
                      >
                        🖨️ PDF / ბეჭდვა
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 4: Support Tickets */}
        {activeTab === "tickets" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="sp-card-elevated p-6 lg:col-span-5">
              <h2 className="text-lg font-bold">
                {isGe ? "ახალი თიქეთის გახსნა" : "Open New Support Ticket"}
              </h2>
              <form onSubmit={handleCreateTicket} className="mt-4 space-y-3">
                <input
                  type="text"
                  required
                  value={tSubject}
                  onChange={(e) => setTSubject(e.target.value)}
                  placeholder={isGe ? "საკითხის სათაური *" : "Subject *"}
                  className="h-[44px] w-full rounded-sp10 border border-slate-300 px-3.5 text-sm"
                />
                <input
                  type="text"
                  value={tLocation}
                  onChange={(e) => setTLocation(e.target.value)}
                  placeholder={
                    isGe
                      ? "ფილიალი / ეკრანის ლოკაცია (მაგ: მოლი #2)"
                      : "Branch / Screen Location"
                  }
                  className="h-[44px] w-full rounded-sp10 border border-slate-300 px-3.5 text-sm"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <select
                    value={tOs}
                    onChange={(e) => setTOs(e.target.value)}
                    className="h-[44px] rounded-sp10 border border-slate-300 px-3 text-xs"
                  >
                    <option value="Samsung Tizen">Samsung Tizen</option>
                    <option value="LG webOS">LG webOS</option>
                    <option value="Android">Android</option>
                    <option value="Windows">Windows</option>
                    <option value="Linux">Linux</option>
                  </select>
                  <select
                    value={tPriority}
                    onChange={(e) => setTPriority(e.target.value)}
                    className="h-[44px] rounded-sp10 border border-slate-300 px-3 text-xs"
                  >
                    <option value="LOW">{isGe ? "დაბალი" : "Low"}</option>
                    <option value="MEDIUM">{isGe ? "საშუალო" : "Medium"}</option>
                    <option value="HIGH">{isGe ? "მაღალი" : "High"}</option>
                    <option value="URGENT">{isGe ? "სასწრაფო" : "Urgent"}</option>
                  </select>
                </div>
                <textarea
                  required
                  rows={4}
                  value={tMessage}
                  onChange={(e) => setTMessage(e.target.value)}
                  placeholder={
                    isGe ? "დეტალურად აღწერეთ საკითხი..." : "Describe the issue..."
                  }
                  className="w-full rounded-sp10 border border-slate-300 p-3.5 text-sm"
                />
                <button
                  type="submit"
                  disabled={tSending}
                  className="sp-btn-primary w-full"
                >
                  {tSending
                    ? isGe
                      ? "იგზავნება..."
                      : "Sending..."
                    : isGe
                    ? "თიქეთის გაგზავნა"
                    : "Submit Ticket"}
                </button>
              </form>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {(overview?.tickets || []).map((tk) => (
                <div key={tk.id} className="sp-card-elevated p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-sp-blue">
                        #{tk.ticketNumber} • {tk.priority}
                      </span>
                      <h3 className="text-base font-bold">{tk.subject}</h3>
                      <p className="text-xs text-black/60">
                        {tk.screenLocation || "—"} • {tk.osPlatform || "—"}
                      </p>
                    </div>
                    <span className="rounded-full bg-sp-blue-light px-3 py-1 text-xs font-bold text-sp-blue">
                      {tk.status}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-3">
                    {tk.messages.map((msg) => (
                      <div
                        key={msg.id}
                        className="rounded-xl bg-slate-50 p-3 text-xs"
                      >
                        <div className="font-bold text-sp-blue">
                          {msg.sender.fullName}
                        </div>
                        <p className="mt-1 text-black/85">{msg.body}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={selectedTicketId === tk.id ? replyText : ""}
                      onFocus={() => setSelectedTicketId(tk.id)}
                      onChange={(e) => {
                        setSelectedTicketId(tk.id);
                        setReplyText(e.target.value);
                      }}
                      placeholder={isGe ? "პასუხის მიწერა..." : "Write a reply..."}
                      className="h-[40px] flex-1 rounded-lg border border-slate-300 px-3 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => handleSendReply(tk.id)}
                      className="rounded-lg bg-sp-blue px-4 text-xs font-bold text-white hover:bg-black"
                    >
                      {isGe ? "გაგზავნა" : "Send"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
