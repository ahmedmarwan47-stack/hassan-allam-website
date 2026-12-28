"use client";

import Image from "@/components/ProgressiveImage";
import { Reveal } from "@/components/Reveal";
import GrowReveal from "@/components/GrowReveal";
import type { NewsDetail } from "@/data/newsDetail";
import { useT } from "@/i18n/LocaleProvider";

export default function NewsDetailContent({ detail }: { detail: NewsDetail }) {
  const t = useT();
  return (
    <section
      data-nav-theme="dark"
      className="flex flex-col gap-10 bg-brand-black px-6 py-12 text-brand-white md:gap-20 md:px-16 md:py-20"
    >
      {/* ── Full-width hero image ────────────────────────────────────────── */}
      <GrowReveal
        axis="width"
        className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] md:aspect-[1312/820]"
      >
        <Image
          src={detail.heroImage}
          alt=""
          fill
          sizes="100vw"
          quality={90}
          priority
          className="object-cover"
        />
      </GrowReveal>

      {/* ── Body block ───────────────────────────────────────────────────── */}
      <div className="flex justify-end">
        <div className="flex w-full flex-col gap-8 md:w-[66.16%] md:gap-14">
          {/* Big uppercase serif intro paragraph */}
          <Reveal>
            <p className="font-serif font-light uppercase leading-[1.2] tracking-[-0.02em] text-brand-white [font-size:clamp(1.375rem,2.8vw,2.625rem)]">
              {t(detail.bigIntroParagraph)}
            </p>
          </Reveal>

          {/* Two-column body copy */}
          <Reveal
            delay={0.1}
            className="grid gap-8 font-sans text-base leading-[1.4] text-brand-white md:grid-cols-2 md:gap-16"
          >
            <p>{t(detail.body[0])}</p>
            <p>{t(detail.body[1])}</p>
          </Reveal>
        </div>
      </div>

      {/* ── Side-by-side image duo ───────────────────────────────────────── */}
      <div className="flex flex-col gap-5 md:flex-row md:items-center">
        <GrowReveal
          axis="height"
          className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-[2px] md:aspect-[646/812]"
        >
          <Image
            src={detail.bodyImages[0]}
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
            src={detail.bodyImages[1]}
            alt=""
            fill
            sizes="(min-width: 768px) 46vw, 100vw"
            quality={90}
            className="object-cover"
          />
        </GrowReveal>
      </div>

      {/* ── The article's other photos, full width ───────────────────────── */}
      {detail.moreImages.map((src) => (
        <GrowReveal
          key={src}
          axis="width"
          className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] md:aspect-[1312/820]"
        >
          <Image src={src} alt="" fill sizes="100vw" quality={90} className="object-cover" />
        </GrowReveal>
      ))}
    </section>
  );
}
