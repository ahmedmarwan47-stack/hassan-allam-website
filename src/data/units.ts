import type { FeatureIconName } from "@/components/sections/project-detail/icons";
import { BROCHURE_UNIT_TYPES, type BrochureLayout } from "./hapUnits";
import { LIVE_PROJECTS } from "./hapLive";
import { LIVE_NEIGHBORHOODS } from "./hapNeighborhoods";

/**
 * Unit types — the homes on offer, read from HAP's brochures
 * (src/data/hapUnits.ts, in the order and names of HAP's "Unit Types"
 * workbook): one card per project / neighborhood / type, with the bedroom,
 * bathroom and area ranges, and one page each
 * (/projects/<project>/units/<unit>) listing its layouts with each model's
 * render and floor plans from the brochure.
 *
 * Projects whose brochures print no floor plans have no Homes section and no
 * unit pages. Where a brochure has no render, the project's own photos fill in.
 */
export type UnitCategory = "Apartment" | "Duplex" | "Penthouse" | "Townhouse" | "Twin House" | "Villa";

export const UNIT_CATEGORY_ICON: Record<UnitCategory, FeatureIconName> = {
  Apartment: "apartment",
  Duplex: "duplex",
  Penthouse: "penthouse",
  Townhouse: "townhouse",
  "Twin House": "twinhouse",
  Villa: "villa",
};

export type Range = [number, number];

export interface UnitLayout extends BrochureLayout {
  /** Every building or cluster offering this same layout. */
  buildings: string[];
}

export interface UnitType {
  slug: string;
  projectId: string;
  /** Neighborhood page slug, when the unit sits in one (SwanLake Residences). */
  neighborhood: string | null;
  /** Neighborhood or building group as HAP names it ("The Great Lawn"). */
  neighborhoodName: string | null;
  name: string;
  category: UnitCategory;
  bedrooms: Range;
  bathrooms: Range;
  /** Built-up area, m². */
  area: Range;
  layouts: UnitLayout[];
  image: string;
  gallery: string[];
}

const num = (n: number) => n.toLocaleString("en-US");
/** "4" or "4–5" (an en dash, as in print); "1,126" past a thousand. */
export const range = ([lo, hi]: Range) => (lo === hi ? num(lo) : `${num(lo)}–${num(hi)}`);

// Names HAP uses on its pages where the workbook gives a generic type
// (The Amaia's "Single-story villa" is its Signature Villa).
const NAME: Record<string, string> = { "amaia-single-story-villa": "Signature Villa" };

/** Same layout in several buildings (The Phoenix's clusters) → one row. */
function mergeLayouts(layouts: BrochureLayout[]): UnitLayout[] {
  const rows = new Map<string, UnitLayout>();
  for (const l of layouts) {
    // The same plan printed in several cluster booklets is still one layout.
    const { building, render, plans, ...rest } = l;
    void render;
    void plans;
    const key = JSON.stringify(rest);
    const row = rows.get(key);
    if (row) {
      if (building) row.buildings.push(building);
    } else rows.set(key, { ...l, buildings: building ? [building] : [] });
  }
  return [...rows.values()];
}

/** The project's (or neighborhood's) own photos, in page order. */
function photosFor(projectId: string, neighborhood: string | null): string[] {
  const n = neighborhood && LIVE_NEIGHBORHOODS.find((x) => x.slug === neighborhood);
  if (n) return n.blocks.flatMap((b) => (b.type === "gallery" ? b.images : []));
  const p = LIVE_PROJECTS.find((x) => x.slug === projectId);
  return p ? [...new Set([...p.galleries.flat(), p.cover, p.thumbnail].filter((x): x is string => !!x))] : [];
}

export const UNIT_TYPES: UnitType[] = BROCHURE_UNIT_TYPES.map((u) => {
  // The brochure's renders of this type first, then the project's photos.
  const renders = [...new Set(u.layouts.map((l) => l.render).filter((r): r is string => !!r))];
  const own = photosFor(u.project, u.neighborhood);
  // Each card of a project starts on a different project photo.
  const nth = BROCHURE_UNIT_TYPES.filter((x) => x.project === u.project && x.neighborhood === u.neighborhood).indexOf(u);
  const photos = [...renders, ...own.slice(nth * 3 % Math.max(own.length, 1)), ...own];
  const at = (i: number) => photos[i % photos.length];
  return {
    slug: u.slug,
    projectId: u.project,
    neighborhood: u.neighborhood,
    neighborhoodName: u.neighborhoodName,
    name: NAME[u.slug] ?? u.type,
    category: u.category,
    bedrooms: u.bedrooms,
    bathrooms: u.bathrooms,
    area: u.area,
    layouts: mergeLayouts(u.layouts),
    image: at(0),
    gallery: [at(1), at(2), at(3)],
  };
});

export function unitsOf(projectId: string, neighborhood?: string): UnitType[] {
  return UNIT_TYPES.filter((u) => u.projectId === projectId && (neighborhood === undefined || u.neighborhood === neighborhood));
}

export function getUnit(projectId: string, slug: string): UnitType | undefined {
  return UNIT_TYPES.find((u) => u.projectId === projectId && u.slug === slug);
}

export function unitHref(projectId: string, unitSlug: string): string {
  return `/projects/${projectId}/units/${unitSlug}`;
}
