import type { FeatureIconName } from "@/components/sections/project-detail/icons";
import { SHEET_UNIT_TYPES, type SheetLayout } from "./hapSheet";
import { LIVE_PROJECTS } from "./hapLive";
import { LIVE_NEIGHBORHOODS } from "./hapNeighborhoods";

/**
 * Unit types — the homes on offer, from HAP's "Unit Types" workbook
 * (src/data/hapSheet.ts): one card per project / neighborhood / type, with
 * the bedroom, bathroom and area ranges, and one page each
 * (/projects/<project>/units/<unit>) listing its layouts.
 *
 * Projects with no rows in the workbook have no Homes section and no unit
 * pages. Photos are the project's (or neighborhood's) own — the workbook has
 * no per-type renders.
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

export interface UnitLayout extends SheetLayout {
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
function mergeLayouts(layouts: SheetLayout[]): UnitLayout[] {
  const rows = new Map<string, UnitLayout>();
  for (const l of layouts) {
    const { building, ...rest } = l;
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

export const UNIT_TYPES: UnitType[] = SHEET_UNIT_TYPES.map((u) => {
  const photos = photosFor(u.project, u.neighborhood);
  // Each card of a project starts on a different photo.
  const nth = SHEET_UNIT_TYPES.filter((x) => x.project === u.project && x.neighborhood === u.neighborhood).indexOf(u);
  const at = (i: number) => photos[(nth * 3 + i) % photos.length];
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
