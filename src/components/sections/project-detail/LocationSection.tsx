"use client";

import { Reveal } from "@/components/Reveal";
import SectionEyebrow from "@/components/SectionEyebrow";
import type { ProjectDetailData } from "@/data/projectDetail";
import { useT } from "@/i18n/LocaleProvider";

/**
 * Location — where the project sits: the heading and paragraph on the
 * shared 66.16% column, then the drive times to nearby landmarks as a
 * hairline list (minutes at the end of each row).
 */
export default function LocationSection({ id, location }: { id?: string; location: NonNullable<ProjectDetailData["location"]> }) {
  const t = useT();
  return (
    <section id={id} data-nav-theme="light" className="flex flex-col gap-10 bg-brand-white px-6 py-16 text-brand-black md:px-16 md:py-20">
      <SectionEyebrow>{t("Location")}</SectionEyebrow>
      <div className="flex flex-col gap-10 md:ms-auto md:w-[66.16%]">
        <Reveal className="flex flex-col gap-6">
          <h2 className="font-serif font-light uppercase leading-[1.05] tracking-[-0.02em] [font-size:clamp(2rem,4.4vw,4.25rem)]">
            {t(location.title)}
          </h2>
          <p className="max-w-[640px] font-sans text-base leading-[1.5] text-brand-black/80 md:text-lg">{t(location.text)}</p>
        </Reveal>
        <ul className="grid grid-cols-1 gap-x-[70px] sm:grid-cols-2">
          {location.times.map((x, i) => (
            <li key={x.place} className="border-t border-brand-black/10">
              <Reveal delay={(i % 2) * 0.05} y={12} className="flex items-baseline justify-between gap-6 px-2 py-4 font-sans text-base md:text-lg">
                <span className="font-medium">{t(x.place)}</span>
                <span className="tabular-nums text-brand-black/60">{t("{n} min", { n: x.minutes })}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
