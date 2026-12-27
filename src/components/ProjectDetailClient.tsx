"use client";

import Link from "next/link";
import { usePreferences } from "@/components/PreferencesProvider";
import ProjectGallery from "@/components/ProjectGallery";
import Reveal from "@/components/Reveal";
import type { Project } from "@/data/portfolio";
import { siteConfig } from "@/data/portfolio";
import { translations } from "@/data/translations";

type ProjectDetailClientProps = {
  project: Project;
  otherProjects: Project[];
};

export default function ProjectDetailClient({
  project,
  otherProjects,
}: ProjectDetailClientProps) {
  const { lang } = usePreferences();
  const root = translations[lang];
  const w = root.work;
  const d = w.detail;
  const pt = root.projects[project.slug];

  const category = pt?.category ?? project.category;
  const projectType = pt?.projectType ?? project.projectType;
  const shortDescription = pt?.shortDescription ?? project.shortDescription;
  const description = pt?.description ?? project.description;
  const features = pt?.features ?? project.features;

  return (
    <main className="bg-canvas pb-24 pt-6 md:pb-32 md:pt-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-4 py-2 text-xs font-semibold text-copy-secondary transition-colors hover:border-brand-violet hover:text-brand-violet"
        >
          ← {w.backToWork}
        </Link>

        <header className="mt-8 rounded-3xl border border-stroke bg-surface p-7 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.16)] sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand-lavender-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-violet">
                  {category}
                </span>
                <span className="rounded-full border border-stroke px-3 py-1 text-[11px] font-semibold text-copy-secondary">
                  {projectType}
                </span>
              </div>

              <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
                {project.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-copy-secondary">
                {shortDescription}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-violet px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(118,49,229,0.5)] transition-colors hover:bg-brand-violet-hover"
              >
                {w.viewLive} ↗
              </a>

              <Link
                href="/#contact"
                className="inline-flex items-center rounded-full border border-stroke bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand-violet hover:text-brand-violet"
              >
                {root.nav.letsTalk}
              </Link>
            </div>
          </div>
        </header>

        <section aria-label={`${project.name} screenshots`} className="mt-10">
          <ProjectGallery
            projectSlug={project.slug}
            projectName={project.name}
            displayUrl={project.liveDisplayUrl}
            featuredImage={project.featuredImage}
            supportingImages={project.supportingImages}
          />
        </section>

        <section
          aria-label="Project details"
          className="mt-14 grid gap-6 lg:grid-cols-12"
        >
          <Reveal className="rounded-2xl border border-stroke bg-surface p-7 sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-violet">
              {w.overviewLabel}
            </p>
            <p className="mt-4 text-[0.98rem] leading-[1.8] text-copy-secondary">
              {description}
            </p>

            <dl className="mt-7 space-y-3.5 border-t border-stroke/70 pt-5 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-copy-muted">
                  {w.categoryLabel}
                </dt>
                <dd className="text-right font-semibold text-ink">{category}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-copy-muted">
                  {w.projectTypeLabel}
                </dt>
                <dd className="text-right font-semibold text-ink">
                  {projectType}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="pt-0.5 text-xs font-semibold uppercase tracking-[0.1em] text-copy-muted">
                  {d.techStackLabel}
                </dt>
                <dd className="flex flex-wrap justify-end gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-brand-violet/20 bg-brand-lavender-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-violet"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal
            delay={100}
            className="rounded-2xl border border-stroke bg-surface p-7 sm:p-8 lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-violet">
              {d.keyFeaturesLabel}
            </p>
            <ul className="mt-4 divide-y divide-stroke/70">
              {features.map((feature, index) => (
                <li
                  key={project.features[index]?.title ?? feature.title}
                  className="grid gap-2 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-lavender-soft font-display text-xs font-bold text-brand-violet sm:col-span-1">
                    0{index + 1}
                  </span>
                  <div className="sm:col-span-11">
                    <h2 className="font-display text-base font-bold text-ink">
                      {feature.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-copy-secondary">
                      {feature.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Dark obsidian CTA banner */}
        <section className="bg-obsidian-dots relative mt-14 overflow-hidden rounded-3xl border border-stroke-on-dark p-9 text-center text-white md:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-brand-violet/35 blur-[90px]"
          />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e8e0ff]">
              {d.ctaEyebrow}
            </p>
            <h2 className="mx-auto mt-3 max-w-xl font-display text-3xl font-bold sm:text-4xl">
              {d.ctaTitlePrefix} {project.name}
              {d.ctaTitleSuffix.startsWith("?")
                ? d.ctaTitleSuffix
                : ` ${d.ctaTitleSuffix}`}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-copy-on-dark">
              {d.ctaText}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex items-center rounded-full bg-brand-violet px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-violet-hover"
              >
                {d.sendEmailBtn} →
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center rounded-full border border-stroke-on-dark px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-brand-violet hover:bg-white/10"
              >
                {d.contactOptionsBtn}
              </Link>
            </div>
          </div>
        </section>

        {otherProjects.length > 0 && (
          <section
            aria-label="More projects"
            className="mt-14 border-t border-stroke/70 pt-12"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-violet">
              {d.moreWorkLabel}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {otherProjects.map((item) => {
                const otherCategory =
                  root.projects[item.slug]?.category ?? item.category;
                return (
                  <Link
                    key={item.slug}
                    href={`/projects/${item.slug}`}
                    className="group flex items-center justify-between rounded-2xl border border-stroke bg-surface p-6 transition-colors hover:border-brand-violet"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-violet">
                        {otherCategory}
                      </p>
                      <p className="mt-1 font-display text-xl font-bold text-ink group-hover:text-brand-violet">
                        {item.name}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-brand-violet">
                      {d.viewLabel} →
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
