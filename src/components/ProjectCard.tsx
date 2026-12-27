"use client";

import Image from "next/image";
import Link from "next/link";
import { usePreferences } from "@/components/PreferencesProvider";
import ProjectGallery from "@/components/ProjectGallery";
import Reveal from "@/components/Reveal";
import type { Project } from "@/data/portfolio";
import { translations } from "@/data/translations";

type ProjectCardProps = {
  project: Project;
  variant?: "featured" | "grid";
};

export default function ProjectCard({
  project,
  variant = "grid",
}: ProjectCardProps) {
  const { lang } = usePreferences();
  const root = translations[lang];
  const t = root.work;
  const pt = root.projects[project.slug];
  const category = pt?.category ?? project.category;
  const projectType = pt?.projectType ?? project.projectType;
  const shortDescription = pt?.shortDescription ?? project.shortDescription;
  const description = pt?.description ?? project.description;
  const note = pt?.note ?? project.note;
  const features = pt?.features ?? project.features;
  const detailHref = `/projects/${project.slug}`;

  if (variant === "featured") {
    return (
      <article className="mt-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full bg-brand-lavender-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-violet">
                  {t.featuredBadge}
                </span>
                <span className="rounded-full border border-stroke bg-surface px-3 py-1 text-[11px] font-semibold text-copy-secondary">
                  {projectType}
                </span>
              </div>
              <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-copy-secondary">
                {category}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-violet px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(109,40,217,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-violet-hover"
              >
                {t.viewLive}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>

              <Link
                href={detailHref}
                className="inline-flex items-center rounded-full border border-stroke bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-brand-violet hover:text-brand-violet"
              >
                {t.viewCaseStudy}
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <ProjectGallery
            projectSlug={project.slug}
            projectName={project.name}
            displayUrl={project.liveDisplayUrl}
            featuredImage={project.featuredImage}
            supportingImages={project.supportingImages}
          />
        </Reveal>

        <div className="mt-12 grid min-w-0 gap-6 lg:grid-cols-12">
          <Reveal className="min-w-0 rounded-2xl border border-stroke bg-surface p-6 sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-violet">
              {t.overviewLabel}
            </p>
            <p className="mt-4 text-[0.98rem] leading-[1.8] text-copy-secondary">
              {description}
            </p>

            <dl className="mt-7 space-y-3.5 border-t border-stroke/70 pt-5 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-copy-muted">
                  {t.categoryLabel}
                </dt>
                <dd className="text-right font-semibold text-ink">
                  {category}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-copy-muted">
                  {t.projectTypeLabel}
                </dt>
                <dd className="text-right font-semibold text-ink">
                  {projectType}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="pt-0.5 text-xs font-semibold uppercase tracking-[0.1em] text-copy-muted">
                  {t.technologyLabel}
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

            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-stroke/70 pt-5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-brand-violet underline decoration-brand-violet/35 underline-offset-4 hover:text-brand-violet-hover"
              >
                {t.openLiveDemo} ↗
              </a>
              <a
                href="#contact"
                className="text-xs font-semibold text-ink underline decoration-stroke underline-offset-4 hover:text-brand-violet"
              >
                {t.requestSimilar}
              </a>
            </div>

            {note && (
              <p className="mt-6 rounded-xl bg-canvas p-4 text-xs leading-relaxed text-copy-muted">
                {note}
              </p>
            )}
          </Reveal>

          <Reveal
            delay={100}
            className="min-w-0 rounded-2xl border border-stroke bg-surface p-6 sm:p-8 lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-violet">
              {t.featuresLabel}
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
                    <h4 className="font-display text-base font-bold text-ink">
                      {feature.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-copy-secondary">
                      {feature.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stroke bg-surface p-3 transition-all duration-300 hover:-translate-y-1 hover:border-brand-violet/60 hover:shadow-[0_22px_45px_-28px_rgba(109,40,217,0.32)]">
      <Link
        href={detailHref}
        className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-canvas"
        aria-label={`View ${project.name} project details`}
      >
        <Image
          src={project.featuredImage.src}
          alt={project.featuredImage.alt}
          width={project.featuredImage.width ?? 1420}
          height={project.featuredImage.height ?? 900}
          sizes="(max-width: 768px) 100vw, 560px"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between px-2 pb-2 pt-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-violet">
              {category}
            </p>
            <span className="rounded-full bg-brand-lavender-soft px-2.5 py-0.5 text-[10px] font-semibold text-brand-violet">
              {projectType}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-bold text-ink">
            <Link
              href={detailHref}
              className="transition-colors hover:text-brand-violet"
            >
              {project.name}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-copy-secondary">
            {shortDescription}
          </p>

          <ul
            aria-label={`${project.name} technologies`}
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-stroke bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stroke/70 pt-4">
          <Link
            href={detailHref}
            className="text-xs font-semibold text-ink underline decoration-stroke underline-offset-4 transition-colors hover:text-brand-violet"
          >
            {t.viewCaseStudy}
          </Link>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-violet px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-violet-hover"
          >
            {t.openLiveDemo} ↗
          </a>
        </div>
      </div>
    </article>
  );
}
