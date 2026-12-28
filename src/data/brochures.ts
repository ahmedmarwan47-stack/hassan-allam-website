import { withBasePath } from "@/lib/basePath";

export interface Brochure {
  label: string;
  url: string;
}

/**
 * The one brochure each project or neighborhood offers, hosted with the site
 * (public/brochures, compressed for the web from the PDFs HAP sent). Where
 * HAP sent several (Park Central, SwanLake West, Haptown, The Iris, The
 * Phoenix), the first is used for now; the rest stay in public/brochures
 * until the brochures come from HAP's backend. Keyed by project id, or
 * "<project id>--<neighborhood slug>" for a neighborhood.
 */
const HOSTED: Record<string, string> = {
  "park-central-mostakbal-city": "/brochures/park-central-great-lawn-b1.pdf",
  "swanlake-west": "/brochures/swanlake-west-the-shimmers.pdf",
  "haptown-mostakbal-city": "/brochures/haptown-park-226.pdf",
  "the-valleys-mostakbal-city": "/brochures/the-valleys-mostakbal-city.pdf",
  "ampm-verde-new-cairo": "/brochures/ampm-verde-new-cairo.pdf",
  "swanlake-north-coast": "/brochures/swanlake-north-coast-phase-4.pdf",
  "encore-swanlake-elgouna": "/brochures/encore-swanlake-elgouna.pdf",
  "keys-52": "/brochures/keys-52.pdf",
  "swanlake-residences-new-cairo--iris": "/brochures/iris-cluster-01-r01-r02.pdf",
  "swanlake-residences-new-cairo--phoenix": "/brochures/phoenix-cluster-01.pdf",
  "swanlake-residences-new-cairo--amaia": "/brochures/amaia.pdf",
  "swanlake-residences-new-cairo--selina": "/brochures/selina.pdf",
  "swanlake-residences-new-cairo--scarlet": "/brochures/scarlet.pdf",
  "swanlake-residences-new-cairo--giselle": "/brochures/giselle.pdf",
  "swanlake-residences-new-cairo--ampm": "/brochures/ampm-swanlake-residences.pdf",
};

/** The brochure for a project or neighborhood (none, or exactly one): the
 *  hosted PDF when HAP sent one, else the live site's own link (never a ZIP). */
export function brochuresFor(key: string, live: Brochure | null | undefined): Brochure[] {
  const label = live?.label ?? "Download our brochure";
  const hosted = HOSTED[key];
  if (hosted) return [{ label, url: withBasePath(hosted) }];
  if (!live || /\.zip($|\?)/i.test(live.url)) return [];
  return [{ label, url: live.url.startsWith("/") ? withBasePath(live.url) : live.url }];
}
