"use client";

import Link from "next/link";
import { usePreferences } from "@/components/PreferencesProvider";
import ProjectEnquiryForm from "@/components/ProjectEnquiryForm";
import { enquiryCopy } from "@/data/enquiry";

export default function StartProjectClient() {
  const { lang } = usePreferences();
  const t = enquiryCopy[lang];

  return (
    <main className="relative overflow-hidden bg-canvas pb-24 pt-6 md:pb-32 md:pt-10">
      {/* Subtle ambient violet glow clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-[420px] w-[420px] rounded-full bg-brand-violet/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-24 h-[360px] w-[360px] rounded-full bg-brand-lavender/65 blur-[110px]"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-4 py-2 text-xs font-semibold text-copy-secondary transition-colors hover:border-brand-violet hover:text-brand-violet"
        >
          ← {t.backToHome}
        </Link>

        <header className="mx-auto mt-8 max-w-2xl text-center">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-copy-secondary">
            <span
              aria-hidden="true"
              className="inline-block h-px w-6 bg-brand-violet/45"
            />
            <span>{t.eyebrow}</span>
            <span
              aria-hidden="true"
              className="inline-block h-px w-6 bg-brand-violet/45"
            />
          </p>

          <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-[-0.03em] text-ink sm:text-5xl">
            {t.titleStart}{" "}
            <span className="text-brand-violet">{t.titleAccent}</span>
          </h1>

          <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-copy-secondary sm:text-base">
            {t.subtitle}
          </p>
        </header>

        <div className="mt-10 sm:mt-12">
          <ProjectEnquiryForm />
        </div>
      </div>
    </main>
  );
}
