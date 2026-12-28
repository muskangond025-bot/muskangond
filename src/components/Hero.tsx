"use client";

import Link from "next/link";
import HeroShowcaseCard from "@/components/HeroShowcaseCard";
import { usePreferences } from "@/components/PreferencesProvider";
import TypewriterRole from "@/components/TypewriterRole";
import { siteConfig } from "@/data/portfolio";
import { translations } from "@/data/translations";

export default function Hero() {
  const { lang } = usePreferences();
  const t = translations[lang].hero;
  const repeatedMarquee = [...t.marqueeItems, ...t.marqueeItems];

  return (
    <section id="home" className="relative overflow-hidden bg-canvas">
      {/* Soft lavender ambient glow clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[520px] w-[520px] rounded-full bg-brand-violet/14 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-24 h-[380px] w-[380px] rounded-full bg-brand-lavender/65 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-0 pt-4 sm:px-8 lg:px-10 lg:pt-2">
        {/* Centered Greeting + Dual-Tone H1 + Typewriter Role */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-serif text-lg font-medium italic text-brand-violet sm:text-xl">
            {t.greeting}
          </p>

          <h1 className="mt-1 font-display text-[2.45rem] font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.75rem]">
            {t.iam}{" "}
            <span className="text-brand-violet">{siteConfig.heroHeadline}</span>
          </h1>

          <div className="mt-1.5">
            <TypewriterRole key={lang} roles={t.roles} />
          </div>
        </div>

        {/* Two-column Hero Stage: Left pitch + Right portrait arch */}
        <div className="mt-6 grid items-end gap-8 lg:mt-4 lg:grid-cols-12 lg:gap-8">
          <div className="pb-4 lg:col-span-6 lg:pb-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-violet/25 bg-brand-lavender-soft px-3.5 py-1 text-xs font-semibold text-brand-violet">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-brand-violet"
              />
              {t.status}
            </div>

            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-copy-muted">
              {t.positioning}
            </p>

            <p className="mt-2.5 max-w-lg text-[0.96rem] leading-[1.68] text-copy-secondary sm:text-[1rem]">
              {t.intro}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#1e293b] to-[#0f172a] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(15,23,42,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-10px_rgba(15,23,42,0.55)] dark:border dark:border-stroke"
              >
                {t.exploreWork}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>

              <Link
                href="/start-project"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#7c3aed] to-brand-violet px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(109,40,217,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:from-brand-violet hover:to-brand-violet-hover"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                {t.getInTouch}
              </Link>
            </div>

            {/* 5 Quick-contact icons (WhatsApp first for fast client chats) */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="WhatsApp (+91 87998 64838)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke bg-surface text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-violet hover:text-brand-violet"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>

              <a
                href={`mailto:${siteConfig.contactEmail}`}
                aria-label="Send an email"
                title="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke bg-surface text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-violet hover:text-brand-violet"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>

              <a
                href={siteConfig.instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                title="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke bg-surface text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-violet hover:text-brand-violet"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href={siteConfig.linkedinProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke bg-surface text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-violet hover:text-brand-violet"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <a
                href={siteConfig.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke bg-surface text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-violet hover:text-brand-violet"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <HeroShowcaseCard
              portraitSrc="/images/muskan-portrait.png"
              portraitAlt="Muskan Gond — Web Designer & Frontend Developer behind Muskan Web Studio"
            />
          </div>
        </div>
      </div>

      {/* Signature Dark Obsidian Infinite Marquee Ticker */}
      <div
        aria-label="Capabilities ticker"
        className="relative w-full overflow-hidden border-y border-stroke-on-dark/50 bg-[#0b101f] py-3 text-white"
      >
        <div className="marquee-track items-center gap-8">
          {repeatedMarquee.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-[13px]"
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className="text-sm leading-none text-brand-violet"
              >
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
