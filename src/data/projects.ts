import { LIVE_PROJECTS, type LiveProject } from "./hapLive";

/**
 * Every project on the site: the live hap.com.eg projects plus the ones HAP
 * has sent us before they reach its own site — the footer lists, project
 * cards, map pins and project pages are all built from this list.
 */
export interface ProjectSource extends LiveProject {
  /** One line under the name in the hero ("A commercial park at …"). */
  heroTagline?: string;
  /** Where it is: a heading, a paragraph and drive times. */
  location?: { title: string; text: string; times: { place: string; minutes: number }[] };
  /** The amenities above are HAP's own copy — don't add the workbook's. */
  curatedAmenities?: boolean;
}

const VERDE = "/images/hap/projects/ampm-verde-new-cairo";

/** am:pm Verde — launched 15 December 2026; copy and photos from its
 *  brochure (HAP website fixes, slides 31–33). */
export const AMPM_VERDE: ProjectSource = {
  slug: "ampm-verde-new-cairo",
  name: "am:pm Verde",
  abbreviation: "am:pm Verde",
  group: "city",
  types: ["Office Space", "Retail"],
  // Golden Square, New Cairo — between North and South 90 Street.
  coordinates: { lat: 30.026, lng: 31.462 },
  thumbnail: `${VERDE}/ampm-verde-new-cairo-card-thumbnail.jpg`,
  cover: `${VERDE}/ampm-verde-new-cairo-hero-cover.jpg`,
  heroTagline: "A commercial park at the heart of business",
  intro: [
    "Spanning approximately 86,000 sqm in New Cairo, am:pm Verde brings administrative offices, vibrant retail, and a central green park together in one integrated destination.",
    "Here, the park is more than a green escape. It shapes the architecture, connects the buildings, and creates space for business and everyday experiences to coexist.",
  ],
  overview: [
    "am:pm Verde stands for a new approach to commercial destinations, bringing together business, retail, and everyday experiences under one distinctive identity. With am:pm SLR establishing the brand, am:pm Verde marks its next chapter: a destination with a distinct character and a defining feature of its own.",
  ],
  galleries: [[1, 2, 3, 4, 5, 6, 7].map((n) => `${VERDE}/gallery/ampm-verde-new-cairo-gallery-0${n}.jpg`)],
  lists: [
    {
      title: "Exceptional Amenities for a Unique Experience",
      items: [
        { label: "Offices", icon: "office", thumbnail: null, description: "Flexible, contemporary workspaces designed to inspire productivity and grow with evolving business needs." },
        { label: "Retail", icon: "retail", thumbnail: null, description: "Vibrant retail experiences that attract visitors, activate the ground floor, and keep the destination moving." },
        { label: "Dining", icon: "dining", thumbnail: null, description: "A curated mix of dining experiences made for gathering, connecting, and lingering a little longer." },
        { label: "Park", icon: "leisure", thumbnail: null, description: "Vibrant greenery and leisurely strolls along a central green spine, offering a refreshing outdoor escape for employees, shoppers, and visitors." },
        { label: "Sunken Plaza", icon: "leisure", thumbnail: null, description: "A central sunken plaza anchors the experience, with two main pedestrian pathways connecting the buildings." },
      ],
    },
  ],
  curatedAmenities: true,
  diptych: {
    title: "Where the grass is greener",
    text: [
      "The dynamic pace of business meets the calm of nature, making room for a more inspired way to work. A vibrant green heart brings every element together, creating a seamless flow between spaces, where nature, movement, and everyday experiences come to life. The architecture frames views and opens onto internal plazas, while smaller crossing paths create a connected journey through the park.",
    ],
  },
  location: {
    title: "Rooted in the heart of Golden Square",
    text: "Positioned between North and South 90 Street, am:pm Verde sits at the center of New Cairo’s thriving commercial district. Its strategic location connects key business destinations with surrounding residential communities, bringing work, retail, and lifestyle within easy reach.",
    times: [
      { place: "Golden Gate", minutes: 2 },
      { place: "Waterway The View", minutes: 3 },
      { place: "AUC", minutes: 5 },
      { place: "Waterway Two", minutes: 7 },
      { place: "Platinum Club", minutes: 8 },
      { place: "EDNC", minutes: 10 },
      { place: "Mivida", minutes: 15 },
    ],
  },
  // Hosted with the site — see src/data/brochures.ts.
  brochure: null,
  video: null,
  masterplan: null,
};

/** All projects, in the live site's order (by slug). */
export const PROJECTS: ProjectSource[] = [...LIVE_PROJECTS, AMPM_VERDE].sort((a, b) => a.slug.localeCompare(b.slug));
