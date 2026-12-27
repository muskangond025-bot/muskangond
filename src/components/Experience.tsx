"use client";

import { usePreferences } from "@/components/PreferencesProvider";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experienceItems } from "@/data/portfolio";
import { translations } from "@/data/translations";

function TimelineIcon({
  icon,
}: {
  icon: "sparkles" | "briefcase" | "graduation";
}) {
  if (icon === "briefcase") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
      </svg>
    );
  }
  if (icon === "graduation") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
        <path d="M22 10v6" />
        <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
    </svg>
  );
}

export default function Experience() {
  const { lang } = usePreferences();
  const root = translations[lang];
  const t = root.experience;

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-stroke/60 bg-canvas py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-[380px] w-[380px] rounded-full bg-brand-lavender/65 blur-[100px]"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="04"
          eyebrow={t.eyebrow}
          watermark="JOURNEY"
          titleStart={t.titleStart}
          titleAccent={t.titleAccent}
          subtitle={t.subtitle}
        />

        <div className="no-scrollbar mt-12 flex w-full min-w-0 snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 pr-6 sm:relative sm:mt-14 sm:block sm:space-y-5 sm:overflow-visible sm:pb-0 sm:pl-10 sm:pr-0">
          <span
            aria-hidden="true"
            className="hidden sm:absolute sm:bottom-6 sm:left-3 sm:top-6 sm:block sm:w-px sm:bg-brand-violet/30"
          />

          {experienceItems.map((item, idx) => {
            const copy = t.items[idx] ?? item;
            return (
              <Reveal
                key={item.id}
                delay={idx * 80}
                className="w-[76vw] max-w-[300px] shrink-0 snap-start sm:relative sm:w-auto sm:max-w-none sm:shrink"
              >
                <span
                  aria-hidden="true"
                  className={`hidden sm:absolute sm:-left-[33px] sm:top-8 sm:block sm:h-3 sm:w-3 sm:rounded-full sm:border-2 sm:border-surface ${
                    item.isCurrent
                      ? "sm:bg-brand-violet sm:shadow-[0_0_0_4px_rgba(109,40,217,0.22)]"
                      : "sm:bg-brand-violet/65"
                  }`}
                />

                <article
                  className={`h-full rounded-2xl border bg-surface p-5 transition-all duration-300 sm:p-7 ${
                    item.isCurrent
                      ? "border-brand-violet shadow-[0_18px_40px_-26px_rgba(109,40,217,0.35)]"
                      : "border-stroke hover:border-brand-violet/45"
                  }`}
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-violet/15 bg-brand-lavender-soft text-brand-violet sm:h-11 sm:w-11">
                        <TimelineIcon icon={item.icon} />
                      </span>

                      <div>
                        <h3 className="font-display text-base font-bold leading-snug text-ink sm:text-xl">
                          {copy.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-copy-secondary">
                          {copy.organization}
                          {copy.location ? (
                            <span className="text-copy-muted">
                              {" "}
                              · {copy.location}
                            </span>
                          ) : null}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-brand-violet/20 bg-brand-lavender-soft px-3 py-1 text-xs font-semibold text-brand-violet sm:px-3.5">
                      {copy.period}
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm leading-[1.7] text-copy-secondary sm:mt-4 sm:pl-[60px] sm:leading-[1.75]">
                    {copy.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-2 text-right text-[11px] font-semibold uppercase tracking-[0.14em] text-copy-muted sm:hidden">
          {root.swipeHint}
        </p>
      </div>
    </section>
  );
}
