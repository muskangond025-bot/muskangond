"use client";

import { usePreferences } from "@/components/PreferencesProvider";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { processSteps } from "@/data/portfolio";
import { translations } from "@/data/translations";

export default function Process() {
  const { lang } = usePreferences();
  const root = translations[lang];
  const t = root.process;

  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-stroke/60 bg-canvas py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="05"
          eyebrow={t.eyebrow}
          watermark="PROCESS"
          titleStart={t.titleStart}
          titleAccent={t.titleAccent}
        />

        <div className="no-scrollbar mt-12 flex w-full min-w-0 snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 pr-6 md:mt-14 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 md:pr-0">
          {processSteps.map((step, index) => {
            const copy = t.steps[index] ?? step;
            return (
              <Reveal
                key={step.number}
                delay={index * 80}
                className="h-full w-[76vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink"
              >
                <div className="relative h-full rounded-2xl border border-stroke bg-surface p-6 transition-all duration-300 hover:border-brand-violet/55 hover:shadow-[0_18px_38px_-24px_rgba(109,40,217,0.28)] md:p-7">
                  <span className="inline-flex items-center rounded-full bg-brand-lavender-soft px-3 py-1 font-display text-xs font-bold tracking-[0.08em] text-brand-violet">
                    {t.stepPrefix} {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink md:mt-5 md:text-2xl">
                    {copy.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.72] text-copy-secondary md:mt-3 md:leading-[1.78]">
                    {copy.description}
                  </p>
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
