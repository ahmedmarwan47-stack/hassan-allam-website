"use client";

import { useState } from "react";
import Footer from "@/components/Footer";
import ParallaxImage from "@/components/ParallaxImage";
import { Reveal } from "@/components/Reveal";
import { RequestInterest } from "@/components/ActionButton";
import RequestInterestForm from "@/components/sections/project-detail/RequestInterestForm";
import ImageShowcase from "@/components/sections/project-detail/ImageShowcase";
import SectionEyebrow from "@/components/SectionEyebrow";
import UnitBackLink from "./UnitBackLink";
import FloorPlans from "./FloorPlans";
import { NEIGHBORHOODS } from "@/data/neighborhoods";
import { projectHref, type ProjectDetailData } from "@/data/projectDetail";
import { range, type UnitLayout, type UnitType } from "@/data/units";
import { useT } from "@/i18n/LocaleProvider";

/** Rows shown before "Show all layouts". */
const FIRST_ROWS = 10;

/**
 * A single unit type, from HAP's brochures: the way back, its name and where
 * it is beside its render, the key ranges (type, bedrooms, built-up area,
 * bathrooms, layouts), then every layout with its sizes, the brochure's
 * floor plans, a gallery and the interest form with the type ticked.
 */
export default function UnitTemplate({ unit, project }: { unit: UnitType; project: ProjectDetailData }) {
  const t = useT();
  const [plan, setPlan] = useState(0);
  const projectName = project.name.join(" ");
  // "Back to" the neighborhood when the visitor came from its page.
  const backTo = Object.fromEntries(
    NEIGHBORHOODS.filter((n) => n.project.id === project.id && n.slug === unit.neighborhood).map((n) => [
      n.slug,
      { label: n.item.name, href: `/projects/${project.id}/neighborhoods/${n.slug}#homes` },
    ]),
  );
  const where = [unit.neighborhoodName, projectName].filter(Boolean).map((s) => t(s!)).join(" · ");
  const [lo, hi] = unit.area.map((n) => n.toLocaleString("en-US"));
  const specs = [
    { label: "Type", value: t(unit.category) },
    { label: "Bedrooms", value: t("{n} Bedrooms", { n: range(unit.bedrooms) }) },
    { label: "Total built-up area", value: t("{area} m²", { area: range(unit.area) }) },
    { label: "Bathrooms", value: t("{n} Bathrooms", { n: range(unit.bathrooms) }) },
  ];

  return (
    <main>
      {/* Hero — black, so a unit reads as a secondary page of its project:
          the way back, copy + specs on the left, a photo on the right. */}
      <section
        data-nav-theme="dark"
        className="flex flex-col gap-10 bg-brand-black px-6 pb-16 pt-28 text-brand-white md:flex-row md:items-stretch md:gap-16 md:px-16 md:pb-20 md:pt-36"
      >
        <Reveal className="flex flex-col gap-8 md:w-[42%] md:justify-center">
          <UnitBackLink project={{ label: projectName, href: `${projectHref(project.id)}#homes` }} neighborhoods={backTo} />
          <div className="flex flex-col gap-5">
            <p className="font-sans text-sm font-medium uppercase tracking-[0.12em] text-white/60">{where}</p>
            <h1 className="font-serif font-light uppercase leading-[0.95] tracking-[-0.02em] [font-size:clamp(2.75rem,6.5vw,6.5rem)]">
              {t(unit.name, { _ctx: "unit-h1" })}
            </h1>
            <p className="max-w-[520px] font-sans text-base leading-[1.6] text-white/75 md:text-lg">
              {unit.layouts.length === 1
                ? t("One layout of {area} m².", { area: lo })
                : lo === hi
                  ? t("{n} layouts of {area} m².", { n: unit.layouts.length, area: lo })
                  : t("{n} layouts, from {from} to {to} m².", { n: unit.layouts.length, from: lo, to: hi })}
            </p>
          </div>
          <dl className="grid grid-cols-2 border-t border-white/15">
            {specs.map((s) => (
              <div key={s.label} className="flex flex-col gap-1.5 border-b border-white/15 py-4 pe-4">
                <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-white/50">{t(s.label)}</dt>
                <dd className="font-sans text-base font-medium md:text-lg">{s.value}</dd>
              </div>
            ))}
          </dl>
          <RequestInterest tone="light" className="self-start" />
        </Reveal>
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] md:aspect-auto md:min-h-[640px] md:flex-1">
          <ParallaxImage src={unit.image} alt={t(unit.name, { _ctx: "unit-h1" })} sizes="(min-width: 768px) 55vw, 100vw" quality={90} />
        </div>
      </section>

      <Layouts
        layouts={unit.layouts}
        onPlan={(i) => {
          setPlan(i);
          document.getElementById("floor-plans")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      />
      <FloorPlans layouts={unit.layouts} selected={plan} onSelect={setPlan} />
      <ImageShowcase full={unit.gallery[0]} half={unit.gallery[1]} wide={unit.gallery[2]} />

      <RequestInterestForm
        projectName={unit.neighborhoodName || projectName.trim()}
        image={unit.gallery[1] ?? unit.image}
        units={[unit.category]}
        unitOptions={[unit.category]}
      />
      <Footer />
    </main>
  );
}

const m2 = (n?: number, to?: number) => (n === undefined ? "" : to ? `${n}–${to}` : `${n}`);

/** Every layout of the type, with only the columns HAP gives values for. */
function Layouts({ layouts, onPlan }: { layouts: UnitLayout[]; onPlan: (i: number) => void }) {
  const t = useT();
  const [all, setAll] = useState(false);
  const allColumns: { label: string; value: (l: UnitLayout) => string }[] = [
    { label: "Model", value: (l) => t(l.model) },
    { label: "Building", value: (l) => l.buildings.map((b) => t(b)).join(" · ") },
    { label: "Bedrooms", value: (l) => `${l.bedrooms}` },
    { label: "Bathrooms", value: (l) => `${l.bathrooms}` },
    { label: "Built-up area (m²)", value: (l) => m2(l.area, l.areaTo) },
    { label: "Garden (m²)", value: (l) => m2(l.garden, l.gardenTo) },
    { label: "Roof terrace (m²)", value: (l) => m2(l.roof) },
    { label: "Terrace (m²)", value: (l) => m2(l.terrace) },
    { label: "Land (m²)", value: (l) => (l.land ? t(l.land) : "") },
    { label: "Maid's room", value: (l) => (l.maid ? t("Yes") : "") },
    { label: "Floor", value: (l) => (l.floor ? t(l.floor) : "") },
  ];
  const columns = allColumns.filter((c) => layouts.some((l) => c.value(l)));
  const hasPlans = layouts.some((l) => l.plans.length);
  const rows = all ? layouts : layouts.slice(0, FIRST_ROWS);

  return (
    <section data-nav-theme="light" className="flex flex-col gap-8 bg-brand-white px-6 py-16 text-brand-black md:gap-10 md:px-16 md:py-20">
      <SectionEyebrow>{t("Layouts")}</SectionEyebrow>
      <Reveal className="w-full overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-start font-sans text-sm md:text-base">
          <thead>
            <tr className="border-b border-brand-black/20">
              {columns.map((c) => (
                <th key={c.label} scope="col" className="py-3 pe-6 text-start text-[11px] font-medium uppercase tracking-[0.12em] text-brand-black/50">
                  {t(c.label)}
                </th>
              ))}
              {hasPlans && (
                <th scope="col" className="py-3 text-end text-[11px] font-medium uppercase tracking-[0.12em] text-brand-black/50">
                  <span className="sr-only">{t("Floor plan")}</span>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((l, i) => (
              <tr key={i} className="border-b border-brand-black/10">
                {columns.map((c, j) => (
                  <td key={c.label} className={`py-3 pe-6 align-top ${j === 0 ? "font-medium" : "tabular-nums text-brand-black/80"}`}>
                    {c.value(l) || "—"}
                  </td>
                ))}
                {hasPlans && (
                  <td className="py-3 text-end align-top">
                    {l.plans.length > 0 && (
                      <button
                        type="button"
                        onClick={() => onPlan(i)}
                        className="whitespace-nowrap font-sans text-sm font-medium text-brand-black decoration-1 underline-offset-4 hover:underline"
                      >
                        {t("View plan")}
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
      {layouts.length > FIRST_ROWS && (
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          className="self-start font-sans text-sm font-medium text-brand-black/75 decoration-1 underline-offset-4 transition-colors duration-300 hover:text-brand-black hover:underline"
        >
          {all ? t("Show fewer layouts") : t("Show all {n} layouts", { n: layouts.length })}
        </button>
      )}
    </section>
  );
}
