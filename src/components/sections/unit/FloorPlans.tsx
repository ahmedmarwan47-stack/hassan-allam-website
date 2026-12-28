"use client";

import Image from "@/components/ProgressiveImage";
import { Reveal } from "@/components/Reveal";
import SectionEyebrow from "@/components/SectionEyebrow";
import { SelectField } from "@/components/FormField";
import { withBasePath } from "@/lib/basePath";
import type { UnitLayout } from "@/data/units";
import { useT } from "@/i18n/LocaleProvider";

/** A layout's name for the picker: the model, plus its building(s) or
 *  floor only when another layout has the same model name. */
function layoutLabel(l: UnitLayout, all: UnitLayout[], t: ReturnType<typeof useT>) {
  if (all.filter((x) => x.model === l.model).length < 2) return t(l.model);
  const where = l.buildings.length ? l.buildings.map((b) => t(b)).join(", ") : l.floor ? t(l.floor) : "";
  return where ? `${t(l.model)} · ${where}` : t(l.model);
}

/**
 * The brochure's floor plans for one layout at a time: pick a model, see its
 * plan page(s) (each opens full size in a new tab) beside its render. The
 * plan pages are the brochure's own, room sizes included.
 */
export default function FloorPlans({
  layouts,
  selected,
  onSelect,
}: {
  layouts: UnitLayout[];
  selected: number;
  onSelect: (i: number) => void;
}) {
  const t = useT();
  const withPlans = layouts.map((l, i) => ({ l, i })).filter(({ l }) => l.plans.length);
  if (!withPlans.length) return null;
  const current = layouts[selected]?.plans.length ? layouts[selected] : withPlans[0].l;
  const currentIndex = layouts.indexOf(current);

  return (
    <section
      id="floor-plans"
      data-nav-theme="light"
      className="flex scroll-mt-24 flex-col gap-8 border-t border-brand-black/10 bg-brand-white px-6 py-16 text-brand-black md:gap-10 md:px-16 md:py-20"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionEyebrow>{t("Floor plans")}</SectionEyebrow>
        {withPlans.length > 1 && (
          <SelectField
            label={t("Layout")}
            size="md"
            wrapperClassName="w-full md:max-w-[420px]"
            value={String(currentIndex)}
            onValueChange={(v) => onSelect(Number(v))}
            options={withPlans.map(({ l, i }) => ({ value: String(i), label: layoutLabel(l, layouts, t) }))}
          />
        )}
      </div>

      <Reveal key={currentIndex} className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="flex flex-col gap-4 lg:flex-1">
          {current.plans.map((src, k) => (
            <a
              key={src}
              href={withBasePath(src)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("Open floor plan {n} of {model} full size", { n: k + 1, model: t(current.model) })}
              className="group relative block overflow-hidden rounded-[2px] border border-brand-black/10 bg-[#f6f4f1]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- the brochure page as is, one WebP per plan */}
              <img src={withBasePath(src)} alt="" loading="lazy" decoding="async" className="block h-auto w-full" />
              <span className="absolute end-3 top-3 rounded-[4px] bg-brand-black/80 px-2.5 py-1.5 font-sans text-xs font-medium text-brand-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                {t("Open full size")}
              </span>
            </a>
          ))}
        </div>
        {current.render && (
          <figure className="flex flex-col gap-3 lg:w-[34%] lg:shrink-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px]">
              <Image src={current.render} alt={t(current.model)} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="font-sans text-sm text-brand-black/60">{layoutLabel(current, layouts, t)}</figcaption>
          </figure>
        )}
      </Reveal>
    </section>
  );
}
