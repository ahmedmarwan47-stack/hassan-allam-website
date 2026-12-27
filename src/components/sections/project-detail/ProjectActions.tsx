"use client";

import { useId, useState } from "react";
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

/** The brochure download (render only where there is one). One file opens
 *  straight away; several (Park Central, SwanLake West, The Iris) open a
 *  short list under the button to pick from, each with its file size. */
export function BrochureButton({ label, brochures }: { label: string; brochures: Brochure[] }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const listId = useId();
  if (brochures.length === 1)
    return <ActionButton label={t(label)} look="download" onClick={() => window.open(brochures[0].url, "_blank", "noopener")} />;
  return (
    <div className="flex w-full flex-col items-start gap-4">
      <ActionButton label={t(label)} look="download" expanded={open} onClick={() => setOpen((o) => !o)} />
      {open && (
        <ul id={listId} className="w-full max-w-[520px] border-b border-brand-black/10">
          {brochures.map((b) => (
            <li key={b.url} className="border-t border-brand-black/10">
              <a
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/b flex items-center gap-3 px-2 py-3.5 font-sans text-base text-brand-black/80 transition-colors duration-300 hover:text-brand-black"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="shrink-0 transition-transform duration-300 group-hover/b:translate-y-0.5">
                  <path d="M7 1v8m0 0L3.5 5.5M7 9l3.5-3.5M2 12.5h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-medium decoration-1 underline-offset-4 group-hover/b:underline">{t(b.label)}</span>
                {b.size && <span className="ms-auto text-sm tabular-nums text-brand-black/50">{t("{n} MB", { n: b.size })}</span>}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
