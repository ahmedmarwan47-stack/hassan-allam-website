import type { FeatureIconName } from "@/components/sections/project-detail/icons";
import { CATEGORY_LABEL, type Category } from "./mapProjects";
import { PROJECTS, type ProjectSource } from "./projects";
import { brochuresFor, type Brochure } from "./brochures";
import { LIVE_NEIGHBORHOODS } from "./hapNeighborhoods";
import { mergeAmenities, sheetAmenities } from "./amenities";
import { unitsOf } from "./units";

export interface RichSegment {
  text: string;
  /** Rendered as an underlined grey link (matches the Figma neighborhood callouts). */
  link?: boolean;
}

export interface FeatureItem {
  icon: FeatureIconName;
  title: string;
  description: string;
  /** The amenity's photo on hap.com.eg, when it has one. */
  image?: string;
}

export interface MasterPlanItem {
  number: number;
  name: string;
  /** The drawer's text: the live neighborhood page's opening paragraph. */
  blurb: string;
  image: string;
  /** Live site slug (its neighborhood page uses it). */
  slug?: string;
  /** False for plots with no page on hap.com.eg (the parcels): a pin and a
   *  list row only, no drawer. */
  interactive: boolean;
  /** The neighborhood's brochure, when it has exactly one (the drawer's
   *  link); several are offered on the neighborhood page instead. */
  brochureUrl?: string;
  /** Pin position, % of the master plan image. */
  left?: number;
  top?: number;
  /** Its asset classes on hap.com.eg (e.g. am:pm: Retail, Office Space). */
  types?: string[];
}

export interface ConstructionPhase {
  title: string;
  /** e.g. "Q1 2023 — Q3 2023" */
  period: string;
  status: "Completed" | "In progress" | "Upcoming";
  text: string;
  image: string;
}

export interface ConstructionUpdates {
  updated: string;
  phases: ConstructionPhase[];
}

export interface ProjectDetailData {
  id: string;
  /** Two lines, rendered large in the hero. */
  name: [string, string];
  badgeMain: string;
  badgeScript: string;
  /** Asset classes shown under the hero headline (same as the project card). */
  tags: Category[];

  scrollLabel: string;
  introParagraphs: [string, string];
  /** [narrow, wide] — matches the Figma 423px/869px split. */
  introImages: [string, string];

  tag: string;
  tagline: string;
  communityLabel: string;
  communityHeading: RichSegment[];
  /** A second, uppercase line the live page sets apart from the overview
   *  (XCHANGE's "THE INVISIBLE TRADE…"). */
  communityTagline?: string;
  brochureLabel: string;
  /** Every brochure (hosted PDFs or the live link); empty when none. */
  brochures: Brochure[];
  /** The brochure when there is exactly one (the map drawer's link). */
  brochureUrl?: string;
  /** The live fly-through video (hap.com.eg CDN), when there is one. */
  videoUrl?: string;
  videoPoster?: string;

  masterPlan?: {
    items: MasterPlanItem[];
    mapImage: string;
    /** Master plan image width / height. */
    aspect: number;
  };

  showcase: {
    full: string;
    half: string;
    wide: string;
  };

  amenitiesHeading: [string, string];
  amenities: FeatureItem[];

  storyImages: [string, string];
  /** Gallery photos not used above, shown in a closing gallery block. */
  moreImages?: string[];
  storyHeading: string;
  storyParagraphs: string[];

  productsHeading: string;
  /** Unit types only where HAP's workbook lists them. */
  hasHomes?: boolean;

  /** Construction progress — only once HAP supplies real updates. */
  construction?: ConstructionUpdates;
  /** A commercial project (XCHANGE, am:pm Verde): the interest form isn't
   *  about finding a home. */
  commercial?: boolean;
  /** One line under the name in the hero. */
  heroTagline?: string;
  /** Where it is: heading, paragraph and drive times (am:pm Verde). */
  location?: { title: string; text: string; times: { place: string; minutes: number }[] };

  ctaHeading: string;
  ctaParagraph: string;
  ctaButtonLabel: string;
}

/** Two display lines: the first word, then the rest (e.g. SwanLake / West). */
function nameLines(name: string): [string, string] {
  const [first, ...rest] = name.split(" ");
  return [first, rest.join(" ")];
}

