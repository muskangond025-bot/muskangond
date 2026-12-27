import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectDetailClient from "@/components/ProjectDetailClient";
import { getProjectBySlug, projects, siteConfig } from "@/data/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Project Not Found — ${siteConfig.brandName}`,
    };
  }

  return {
    title: `${project.name} — ${siteConfig.brandName}`,
    description: project.shortDescription,
  };
}

function ProjectDetailFallback() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8 md:pb-32 lg:px-10">
      <div className="h-4 w-40 animate-pulse rounded-full bg-brand-lavender" />
      <div className="mt-8 h-14 w-2/3 animate-pulse rounded-xl bg-brand-lavender/70" />
      <div className="mt-10 aspect-[16/10] w-full animate-pulse rounded-2xl bg-brand-lavender/50" />
    </main>
  );
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const otherProjects = projects.filter((item) => item.slug !== project.slug);

  return (
    <ProjectDetailClient project={project} otherProjects={otherProjects} />
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <div className="bg-canvas">
        <Navbar isSubpage />
      </div>
      <Suspense fallback={<ProjectDetailFallback />}>
        <ProjectDetailContent params={params} />
      </Suspense>
      <Footer isSubpage />
    </>
  );
}
