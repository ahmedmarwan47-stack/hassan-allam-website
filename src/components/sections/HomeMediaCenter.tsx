"use client";

import MobileCarousel from "@/components/MobileCarousel";
import ActionButton from "@/components/ActionButton";
import { Reveal } from "@/components/Reveal";
import SectionEyebrow from "@/components/SectionEyebrow";
import NewsCard from "@/components/sections/news/NewsCard";
import { NEWS } from "@/data/news";
import { useT } from "@/i18n/LocaleProvider";

/**
 * Homepage media teaser ("Media Center" eyebrow, "Stay Updated") — Figma
 * 17127:2334. The latest articles (up to three, one column each) (the Figma placeholder headlines are swapped
 * for the real NEWS entries, same as the /news page), then "Read all".
 */
export default function HomeMediaCenter() {
  const t = useT();
  const latest = NEWS.slice(0, 3).map((a) => ({ ...a, span: "third" as const }));

  return (
    <section
      data-nav-theme="light"
      className="bg-grey-100 px-6 py-20 text-brand-black md:px-16 md:py-16"
    >
      <div className="flex flex-col items-start gap-10 md:items-center md:gap-10">
        <div className="flex w-full flex-col items-start gap-4 md:items-center">
          <SectionEyebrow className="md:[&_p]:text-center">{t("Media Center")}</SectionEyebrow>
          <Reveal>
            <h2 className="font-serif md:text-center font-light uppercase leading-[1.16] tracking-[-0.02em] [font-size:clamp(2.5rem,4.3vw,3.875rem)]">
              {t("Stay Updated")}
            </h2>
          </Reveal>
        </div>

        {/* Phones: swipe carousel; from tablet up: three columns. */}
        <MobileCarousel label="stories" className="w-full md:hidden">
          {latest.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </MobileCarousel>
        <div className={`hidden w-full gap-x-5 gap-y-10 md:grid ${latest.length < 3 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {latest.map((article) => (
            <NewsCard key={article.id} article={article} compact />
          ))}
        </div>

        <ActionButton label={t("Read more", { _ctx: "home-news" })} href="/news" look="plain" />
      </div>
    </section>
  );
}
