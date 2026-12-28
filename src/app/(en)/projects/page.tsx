import ProjectsPageClient from "./ProjectsPageClient";
import type { Metadata } from "next";
import { PROJECTS_INTRO } from "@/data/mapProjects";
import { seo, snippet } from "@/lib/seo";

export const metadata: Metadata = seo("/projects", {
  title: "Projects — Hassan Allam Properties",
  description: snippet(PROJECTS_INTRO),
});

// `/projects?filter=Residential` (etc.) preselects a category filter — linked
// from the homepage Asset Classes cards and the map sidebar. The filter is
// read from location.search on mount inside ProjectsPageClient (no
// useSearchParams/Suspense), which keeps the page a plain static route.
export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
