"use client";

import { useState } from "react";
import Image from "@/components/ProgressiveImage";
import { Reveal } from "@/components/Reveal";
import { FeatureIcon } from "./icons";
import type { FeatureItem } from "@/data/projectDetail";
import { RequestInterest } from "@/components/ActionButton";
import { useT } from "@/i18n/LocaleProvider";
import TextLines from "@/components/TextLines";

export default function FeatureGrid({
  heading,
  intro,
  items,
}: {
  heading: string[];
  /** Optional short paragraph under the heading. */
  intro?: string;
  items: FeatureItem[];
}) {
  const t = useT();
  // Amenity photos, as on hap.com.eg: one photo beside the list (above it on
  // smaller screens) that switches to the amenity you hover, focus or tap.
  const photos = items.filter((i) => i.image);
  const [active, setActive] = useState(photos[0]?.image);
  const photo = photos.length > 0 && (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-brand-black/5">
      {photos.map((i) => (
        <Image
          key={i.image}
          src={i.image!}
          alt={i.title}
          fill
          sizes="(min-width: 1024px) 30vw, 100vw"
          className={`object-cover transition-opacity duration-500 ${i.image === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
  return (
    // 66.16% = the 868px "exceeding" column of the 1312 grid — keeps the text
    // left-aligned with the wide photo's left edge at every viewport width.
    <div className="@container flex w-full flex-col items-start gap-10 md:ms-auto md:w-[66.16%] md:gap-10">
      {/* Each heading line stays on one line from tablet up; the size also
          follows the column's width (≈14em per line) so the lines always fit. */}
      <Reveal className="w-full">
        <h2 className="font-serif font-light uppercase leading-[1.05] tracking-[-0.02em] text-brand-black [font-size:clamp(2rem,4.4vw,4.25rem)] md:[font-size:min(4.25rem,6.8cqw)]">
          {heading.map((line, i) => (
            <span key={i} className="block md:whitespace-nowrap">
              {t(line)}
            </span>
          ))}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.06}>
          <p className="max-w-[640px] font-sans text-base leading-[1.6] text-brand-black/75 md:text-lg">{t(intro)}</p>
        </Reveal>
      )}
      {/* Two columns only where the 66.16% block is wide enough (≥lg);
          at md the block is ~424px so pairs would cram. */}
      {photo && <Reveal className="w-full max-w-[420px] lg:hidden">{photo}</Reveal>}
      <div className="relative grid w-full grid-cols-1 gap-x-[70px] gap-y-0 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
        {/* From laptop up the photo sits in the empty column at the start,
            level with the first row (the column is 33.84/66.16 of this one). */}
        {photo && (
          <Reveal className="absolute end-[calc(100%+40px)] top-0 hidden w-[calc(51.15%-40px)] max-w-[440px] lg:block">
            {photo}
          </Reveal>
        )}
        {items.map((item, i) => (
          <Reveal
            key={item.title}
            delay={(i % 2) * 0.05}
            className="flex gap-6 border-t border-brand-black/10 px-2 py-10 md:gap-[60px]"
            {...(item.image && {
              onMouseEnter: () => setActive(item.image),
              onFocus: () => setActive(item.image),
              onClick: () => setActive(item.image),
            })}
          >
            <FeatureIcon name={item.icon} className="size-[max(30px,2.08vw)] shrink-0" />
            <div className="flex flex-col gap-3 text-brand-black">
              <p className="font-sans text-lg font-medium leading-[1.3] md:text-xl">
                {t(item.title)}
              </p>
              <p className="font-sans text-base leading-[1.4]">
                <TextLines text={t(item.description)} />
              </p>
            </div>
          </Reveal>
        ))}
      </div>
      {/* Centred on phones; aligned with the column from tablet up. */}
      <Reveal className="flex w-full justify-center md:block">
        <RequestInterest />
      </Reveal>
    </div>
  );
}
