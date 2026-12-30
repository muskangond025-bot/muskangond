"use client";

import { usePreferences } from "@/components/PreferencesProvider";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/portfolio";
import { translations } from "@/data/translations";

export default function FeaturedWork() {
  const { lang } = usePreferences();
  const t = translations[lang].work;
  const isSingleProject = projects.length === 1;

  return (
    <section
      id="work"
      className="relative overflow-hidden border-t border-stroke/60 bg-canvas py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-[420px] w-[420px] rounded-full bg-brand-lavender/65 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          number="03"
          eyebrow={t.eyebrow}
          watermark="PROJECTS"
          titleStart={t.titleStart}
          titleAccent={t.titleAccent}
          subtitle={isSingleProject ? t.subtitleSingle : t.subtitleMulti}
        />

        {isSingleProject ? (
          <ProjectCard project={projects[0]} variant="featured" />
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 70} className="h-full">
                <ProjectCard project={project} variant="grid" />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
