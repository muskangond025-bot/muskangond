"use client";

import { usePreferences } from "@/components/PreferencesProvider";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/data/portfolio";
import { translations } from "@/data/translations";

function ServiceIcon({ icon }: { icon: "globe" | "heart" | "layout" }) {
  if (icon === "heart") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    );
  }
  if (icon === "layout") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

export default function Services() {
  const { lang } = usePreferences();
  const root = translations[lang];
  const t = root.services;

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-stroke/60 bg-canvas py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-[360px] w-[360px] rounded-full bg-brand-lavender/65 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="02"
          eyebrow={t.eyebrow}
          watermark="SERVICES"
          titleStart={t.titleStart}
          titleAccent={t.titleAccent}
          subtitle={t.subtitle}
        />

        <div className="no-scrollbar mt-12 flex w-full min-w-0 snap-x snap-mandatory gap-3.5 overflow-x-auto pb-3 pr-6 md:mt-14 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 md:pr-0">
          {services.map((service, index) => {
            const copy = t.items[index] ?? service;
            return (
              <Reveal
                key={service.number}
                delay={index * 70}
                className="w-[76vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink"
              >
                <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-stroke bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-violet/60 hover:shadow-[0_22px_45px_-28px_rgba(109,40,217,0.3)] md:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-brand-violet/80 via-brand-violet/40 to-transparent"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-violet/20 bg-brand-lavender-soft text-brand-violet transition-transform duration-300 group-hover:scale-105 md:h-12 md:w-12">
                        <ServiceIcon icon={service.icon} />
                      </div>
                      <span className="rounded-full bg-canvas px-2.5 py-1 font-display text-[11px] font-bold tracking-[0.12em] text-copy-muted">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-ink md:mt-5 md:text-xl">
                      {copy.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.7] text-copy-secondary md:mt-3 md:leading-[1.75]">
                      {copy.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-stroke/70 pt-3.5 md:mt-6 md:pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-copy-muted">
                      {t.idealForLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-ink">
                      {copy.idealFor}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-2 text-right text-[11px] font-semibold uppercase tracking-[0.14em] text-copy-muted md:hidden">
          {root.swipeHint}
        </p>
      </div>
    </section>
  );
}
