"use client";

import Link from "next/link";
import { usePreferences } from "@/components/PreferencesProvider";
import { translations } from "@/data/translations";

export default function NotFoundClient() {
  const { lang } = usePreferences();
  const root = translations[lang];
  const t = root.notFound;
  const nav = root.nav;

  const quickLinks = [
    { label: nav.about, href: "/#about" },
    { label: nav.services, href: "/#services" },
    { label: nav.work, href: "/#work" },
    { label: nav.skills, href: "/#skills" },
    { label: nav.contact, href: "/#contact" },
  ];

  return (
    <main className="relative flex min-h-[calc(100svh-76px)] items-center justify-center overflow-hidden bg-canvas px-5 py-12 sm:px-8 lg:px-10">
      {/* Soft ambient violet glow clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-violet/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-[300px] w-[300px] rounded-full bg-brand-lavender/85 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full bg-brand-lavender/75 blur-[100px]"
      />

      {/* Subtle architectural background arch echoing Hero portrait stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[380px] w-[320px] -translate-x-1/2 rounded-t-full border border-b-0 border-brand-violet/20 bg-surface/35 backdrop-blur-[2px] sm:h-[460px] sm:w-[440px]"
      />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-violet/25 bg-brand-lavender-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-violet">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-brand-violet"
          />
          {t.badge}
        </div>

        {/* Sculptural layered 404 centerpiece */}
        <div className="relative mt-5 flex items-center justify-center select-none">
          <span
            aria-hidden="true"
            className="watermark-outline pointer-events-none font-wordmark text-[clamp(6.5rem,20vw,12rem)] font-black leading-none tracking-[-0.04em] opacity-80"
          >
            404
          </span>

          <p className="absolute inset-0 flex items-center justify-center font-wordmark text-[clamp(5.2rem,16.5vw,9.8rem)] font-black leading-none tracking-[-0.04em]">
            <span className="text-ink">4</span>
            <span className="animate-float-soft mx-1.5 inline-flex h-[0.74em] w-[0.74em] items-center justify-center rounded-full border-2 border-brand-violet/30 bg-[linear-gradient(155deg,#a78bfa_0%,#6d28d9_58%,#4c1d95_100%)] text-white shadow-[0_18px_45px_-12px_rgba(109,40,217,0.55)]">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-[0.42em] w-[0.42em]"
                aria-hidden="true"
              >
                <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
              </svg>
            </span>
            <span className="text-ink">4</span>
          </p>
        </div>

        {/* Editorial Headline */}
        <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.7rem]">
          {t.titleStart}{" "}
          <span className="font-serif font-medium italic text-brand-violet">
            {t.titleAccent}
          </span>
        </h1>

        <p className="mx-auto mt-3.5 max-w-md text-sm leading-relaxed text-copy-secondary sm:text-[0.98rem]">
          {t.description}
        </p>

        {/* Primary Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#7c3aed] to-brand-violet px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(109,40,217,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:from-brand-violet hover:to-brand-violet-hover"
          >
            {t.backHomeBtn}
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>

          <Link
            href="/projects/forever-together"
            className="inline-flex items-center rounded-full border border-stroke bg-surface px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_8px_20px_-14px_rgba(15,23,42,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-violet hover:text-brand-violet"
          >
            {t.viewCaseStudyBtn}
          </Link>
        </div>

        {/* Quick-Jump Section Pills */}
        <div className="mt-10 border-t border-stroke/70 pt-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-copy-muted">
            {t.jumpLabel}
          </p>
          <nav
            aria-label="Quick navigation"
            className="mt-3 flex flex-wrap items-center justify-center gap-2"
          >
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-stroke bg-surface/90 px-4 py-1.5 text-xs font-semibold text-copy-secondary transition-colors hover:border-brand-violet hover:bg-brand-lavender-soft hover:text-brand-violet"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </main>
  );
}
