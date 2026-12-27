"use client";

import { Reveal } from "@/components/Reveal";
import ActionButton from "@/components/ActionButton";
import { useT } from "@/i18n/LocaleProvider";

/** HAP's open positions live on its careers portal. */
export const CAREERS_PORTAL = "https://careers.hap.com.eg/jobs";

/**
 * Careers — HAP lists and takes applications for its open positions on its
 * own careers portal, so the page points there rather than keeping a copy
 * that would go out of date.
 */
export default function CareersList() {
  const t = useT();
  return (
    <section data-nav-theme="light" className="bg-brand-white px-6 pb-16 pt-16 text-brand-black md:px-16 md:pb-24 md:pt-20">
      <div className="mx-auto flex max-w-[1080px] flex-col items-start gap-8 border-t border-brand-black/20 pt-10 md:flex-row md:items-end md:justify-between md:gap-16">
        <Reveal className="flex max-w-[620px] flex-col gap-4">
          <h2 className="font-serif font-light uppercase leading-[1.05] tracking-[-0.02em] [font-size:clamp(2rem,4vw,3.5rem)]">
            {t("Open positions")}
          </h2>
          <p className="font-sans text-base leading-[1.5] text-brand-black/75 md:text-lg">
            {t("See every open role at Hassan Allam Properties and apply on our careers portal.")}
          </p>
        </Reveal>
        <Reveal delay={0.08} className="shrink-0">
          <ActionButton label="View open positions" href={CAREERS_PORTAL} variant="solid" />
        </Reveal>
      </div>
    </section>
  );
}
