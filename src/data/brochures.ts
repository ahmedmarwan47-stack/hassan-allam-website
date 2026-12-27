import { withBasePath } from "@/lib/basePath";

export interface Brochure {
  label: string;
  url: string;
  /** File size in MB, shown when there are several to choose from. */
  size?: number;
}

/**
 * Brochures hosted with the site (public/brochures), from the files HAP
 * sent. hap.com.eg offers some of these only as ZIP archives (slide 12 of
 * HAP's fixes); here each is its own PDF, compressed for the web (images
 * at screen resolution, Illustrator editing data removed). Keyed by project
 * id, or "<project id>--<neighborhood slug>" for a neighborhood.
 */
const HOSTED: Record<string, Brochure[]> = {
  "park-central-mostakbal-city": [
    { label: "The Great Lawn · Building 1", url: "/brochures/park-central-great-lawn-b1.pdf", size: 21 },
    { label: "The Great Lawn · Building 2", url: "/brochures/park-central-great-lawn-b2.pdf", size: 23 },
    { label: "The Great Lawn · Building 3", url: "/brochures/park-central-great-lawn-b3.pdf", size: 20 },
    { label: "The Signatures", url: "/brochures/park-central-the-signatures.pdf", size: 36 },
  ],
  "swanlake-west": [
    { label: "The Shimmers", url: "/brochures/swanlake-west-the-shimmers.pdf", size: 20 },
    { label: "The Signatures", url: "/brochures/swanlake-west-the-signatures.pdf", size: 10 },
    { label: "The Solos", url: "/brochures/swanlake-west-the-solos.pdf", size: 8 },
  ],
  "swanlake-residences-new-cairo--iris": [
    { label: "Cluster 01 · R01 & R02", url: "/brochures/iris-cluster-01-r01-r02.pdf", size: 16 },
    { label: "Cluster 03 · R03", url: "/brochures/iris-cluster-03-r03.pdf", size: 5 },
    { label: "Cluster 04 · B04", url: "/brochures/iris-cluster-04-b04.pdf", size: 9 },
    { label: "R11 & R12", url: "/brochures/iris-cluster-11-r11-r12.pdf", size: 22 },
  ],
  "ampm-verde-new-cairo": [{ label: "Download our brochure", url: "/brochures/ampm-verde-new-cairo.pdf", size: 9 }],
};

/** The brochures for a project or neighborhood: the hosted PDFs when HAP
 *  sent them, else the live site's own link (never a ZIP). */
export function brochuresFor(key: string, live: Brochure | null | undefined): Brochure[] {
  const hosted = HOSTED[key];
  if (hosted) return hosted.map((b) => ({ ...b, url: withBasePath(b.url) }));
  if (!live || /\.zip($|\?)/i.test(live.url)) return [];
  return [{ label: live.label, url: live.url.startsWith("/") ? withBasePath(live.url) : live.url }];
}
