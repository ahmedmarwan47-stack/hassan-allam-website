"use client";

import Image from "@/components/ProgressiveImage";
import GrowReveal from "@/components/GrowReveal";
import { useT } from "@/i18n/LocaleProvider";

export default function ProjectStory({
  id,
  images,
  heading,
  paragraphs,
}: {
  id?: string;
  images: [string, string];
  heading: string;
  paragraphs: string[];
}) {
  const t = useT();
  return (
    <section
      id={id}
      data-nav-theme="light"
      className="flex flex-col gap-10 bg-brand-white px-6 py-16 text-brand-black md:gap-14 md:px-16 md:py-16"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center">
        <GrowReveal
          axis="height"
          className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-[2px] md:aspect-[646/812]"
        >
          <Image
            src={images[0]}
            alt=""
            fill
            sizes="(min-width: 768px) 46vw, 100vw"
            quality={90}
            className="object-cover"
          />
        </GrowReveal>
        <GrowReveal
          axis="width"
          delay={0.12}
          className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-[2px] md:aspect-[646/812]"
        >
          <Image
            src={images[1]}
            alt=""
            fill
            sizes="(min-width: 768px) 46vw, 100vw"
            quality={90}
            className="object-cover"
          />
        </GrowReveal>
      </div>

      {/* Text row — body column starts at the half-grid point (x=666 of 1312,
          Figma Frame 1131). */}
      <div className="flex flex-col gap-8 md:flex-row">
        {/* Heading width + the row's 32px gap = half the row + half the 20px
            gutter, so the body column starts exactly at the second photo's
            left edge at any viewport width. */}
        <p className="font-serif font-light leading-[1.1] tracking-[-0.02em] text-brand-black md:w-[calc(50%-22px)] md:max-w-none [font-size:clamp(1.5rem,4.3vw,3.875rem)] rtl:[font-size:clamp(1.375rem,3.6vw,3.25rem)]">
          <span className="block md:max-w-[780px]">{t(heading)}</span>
        </p>
        <div className="flex max-w-[640px] flex-1 flex-col gap-4 font-sans text-base leading-[1.4] text-brand-black">
          {paragraphs.map((p, i) => (
            <p key={i}>{t(p)}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
