import { withBasePath } from "@/lib/basePath";

export interface Brochure {
  label: string;
  url: string;
  /** File size in MB, shown when there are several to choose from. */
  size?: number;
}

/**
 * Brochures hosted with the site (public/brochures), from the files HAP
 * sent (36 PDFs). hap.com.eg offers some of these only as ZIP archives (slide 12 of
 * HAP's fixes); here each is its own PDF, compressed for the web (images
 * at screen resolution, Illustrator editing data removed). Keyed by project
 * id, or "<project id>--<neighborhood slug>" for a neighborhood.
 */
const HOSTED: Record<string, Brochure[]> = {
  "park-central-mostakbal-city": [
    { label: "The Great Lawn · Building 1", url: "/brochures/park-central-great-lawn-b1.pdf", size: 15 },
    { label: "The Great Lawn · Building 2", url: "/brochures/park-central-great-lawn-b2.pdf", size: 15 },
    { label: "The Great Lawn · Building 3", url: "/brochures/park-central-great-lawn-b3.pdf", size: 14 },
    { label: "The Signatures", url: "/brochures/park-central-the-signatures.pdf", size: 21 },
  ],
  "swanlake-west": [
    { label: "The Shimmers", url: "/brochures/swanlake-west-the-shimmers.pdf", size: 15 },
    { label: "The Signatures", url: "/brochures/swanlake-west-the-signatures.pdf", size: 7 },
    { label: "The Solos", url: "/brochures/swanlake-west-the-solos.pdf", size: 6 },
  ],
  "swanlake-residences-new-cairo--iris": [
    { label: "Cluster 01 · R01 & R02", url: "/brochures/iris-cluster-01-r01-r02.pdf", size: 7 },
    { label: "Cluster 03 · R03", url: "/brochures/iris-cluster-03-r03.pdf", size: 4 },
    { label: "Cluster 04 · B04", url: "/brochures/iris-cluster-04-b04.pdf", size: 6 },
    { label: "R11 & R12", url: "/brochures/iris-cluster-11-r11-r12.pdf", size: 7 },
  ],
  "ampm-verde-new-cairo": [{ label: "Download our brochure", url: "/brochures/ampm-verde-new-cairo.pdf", size: 6 }],
  "the-valleys-mostakbal-city": [{ label: "Download our brochure", url: "/brochures/the-valleys-mostakbal-city.pdf", size: 11 }],
  "swanlake-north-coast": [{ label: "Download our brochure", url: "/brochures/swanlake-north-coast-phase-4.pdf", size: 16 }],
  "encore-swanlake-elgouna": [{ label: "Download our brochure", url: "/brochures/encore-swanlake-elgouna.pdf", size: 18 }],
  "keys-52": [{ label: "Download our brochure", url: "/brochures/keys-52.pdf", size: 17 }],
  "haptown-mostakbal-city": [
    { label: "Park 226", url: "/brochures/haptown-park-226.pdf", size: 10 },
    { label: "Parkview & Seasons", url: "/brochures/haptown-parkview-and-seasons.pdf", size: 2 },
  ],
  "swanlake-residences-new-cairo--amaia": [{ label: "Download our brochure", url: "/brochures/amaia.pdf", size: 24 }],
  "swanlake-residences-new-cairo--selina": [{ label: "Download our brochure", url: "/brochures/selina.pdf", size: 12 }],
  "swanlake-residences-new-cairo--scarlet": [{ label: "Download our brochure", url: "/brochures/scarlet.pdf", size: 7 }],
  "swanlake-residences-new-cairo--giselle": [{ label: "Download our brochure", url: "/brochures/giselle.pdf", size: 6 }],
  "swanlake-residences-new-cairo--ampm": [{ label: "Download our brochure", url: "/brochures/ampm-swanlake-residences.pdf", size: 4 }],
  "swanlake-residences-new-cairo--phoenix": [
    { label: "Cluster 01", url: "/brochures/phoenix-cluster-01.pdf", size: 11 },
    { label: "Cluster 02", url: "/brochures/phoenix-cluster-02.pdf", size: 6 },
    { label: "Cluster 03", url: "/brochures/phoenix-cluster-03.pdf", size: 11 },
    { label: "Cluster 04", url: "/brochures/phoenix-cluster-04.pdf", size: 11 },
    { label: "Cluster 05", url: "/brochures/phoenix-cluster-05.pdf", size: 11 },
    { label: "Cluster 06", url: "/brochures/phoenix-cluster-06.pdf", size: 8 },
    { label: "Cluster 07", url: "/brochures/phoenix-cluster-07.pdf", size: 12 },
    { label: "Cluster 08", url: "/brochures/phoenix-cluster-08.pdf", size: 6 },
    { label: "Cluster 09", url: "/brochures/phoenix-cluster-09.pdf", size: 12 },
    { label: "Cluster 10", url: "/brochures/phoenix-cluster-10.pdf", size: 7 },
    { label: "Cluster 11", url: "/brochures/phoenix-cluster-11.pdf", size: 13 },
    { label: "Cluster 12", url: "/brochures/phoenix-cluster-12.pdf", size: 12 },
    { label: "The Phoenix Views · Cluster 13", url: "/brochures/phoenix-views-cluster-13.pdf", size: 7 },
  ],
};

/** The brochures for a project or neighborhood: the hosted PDFs when HAP
 *  sent them, else the live site's own link (never a ZIP). */
export function brochuresFor(key: string, live: Brochure | null | undefined): Brochure[] {
  const hosted = HOSTED[key];
  if (hosted) return hosted.map((b) => ({ ...b, url: withBasePath(b.url) }));
  if (!live || /\.zip($|\?)/i.test(live.url)) return [];
  return [{ label: live.label, url: live.url.startsWith("/") ? withBasePath(live.url) : live.url }];
}
