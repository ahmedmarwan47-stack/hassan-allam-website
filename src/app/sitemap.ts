import type { MetadataRoute } from "next";
import { PROJECT_DETAILS } from "@/data/projectDetail";
import { NEIGHBORHOODS } from "@/data/neighborhoods";
import { UNIT_TYPES } from "@/data/units";
import { NEWS_DETAILS } from "@/data/newsDetail";
import { pageUrl } from "@/lib/seo";

// sitemap.xml for search engines (named in robots.txt): every page, each
// with its Arabic twin.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/projects",
    "/the-story",
    "/news",
    "/contact",
    "/careers",
    "/faqs",
    "/legals/privacy-policy",
    "/legals/terms-of-use",
    ...Object.keys(PROJECT_DETAILS).map((slug) => `/projects/${slug}`),
    ...NEIGHBORHOODS.map((n) => `/projects/${n.project.id}/neighborhoods/${n.slug}`),
    ...UNIT_TYPES.map((u) => `/projects/${u.projectId}/units/${u.slug}`),
    ...Object.keys(NEWS_DETAILS).map((slug) => `/news/${slug}`),
  ];
  return paths.map((path) => ({
    url: pageUrl(path),
    alternates: { languages: { en: pageUrl(path), ar: pageUrl(path === "/" ? "/ar" : `/ar${path}`) } },
  }));
}
