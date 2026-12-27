import { PROJECT_DETAILS, type FeatureItem, type MasterPlanItem, type ProjectDetailData } from "./projectDetail";
import { LIVE_NEIGHBORHOODS, type LiveNeighborhood } from "./hapNeighborhoods";
import { mergeAmenities, sheetAmenities } from "./amenities";
import { unitsOf, type UnitType } from "./units";

/**
 * Neighborhoods — the SwanLake Residences neighborhoods that have their own
 * page on hap.com.eg (The Selina, The Giselle, The Scarlet, The Amaia,
 * The Phoenix, The Iris and Kode Sports Club), at
 * /projects/<project>/neighborhoods/<slug>. Their copy, photos, brochure
 * and fly-through are the live page's (src/data/hapNeighborhoods.ts); the
 * unit types and the neighborhood's own amenities are from HAP's workbook.
 * The "Villas / Apartments Residences" parcels have no live page, so none
 * here either.
 */
export interface Neighborhood {
  slug: string;
  item: MasterPlanItem;
  project: ProjectDetailData;
  live: LiveNeighborhood;
  amenitiesHeading: string;
  amenities: FeatureItem[];
  units: UnitType[];
}

export const NEIGHBORHOODS: Neighborhood[] = Object.values(PROJECT_DETAILS).flatMap((project) =>
  (project.masterPlan?.items ?? []).flatMap((item) => {
    const live = LIVE_NEIGHBORHOODS.find((n) => n.slug === item.slug);
    if (!live) return [];
    const list = live.blocks.find((b) => b.type === "list");
    const shared = list?.type === "list" ? list.items.map((i) => ({ icon: i.icon, title: i.label, description: i.description })) : [];
    return [
      {
        slug: live.slug,
        item,
        project,
        live,
        amenitiesHeading: list?.type === "list" ? list.title : "Exceptional Amenities for a Unique Living Experience",
        // The neighborhood's own (workbook), then the community's (live list).
        amenities: mergeAmenities(sheetAmenities(project.id, live.slug), shared),
        units: unitsOf(project.id, live.slug),
      },
    ];
  }),
);

export function getNeighborhood(projectId: string, slug: string): Neighborhood | undefined {
  return NEIGHBORHOODS.find((n) => n.project.id === projectId && n.slug === slug);
}

/** Page for a master plan entry (by its list number), when it has one. */
export function neighborhoodHref(projectId: string, number: number): string | undefined {
  const n = NEIGHBORHOODS.find((x) => x.project.id === projectId && x.item.number === number);
  return n && `/projects/${projectId}/neighborhoods/${n.slug}`;
}
