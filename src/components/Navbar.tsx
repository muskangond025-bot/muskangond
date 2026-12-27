"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePreferences } from "@/components/PreferencesProvider";
import { siteConfig } from "@/data/portfolio";
import { translations, type Language } from "@/data/translations";

type NavbarProps = {
  isSubpage?: boolean;
  /** Optional override for which pill link starts active (pass "" on 404 pages). */
  initialActiveId?: string;
};

const langOptions: { code: Language; label: string; aria: string }[] = [
  { code: "en", label: "EN", aria: "Switch language to English" },
  { code: "hi", label: "हि", aria: "भाषा हिंदी में बदलें" },
  { code: "mr", label: "म", aria: "भाषा मराठीत बदला" },
];

export default function Navbar({
  isSubpage = false,
  initialActiveId,
}: NavbarProps) {
  const { lang, setLang, theme, toggleTheme } = usePreferences();
  const t = translations[lang].nav;

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState(
    initialActiveId !== undefined ? initialActiveId : isSubpage ? "work" : "home"
  );

  const navLabels: Record<string, string> = {
    "#about": t.about,
    "#services": t.services,
    "#work": t.work,
    "#experience": t.experience,
    "#skills": t.skills,
    "#contact": t.contact,
  };

  const resolveHref = (href: string) => (isSubpage ? `/${href}` : href);

  useEffect(() => {
    if (isSubpage) return;

    const sectionIds = siteConfig.navLinks.map((link) =>
      link.href.replace("#", "")
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const triggerY = window.innerHeight * 0.35;
      let currentId = "home";

      for (const el of elements) {
        if (el.getBoundingClientRect().top <= triggerY) {
          currentId = el.id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        currentId = elements[elements.length - 1].id;
      }

      setActiveId(currentId);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isSubpage]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const logoContent = (
    <span className="inline-flex items-center gap-2.5">
      <span className="relative inline-flex h-10 w-10 overflow-hidden rounded-full border border-brand-violet/35 bg-brand-lavender-soft shadow-[0_8px_20px_-6px_rgba(109,40,217,0.45)]">
        <Image
          src="/images/muskan-portrait.png"
          alt="Muskan Gond"
          width={80}
          height={107}
          className="h-full w-full scale-110 object-cover object-top"
        />
      </span>
      <span className="font-wordmark text-2xl font-black tracking-tight text-ink">
        {siteConfig.monogram}
        <span className="text-brand-violet">.</span>
      </span>
    </span>
  );

  const themeToggleBtn = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? t.toggleThemeLight : t.toggleThemeDark}
      title={theme === "dark" ? t.toggleThemeLight : t.toggleThemeDark}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stroke bg-surface text-ink transition-colors hover:border-brand-violet hover:text-brand-violet"
    >
      {theme === "dark" ? (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      ) : (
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
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      )}
    </button>
  );

  const langSwitcher = (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-full border border-stroke bg-surface p-0.5"
    >
      {langOptions.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            aria-pressed={active}
            aria-label={opt.aria}
            onClick={() => setLang(opt.code)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
              active
                ? "bg-brand-violet text-white"
                : "text-copy-secondary hover:text-ink"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <header className="relative z-50 w-full">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:px-10">
        {/* Left: Avatar badge + Muskan. bold wordmark */}
        {isSubpage ? (
          <Link href="/" className="shrink-0 focus:outline-none">
            {logoContent}
          </Link>
        ) : (
          <a href="#home" className="shrink-0 focus:outline-none">
            {logoContent}
          </a>
        )}

        {/* Right (Desktop): Compact Language + Theme toggles + Floating obsidian pill nav */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {langSwitcher}
          {themeToggleBtn}

          <nav
            aria-label="Primary navigation"
            className="ml-1 flex items-center gap-1 rounded-full border border-[var(--nav-pill-border)] bg-[var(--nav-pill-bg)] p-1.5 pl-4 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.45)]"
          >
            <ul className="flex items-center gap-0.5">
              {siteConfig.navLinks
                .filter((link) => link.href !== "#contact")
                .map((link) => {
                  const isActive = activeId === link.href.replace("#", "");
                  const classes = `whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-white/12 text-white"
                      : "text-copy-on-dark hover:text-white"
                  }`;
                  const label = navLabels[link.href] ?? link.label;
                  return (
                    <li key={link.href}>
                      {isSubpage ? (
                        <Link href={resolveHref(link.href)} className={classes}>
                          {label}
                        </Link>
                      ) : (
                        <a href={link.href} className={classes}>
                          {label}
                        </a>
                      )}
                    </li>
                  );
                })}
            </ul>

            <span
              className="mx-1 h-4 w-px bg-stroke-on-dark/60"
              aria-hidden="true"
            />

            {isSubpage ? (
              <Link
                href="/#contact"
                className="group ml-0.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-violet px-4 py-2 text-[13px] font-semibold text-white transition-all duration-200 hover:bg-brand-violet-hover"
              >
                {t.letsTalk}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            ) : (
              <a
                href="#contact"
                className="group ml-0.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-violet px-4 py-2 text-[13px] font-semibold text-white transition-all duration-200 hover:bg-brand-violet-hover"
              >
                {t.letsTalk}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
            )}
          </nav>
        </div>

        {/* Right (Mobile/Tablet): Theme toggle + compact hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          {themeToggleBtn}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-pill-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--nav-pill-border)] bg-[var(--nav-pill-bg)] text-white shadow-md transition-colors hover:bg-brand-violet"
          >
            {menuOpen ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Obsidian Drawer (includes Language Switcher!) */}
      {menuOpen && (
        <nav
          id="mobile-pill-menu"
          aria-label="Mobile navigation"
          className="mx-4 mb-4 rounded-2xl border border-stroke-on-dark bg-[#0f172a] p-4 shadow-2xl lg:hidden"
        >
          <div className="mb-3 flex items-center justify-between border-b border-stroke-on-dark/60 pb-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-copy-on-dark">
              {t.languageLabel}
            </span>
            <div
              role="group"
              aria-label="Mobile language switcher"
              className="inline-flex items-center rounded-full border border-stroke-on-dark bg-white/[0.04] p-0.5"
            >
              {langOptions.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={active}
                    aria-label={opt.aria}
                    onClick={() => setLang(opt.code)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                      active
                        ? "bg-brand-violet text-white"
                        : "text-copy-on-dark hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="flex flex-col gap-1">
            {siteConfig.navLinks.map((link) => {
              const label = navLabels[link.href] ?? link.label;
              const classes =
                "block rounded-xl px-4 py-3 text-sm font-medium text-copy-on-dark transition-colors hover:bg-white/10 hover:text-white";
              return (
                <li key={link.href}>
                  {isSubpage ? (
                    <Link
                      href={resolveHref(link.href)}
                      onClick={() => setMenuOpen(false)}
                      className={classes}
                    >
                      {label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={classes}
                    >
                      {label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-3 border-t border-stroke-on-dark/60 pt-3">
            <a
              href={isSubpage ? "/#contact" : "#contact"}
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-violet px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-violet-hover"
            >
              {t.letsTalk} →
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
