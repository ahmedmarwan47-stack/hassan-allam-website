"use client";

import Footer from "@/components/Footer";
import SectionNav from "@/components/SectionNav";
import type { ProjectDetailData } from "@/data/projectDetail";
import ProjectHero from "./ProjectHero";
import ProjectIntro from "./ProjectIntro";
import MasterPlan from "./MasterPlan";
import ImageShowcase from "./ImageShowcase";
import MoreGallery from "./MoreGallery";
import ProjectVideo from "./ProjectVideo";
import AmenitiesSection from "./AmenitiesSection";
import ProjectStory from "./ProjectStory";
import UnitTypesSection from "./UnitTypesSection";
import { unitsOf } from "@/data/units";
import ConstructionTimeline from "./ConstructionTimeline";
import RequestInterestForm from "./RequestInterestForm";
import LocationSection from "./LocationSection";
import { useT } from "@/i18n/LocaleProvider";

/**
 * Shared project detail template. The Master Plan section only renders when
 * `data.masterPlan` is present — "By The Sea" projects omit it entirely,
 * "In The City" projects (e.g. Swanlake Residences New Cairo) include it.
 * Every "Request interest" button on the page jumps to the closing form.
 */
export default function ProjectDetailTemplate({ data }: { data: ProjectDetailData }) {
  const t = useT();
  const hasAmenities = data.amenities.length > 0;
  const hasStory = data.storyParagraphs.length > 0;
  const units = unitsOf(data.id);
  const hasHomes = data.hasHomes !== false && units.length > 0;
  // In-page navigation (same bar as Our Story); Master Plan only when present.
  const sections = [
    { id: "overview", label: "Overview" },
    ...(data.videoUrl ? [{ id: "video", label: "Video" }] : []),
    ...(data.masterPlan ? [{ id: "master-plan", label: "Master Plan" }] : []),
    { id: "gallery", label: "Gallery" },
    // Amenities, story and homes only when the project has them.
    ...(hasAmenities ? [{ id: "amenities", label: "Amenities" }] : []),
    ...(hasStory ? [{ id: "the-story", label: "The Story" }] : []),
    ...(data.location ? [{ id: "location", label: "Location" }] : []),
    ...(hasHomes ? [{ id: "homes", label: "Homes" }] : []),
    ...(data.construction ? [{ id: "construction-updates", label: "Construction Updates" }] : []),
    { id: "request-interest", label: "Request Interest" },
  ].map((s) => ({ ...s, label: t(s.label, { _ctx: "section-nav" }) }));

  return (
    <main>
      <ProjectHero data={data} />
      <ProjectIntro id="overview" data={data} />
      {/* The fly-through, right after the intro as on hap.com.eg. */}
      {data.videoUrl && <ProjectVideo id="video" src={data.videoUrl} poster={data.videoPoster ?? data.introImages[1]} />}
      {data.masterPlan && (
        <MasterPlan
          id="master-plan"
          projectId={data.id}
          projectName={data.name.join(" ")}
          items={data.masterPlan.items}
          mapImage={data.masterPlan.mapImage}
          aspect={data.masterPlan.aspect}
        />
      )}
      <ImageShowcase id="gallery" {...data.showcase} />
      {hasAmenities && <AmenitiesSection id="amenities" heading={data.amenitiesHeading} items={data.amenities} />}
      {hasStory && (
        <ProjectStory
          id="the-story"
          images={data.storyImages}
          heading={data.storyHeading}
          paragraphs={data.storyParagraphs}
        />
      )}
      {data.location && <LocationSection id="location" location={data.location} />}
      {!!data.moreImages?.length && <MoreGallery images={data.moreImages} />}
      {hasHomes && (
        <UnitTypesSection
          id="homes"
          projectId={data.id}
          heading={data.productsHeading}
          units={units}
        />
      )}
      {data.construction && <ConstructionTimeline data={data.construction} />}
      <RequestInterestForm
        projectName={data.name.join(" ")}
        image={data.showcase.full}
        commercial={data.commercial}
        unitOptions={
          hasHomes
            ? [...new Set(units.map((u) => u.category))]
            : data.commercial
              ? data.tags.filter((c) => c !== "Residential")
              : []
        }
      />
      <Footer />
      <SectionNav items={sections} />
    </main>
  );
}
