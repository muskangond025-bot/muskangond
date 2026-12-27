"use client";

import { useState } from "react";
import { usePreferences } from "@/components/PreferencesProvider";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { faqItems } from "@/data/portfolio";
import { translations } from "@/data/translations";

export default function FAQ() {
  const { lang } = usePreferences();
  const t = translations[lang].faq;
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden border-t border-stroke/60 bg-canvas py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-12 h-[340px] w-[340px] rounded-full bg-brand-lavender/60 blur-[110px]"
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="06"
          eyebrow={t.eyebrow}
          watermark="FAQ"
          titleStart={t.titleStart}
          titleAccent={t.titleAccent}
          subtitle={t.subtitle}
        />

        <div className="mt-12 space-y-3.5 sm:mt-14">
          {faqItems.map((item, idx) => {
            const copy = t.items[idx] ?? item;
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <Reveal key={item.id} delay={idx * 55}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-surface transition-all duration-300 ${
                    isOpen
                      ? "border-brand-violet/60 shadow-[0_18px_38px_-26px_rgba(109,40,217,0.3)]"
                      : "border-stroke hover:border-brand-violet/40"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7 sm:py-5"
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold transition-colors ${
                            isOpen
                              ? "bg-brand-violet text-white"
                              : "bg-brand-lavender-soft text-brand-violet"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="font-display text-base font-bold leading-snug text-ink sm:text-[1.06rem]">
                          {copy.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-brand-violet bg-brand-lavender-soft text-brand-violet"
                            : "border-stroke text-copy-secondary"
                        }`}
                      >
                        +
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-stroke/60 px-5 pb-5 pt-4 text-sm leading-[1.78] text-copy-secondary sm:pl-[4.25rem] sm:pr-7">
                        {copy.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
