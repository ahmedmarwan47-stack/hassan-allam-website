import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
import { seo, snippet } from "@/lib/seo";
import ProjectDetailTemplate from "@/components/sections/project-detail/ProjectDetailTemplate";
import { getProjectDetail, PROJECT_DETAILS } from "@/data/projectDetail";

export function generateStaticParams() {
  return Object.keys(PROJECT_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return seo(`/projects/${slug}`, {
    title: `${p.name.trim()} — Hassan Allam Properties`,
    description: snippet((p.intro.length ? p.intro : p.overview).join(" ")),
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getProjectDetail(slug);
  if (!data) notFound();

  return <ProjectDetailTemplate data={data} />;
}
