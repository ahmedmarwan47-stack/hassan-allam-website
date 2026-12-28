import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { LIVE_NEWS } from "@/data/hapLive";
import { LIVE_NEIGHBORHOODS } from "@/data/hapNeighborhoods";

/**
 * Search and sharing tags for every page: canonical link, English/Arabic
 * alternates, Open Graph (Facebook, WhatsApp, LinkedIn) and the X card.
 *
 * SITE_URL is the address the site is published at. Canonical links and
 * share images must be full addresses, so when the site moves to its own
 * domain (e.g. https://www.hap.com.eg), change it here, or set
 * NEXT_PUBLIC_SITE_URL for the build.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ahmedmarwan47-stack.github.io/hassan-allam-website").replace(/\/+$/, "");
export const SITE_NAME = "Hassan Allam Properties";
const DEFAULT_IMAGE = "/images/hap/projects/park-central-mostakbal-city/park-central-mostakbal-city-hero-cover.jpg";

/** A page's full address ("/projects/x" → ".../projects/x/"), as served. */
export const pageUrl = (path: string) => `${SITE_URL}${path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`}`;

/** The picture shared with a page: the project's, village's or article's own. */
function pageImage(path: string): string {
  const [, section, slug, sub, subSlug] = path.split("/");
  if (section === "projects" && slug) {
    const project = PROJECTS.find((p) => p.slug === slug);
    if (sub === "neighborhoods" && subSlug) {
      const n = LIVE_NEIGHBORHOODS.find((x) => x.slug === subSlug);
      if (n?.thumbnail) return n.thumbnail;
    }
    if (project?.cover) return project.cover;
  }
  if (section === "news" && slug) {
    const a = LIVE_NEWS.find((x) => x.slug === slug);
    const img = a?.thumbnail ?? a?.images[0];
    if (img) return img;
  }
  return DEFAULT_IMAGE;
}

/**
 * Title and description plus the tags that go with them, for the page at
 * `path` (its English path, e.g. "/projects/keys-52"; "/" for home).
 */
export function seo(
  path: string,
  { title, description }: { title: string; description: string },
  locale: "en" | "ar" = "en",
): Metadata {
  const en = pageUrl(path);
  const ar = pageUrl(path === "/" ? "/ar" : `/ar${path}`);
  const url = locale === "ar" ? ar : en;
  // The published site keeps only the resized copies of its photos (see
  // scripts/deploy.sh), so share the 1200 px one.
  const image = encodeURI(`${SITE_URL}/_img/${pageImage(path).replace(/^\/images\//, "").replace(/\.[^./]+$/, "")}-1200.webp`);
  return {
    title,
    description,
    alternates: { canonical: url, languages: { en, ar, "x-default": en } },
    openGraph: {
      type: "website",
      siteName: locale === "ar" ? "حسن علام العقارية" : SITE_NAME,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      url,
      title,
      description,
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Shortened to a search-result length (≈160 characters), at a word. */
export function snippet(text: string, max = 160): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}
