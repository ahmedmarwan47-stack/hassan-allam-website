"use client";

import ActionButton from "@/components/ActionButton";
import type { Brochure } from "@/data/brochures";
import { useT } from "@/i18n/LocaleProvider";

/**
 * Small client hooks between project-page sections, via window events:
 * a neighborhood name in the intro opens that neighborhood's master plan
 * drawer, and the brochure button pre-fills the interest form.
 */
export const OPEN_NEIGHBORHOOD = "hap:open-neighborhood";
export const PREFILL_INTEREST = "hap:prefill-interest";
/** Ticks a unit type (event detail) in the form's "Interested in" field. */
export const PREFILL_UNIT = "hap:prefill-unit";

export function NeighborhoodLink({ name }: { name: string }) {
  const t = useT();
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_NEIGHBORHOOD, { detail: name }))}
      className="text-grey-500 underline decoration-1 underline-offset-2 transition-colors duration-200 hover:text-brand-black"
    >
      {t(name)}
    </button>
  );
}

/** The brochure download (render only where there is one): opens the
 *  project's PDF in a new tab. */
export function BrochureButton({ label, brochures }: { label: string; brochures: Brochure[] }) {
  const t = useT();
  const pdf = brochures[0];
  if (!pdf) return null;
  return <ActionButton label={t(label)} look="download" onClick={() => window.open(pdf.url, "_blank", "noopener")} />;
}
