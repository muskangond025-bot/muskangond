"use client";

import { usePreferences } from "@/components/PreferencesProvider";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { translations } from "@/data/translations";

export default function About() {
  const { lang } = usePreferences();
  const root = translations[lang];
  const t = root.about;

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-dot-grid py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-16 h-[380px] w-[380px] rounded-full bg-brand-lavender/65 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="01"
          eyebrow={t.eyebrow}
          watermark="ABOUT"
          titleStart={t.titleStart}
          titleAccent={t.titleAccent}
        />

        <div className="mt-14 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="min-w-0 rounded-2xl border border-stroke bg-surface p-6 shadow-[0_18px_45px_-30px_rgba(15,23,42,0.16)] sm:p-10 lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-brand-lavender-soft px-3.5 py-1 text-xs font-semibold text-brand-violet">
              {t.studioBadge}
            </span>

            <div className="mt-6 space-y-4 text-[0.98rem] leading-[1.82] text-copy-secondary sm:text-[1.03rem]">
              <p className="font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
                {t.leadPrefix}{" "}
                <span className="text-brand-violet">Muskan Web Studio</span>
                {t.leadMiddle ? ` ${t.leadMiddle}` : "."}
              </p>
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-stroke/80 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-copy-muted">
                  {t.roleLabel}
                </p>
                <p className="mt-1 font-display text-base font-bold text-ink">
                  {t.roleValue}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-copy-muted">
                  {t.designedForLabel}
                </p>
                <p className="mt-1 font-display text-base font-bold text-ink">
                  {t.designedForValue}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-copy-muted">
                  {t.backgroundLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-copy-secondary">
                  {t.backgroundValue}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-5">
            <div className="no-scrollbar flex w-full min-w-0 snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 pr-6 lg:flex-col lg:overflow-visible lg:pb-0 lg:pr-0">
              {t.highlights.map((item, idx) => (
                <Reveal
                  key={item.title}
                  delay={idx * 70}
                  className="w-[76vw] max-w-[300px] shrink-0 snap-start sm:w-[290px] lg:w-auto lg:max-w-none lg:flex-1 lg:shrink"
                >
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-stroke bg-surface p-5 transition-all duration-300 hover:border-brand-violet/50 hover:shadow-[0_14px_34px_-22px_rgba(109,40,217,0.28)] sm:p-6">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-lavender-soft font-display text-sm font-bold text-brand-violet sm:h-11 sm:w-11">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-copy-secondary">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-2 text-right text-[11px] font-semibold uppercase tracking-[0.14em] text-copy-muted lg:hidden">
              {root.swipeHint}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