/** A heading split into two balanced lines at the word nearest the middle. */
export function halves(title: string): [string, string] {
  const words = title.split(" ");
  let best = 1;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ").length;
    const b = words.slice(0, best).join(" ").length;
    if (Math.abs(a - title.length / 2) < Math.abs(b - title.length / 2)) best = i;
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

// Existing renders that top up a project's photos when the live site has
// fewer than a page needs (PLACEHOLDER — to be replaced with the project's
// own photography).
const FILLER_IMAGES = [
  "/images/image 383.jpg", "/images/image 384.jpg", "/images/image 385.jpg", "/images/image 386.jpg",
  "/images/image 387.jpg", "/images/image 388.jpg", "/images/image 390.jpg", "/images/image 391.jpg",
  "/images/image 392.jpg", "/images/image 398.jpg", "/images/image 399.jpg", "/images/image 400.jpg",
  "/images/image 401.jpg", "/images/image 402.jpg",
];

/**
 * A project page from the live site's content (src/data/hapLive.ts, generated
 * from hap.com.eg): real name, asset classes, intro, overview, galleries,
 * amenities, story block, brochure, fly-through and — for SwanLake Residences
 * — the master plan with its neighborhoods at their real positions. Unit
 * types and extra amenities come from HAP's workbook (src/data/hapSheet.ts).
 */
/** A brochure link for places with room for one (drawers, map sidebar). */
const single = (list: Brochure[]) => (list.length === 1 ? list[0].url : undefined);

function fromLive(p: ProjectSource): ProjectDetailData {
  // The project's own photos first (galleries, amenity photos, cover, card),
  // topped up with existing renders so no photo repeats on the page.
  const own = [
    ...p.galleries.flat(),
    ...p.lists.flatMap((l) => l.items.map((i) => i.thumbnail)),
    p.cover,
    p.thumbnail,
  ].filter((x): x is string => !!x);
  const imgs = [...new Set([...own, ...FILLER_IMAGES])];
  const pick = (i: number) => imgs[i % imgs.length];
  // Photo slots follow hap.com.eg: the intro pair is the cover (narrow) and
  // the intro photo (wide); the gallery photos then fill the showcase, the
  // story pair and a closing gallery block, in the live page's order, so
  // every live photo appears once.
  const gallery = [...new Set(p.galleries.flat())].filter((x) => x !== p.cover && x !== p.thumbnail);
  const gp = (i: number) => gallery[i] ?? pick(i + 2);
  const hasStory = !!p.diptych?.text.length;
  const list = p.lists[0];
  const group = p.group === "sea" ? "By The Sea" : "In The City";
  const plan = p.masterplan;
  return {
    id: p.slug,
    name: nameLines(p.name),
    badgeMain: p.abbreviation ?? p.name,
    badgeScript: "",
    tags: p.types,

    scrollLabel: "Scroll",
    introParagraphs: [p.intro[0] ?? p.overview[0] ?? "", p.intro.slice(1).join(" ")],
    introImages: [p.thumbnail ?? pick(0), p.cover ?? pick(1)],

    tag: p.abbreviation ?? p.name,
    tagline: p.types.map((t) => CATEGORY_LABEL[t]).join(" · "),
    communityLabel: group,
    // The overview's first paragraph; a second one is the live page's
    // separate tagline, shown on its own below.
    communityHeading: [{ text: (p.overview.length ? p.overview.slice(0, 1) : p.intro).join(" ") }],
    communityTagline: p.overview.slice(1).join(" ") || undefined,
    brochureLabel: p.brochure?.label ?? "Download our brochure",
    // Live CDN links as they are; files hosted with the site get the base path.
    brochures: brochuresFor(p.slug, p.brochure),
    brochureUrl: single(brochuresFor(p.slug, p.brochure)),
    videoUrl: p.video ?? undefined,
    // Still for the video before it plays: the project's intro photo.
    videoPoster: p.cover ?? pick(1),

    masterPlan: plan
      ? {
          mapImage: plan.map,
          aspect: plan.width / plan.height,
          items: plan.items.map((it, i) => {
            const slug = it.slug.replace(`-${p.slug}`, "");
            const page = LIVE_NEIGHBORHOODS.find((n) => n.slug === slug);
            return {
              number: i + 1,
              name: it.parcel ? `${it.name} · Parcel ${it.parcel}` : it.name,
              slug,
              left: it.left,
              top: it.top,
              types: it.types,
              interactive: !!page,
              blurb: page?.intro[0] ?? "",
              image: page?.thumbnail ?? pick(i + 2),
              brochureUrl: single(brochuresFor(`${p.slug}--${slug}`, page?.brochure)),
            };
          }),
        }
      : undefined,

    showcase: { full: gp(0), half: gp(1), wide: gp(2) },

    amenitiesHeading: list?.title ? halves(list.title) : ["Exceptional Amenities for", "a Unique Living Experience"],
    // Only the live site's amenities; none listed → the section is hidden.
    // The live list (with its copy), then the rest from HAP's workbook.
    amenities: mergeAmenities(
      (list?.items ?? []).map((i) => ({ icon: i.icon, title: i.label, description: i.description, image: i.thumbnail ?? undefined })),
      p.curatedAmenities ? [] : sheetAmenities(p.slug),
    ),

    storyImages: [gp(3), gp(4)],
    // The live gallery's remaining photos (usually 3), after the story.
    moreImages: gallery.slice(hasStory ? 5 : 3),
    // Only the live site's story block; none → the section is hidden.
    storyHeading: p.diptych?.title ?? "",
    storyParagraphs: p.diptych?.text ?? [],

    productsHeading: "Homes to Choose From",
    hasHomes: unitsOf(p.slug).length > 0,
    commercial: !p.types.includes("Residential"),
    heroTagline: p.heroTagline,
    location: p.location,

    ctaHeading: "A HAP Resale Expert Can Help You",
    ctaParagraph:
      "Hassan Allam Properties offers an exceptional portfolio of 25 projects located in strategic locations, both in the heart of dynamic urban centers and along the coastline.",
    ctaButtonLabel: "Let's work together",
  };
}

/** Every live project, keyed by its hap.com.eg slug. */
export const PROJECT_DETAILS: Record<string, ProjectDetailData> = Object.fromEntries(
  PROJECTS.map((p) => [p.slug, fromLive(p)]),
);

export function getProjectDetail(slug: string): ProjectDetailData | undefined {
  return PROJECT_DETAILS[slug];
}

/** Project page every project links to until its own page is built. */
export const DEFAULT_PROJECT_SLUG = "swanlake-residences-new-cairo";

/** Link to a project's page — its own if built, otherwise the shared one. */
export function projectHref(id: string): string {
  return `/projects/${PROJECT_DETAILS[id] ? id : DEFAULT_PROJECT_SLUG}`;
}
