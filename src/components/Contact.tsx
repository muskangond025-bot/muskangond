"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePreferences } from "@/components/PreferencesProvider";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { contactLinks, siteConfig } from "@/data/portfolio";
import { translations } from "@/data/translations";

export default function Contact() {
  const { lang } = usePreferences();
  const t = translations[lang].contact;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorCode, setErrorCode] = useState<
    "NOT_CONFIGURED" | "GENERIC" | "NETWORK" | null
  >(null);
  const [errorCustom, setErrorCustom] = useState("");
  const [sentRefId, setSentRefId] = useState<string | null>(null);
  const loadedAtRef = useRef(0);

  useEffect(() => {
    if (sentRefId === null) {
      loadedAtRef.current = Date.now();
    }
  }, [sentRefId]);

  const errorText =
    errorCode === "NOT_CONFIGURED"
      ? t.quickNotConfigured
      : errorCode === "NETWORK"
        ? t.quickErrorNetwork
        : errorCode === "GENERIC"
          ? errorCustom || t.quickErrorGeneric
          : "";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setErrorCode(null);
    setErrorCustom("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "quick",
          fullName: name,
          email,
          projectDescription: message,
          websiteHp: honeypot,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        referenceId?: string;
        spamFiltered?: boolean;
        deliveryUrl?: string;
        web3Fields?: Record<string, string>;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        if (payload.code === "NOT_CONFIGURED") {
          setErrorCode("NOT_CONFIGURED");
        } else {
          setErrorCode("GENERIC");
          setErrorCustom(payload.error || "");
        }
        return;
      }

      // Honeypot/bot silently handled by server
      if (payload.spamFiltered) {
        setSentRefId(payload.referenceId ?? "MWS-NEW");
        return;
      }

      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (!accessKey || !payload.web3Fields) {
        setErrorCode("NOT_CONFIGURED");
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
        setErrorCode("GENERIC");
        setErrorCustom(web3Result.message || "");
        return;
      }

      setSentRefId(payload.referenceId ?? "MWS-NEW");
    } catch {
      setErrorCode("NETWORK");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setHoneypot("");
    setErrorCode(null);
    setErrorCustom("");
    setSentRefId(null);
    loadedAtRef.current = 0;
  };

  // Auto-reset the success card after 6 seconds so returning visitors see a fresh form
  useEffect(() => {
    if (!sentRefId) return;
    const timer = setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
      setHoneypot("");
      setErrorCode(null);
      setErrorCustom("");
      setSentRefId(null);
      loadedAtRef.current = 0;
    }, 6000);
    return () => clearTimeout(timer);
  }, [sentRefId]);

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-stroke/60 bg-dot-grid py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-[380px] w-[380px] rounded-full bg-brand-lavender/65 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="07"
          eyebrow={t.eyebrow}
          watermark="CONTACT"
          titleStart={t.titleStart}
          titleAccent={t.titleAccent}
          subtitle={t.subtitle}
        />

        <Reveal delay={80}>
          <div className="mt-14 grid min-w-0 overflow-hidden rounded-3xl border border-stroke bg-surface shadow-[0_32px_70px_-34px_rgba(15,23,42,0.28)] lg:grid-cols-12">
            {/* Left Dark Obsidian Info Panel */}
            <div className="bg-obsidian-dots relative min-w-0 overflow-hidden p-6 text-white sm:p-10 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-violet/35 blur-[80px]"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-violet/40 bg-brand-violet/15 px-3.5 py-1 text-xs font-semibold text-[#e8e0ff]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-brand-violet"
                  />
                  {t.availableBadge}
                </span>

                <h3 className="mt-6 font-display text-2xl font-bold leading-snug sm:text-3xl">
                  {t.panelHeading}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-copy-on-dark">
                  {t.panelText}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <Link
                    href="/start-project"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-violet px-4 py-2.5 text-xs font-semibold text-white shadow-[0_10px_24px_-10px_rgba(109,40,217,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-violet-hover"
                  >
                    {t.startProjectBtn}
                    <span aria-hidden="true">→</span>
                  </Link>

                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-stroke-on-dark bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-violet hover:bg-white/[0.12]"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                    {t.whatsappBtn}
                  </a>

                  <a
                    href={siteConfig.instagramProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-stroke-on-dark bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-violet hover:bg-white/[0.12]"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    {t.instagramBtn}
                  </a>
                </div>

                <ul className="mt-7 space-y-3">
                  {contactLinks.map((item) => {
                    const key = item.label.toLowerCase() as keyof typeof t.rowNotes;
                    return (
                      <li
                        key={item.label}
                        className="rounded-2xl border border-stroke-on-dark/80 bg-white/[0.04] p-4 transition-colors hover:border-brand-violet/60"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e8e0ff]">
                            {key === "email" ? t.emailWord : item.label}
                          </span>
                          <span className="text-[10px] text-copy-on-dark">
                            {t.rowNotes[key] ?? item.note}
                          </span>
                        </div>

                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.external ? "_blank" : undefined}
                            rel={item.external ? "noopener noreferrer" : undefined}
                            className="mt-1.5 flex items-center justify-between gap-3 text-sm font-semibold text-white transition-colors hover:text-[#e8e0ff]"
                          >
                            <span className="break-all">{item.value}</span>
                            <span aria-hidden="true" className="shrink-0">
                              ↗
                            </span>
                          </a>
                        ) : (
                          <p className="mt-1.5 text-sm italic text-copy-on-dark">
                            {item.value}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Right Surface Enquiry Form */}
            <div className="min-w-0 p-6 sm:p-10 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-violet">
                {t.formEyebrow}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                {t.formHeading}
              </h3>

              {sentRefId ? (
                <div className="mt-6 rounded-2xl border border-brand-violet/30 bg-brand-lavender-soft/60 p-6 text-center">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-violet text-white">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <h4 className="mt-4 font-display text-xl font-bold text-ink">
                    {t.quickSuccessTitle}
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-copy-secondary">
                    {t.quickSuccessText}
                  </p>
                  <p className="mt-3 inline-flex rounded-full bg-surface px-3 py-1 text-xs font-bold tracking-wider text-brand-violet">
                    {sentRefId}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full border border-stroke bg-surface px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-brand-violet hover:text-brand-violet"
                    >
                      {t.quickSendAnother}
                    </button>
                    <Link
                      href="/start-project"
                      onClick={handleReset}
                      className="rounded-full bg-brand-violet px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-violet-hover"
                    >
                      {t.startProjectBtn} →
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-hp">Leave blank</label>
                    <input
                      id="contact-hp"
                      name="website_hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-ink"
                      >
                        {t.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        minLength={2}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.namePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-stroke bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-copy-muted/70 focus:border-brand-violet focus:bg-surface"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-ink"
                      >
                        {t.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.emailPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-stroke bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-copy-muted/70 focus:border-brand-violet focus:bg-surface"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-ink"
                    >
                      {t.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      minLength={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.messagePlaceholder}
                      className="mt-1.5 w-full resize-none rounded-xl border border-stroke bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-copy-muted/70 focus:border-brand-violet focus:bg-surface"
                    />
                  </div>

                  {errorText && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs leading-relaxed text-rose-600 dark:text-rose-300"
                    >
                      {errorText}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-violet px-8 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(109,40,217,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-violet-hover disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting ? t.submittingBtn : t.submitBtn}
                      {!isSubmitting && <span aria-hidden="true">→</span>}
                    </button>

                    <p className="text-xs text-copy-muted">
                      {t.formHelper}{" "}
                      <span className="font-medium text-ink">
                        {siteConfig.contactEmail}
                      </span>
                    </p>
                  </div>

                  <p className="border-t border-stroke/60 pt-3.5 text-xs text-copy-muted">
                    {t.quickFullFormHint}{" "}
                    <Link
                      href="/start-project"
                      className="font-semibold text-brand-violet underline decoration-brand-violet/35 underline-offset-4 hover:text-brand-violet-hover"
                    >
                      {t.startProjectBtn} →
                    </Link>
                  </p>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
