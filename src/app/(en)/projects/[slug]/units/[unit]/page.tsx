import type { Metadata } from "next";
import { notFound } from "next/navigation";
import UnitTemplate from "@/components/sections/unit/UnitTemplate";
import { getProjectDetail } from "@/data/projectDetail";
import { getUnit, range, UNIT_TYPES } from "@/data/units";
import { seo } from "@/lib/seo";

// Only the unit types HAP listed for each project (its "Unit Types" workbook).
export function generateStaticParams() {
  return UNIT_TYPES.map((u) => ({ slug: u.projectId, unit: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; unit: string }>;
}): Promise<Metadata> {
  const { slug, unit } = await params;
  const u = getUnit(slug, unit);
  const project = getProjectDetail(slug);
  if (!u || !project) return {};
  const where = [u.neighborhoodName, project.name.join(" ")].filter(Boolean).join(", ");
  return seo(`/projects/${slug}/units/${unit}`, {
    title: `${u.name} — ${where} — Hassan Allam Properties`,
    description: `${u.name} at ${where}: ${range(u.bedrooms)} bedrooms, ${range(u.bathrooms)} bathrooms, ${range(u.area)} m².`,
  });
}

export default async function UnitPage({
  params,
}: {
  params: Promise<{ slug: string; unit: string }>;
}) {
  const { slug, unit } = await params;
  const u = getUnit(slug, unit);
  const project = getProjectDetail(slug);
  if (!u || !project) notFound();
  return <UnitTemplate unit={u} project={project} />;
}
