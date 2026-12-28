// Arabic route — the English page rendered under the "ar" locale.
import type { Metadata } from "next";
import { arMetadata } from "@/i18n/metadata";
import { seo } from "@/lib/seo";
import { translate } from "@/i18n";
import { getProjectDetail } from "@/data/projectDetail";
import { getUnit, range } from "@/data/units";
import { generateMetadata as enMetadata } from "@/app/(en)/projects/[slug]/units/[unit]/page";
export { default, generateStaticParams } from "@/app/(en)/projects/[slug]/units/[unit]/page";

// Page-specific SEO title/description from the client's document win
// (META_TITLE@<page>); otherwise the unit, its neighborhood and project,
// each in Arabic.
export async function generateMetadata(props: { params: Promise<{ slug: string; unit: string }> }): Promise<Metadata> {
  const p = await props.params;
  const m = arMetadata(await enMetadata(props), `/projects/${p.slug}/units/${p.unit}`);
  const u = getUnit(p.slug, p.unit);
  const project = getProjectDetail(p.slug);
  if (!u || !project) return m;
  const ar = (s: string) => translate("ar", s);
  const where = [u.neighborhoodName, project.name.join(" ").trim()].filter((x): x is string => !!x).map(ar).join("، ");
  return {
    ...m,
    ...seo(
      `/projects/${p.slug}/units/${p.unit}`,
      {
        title: `${ar(u.name)} — ${where} — ${ar("Hassan Allam Properties")}`,
        description: `${ar(u.name)} في ${where}: غرف النوم ${range(u.bedrooms)}، الحمامات ${range(u.bathrooms)}، المساحة ${range(u.area)} م².`,
      },
      "ar",
    ),
  };
}
