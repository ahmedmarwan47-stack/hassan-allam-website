"use client";

import { brochuresFor } from "@/data/brochures";
import Link from "@/components/LocaleLink";
import Footer from "@/components/Footer";
import SectionNav from "@/components/SectionNav";
import { Reveal } from "@/components/Reveal";
import { RequestInterest } from "@/components/ActionButton";
import AmenitiesSection from "@/components/sections/project-detail/AmenitiesSection";
import MoreGallery from "@/components/sections/project-detail/MoreGallery";
import ProjectVideo from "@/components/sections/project-detail/ProjectVideo";
import UnitTypesSection from "@/components/sections/project-detail/UnitTypesSection";
import RequestInterestForm from "@/components/sections/project-detail/RequestInterestForm";
import { BrochureButton } from "@/components/sections/project-detail/ProjectActions";
import { halves, projectHref } from "@/data/projectDetail";
import type { Neighborhood } from "@/data/neighborhoods";
import { useRtl, useT } from "@/i18n/LocaleProvider";
import KeepCase from "@/components/KeepCase";
import { arOrdinal } from "@/i18n/ar/ordinals";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A SwanLake Residences neighborhood, opened from the master plan's
 * "Discover more" — the live hap.com.eg page's content in its own order
 * (introduction, galleries, text, amenities, fly-through, brochure), then
 * its unit types from HAP's workbook and the interest form.
 */
export default function NeighborhoodTemplate({ n }: { n: Neighborhood }) {
  const t = useT();
  const rtl = useRtl();
  const { item, project, live } = n;
  const projectName = project.name.join(" ");
  const photos = live.blocks.flatMap((b) => (b.type === "gallery" ? b.images : []));
  const hasAmenities = n.amenities.length > 0;
  const firstGallery = live.blocks.findIndex((b) => b.type === "gallery");
  const brochures = brochuresFor(`${n.project.id}--${n.slug}`, live.brochure);
  // A commercial village (am:pm): offices and shops, not homes, so the form
  // asks about its asset classes ("Find your space at").
  const assetClasses = item.types ?? [];
  const commercial =
    !n.units.length && !assetClasses.includes("Residential") && assetClasses.some((c) => c === "Retail" || c === "Office Space");

  const sections = [
    { id: "overview", label: "Overview" },
    ...(live.video ? [{ id: "video", label: "Video" }] : []),
    ...(photos.length ? [{ id: "gallery", label: "Gallery" }] : []),
    ...(hasAmenities ? [{ id: "amenities", label: "Amenities" }] : []),
    ...(n.units.length ? [{ id: "homes", label: "Unit Types" }] : []),
    { id: "request-interest", label: "Request Interest" },
  ].map((s) => ({ ...s, label: t(s.label, { _ctx: "section-nav" }) }));

  return (
    <main>
      {/* Hero — black, so a neighborhood reads as a secondary page of its
          project (whose hero is light), with the way back above the name. */}
      <section
        data-nav-theme="dark"
        className="relative flex min-h-[560px] items-center justify-center overflow-hidden bg-brand-black px-6 pb-20 pt-28 text-brand-white md:min-h-[86vh] md:px-16"
      >
        <Reveal className="relative z-10 flex max-w-[960px] flex-col items-center gap-6 text-center md:gap-8">
          <Link
            href={`${projectHref(project.id)}#master-plan`}
            className="flex items-center gap-2 font-sans text-sm font-medium uppercase tracking-[0.12em] text-white/60 transition-colors duration-300 hover:text-white"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="rtl:-scale-x-100">
              <path d="M9 2.5 4.5 7 9 11.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t(projectName)}
          </Link>
          <h1 className="font-serif font-light uppercase leading-[0.95] tracking-[-0.02em] text-brand-white [font-size:clamp(2.75rem,12vw,8.25rem)] md:[font-size:clamp(2.75rem,8vw,8.25rem)]">
            <KeepCase text={t(item.name)} />
          </h1>
          <p className="font-sans text-sm font-medium uppercase tracking-[0.12em] text-white/50">
            {t("Neighborhood {n}", { n: rtl ? arOrdinal(item.number) : pad(item.number) })}
          </p>
          <RequestInterest tone="light" className="mt-2" />
        </Reveal>
      </section>

      {/* Overview — the live page's introduction, in the project intro's
          two columns, with the brochure when there is one. */}
      <section id="overview" data-nav-theme="light" className="flex flex-col gap-10 bg-brand-white px-6 py-16 text-brand-black md:px-16 md:py-20">
        <div className="grid gap-8 font-sans text-base leading-[1.4] md:ms-auto md:w-[66.16%] md:grid-cols-[372fr_424fr] md:gap-x-[72px]">
          {live.intro.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p>{t(p)}</p>
            </Reveal>
          ))}
        </div>
        {brochures.length > 0 && (
          <Reveal className="md:ms-auto md:w-[66.16%]">
            <BrochureButton label={live.brochure?.label ?? "Download our brochure"} brochures={brochures} />
          </Reveal>
        )}
      </section>

      {live.video && <ProjectVideo id="video" src={live.video} poster={photos[0] ?? item.image} />}

      {/* The live page's blocks, in order. */}
      {live.blocks.map((b, i) => {
        if (b.type === "gallery") return <MoreGallery key={i} id={i === firstGallery ? "gallery" : undefined} images={b.images} />;
        if (b.type === "paragraphs")
          return (
            <section key={i} data-nav-theme="light" className="bg-brand-white px-6 py-16 text-brand-black md:px-16 md:py-20">
              <div className="flex flex-col gap-6 md:ms-auto md:w-[66.16%]">
                {b.text.map((p, j) => (
                  <Reveal key={j} delay={j * 0.06}>
                    <p
                      className={
                        j === 0
                          ? "font-serif font-light leading-[1.2] tracking-[-0.02em] [font-size:clamp(1.375rem,2.6vw,2.25rem)]"
                          : "font-sans text-base leading-[1.5] md:text-lg"
                      }
                    >
                      {t(p)}
                    </p>
                  </Reveal>
                ))}
              </div>
            </section>
          );
        return hasAmenities ? <AmenitiesSection key={i} id="amenities" heading={halves(n.amenitiesHeading)} items={n.amenities} /> : null;
      })}
      {/* Amenities from the workbook where the live page has no list. */}
      {hasAmenities && !live.blocks.some((b) => b.type === "list") && (
        <AmenitiesSection id="amenities" heading={halves(n.amenitiesHeading)} items={n.amenities} />
      )}

      {n.units.length > 0 && (
        <UnitTypesSection
          id="homes"
          projectId={project.id}
          heading={t("Homes at {name}", { name: t(item.name) })}
          units={n.units}
          from={n.slug}
        />
      )}

      <RequestInterestForm
        projectName={item.name}
        image={photos[0] ?? item.image}
        commercial={commercial}
        unitOptions={commercial ? assetClasses : [...new Set(n.units.map((u) => u.category))]}
      />
      <Footer />
      <SectionNav items={sections} back={{ label: t(projectName), href: projectHref(project.id) }} />
    </main>
  );
}
