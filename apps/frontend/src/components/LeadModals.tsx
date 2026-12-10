"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Locale, TRANSLATIONS } from "@/i18n/translations";
import { apiFetch, setStoredToken } from "@/lib/api";

interface LeadModalsProps {
  locale: Locale;
  quickModalOpen: boolean;
  onCloseQuickModal: () => void;
  quizModalOpen: boolean;
  onCloseQuizModal: () => void;
  onSwitchToAuth?: () => void;
  onSwitchToRegister?: () => void;
}

export const LeadModals: React.FC<LeadModalsProps> = ({
  locale,
  quickModalOpen,
  onCloseQuickModal,
  quizModalOpen,
  onCloseQuizModal,
  onSwitchToAuth,
  onSwitchToRegister,
}) => {
  const router = useRouter();
  const m = TRANSLATIONS[locale].modals;
  const f = TRANSLATIONS[locale].footer;
  const isGe = locale === "ge";

  // მოდალი 1: რეგისტრაცია + 6-ბიჯიანი კითხვარი
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string[]>>({});
  const [rName, setRName] = useState("");
  const [rCompany, setRCompany] = useState("");
  const [rEmail, setREmail] = useState("");
  const [rPhone, setRPhone] = useState("");
  const [rPassword, setRPassword] = useState("");
  const [rConfirmPassword, setRConfirmPassword] = useState("");
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regPassError, setRegPassError] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);
  const [regStatus, setRegStatus] = useState<"idle" | "sending" | "sent">("idle");

  // მოდალი 2: ავტორიზაცია (1: კლიენტის პირადი კაბინეტი / 2: ეკრანების CMS)
  const [authTarget, setAuthTarget] = useState<"portal" | "cms">("portal");
  const [authMode, setAuthMode] = useState<"login" | "reset">("login");
  const [authServer, setAuthServer] = useState<"cloud" | "onprem">("cloud");
  const [authCustomUrl, setAuthCustomUrl] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<"idle" | "sending" | "sent">("idle");

  const toggleOption = (idx: number, option: string, isMulti: boolean) => {
    setAnswers((prev) => {
      const current = prev[idx] || [];
      if (isMulti) {
        return {
          ...prev,
          [idx]: current.includes(option)
            ? current.filter((o) => o !== option)
            : [...current, option],
        };
      }
      return { ...prev, [idx]: [option] };
    });
  };

  const handleUnifiedRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rPassword !== rConfirmPassword) {
      setRegPassError(true);
      return;
    }
    setRegPassError(false);
    setRegError(null);
    setRegStatus("sending");

    try {
      await apiFetch("/leads", {
        method: "POST",
        body: JSON.stringify({
          type: "UNIFIED_REGISTRATION_QUIZ",
          locale,
          name: rName,
          companyName: rCompany,
          email: rEmail,
          phone: rPhone,
          quizAnswers: answers,
          sourcePage: typeof window !== "undefined" ? window.location.pathname : "",
        }),
      });
      setRegStatus("sent");
    } catch (err) {
      setRegError(
        err instanceof Error
          ? err.message
          : isGe
          ? "სერვერთან დაკავშირება ვერ მოხერხდა."
          : "Failed to submit request."
      );
      setRegStatus("idle");
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    // თუ არჩეულია ეკრანების CMS — პირდაპირ გადადის არჩეულ CMS სერვერზე
    if (authTarget === "cms" && authMode === "login") {
      const targetUrl =
        authServer === "onprem" && authCustomUrl
          ? authCustomUrl
          : "https://cms.smartplayer.org/#/login";
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      onCloseQuizModal();
      return;
    }

    setAuthStatus("sending");
    try {
      if (authMode === "reset") {
        await apiFetch("/auth/forgot-password", {
          method: "POST",
          body: JSON.stringify({ email: authEmail }),
        });
        setAuthStatus("sent");
        return;
      }

      const res = await apiFetch<{
        ok: boolean;
        data: {
          accessToken: string;
          user: { role: string };
        };
      }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: authEmail,
          password: authPassword,
        }),
      });

      setStoredToken(res.data.accessToken);
      onCloseQuizModal();

      const staffRoles = [
        "SUPER_ADMIN",
        "CONTENT_MANAGER",
        "SALES_MANAGER",
        "SUPPORT_AGENT",
      ];
      if (staffRoles.includes(res.data.user.role)) {
        router.push(`/${locale}/admin`);
      } else {
        router.push(`/${locale}/portal`);
      }
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : isGe
          ? "ელ-ფოსტა ან პაროლი არასწორია."
          : "Invalid credentials."
      );
      setAuthStatus("idle");
    }
  };

  if (!quickModalOpen && !quizModalOpen) return null;

  const currentQuizStep = m.quiz.steps[stepIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
      {/* მოდალი 1: ერთიანი რეგისტრაცია + 6-ბიჯიანი კითხვარი */}
      {quickModalOpen && (
        <div className="relative my-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-sp20 bg-white p-6 shadow-2xl sm:p-9">
          <button
            type="button"
            onClick={onCloseQuickModal}
            aria-label="Close"
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-sp-blue-light text-black transition-colors hover:bg-sp-blue hover:text-white"
          >
            ✕
          </button>

          {regStatus === "sent" ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sp-blue text-2xl font-bold text-white">
                ✓
              </div>
              <h3 className="mt-4 text-2xl font-bold text-sp-blue">
                {m.successTitle}
              </h3>
              <p className="mt-2 text-sm text-black/75">{m.successDesc}</p>
              <button
                type="button"
                onClick={() => {
                  setRegStatus("idle");
                  setStepIndex(0);
                  onCloseQuickModal();
                }}
                className="mt-6 rounded-sp10 bg-sp-blue px-8 py-3 font-semibold text-white hover:bg-black"
              >
                {m.closeBtn}
              </button>
            </div>
          ) : (
            <div>
              <h3 className="pr-8 text-[24px] font-bold leading-[1.2] text-sp-blue sm:text-[28px]">
                {m.quickTitle}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-black/75">
                {m.quickSubtitle}
              </p>

              <form
                onSubmit={handleUnifiedRegisterSubmit}
                className="mt-5 space-y-5"
              >
                <div className="space-y-3">
                  <div className="text-sm font-bold text-black">
                    {m.contactSectionTitle}
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={rName}
                      onChange={(e) => setRName(e.target.value)}
                      placeholder={f.formName}
                      className="h-[48px] w-full rounded-sp10 border border-sp-blue/35 bg-sp-blue-light/25 px-4 text-[14px] text-black placeholder-black/45 focus:border-sp-blue focus:bg-white focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={rCompany}
                      onChange={(e) => setRCompany(e.target.value)}
                      placeholder={f.formCompany}
                      className="h-[48px] w-full rounded-sp10 border border-sp-blue/35 bg-sp-blue-light/25 px-4 text-[14px] text-black placeholder-black/45 focus:border-sp-blue focus:bg-white focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={rEmail}
                      onChange={(e) => setREmail(e.target.value)}
                      placeholder={f.formEmail}
                      className="h-[48px] w-full rounded-sp10 border border-sp-blue/35 bg-sp-blue-light/25 px-4 text-[14px] text-black placeholder-black/45 focus:border-sp-blue focus:bg-white focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={rPhone}
                      onChange={(e) => setRPhone(e.target.value)}
                      placeholder={f.formPhone}
                      className="h-[48px] w-full rounded-sp10 border border-sp-blue/35 bg-sp-blue-light/25 px-4 text-[14px] text-black placeholder-black/45 focus:border-sp-blue focus:bg-white focus:outline-none"
                    />
                    <div className="relative">
                      <input
                        type={showRegPassword ? "text" : "password"}
                        required
                        value={rPassword}
                        onChange={(e) => {
                          setRPassword(e.target.value);
                          setRegPassError(false);
                        }}
                        placeholder={m.regPasswordPlaceholder}
                        className="h-[48px] w-full rounded-sp10 border border-sp-blue/35 bg-sp-blue-light/25 pl-4 pr-11 text-[14px] text-black placeholder-black/45 focus:border-sp-blue focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPassword(!showRegPassword)}
                        className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-xs text-sp-blue hover:bg-sp-blue/10 hover:text-black"
                      >
                        {showRegPassword ? "🙈" : "👁"}
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type={showRegPassword ? "text" : "password"}
                        required
                        value={rConfirmPassword}
                        onChange={(e) => {
                          setRConfirmPassword(e.target.value);
                          setRegPassError(false);
                        }}
                        placeholder={m.regConfirmPasswordPlaceholder}
                        className={`h-[48px] w-full rounded-sp10 border bg-sp-blue-light/25 pl-4 pr-11 text-[14px] text-black placeholder-black/45 focus:bg-white focus:outline-none ${
                          regPassError
                            ? "border-red-500 focus:border-red-500"
                            : "border-sp-blue/35 focus:border-sp-blue"
                        }`}
                      />
                    </div>
                  </div>
                  {regPassError && (
                    <p className="text-xs font-semibold text-red-600">
                      ⚠️ {m.passwordMismatchError}
                    </p>
                  )}
                  {regError && (
                    <p className="text-xs font-semibold text-red-600">
                      ⚠️ {regError}
                    </p>
                  )}
                </div>

                {/* 6-ბიჯიანი კითხვარი */}
                <div className="rounded-sp15 border border-sp-blue/25 bg-sp-blue-light/35 p-4 sm:p-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-sp-blue shadow-sm">
                      {m.quiz.badge}
                    </span>
                    <span className="rounded-full bg-sp-blue px-2.5 py-0.5 text-[11px] font-bold text-white">
                      {stepIndex + 1} / {m.quiz.steps.length}
                    </span>
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-sp-blue">
                    {m.quiz.title}
                  </div>

                  <div className="mt-3 flex items-center gap-1.5">
                    {m.quiz.steps.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setStepIndex(idx)}
                        className={`h-2 flex-1 rounded-full transition-colors ${
                          idx <= stepIndex ? "bg-sp-blue" : "bg-sp-blue/20"
                        }`}
                      />
                    ))}
                  </div>

                  <h4 className="mt-4 text-[16px] font-bold text-black sm:text-[17px]">
                    {currentQuizStep.question}
                  </h4>

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {currentQuizStep.options.map((opt) => {
                      const selected = (answers[stepIndex] || []).includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            toggleOption(
                              stepIndex,
                              opt,
                              currentQuizStep.type === "multi"
                            )
                          }
                          className={`flex items-center justify-between rounded-sp10 border px-3.5 py-2.5 text-left text-[13px] transition-all ${
                            selected
                              ? "border-sp-blue bg-sp-blue font-semibold text-white"
                              : "border-sp-blue/25 bg-white text-black hover:border-sp-blue"
                          }`}
                        >
                          <span>{opt}</span>
                          <span className="ml-2 text-xs">
                            {selected ? "✓" : "○"}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-sp-blue/15 pt-3">
                    <button
                      type="button"
                      disabled={stepIndex === 0}
                      onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                      className="rounded-sp10 border border-black/20 bg-white px-4 py-1.5 text-xs font-semibold text-black transition-colors hover:bg-black/5 disabled:opacity-30"
                    >
                      {m.quiz.prevBtn}
                    </button>
                    <button
                      type="button"
                      disabled={stepIndex === m.quiz.steps.length - 1}
                      onClick={() =>
                        setStepIndex((prev) =>
                          Math.min(m.quiz.steps.length - 1, prev + 1)
                        )
                      }
                      className="rounded-sp10 bg-sp-blue px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-black disabled:opacity-30"
                    >
                      {m.quiz.nextBtn}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={regStatus === "sending"}
                  className="h-[52px] w-full rounded-sp10 bg-sp-blue text-[16px] font-semibold text-white transition-colors hover:bg-black disabled:opacity-60"
                >
                  {regStatus === "sending" ? f.formSubmitting : m.submitBtn}
                </button>

                <div className="flex flex-col items-center justify-between gap-2 pt-1 text-xs sm:flex-row">
                  <span className="text-black/55">📩 info.smartplayer@gmail.com</span>
                  {onSwitchToAuth && (
                    <button
                      type="button"
                      onClick={onSwitchToAuth}
                      className="font-semibold text-sp-blue hover:underline"
                    >
                      {m.switchToAuth}
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* მოდალი 2: ავტორიზაცია (კლიენტის კაბინეტი ან ეკრანების CMS) */}
      {quizModalOpen && (
        <div className="relative my-auto w-full max-w-md rounded-sp20 bg-white p-7 shadow-2xl sm:p-9">
          <button
            type="button"
            onClick={onCloseQuizModal}
            aria-label="Close"
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-sp-blue-light text-black transition-colors hover:bg-sp-blue hover:text-white"
          >
            ✕
          </button>

          {authStatus === "sent" ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sp-blue text-2xl font-bold text-white">
                ✓
              </div>
              <h3 className="mt-4 text-2xl font-bold text-sp-blue">
                {m.auth.resetSuccessTitle}
              </h3>
              <p className="mt-2 text-sm text-black/75">
                {m.auth.resetSuccessDesc}
              </p>
              <button
                type="button"
                onClick={() => {
                  setAuthStatus("idle");
                  setAuthMode("login");
                  onCloseQuizModal();
                }}
                className="mt-5 w-full rounded-sp10 bg-sp-blue py-2.5 text-sm font-semibold text-white hover:bg-black"
              >
                {m.closeBtn}
              </button>
            </div>
          ) : (
            <div>
              <div className="inline-block rounded-full bg-sp-blue-light px-3 py-1 text-xs font-semibold text-sp-blue">
                {m.auth.badge}
              </div>

              <h3 className="mt-3 pr-8 text-[24px] font-bold leading-[1.2] text-black sm:text-[26px]">
                {authMode === "login" ? m.auth.title : m.auth.resetTitle}
              </h3>

              {/* 2 ჩანართი: კლიენტის კაბინეტი vs ეკრანების CMS */}
              {authMode === "login" && (
                <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-sp10 bg-sp-blue-light/50 p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTarget("portal");
                      setAuthError(null);
                    }}
                    className={`rounded-lg py-2 text-xs font-bold transition-all ${
                      authTarget === "portal"
                        ? "bg-sp-blue text-white shadow-sm"
                        : "text-black/70 hover:text-black"
                    }`}
                  >
                    {isGe ? "💼 პირადი კაბინეტი" : "💼 Client Portal"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTarget("cms");
                      setAuthError(null);
                    }}
                    className={`rounded-lg py-2 text-xs font-bold transition-all ${
                      authTarget === "cms"
                        ? "bg-sp-blue text-white shadow-sm"
                        : "text-black/70 hover:text-black"
                    }`}
                  >
                    {isGe ? "📺 ეკრანების CMS" : "📺 Screen CMS"}
                  </button>
                </div>
              )}

              <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
                {authTarget === "cms" && authMode === "login" ? (
                  <div className="space-y-4">
                    <p className="text-xs leading-relaxed text-black/70">
                      {isGe
                        ? "აირჩიეთ თქვენი ეკრანების სამართავი სერვერი (Cloud ან On-Premise):"
                        : "Select your Digital Signage CMS server (Cloud or On-Premise):"}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setAuthServer("cloud")}
                        className={`rounded-sp10 border px-3 py-2.5 text-xs font-semibold transition-all ${
                          authServer === "cloud"
                            ? "border-sp-blue bg-sp-blue text-white"
                            : "border-sp-blue/25 bg-sp-blue-light/30 text-black"
                        }`}
                      >
                        ☁️ Cloud CMS
                      </button>
                      <button
                        type="button"
                        onClick={() => setAuthServer("onprem")}
                        className={`rounded-sp10 border px-3 py-2.5 text-xs font-semibold transition-all ${
                          authServer === "onprem"
                            ? "border-sp-blue bg-sp-blue text-white"
                            : "border-sp-blue/25 bg-sp-blue-light/30 text-black"
                        }`}
                      >
                        🏢 On-Premise
                      </button>
                    </div>
                    {authServer === "onprem" && (
                      <input
                        type="url"
                        required
                        value={authCustomUrl}
                        onChange={(e) => setAuthCustomUrl(e.target.value)}
                        placeholder={m.auth.serverUrlPlaceholder}
                        className="h-[46px] w-full rounded-sp10 border border-sp-blue/35 bg-sp-blue-light/20 px-4 text-sm text-black focus:border-sp-blue focus:bg-white focus:outline-none"
                      />
                    )}
                    <button
                      type="submit"
                      className="h-[50px] w-full rounded-sp10 bg-sp-blue text-[15px] font-semibold text-white transition-colors hover:bg-black"
                    >
                      {m.auth.openCmsBtn}
                    </button>
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-black/75">
                        {m.auth.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        placeholder={m.auth.emailPlaceholder}
                        className="h-[50px] w-full rounded-sp10 border border-sp-blue/35 bg-sp-blue-light/25 px-4 text-[15px] text-black placeholder-black/40 focus:border-sp-blue focus:bg-white focus:outline-none"
                      />
                    </div>

                    {authMode === "login" && (
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-black/75">
                          {m.auth.passwordLabel}
                        </label>
                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            required
                            value={authPassword}
                            onChange={(e) => setAuthPassword(e.target.value)}
                            placeholder={m.auth.passwordPlaceholder}
                            className="h-[50px] w-full rounded-sp10 border border-sp-blue/35 bg-sp-blue-light/25 pl-4 pr-11 text-[15px] text-black placeholder-black/40 focus:border-sp-blue focus:bg-white focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-xs font-semibold text-sp-blue hover:bg-sp-blue/10"
                          >
                            {showPassword ? "🙈" : "👁"}
                          </button>
                        </div>
                      </div>
                    )}

                    {authError && (
                      <p className="text-xs font-semibold text-red-600">
                        ⚠️ {authError}
                      </p>
                    )}

                    <div className="flex items-center justify-between text-xs">
                      {authMode === "login" ? (
                        <button
                          type="button"
                          onClick={() => setAuthMode("reset")}
                          className="font-semibold text-sp-blue hover:underline"
                        >
                          {m.auth.forgotPassword}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setAuthMode("login")}
                          className="font-semibold text-sp-blue hover:underline"
                        >
                          {m.auth.backToLogin}
                        </button>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={authStatus === "sending"}
                      className="h-[52px] w-full rounded-sp10 bg-sp-blue text-[16px] font-semibold text-white transition-colors hover:bg-black disabled:opacity-60"
                    >
                      {authStatus === "sending"
                        ? f.formSubmitting
                        : authMode === "login"
                        ? isGe
                          ? "კაბინეტში შესვლა"
                          : "Sign In to Portal"
                        : m.auth.resetSubmitBtn}
                    </button>
                  </>
                )}

                {onSwitchToRegister && (
                  <div className="border-t border-sp-blue-light pt-3 text-center">
                    <button
                      type="button"
                      onClick={onSwitchToRegister}
                      className="text-xs font-semibold text-sp-blue hover:underline"
                    >
                      {m.auth.switchToRegister}
                    </button>
                  </div>
                )}
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
