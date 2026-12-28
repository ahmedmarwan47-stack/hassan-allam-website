"use client";

import { useEffect, useState } from "react";
import ProjectsHero from "@/components/sections/ProjectsHero";
import AllProjects from "@/components/sections/AllProjects";
import ContactUsSection from "@/components/ContactUsSection";
import Footer from "@/components/Footer";
import { MAP_FILTERS, type FilterValue } from "@/data/mapProjects";

// "Hospitality & Leisure" → "hospitality-and-leisure", as on hap.com.eg.
const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function ProjectsPageClient({
  initialFilter = "all",
}: {
  initialFilter?: FilterValue;
}) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>(initialFilter);

  // Apply `?filter=<Category>` from the URL once on mount. Done with plain
  // location.search (not useSearchParams) so the route stays fully static.
  // hap.com.eg's own links use slugs ("?filter=office-space"); those work too.
  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get("filter");
    const value = f && (MAP_FILTERS.find((x) => x.value === f) ?? MAP_FILTERS.find((x) => slug(x.value) === slug(f)));
    if (value) setActiveFilter(value.value);
  }, []);

  return (
    <main>
      <ProjectsHero activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      <AllProjects activeFilter={activeFilter} />
      <ContactUsSection />
      <Footer />
    </main>
  );
}
