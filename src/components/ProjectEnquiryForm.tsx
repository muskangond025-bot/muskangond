"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePreferences } from "@/components/PreferencesProvider";
import {
  backendFeatureIds,
  budgetIds,
  countryCodes,
  enquiryCopy,
  featureIds,
  pagesByWebsiteType,
  timelineIds,
  websiteTypeIds,
  type BudgetId,
  type FeatureId,
  type TimelineId,
  type WebsiteTypeId,
} from "@/data/enquiry";
import { siteConfig } from "@/data/portfolio";
import {
  validateStep1,
  validateStep2,
  validateStep3,
  type EnquiryValidationErrors,
} from "@/lib/enquiry";

const TOTAL_STEPS = 3;

export default function ProjectEnquiryForm() {
  const { lang } = usePreferences();
  const t = enquiryCopy[lang];

  const [step, setStep] = useState(0);
  const [maxReachedStep, setMaxReachedStep] = useState(0);

  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [brandName, setBrandName] = useState("");

  const [websiteType, setWebsiteType] = useState<WebsiteTypeId | "">("");
  const [selectedPages, setSelectedPages] = useState<string[]>([]);
  const [otherPagesText, setOtherPagesText] = useState("");
  const [additionalFeatures, setAdditionalFeatures] = useState<FeatureId[]>([]);
  const [otherFeatureText, setOtherFeatureText] = useState("");

  const [budget, setBudget] = useState<BudgetId | "">("");
  const [timeline, setTimeline] = useState<TimelineId | "">("");
  const [referenceUrl, setReferenceUrl] = useState("");
  const [projectDescription, setProjectDescription] = useState("");

  // Hidden spam trap + render timestamp (set in effect for React Compiler purity)
  const [websiteHp, setWebsiteHp] = useState("");
  const formLoadedAtRef = useRef<number>(0);

  // Validation & submission state
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submitErrorCode, setSubmitErrorCode] = useState<
    "NOT_CONFIGURED" | "RATE_LIMITED" | "NETWORK" | "GENERIC" | null
  >(null);
  const [submitErrorCustom, setSubmitErrorCustom] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successRefId, setSuccessRefId] = useState<string | null>(null);

  const submitError =
    submitErrorCode === "NOT_CONFIGURED"
      ? t.notConfiguredError
      : submitErrorCode === "RATE_LIMITED"
        ? submitErrorCustom || t.rateLimitError
        : submitErrorCode === "NETWORK"
          ? t.networkError
          : submitErrorCode === "GENERIC"
            ? submitErrorCustom || t.genericError
            : "";

  const clearSubmitError = () => {
    setSubmitErrorCode(null);
    setSubmitErrorCustom("");
  };

  const cardTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (successRefId === null) {
      formLoadedAtRef.current = Date.now();
    }
  }, [successRefId]);

  const scrollToFormTop = () => {
    cardTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const clearFieldError = (field: keyof EnquiryValidationErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleWebsiteTypeChange = (nextType: WebsiteTypeId) => {
    setWebsiteType(nextType);
    // Reset dynamic page options when type changes so stale pages don't leak
    setSelectedPages(nextType === "other" ? ["other"] : []);
    if (nextType !== "other") {
      setOtherPagesText("");
    }
    clearFieldError("websiteType");
    clearFieldError("selectedPages");
    clearFieldError("otherPagesText");
  };

  const togglePage = (pageId: string) => {
    setSelectedPages((prev) =>
      prev.includes(pageId)
        ? prev.filter((item) => item !== pageId)
        : [...prev, pageId]
    );
    clearFieldError("selectedPages");
    if (pageId === "other") clearFieldError("otherPagesText");
  };

  const toggleFeature = (featureId: FeatureId) => {
    setAdditionalFeatures((prev) =>
      prev.includes(featureId)
        ? prev.filter((item) => item !== featureId)
        : [...prev, featureId]
    );
  };

  const goNext = () => {
    clearSubmitError();
    if (step === 0) {
      const stepErrors = validateStep1({ fullName, email, countryCode, phone });
      setErrors(stepErrors);
      if (Object.keys(stepErrors).length > 0) return;
    } else if (step === 1) {
      const stepErrors = validateStep2({
        websiteType,
        selectedPages,
        otherPagesText,
      });
      setErrors(stepErrors);
      if (Object.keys(stepErrors).length > 0) return;
    }

    const nextStep = Math.min(step + 1, TOTAL_STEPS - 1);
    setStep(nextStep);
    setMaxReachedStep((prev) => Math.max(prev, nextStep));
    scrollToFormTop();
  };

  const goBack = () => {
    clearSubmitError();
    setStep((prev) => Math.max(prev - 1, 0));
    scrollToFormTop();
  };

  const jumpToStep = (target: number) => {
    if (target <= maxReachedStep && !isSubmitting) {
      clearSubmitError();
      setStep(target);
      scrollToFormTop();
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    // Pressing Enter on Step 1 or 2 advances cleanly instead of premature submit
    if (step < TOTAL_STEPS - 1) {
      goNext();
      return;
    }

    clearSubmitError();
    const step1Errors = validateStep1({ fullName, email, countryCode, phone });
    if (Object.keys(step1Errors).length > 0) {
      setErrors(step1Errors);
      setStep(0);
      scrollToFormTop();
      return;
    }

    const step2Errors = validateStep2({
      websiteType,
      selectedPages,
      otherPagesText,
    });
    if (Object.keys(step2Errors).length > 0) {
      setErrors(step2Errors);
      setStep(1);
      scrollToFormTop();
      return;
    }

    const step3Errors = validateStep3({ referenceUrl, projectDescription });
    if (Object.keys(step3Errors).length > 0) {
      setErrors(step3Errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          countryCode,
          phone,
          brandName,
          websiteType,
          selectedPages,
          otherPagesText,
          additionalFeatures,
          otherFeatureText,
          budget,
          timeline,
          referenceUrl,
          projectDescription,
          websiteHp,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        referenceId?: string;
        spamFiltered?: boolean;
        deliveryUrl?: string;
        web3Fields?: Record<string, string>;
        errors?: EnquiryValidationErrors;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors && Object.keys(payload.errors).length > 0) {
          setErrors(payload.errors);
          if (
            payload.errors.fullName ||
            payload.errors.email ||
            payload.errors.phone
          ) {
            setStep(0);
          } else if (
            payload.errors.websiteType ||
            payload.errors.selectedPages ||
            payload.errors.otherPagesText
          ) {
            setStep(1);
          }
          scrollToFormTop();
        } else if (payload.code === "NOT_CONFIGURED") {
          setSubmitErrorCode("NOT_CONFIGURED");
        } else if (
          payload.code === "RATE_LIMITED" ||
          payload.code === "DUPLICATE"
        ) {
          setSubmitErrorCode("RATE_LIMITED");
          setSubmitErrorCustom(payload.error || "");
        } else {
          setSubmitErrorCode("GENERIC");
          setSubmitErrorCustom(payload.error || "");
        }
        return;
      }

      // Honeypot/bot silently handled by server
      if (payload.spamFiltered) {
        setSuccessRefId(payload.referenceId ?? "MWS-NEW");
        scrollToFormTop();
        return;
      }

      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (!accessKey || !payload.web3Fields) {
        setSubmitErrorCode("NOT_CONFIGURED");
        return;
      }

      // Web3Forms free tier blocks server-side calls (Cloudflare 403),
      // so submit the server-validated payload directly from the browser.
      const web3Res = await fetch(
        payload.deliveryUrl || "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            ...payload.web3Fields,
          }),
        }
      );

      const web3Result = (await web3Res.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (!web3Res.ok || web3Result.success !== true) {
        setSubmitErrorCode("GENERIC");
        setSubmitErrorCustom(web3Result.message || "");
        return;
      }

      setSuccessRefId(payload.referenceId ?? "MWS-NEW");
      scrollToFormTop();
    } catch {
      setSubmitErrorCode("NETWORK");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setCountryCode("+91");
    setPhone("");
    setBrandName("");
    setWebsiteType("");
    setSelectedPages([]);
    setOtherPagesText("");
    setAdditionalFeatures([]);
    setOtherFeatureText("");
    setBudget("");
    setTimeline("");
    setReferenceUrl("");
    setProjectDescription("");
    setWebsiteHp("");
    setErrors({});
    clearSubmitError();
    setSuccessRefId(null);
    setStep(0);
    setMaxReachedStep(0);
    formLoadedAtRef.current = 0;
    scrollToFormTop();
  };

  const dynamicPages =
    websiteType && websiteType !== "other"
      ? [...pagesByWebsiteType[websiteType], "other"]
      : [];

  const summaryPagesText =
    websiteType === "other"
      ? otherPagesText.trim() || t.summaryNotProvided
      : selectedPages.length > 0
        ? selectedPages
            .map((p) =>
              p === "other" && otherPagesText.trim()
                ? `${t.pages.other} (${otherPagesText.trim()})`
                : (t.pages[p] ?? p)
            )
            .join(", ")
        : t.summaryNotProvided;

  if (successRefId) {
    return (
      <div
        ref={cardTopRef}
        className="mx-auto max-w-2xl scroll-mt-24 rounded-3xl border border-stroke bg-surface p-7 text-center shadow-[0_28px_65px_-30px_rgba(15,23,42,0.22)] sm:p-12"
      >
        <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-lavender-soft text-brand-violet">
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-violet/25 bg-brand-lavender-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-violet">
          {t.successBadge}
        </p>

        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {t.successTitle}
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-copy-secondary sm:text-base">
          {t.successText}
        </p>

        <div className="mx-auto mt-7 max-w-md rounded-2xl border border-stroke bg-canvas p-5 text-left text-sm">
          <div className="flex items-center justify-between gap-4 border-b border-stroke/70 pb-3">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-copy-muted">
              {t.successRefLabel}
            </span>
            <span className="rounded-full bg-brand-lavender-soft px-3 py-0.5 font-display text-xs font-bold tracking-wider text-brand-violet">
              {successRefId}
            </span>
          </div>
          <dl className="mt-3 space-y-2">
            <div className="flex justify-between gap-4">
              <dt className="text-copy-muted">{t.fullNameLabel}</dt>
              <dd className="font-semibold text-ink">{fullName}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-copy-muted">{t.websiteTypeLabel}</dt>
              <dd className="text-right font-semibold text-ink">
                {websiteType ? t.websiteTypes[websiteType] : t.summaryNotProvided}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-copy-muted">{t.emailLabel}</dt>
              <dd className="break-all text-right font-medium text-ink">
                {email}
              </dd>
            </div>
          </dl>
        </div>

        <p className="mt-5 text-xs font-medium text-copy-muted">
          {t.successReplyNote}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand-violet px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(109,40,217,0.5)] transition-all hover:-translate-y-0.5 hover:bg-brand-violet-hover"
          >
            {t.successHomeBtn}
          </Link>

          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand-violet hover:text-brand-violet"
          >
            {t.successWhatsappBtn} ↗
          </a>
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="mt-5 text-xs font-semibold text-copy-muted underline decoration-stroke underline-offset-4 transition-colors hover:text-brand-violet"
        >
          {t.successNewBtn}
        </button>
      </div>
    );
  }

  const progressPct = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <div ref={cardTopRef} className="mx-auto max-w-3xl scroll-mt-24">
      {/* Progress Bar & Clickable Stepper */}
      <div className="mb-8 rounded-2xl border border-stroke bg-surface p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          {t.steps.map((s, idx) => {
            const isCurrent = idx === step;
            const isDone = idx < step;
            const isClickable = idx <= maxReachedStep;
            return (
              <button
                key={s.short}
                type="button"
                disabled={!isClickable}
                onClick={() => jumpToStep(idx)}
                className={`flex flex-1 items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition-colors sm:px-3 ${
                  isClickable ? "cursor-pointer hover:bg-canvas" : "cursor-default"
                }`}
              >
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold transition-colors ${
                    isCurrent
                      ? "bg-brand-violet text-white shadow-[0_6px_16px_-4px_rgba(109,40,217,0.55)]"
                      : isDone
                        ? "bg-brand-lavender-soft text-brand-violet"
                        : "border border-stroke bg-canvas text-copy-muted"
                  }`}
                >
                  {isDone ? "✓" : idx + 1}
                </span>
                <span className="min-w-0">
                  <span className="hidden text-[10px] font-semibold uppercase tracking-[0.12em] text-copy-muted sm:block">
                    {t.stepOf} 0{idx + 1}
                  </span>
                  <span
                    className={`block truncate text-xs font-bold sm:text-sm ${
                      isCurrent ? "text-ink" : "text-copy-secondary"
                    }`}
                  >
                    {s.short}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          aria-hidden="true"
          className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-canvas"
        >
          <div
            className="h-full rounded-full bg-brand-violet transition-all duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-3xl border border-stroke bg-surface p-6 shadow-[0_28px_65px_-34px_rgba(15,23,42,0.22)] sm:p-10"
      >
        {/* Hidden Honeypot Anti-Spam Field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website_hp">Leave this field empty</label>
          <input
            id="website_hp"
            name="website_hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteHp}
            onChange={(e) => setWebsiteHp(e.target.value)}
          />
        </div>

        {/* STEP 1: Contact Details */}
        {step === 0 && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-violet">
                {t.stepOf} 01 / 03
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-ink sm:text-3xl">
                {t.sectionATitle}
              </h2>
              <p className="mt-1.5 text-sm text-copy-secondary">
                {t.sectionASubtitle}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="enq-fullname"
                  className="block text-xs font-semibold text-ink"
                >
                  {t.fullNameLabel}{" "}
                  <span className="text-rose-500" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="enq-fullname"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clearFieldError("fullName");
                  }}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? "err-fullname" : undefined}
                  placeholder={t.fullNamePlaceholder}
                  className={`mt-1.5 w-full rounded-xl border bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-copy-muted/70 focus:bg-surface ${
                    errors.fullName
                      ? "border-rose-500 focus:border-rose-500"
                      : "border-stroke focus:border-brand-violet"
                  }`}
                />
                {errors.fullName && (
                  <p id="err-fullname" role="alert" className="mt-1.5 text-xs font-medium text-rose-500">
                    {t.validation[errors.fullName]}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enq-email"
                  className="block text-xs font-semibold text-ink"
                >
                  {t.emailLabel}{" "}
                  <span className="text-rose-500" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="enq-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError("email");
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "err-email" : undefined}
                  placeholder={t.emailPlaceholder}
                  className={`mt-1.5 w-full rounded-xl border bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-copy-muted/70 focus:bg-surface ${
                    errors.email
                      ? "border-rose-500 focus:border-rose-500"
                      : "border-stroke focus:border-brand-violet"
                  }`}
                />
                {errors.email && (
                  <p id="err-email" role="alert" className="mt-1.5 text-xs font-medium text-rose-500">
                    {t.validation[errors.email]}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enq-phone"
                  className="block text-xs font-semibold text-ink"
                >
                  {t.phoneLabel}{" "}
                  <span className="text-rose-500" aria-hidden="true">
                    *
                  </span>
                </label>
                <div className="mt-1.5 flex gap-2">
                  <select
                    id="enq-country-code"
                    name="countryCode"
                    aria-label="Country code"
                    value={countryCode}
                    onChange={(e) => {
                      setCountryCode(e.target.value);
                      clearFieldError("phone");
                    }}
                    className="w-[106px] shrink-0 rounded-xl border border-stroke bg-canvas px-2.5 py-3 text-sm font-medium text-ink outline-none transition-colors focus:border-brand-violet focus:bg-surface"
                  >
                    {countryCodes.map((cc) => (
                      <option key={cc.code} value={cc.code}>
                        {cc.iso} {cc.code}
                      </option>
                    ))}
                  </select>
                  <input
                    id="enq-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearFieldError("phone");
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "err-phone" : undefined}
                    placeholder={t.phonePlaceholder}
                    className={`min-w-0 flex-1 rounded-xl border bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-copy-muted/70 focus:bg-surface ${
                      errors.phone
                        ? "border-rose-500 focus:border-rose-500"
                        : "border-stroke focus:border-brand-violet"
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p id="err-phone" role="alert" className="mt-1.5 text-xs font-medium text-rose-500">
                    {t.validation[errors.phone]}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="enq-brand"
                  className="flex items-center gap-2 text-xs font-semibold text-ink"
                >
                  <span>{t.brandNameLabel}</span>
                  <span className="rounded-full bg-canvas px-2 py-0.5 text-[10px] font-medium text-copy-muted">
                    {t.optionalTag}
                  </span>
                </label>
                <input
                  id="enq-brand"
                  name="brandName"
                  type="text"
                  autoComplete="organization"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder={t.brandNamePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-stroke bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-copy-muted/70 focus:border-brand-violet focus:bg-surface"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Website Requirements */}
        {step === 1 && (
          <div className="space-y-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-violet">
                {t.stepOf} 02 / 03
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-ink sm:text-3xl">
                {t.sectionBTitle}
              </h2>
              <p className="mt-1.5 text-sm text-copy-secondary">
                {t.sectionBSubtitle}
              </p>
            </div>

            {/* Website Type Radio Grid */}
            <fieldset>
              <legend className="block text-xs font-semibold text-ink">
                {t.websiteTypeLabel}{" "}
                <span className="text-rose-500" aria-hidden="true">
                  *
                </span>
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {websiteTypeIds.map((typeId) => {
                  const selected = websiteType === typeId;
                  return (
                    <button
                      key={typeId}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleWebsiteTypeChange(typeId)}
                      className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                        selected
                          ? "border-brand-violet bg-brand-lavender-soft text-brand-violet shadow-[0_8px_20px_-14px_rgba(109,40,217,0.45)]"
                          : "border-stroke bg-canvas text-ink hover:border-brand-violet/50"
                      }`}
                    >
                      <span>{t.websiteTypes[typeId]}</span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] ${
                          selected
                            ? "border-brand-violet bg-brand-violet text-white"
                            : "border-stroke bg-surface"
                        }`}
                      >
                        {selected ? "✓" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.websiteType && (
                <p role="alert" className="mt-2 text-xs font-medium text-rose-500">
                  {t.validation[errors.websiteType]}
                </p>
              )}
            </fieldset>

            {/* Dynamic Required Pages */}
            {websiteType && (
              <fieldset className="border-t border-stroke/70 pt-6">
                <legend className="block text-xs font-semibold text-ink">
                  {t.pagesLabel}{" "}
                  <span className="text-rose-500" aria-hidden="true">
                    *
                  </span>
                </legend>
                {websiteType !== "other" && (
                  <>
                    <p className="mt-1 text-xs text-copy-muted">{t.pagesHint}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {dynamicPages.map((pageId) => {
                        const checked = selectedPages.includes(pageId);
                        return (
                          <button
                            key={pageId}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => togglePage(pageId)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                              checked
                                ? "border-brand-violet bg-brand-violet text-white"
                                : "border-stroke bg-canvas text-ink hover:border-brand-violet/60"
                            }`}
                          >
                            <span aria-hidden="true">{checked ? "✓" : "+"}</span>
                            {t.pages[pageId] ?? pageId}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {(websiteType === "other" || selectedPages.includes("other")) && (
                  <div className="mt-4">
                    <label
                      htmlFor="enq-other-pages"
                      className="block text-xs font-semibold text-ink"
                    >
                      {t.otherPagesLabel}{" "}
                      <span className="text-rose-500" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="enq-other-pages"
                      name="otherPagesText"
                      type="text"
                      value={otherPagesText}
                      onChange={(e) => {
                        setOtherPagesText(e.target.value);
                        clearFieldError("otherPagesText");
                      }}
                      placeholder={t.otherPagesPlaceholder}
                      className={`mt-1.5 w-full rounded-xl border bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-copy-muted/70 focus:bg-surface ${
                        errors.otherPagesText
                          ? "border-rose-500 focus:border-rose-500"
                          : "border-stroke focus:border-brand-violet"
                      }`}
                    />
                  </div>
                )}

                {errors.selectedPages && (
                  <p role="alert" className="mt-2 text-xs font-medium text-rose-500">
                    {t.validation[errors.selectedPages]}
                  </p>
                )}
                {errors.otherPagesText && (
                  <p role="alert" className="mt-2 text-xs font-medium text-rose-500">
                    {t.validation[errors.otherPagesText]}
                  </p>
                )}
              </fieldset>
            )}

            {/* Additional Features */}
            <fieldset className="border-t border-stroke/70 pt-6">
              <legend className="flex items-center gap-2 text-xs font-semibold text-ink">
                <span>{t.featuresLabel}</span>
                <span className="rounded-full bg-canvas px-2 py-0.5 text-[10px] font-medium text-copy-muted">
                  {t.optionalTag}
                </span>
              </legend>
              <p className="mt-1 text-xs text-copy-muted">{t.featuresHint}</p>

              <div className="mt-3 flex flex-wrap gap-2">
                {featureIds.map((featureId) => {
                  const checked = additionalFeatures.includes(featureId);
                  const needsBackend = backendFeatureIds.includes(featureId);
                  return (
                    <button
                      key={featureId}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleFeature(featureId)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                        checked
                          ? "border-brand-violet bg-brand-violet text-white"
                          : "border-stroke bg-canvas text-ink hover:border-brand-violet/60"
                      }`}
                    >
                      <span aria-hidden="true">{checked ? "✓" : "+"}</span>
                      <span>{t.features[featureId]}</span>
                      {needsBackend && (
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide ${
                            checked
                              ? "bg-white/20 text-white"
                              : "bg-brand-lavender-soft text-brand-violet"
                          }`}
                        >
                          {t.backendBadge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 rounded-xl bg-canvas p-3 text-xs leading-relaxed text-copy-muted">
                {t.backendNote}
              </p>

              {additionalFeatures.includes("other") && (
                <div className="mt-4">
                  <label
                    htmlFor="enq-other-feature"
                    className="block text-xs font-semibold text-ink"
                  >
                    {t.otherFeatureLabel}
                  </label>
                  <input
                    id="enq-other-feature"
                    name="otherFeatureText"
                    type="text"
                    value={otherFeatureText}
                    onChange={(e) => setOtherFeatureText(e.target.value)}
                    placeholder={t.otherFeaturePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-stroke bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-copy-muted/70 focus:border-brand-violet focus:bg-surface"
                  />
                </div>
              )}
            </fieldset>
          </div>
        )}

        {/* STEP 3: Project Planning */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-violet">
                {t.stepOf} 03 / 03
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-ink sm:text-3xl">
                {t.sectionCTitle}
              </h2>
              <p className="mt-1.5 text-sm text-copy-secondary">
                {t.sectionCSubtitle}
              </p>
            </div>

            {/* Budget */}
            <fieldset>
              <legend className="flex items-center gap-2 text-xs font-semibold text-ink">
                <span>{t.budgetLabel}</span>
                <span className="rounded-full bg-canvas px-2 py-0.5 text-[10px] font-medium text-copy-muted">
                  {t.optionalTag}
                </span>
              </legend>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {budgetIds.map((id) => {
                  const selected = budget === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setBudget(selected ? "" : id)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                        selected
                          ? "border-brand-violet bg-brand-violet text-white"
                          : "border-stroke bg-canvas text-ink hover:border-brand-violet/60"
                      }`}
                    >
                      {t.budgets[id]}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Timeline */}
            <fieldset>
              <legend className="flex items-center gap-2 text-xs font-semibold text-ink">
                <span>{t.timelineLabel}</span>
                <span className="rounded-full bg-canvas px-2 py-0.5 text-[10px] font-medium text-copy-muted">
                  {t.optionalTag}
                </span>
              </legend>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {timelineIds.map((id) => {
                  const selected = timeline === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setTimeline(selected ? "" : id)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                        selected
                          ? "border-brand-violet bg-brand-violet text-white"
                          : "border-stroke bg-canvas text-ink hover:border-brand-violet/60"
                      }`}
                    >
                      {t.timelines[id]}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Reference URL */}
            <div>
              <label
                htmlFor="enq-reference-url"
                className="flex items-center gap-2 text-xs font-semibold text-ink"
              >
                <span>{t.referenceUrlLabel}</span>
                <span className="rounded-full bg-canvas px-2 py-0.5 text-[10px] font-medium text-copy-muted">
                  {t.optionalTag}
                </span>
              </label>
              <input
                id="enq-reference-url"
                name="referenceUrl"
                type="url"
                value={referenceUrl}
                onChange={(e) => {
                  setReferenceUrl(e.target.value);
                  clearFieldError("referenceUrl");
                }}
                aria-invalid={Boolean(errors.referenceUrl)}
                aria-describedby={errors.referenceUrl ? "err-refurl" : undefined}
                placeholder={t.referenceUrlPlaceholder}
                className={`mt-1.5 w-full rounded-xl border bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-copy-muted/70 focus:bg-surface ${
                  errors.referenceUrl
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-stroke focus:border-brand-violet"
                }`}
              />
              {errors.referenceUrl && (
                <p id="err-refurl" role="alert" className="mt-1.5 text-xs font-medium text-rose-500">
                  {t.validation[errors.referenceUrl]}
                </p>
              )}
            </div>

            {/* Project Description */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="enq-description"
                  className="block text-xs font-semibold text-ink"
                >
                  {t.descriptionLabel}{" "}
                  <span className="text-rose-500" aria-hidden="true">
                    *
                  </span>
                </label>
                <span className="text-[11px] tabular-nums text-copy-muted">
                  {projectDescription.length} / 3000
                </span>
              </div>
              <textarea
                id="enq-description"
                name="projectDescription"
                rows={5}
                maxLength={3000}
                required
                value={projectDescription}
                onChange={(e) => {
                  setProjectDescription(e.target.value);
                  clearFieldError("projectDescription");
                }}
                aria-invalid={Boolean(errors.projectDescription)}
                aria-describedby={
                  errors.projectDescription ? "err-description" : undefined
                }
                placeholder={t.descriptionPlaceholder}
                className={`mt-1.5 w-full resize-y rounded-xl border bg-canvas px-4 py-3 text-sm leading-relaxed text-ink outline-none transition-colors placeholder:text-copy-muted/70 focus:bg-surface ${
                  errors.projectDescription
                    ? "border-rose-500 focus:border-rose-500"
                    : "border-stroke focus:border-brand-violet"
                }`}
              />
              {errors.projectDescription && (
                <p
                  id="err-description"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-rose-500"
                >
                  {t.validation[errors.projectDescription]}
                </p>
              )}
            </div>

            {/* Compact Pre-Submit Summary */}
            <div className="rounded-2xl border border-stroke/80 bg-canvas p-4 text-xs sm:p-5">
              <p className="font-semibold uppercase tracking-[0.12em] text-brand-violet">
                {t.summaryTitle}
              </p>
              <dl className="mt-3 grid gap-2 sm:grid-cols-2">
                <div>
                  <dt className="text-copy-muted">{t.fullNameLabel}</dt>
                  <dd className="font-semibold text-ink">
                    {fullName || t.summaryNotProvided}
                  </dd>
                </div>
                <div>
                  <dt className="text-copy-muted">{t.phoneLabel}</dt>
                  <dd className="font-semibold text-ink">
                    {phone ? `${countryCode} ${phone}` : t.summaryNotProvided}
                  </dd>
                </div>
                <div>
                  <dt className="text-copy-muted">{t.websiteTypeLabel}</dt>
                  <dd className="font-semibold text-ink">
                    {websiteType
                      ? t.websiteTypes[websiteType]
                      : t.summaryNotProvided}
                  </dd>
                </div>
                <div>
                  <dt className="text-copy-muted">{t.pagesLabel}</dt>
                  <dd className="font-semibold text-ink">{summaryPagesText}</dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {/* Server Error Banner */}
        {submitError && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-600 dark:text-rose-300"
          >
            <p className="font-bold">{t.errorTitle}</p>
            <p className="mt-1 text-xs leading-relaxed">{submitError}</p>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-stroke/70 pt-6">
          {step > 0 ? (
            <button
              type="button"
              onClick={goBack}
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand-violet hover:text-brand-violet disabled:opacity-50"
            >
              ← {t.prevBtn}
            </button>
          ) : (
            <span className="text-xs text-copy-muted">
              <span className="text-rose-500">*</span> {t.requiredHint}
            </span>
          )}

          {step < TOTAL_STEPS - 1 ? (
            <button
              key="btn-next"
              type="button"
              onClick={goNext}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-violet px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(109,40,217,0.5)] transition-all hover:-translate-y-0.5 hover:bg-brand-violet-hover"
            >
              {t.nextBtn}
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </button>
          ) : (
            <button
              key="btn-submit"
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-full bg-brand-violet px-8 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(109,40,217,0.5)] transition-all hover:-translate-y-0.5 hover:bg-brand-violet-hover disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="opacity-25"
                    />
                    <path
                      fill="currentColor"
                      d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4Z"
                      className="opacity-90"
                    />
                  </svg>
                  {t.submittingBtn}
                </>
              ) : (
                <>
                  {t.submitBtn} <span aria-hidden="true">→</span>
                </>
              )}
            </button>
          )}
        </div>
      </form>

      <p className="mt-5 text-center text-xs text-copy-muted">{t.privacyNote}</p>
    </div>
  );
}
