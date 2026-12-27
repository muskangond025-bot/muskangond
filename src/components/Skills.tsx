"use client";

import { useState } from "react";
import { usePreferences } from "@/components/PreferencesProvider";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skillCategories } from "@/data/portfolio";
import { translations } from "@/data/translations";

type OrbitNode = {
  name: string;
  x: number;
  y: number;
};

const orbitNodes: OrbitNode[] = [
  { name: "HTML", x: 35, y: 40 },
  { name: "CSS", x: 65, y: 40 },
  { name: "JavaScript", x: 50, y: 71 },
  { name: "Next.js", x: 24, y: 24 },
  { name: "TypeScript", x: 76, y: 24 },
  { name: "Tailwind CSS", x: 79, y: 63 },
  { name: "Git", x: 21, y: 63 },
  { name: "GitHub", x: 50, y: 9 },
  { name: "VS Code", x: 11, y: 44 },
  { name: "Responsive Web Design", x: 89, y: 44 },
  { name: "Layout & Typography", x: 28, y: 86 },
  { name: "UI Implementation", x: 72, y: 86 },
  { name: "AI-assisted workflow", x: 50, y: 94 },
];

export default function Skills() {
  const { lang } = usePreferences();
  const root = translations[lang];
  const t = root.skills;
  const [selectedSkill, setSelectedSkill] = useState("Next.js");

  const getSkillLabel = (name: string) => t.itemLabels[name] ?? name;

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-stroke/60 bg-dot-grid py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/3 h-[380px] w-[380px] rounded-full bg-brand-lavender/65 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-1/4 h-[380px] w-[380px] rounded-full bg-brand-violet/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="04"
          eyebrow={t.eyebrow}
          watermark="TOOLKIT"
          titleStart={t.titleStart}
          titleAccent={t.titleAccent}
          subtitle={t.subtitle}
        />

        {/* Desktop Interactive Orbital Ring Diagram */}
        <div className="relative mx-auto mt-14 hidden h-[560px] w-full max-w-4xl lg:block">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand-violet/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-violet/18"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-stroke"
          />

          <div className="animate-float-soft absolute left-1/2 top-1/2 z-10 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#8b5cf6] via-brand-violet to-[#4c1d95] text-center text-white shadow-[0_0_55px_-4px_rgba(109,40,217,0.52)]">
            <span className="font-wordmark text-xl font-black tracking-tight">
              {t.centerTitle}
            </span>
            <span className="mt-0.5 text-[10px] font-medium tracking-wide text-white/85">
              {t.centerSubtitle}
            </span>
          </div>

          {orbitNodes.map((node) => {
            const isActive = selectedSkill === node.name;
            const getSkillLabel = (name: string) => t.itemLabels[name] ?? name;

  return (
              <button
                key={node.name}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedSkill(node.name)}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? "scale-105 border-brand-violet bg-brand-violet text-white shadow-[0_12px_28px_-10px_rgba(109,40,217,0.6)]"
                    : "border-stroke bg-surface text-ink shadow-[0_8px_20px_-14px_rgba(15,23,42,0.2)] hover:border-brand-violet/60 hover:text-brand-violet"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? "bg-white" : "bg-brand-violet"
                    }`}
                  />
                  {getSkillLabel(node.name)}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-6 hidden text-center text-xs font-medium text-copy-muted lg:block">
          {t.selectedTool}:{" "}
          <span className="font-semibold text-brand-violet">
            {getSkillLabel(selectedSkill)}
          </span>{" "}
          · {t.clickNodeHint}
        </p>

        <div className="no-scrollbar mt-10 flex w-full min-w-0 snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 pr-6 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 sm:pr-0 lg:mt-14">
          {skillCategories.map((group, idx) => {
            const copy = t.categories[idx] ?? group;
            const getSkillLabel = (name: string) => t.itemLabels[name] ?? name;

  return (
              <Reveal
                key={group.category}
                delay={idx * 65}
                className="w-[76vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink"
              >
                <div className="h-full rounded-2xl border border-stroke bg-surface p-5 transition-colors duration-300 hover:border-brand-violet/50 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-lavender-soft font-display text-xs font-bold text-brand-violet">
                      {group.number}
                    </span>
                    <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                      {copy.category}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-copy-secondary">
                    {copy.description}
                  </p>
                  <ul
                    aria-label={`${copy.category} skills`}
                    className="mt-4 flex flex-wrap gap-2"
                  >
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-stroke bg-canvas px-3 py-1 text-xs font-medium text-ink"
                      >
                        {getSkillLabel(item)}
                      </li>
                    ))}
                  </ul>
                </div>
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
