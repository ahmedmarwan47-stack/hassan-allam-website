"use client";

import type { ProjectDetailData } from "@/data/projectDetail";
import GrowImagePair from "./GrowImagePair";
import { Reveal } from "@/components/Reveal";
import { BrochureButton, NeighborhoodLink } from "./ProjectActions";
import TextLines from "@/components/TextLines";
import { useT } from "@/i18n/LocaleProvider";

export default function ProjectIntro({ id, data }: { id?: string; data: ProjectDetailData }) {
  const t = useT();
  return (
    <section
      id={id}
      data-nav-theme="light"
      className="relative flex flex-col gap-16 bg-brand-white px-6 py-16 text-brand-black md:gap-20 md:px-16 md:py-20"
    >
      {/* Description — paragraphs sit in the right 868 column
          (x=444 of the 1312 grid), split 372/424 with a 72px gutter (Figma
          Frame 1092). */}
      <div className="flex flex-col items-start gap-8 md:flex-row md:items-start">
        <div className="grid gap-8 font-sans text-base leading-[1.4] text-brand-black md:ms-auto md:w-[66.16%] md:grid-cols-[372fr_424fr] md:gap-x-[72px]">
          <Reveal delay={0.1}>
            <p>{t(data.introParagraphs[0])}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <p>{t(data.introParagraphs[1])}</p>
          </Reveal>
        </div>
      </div>

      {/* Image pair — equal heights + scroll-driven grow (height then width). */}
      <GrowImagePair narrow={data.introImages[0]} wide={data.introImages[1]} />

      {/* Tag + community heading + brochure — right block is the exact 868
          column (Figma Frame 1097). */}
      <div className="flex flex-col gap-10 md:flex-row md:items-stretch md:justify-between">
        <div className="flex shrink-0 flex-col items-start justify-between gap-10 md:w-[284px] md:gap-0">
          <Reveal>
            <span className="flex h-[54px] items-center justify-center rounded-[2px] border border-brand-black/20 px-4 font-sans text-lg font-medium text-brand-black">
              {t(data.tag)}
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[284px] font-sans text-base leading-[1.4] text-brand-black">
              {/* Each asset class on its own, so the page's document wording applies. */}
              {data.tagline.split(" · ").map((c) => t(c)).join(" · ")}
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col items-start gap-8 md:w-[66.16%] md:gap-8">
          <Reveal>
            <p className="font-sans text-xl font-medium text-success-dark md:text-2xl">
              {t(data.communityLabel)}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-serif font-light leading-[1.1] tracking-[-0.02em] text-brand-black [font-size:clamp(1.5rem,4.3vw,3.875rem)] rtl:[font-size:clamp(1.375rem,3.6vw,3.25rem)]">
            {data.communityHeading.map((segment, i, all) => {
              // Names link to their master plan drawer when the project has one.
              const linked = segment.link && data.masterPlan?.items.some((it) => it.name === segment.text);
              // Punctuation right after a name stays glued to it, so a line
              // never starts with ", and".
              const prev = all[i - 1];
              const prevLinked = prev?.link && data.masterPlan?.items.some((it) => it.name === prev.text);
              const text = prevLinked ? t(segment.text).replace(/^[,.;:،؛]/, "") : t(segment.text);
              const next = all[i + 1];
              const glue = linked && next ? t(next.text).match(/^[,.;:،؛]/)?.[0] : undefined;
              return linked ? (
                <span key={i} className="whitespace-nowrap">
                  <NeighborhoodLink name={segment.text} />
                  {glue}
                </span>
              ) : (
                <span key={i}>{text}</span>
              );
            })}
          </p>
          </Reveal>
          {/* XCHANGE's tagline: its own block, as on hap.com.eg. */}
          {data.communityTagline && (
            <Reveal delay={0.15}>
              <p className="max-w-[760px] font-serif text-2xl font-light uppercase leading-8 tracking-[-0.01em] text-brand-black md:text-[32px] md:leading-9">
                <TextLines text={t(data.communityTagline)} />
              </p>
            </Reveal>
          )}
          {/* Only when the project has a brochure file. */}
          {data.brochures.length > 0 && (
            <Reveal delay={0.2} className="flex flex-wrap gap-3">
              <BrochureButton label={data.brochureLabel} brochures={data.brochures} />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
