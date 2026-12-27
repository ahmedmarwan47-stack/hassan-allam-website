import type { FeatureItem } from "./projectDetail";
import { SHEET_AMENITIES } from "./hapSheet";

/**
 * Amenities from HAP's "Unit Types" workbook, as amenity cards. The
 * workbook's Details column mixes facts ("3,000 m", "6 areas") with notes
 * for us ("according to the website", "not in the 2026 profile") — only the
 * facts are shown.
 */
const NOTE = /website|profile|described as|called |not in the|according|outside the project/i;

export function sheetAmenities(projectId: string, scope = "project"): FeatureItem[] {
  return SHEET_AMENITIES.filter((a) => a.project === projectId && a.scope === scope).map((a) => ({
    icon: a.icon,
    title: a.name,
    description: a.details && !NOTE.test(a.details) ? a.details : "",
  }));
}

const words = (s: string) => new Set(s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));
const within = (a: Set<string>, b: Set<string>) => [...a].every((w) => b.has(w));

/** The live site's amenities first (with their copy), then the workbook's
 *  that the live list doesn't already name — as a title ("Sports club" ~
 *  "Sports Club") or inside a description (Parkview's "Sports & Wellness:
 *  Stamina, IM Swim Academy"). */
export function mergeAmenities(live: FeatureItem[], sheet: FeatureItem[]): FeatureItem[] {
  const titles = live.map((l) => words(l.title));
  const lines = live.flatMap((l) => l.description.split(/<br\s*\/?>/i).map(words));
  const isNamed = (title: string) => {
    const w = words(title);
    return titles.some((n) => within(w, n) || within(n, w)) || lines.some((n) => n.size > 0 && within(w, n));
  };
  return [...live, ...sheet.filter((s) => !isNamed(s.title))];
}
