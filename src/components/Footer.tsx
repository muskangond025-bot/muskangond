"use client";

import { Suspense } from "react";
import Link from "next/link";
import CopyrightYear from "@/components/CopyrightYear";
import { usePreferences } from "@/components/PreferencesProvider";
import { siteConfig } from "@/data/portfolio";
import { translations } from "@/data/translations";

type FooterProps = {
  isSubpage?: boolean;
};

/**
 * Award-level dark obsidian studio footer:
 * - Top bold invitation band with direct email pill + floating back-to-top button
 * - Clean 3-column structured grid (Brand / Navigation / Connect)
 * - Giant subtle outlined display wordmark across the lower canvas
 * - Crisp bottom legal & tagline bar
 */
export default function Footer({ isSubpage = false }: FooterProps) {
  const { lang } = usePreferences();
  const root = translations[lang];
  const t = root.footer;
  const navT = root.nav;
  const navLabels: Record<string, string> = {
    "#about": navT.about,
    "#services": navT.services,
    "#work": navT.work,
    "#experience": navT.experience,
    "#skills": navT.skills,
    "#contact": navT.contact,
  };
  const resolveHref = (href: string) => (isSubpage ? `/${href}` : href);

  return (
    <footer className="bg-obsidian-dots relative overflow-hidden border-t border-stroke-on-dark/60 text-white">
      {/* Ambient violet glow clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[620px] -translate-x-1/2 rounded-full bg-brand-violet/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-20 h-[280px] w-[280px] rounded-full bg-brand-violet/18 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-16 sm:px-8 md:pt-20 lg:px-10">
        {/* Top Statement CTA Band */}
        <div className="flex flex-col justify-between gap-8 border-b border-stroke-on-dark/60 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-violet/40 bg-brand-violet/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e8e0ff]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#e8e0ff]"
              />
              {t.badge}
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              {t.ctaStart}{" "}
              <span className="font-serif font-medium italic text-[#e8e0ff]">
                {t.ctaAccent}
              </span>
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:flex-nowrap sm:gap-3.5">
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-brand-violet px-4 py-3 text-xs font-semibold text-white shadow-[0_14px_34px_-10px_rgba(109,40,217,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-violet-hover sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm"
            >
              <span>{siteConfig.contactEmail}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>

            <a
              href={isSubpage ? "/#home" : "#home"}
              aria-label={t.backToTop}
              title={t.backToTop}
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-stroke-on-dark bg-white/[0.04] text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-violet hover:bg-brand-violet"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
            </a>
          </div>
        </div>

        {/* Middle 3-Column Editorial Studio Grid */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Studio Identity */}
          <div className="lg:col-span-5">
            <p className="font-wordmark text-3xl font-black tracking-tight text-white">
              {siteConfig.monogram}
              <span className="text-brand-violet">.</span>
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#e8e0ff]">
              {siteConfig.brandName}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-copy-on-dark">
              {t.description}
            </p>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copy-on-dark/75">
              {t.navHeading}
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5"
            >
              {siteConfig.navLinks.map((link) => {
                const label = navLabels[link.href] ?? link.label;
                const classes =
                  "w-fit text-sm font-medium text-white/85 transition-colors hover:text-[#e8e0ff]";
                return isSubpage ? (
                  <Link
                    key={link.href}
                    href={resolveHref(link.href)}
                    className={classes}
                  >
                    {label}
                  </Link>
                ) : (
                  <a key={link.href} href={link.href} className={classes}>
                    {label}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Col 3: Connect */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copy-on-dark/75">
              {t.connectHeading}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-[#e8e0ff]"
                >
                  <span>WhatsApp — {siteConfig.whatsappDisplay}</span>
                  <span aria-hidden="true" className="text-xs text-[#e8e0ff]">
                    ↗
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-[#e8e0ff]"
                >
                  <span>{root.contact.emailWord}</span>
                  <span aria-hidden="true" className="text-xs text-[#e8e0ff]">
                    ↗
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-[#e8e0ff]"
                >
                  <span>Instagram — @muskan__web_studio</span>
                  <span aria-hidden="true" className="text-xs text-[#e8e0ff]">
                    ↗
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedinProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-[#e8e0ff]"
                >
                  <span>LinkedIn</span>
                  <span aria-hidden="true" className="text-xs text-[#e8e0ff]">
                    ↗
                  </span>
                </a>
              </li>
            </ul>

            {/* Discreet icon row including WhatsApp & GitHub */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stroke-on-dark bg-white/[0.04] text-white/85 transition-colors hover:border-brand-violet hover:bg-brand-violet hover:text-white"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                aria-label="Email Muskan Web Studio"
                title="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stroke-on-dark bg-white/[0.04] text-white/85 transition-colors hover:border-brand-violet hover:bg-brand-violet hover:text-white"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stroke-on-dark bg-white/[0.04] text-white/85 transition-colors hover:border-brand-violet hover:bg-brand-violet hover:text-white"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stroke-on-dark bg-white/[0.04] text-white/85 transition-colors hover:border-brand-violet hover:bg-brand-violet hover:text-white"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <a
                href={siteConfig.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stroke-on-dark bg-white/[0.04] text-white/85 transition-colors hover:border-brand-violet hover:bg-brand-violet hover:text-white"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Giant Outlined Display Wordmark Signature */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden py-2 text-center"
        >
          <span className="watermark-outline-dark block font-wordmark text-[clamp(3.6rem,15vw,10.5rem)] font-black uppercase leading-[0.86] tracking-[0.06em] opacity-75">
            {siteConfig.monogram}.
          </span>
        </div>

        {/* Crisp Bottom Legal Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-stroke-on-dark/60 pt-6 text-xs text-copy-on-dark sm:flex-row">
          <p>
            ©{" "}
            <Suspense fallback="2026">
              <CopyrightYear />
            </Suspense>{" "}
            {siteConfig.creatorName}. {t.positioning}.
          </p>
          <p>{t.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
