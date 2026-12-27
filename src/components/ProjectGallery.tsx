"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { usePreferences } from "@/components/PreferencesProvider";
import Reveal from "@/components/Reveal";
import type { ProjectScreenshot } from "@/data/portfolio";
import { translations } from "@/data/translations";

type ProjectGalleryProps = {
  projectSlug?: string;
  projectName: string;
  displayUrl: string;
  featuredImage: ProjectScreenshot;
  supportingImages: ProjectScreenshot[];
};

export default function ProjectGallery({
  projectSlug,
  projectName,
  displayUrl,
  featuredImage,
  supportingImages,
}: ProjectGalleryProps) {
  const { lang } = usePreferences();
  const root = translations[lang];
  const t = root.work;
  const shotTranslations = projectSlug
    ? root.projects[projectSlug]?.screenshots
    : undefined;
  const localizeShot = (shot: ProjectScreenshot) => {
    const tr = shotTranslations?.[shot.id];
    return tr ? { ...shot, ...tr } : shot;
  };
  const allShots = [featuredImage, ...supportingImages].map(localizeShot);
  const localizedSupporting = supportingImages.map(localizeShot);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeShot = allShots[activeIndex];

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      else if (event.key === "ArrowRight")
        setActiveIndex((prev) => (prev + 1) % allShots.length);
      else if (event.key === "ArrowLeft")
        setActiveIndex((prev) => (prev - 1 + allShots.length) % allShots.length);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, allShots.length]);

  const showPrev = () =>
    setActiveIndex((prev) => (prev - 1 + allShots.length) % allShots.length);
  const showNext = () =>
    setActiveIndex((prev) => (prev + 1) % allShots.length);

  return (
    <div>
      {allShots.length > 1 && (
        <div
          role="tablist"
          aria-label={`${projectName} website sections`}
          className="mb-6 flex flex-wrap items-center gap-2"
        >
          {allShots.map((shot, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={shot.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-brand-violet text-white shadow-[0_10px_22px_-10px_rgba(118,49,229,0.55)]"
                    : "border border-stroke bg-surface text-copy-secondary hover:border-brand-violet hover:text-brand-violet"
                }`}
              >
                {shot.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Large Main Browser Card */}
      <div className="overflow-hidden rounded-2xl border border-stroke bg-surface shadow-[0_28px_65px_-30px_rgba(15,23,42,0.2)]">
        <div className="flex items-center justify-between gap-4 border-b border-stroke/70 bg-canvas px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>

          <span className="truncate rounded-full border border-stroke/80 bg-surface px-3.5 py-1 text-[11px] font-medium text-copy-muted">
            {displayUrl}
          </span>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Expand ${activeShot.title} screenshot`}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-copy-secondary transition-colors hover:text-brand-violet"
          >
            <span className="hidden sm:inline">{t.expandLabel}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 3h6v6" />
              <path d="M9 21H3v-6" />
              <path d="M21 3l-7 7" />
              <path d="M3 21l7-7" />
            </svg>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="group relative block w-full cursor-zoom-in bg-canvas text-left"
          aria-label={`View ${activeShot.title} in full screen`}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              key={activeShot.id}
              src={activeShot.src}
              alt={activeShot.alt}
              width={activeShot.width ?? 1420}
              height={activeShot.height ?? 900}
              sizes="(max-width: 1200px) 100vw, 1100px"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.01]"
            />
          </div>
        </button>

        <div className="flex flex-col justify-between gap-4 border-t border-stroke/70 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-display text-lg font-bold text-ink">
              {activeShot.title}
            </p>
            <p className="mt-0.5 text-sm text-copy-secondary">
              {activeShot.caption}
            </p>
          </div>
          {allShots.length > 1 && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous screenshot"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stroke text-ink transition-colors hover:border-brand-violet hover:bg-brand-lavender-soft hover:text-brand-violet"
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
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <span className="min-w-[3.2rem] text-center text-xs font-semibold tabular-nums text-copy-muted">
                {activeIndex + 1} / {allShots.length}
              </span>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next screenshot"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stroke text-ink transition-colors hover:border-brand-violet hover:bg-brand-lavender-soft hover:text-brand-violet"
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
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Supporting Screenshots: horizontal swipe on mobile, 2×2/3-col grid on desktop */}
      {localizedSupporting.length > 0 && (
        <>
          <div
            className={`no-scrollbar mt-8 flex w-full min-w-0 snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 pr-6 sm:grid sm:gap-5 sm:overflow-visible sm:pb-0 sm:pr-0 ${
              localizedSupporting.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
            }`}
          >
            {localizedSupporting.map((shot, idx) => {
              const shotIndex = idx + 1;
              const isActive = shotIndex === activeIndex;
              return (
                <Reveal
                  key={shot.id}
                  delay={idx * 60}
                  className="h-full w-[76vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(shotIndex)}
                    className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-surface p-2.5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-brand-violet shadow-[0_18px_36px_-22px_rgba(118,49,229,0.38)]"
                        : "border-stroke hover:border-brand-violet/50"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-canvas">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width ?? 1420}
                        height={shot.height ?? 900}
                        sizes="(max-width: 640px) 82vw, 520px"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="flex flex-1 items-center justify-between gap-4 px-2 pb-1.5 pt-3.5">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-violet">
                          {shot.label}
                        </p>
                        <p className="mt-0.5 font-display text-base font-bold text-ink">
                          {shot.title}
                        </p>
                      </div>
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                          isActive
                            ? "bg-brand-violet"
                            : "bg-stroke group-hover:bg-brand-violet/50"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
          <p className="mt-2 text-right text-[11px] font-semibold uppercase tracking-[0.14em] text-copy-muted sm:hidden">
            {root.swipeHint}
          </p>
        </>
      )}

      {/* Fullscreen Lightbox rendered via portal to avoid ancestor transform clipping */}
      {lightboxOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeShot.title} screenshot preview`}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-sm sm:p-8"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-6xl"
            >
              <div className="mb-3 flex items-center justify-between text-white">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e8e0ff]">
                    {activeShot.label} · {activeIndex + 1} / {allShots.length}
                  </p>
                  <p className="font-display text-xl font-bold sm:text-2xl">
                    {activeShot.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close fullscreen preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stroke-on-dark text-white transition-colors hover:border-brand-violet hover:bg-brand-violet"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-stroke-on-dark bg-canvas">
                <Image
                  src={activeShot.src}
                  alt={activeShot.alt}
                  width={activeShot.width ?? 1420}
                  height={activeShot.height ?? 900}
                  sizes="100vw"
                  className="max-h-[76vh] w-full object-contain"
                />
              </div>

              {allShots.length > 1 && (
                <div className="mt-4 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={showPrev}
                    className="inline-flex items-center gap-2 rounded-full border border-stroke-on-dark px-5 py-2 text-xs font-semibold text-white transition-colors hover:border-brand-violet hover:bg-brand-violet"
                  >
                    ← {t.prevLabel}
                  </button>
                  <p className="hidden text-center text-xs text-copy-on-dark sm:block">
                    {activeShot.caption}
                  </p>
                  <button
                    type="button"
                    onClick={showNext}
                    className="inline-flex items-center gap-2 rounded-full border border-stroke-on-dark px-5 py-2 text-xs font-semibold text-white transition-colors hover:border-brand-violet hover:bg-brand-violet"
                  >
                    {t.nextLabel} →
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
