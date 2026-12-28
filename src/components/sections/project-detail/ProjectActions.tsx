"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
 *  straight away; several (Park Central, Haptown, SwanLake West, The Iris,
 *  The Phoenix) open a popup to pick from, each with its file size. */
export function BrochureButton({ label, brochures }: { label: string; brochures: Brochure[] }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  if (brochures.length === 1)
    return <ActionButton label={t(label)} look="download" onClick={() => window.open(brochures[0].url, "_blank", "noopener")} />;
  return (
    <>
      <ActionButton
        label={t(label)}
        look="download"
        expanded={open}
        onClick={() => {
          setMounted(true);
          setOpen(true);
        }}
      />
      {/* Mounts on first open (client-only), then stays so it can animate out. */}
      {mounted &&
        createPortal(
          <AnimatePresence>{open && <BrochurePopup brochures={brochures} onClose={() => setOpen(false)} />}</AnimatePresence>,
          document.body,
        )}
    </>
  );
}

const EASE = [0.76, 0, 0.24, 1] as const;
const SOFT = [0.22, 1, 0.36, 1] as const;

/**
 * The brochures popup: a white card over a dimmed page, one row per file
 * (name, size, download icon; each opens in a new tab). Closes on the X,
 * Escape or a click outside; page scroll is locked, focus stays inside and
 * goes back to the button on close.
 */
function BrochurePopup({ brochures, onClose }: { brochures: Brochure[]; onClose: () => void }) {
  const t = useT();
  const reduce = useReducedMotion();
  const dur = (d: number) => (reduce ? 0 : d);
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const items = panel.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[100] flex items-end justify-center md:items-center md:p-8" onClick={onClose}>
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-black/55 backdrop-blur-[6px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: dur(0.45), ease: SOFT } }}
        exit={{ opacity: 0, transition: { duration: dur(0.35), ease: EASE, delay: dur(0.1) } }}
      />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[88svh] w-full flex-col overflow-hidden rounded-t-[2px] bg-brand-white text-brand-black md:max-h-[min(760px,86svh)] md:max-w-[560px] md:rounded-[2px]"
        initial={reduce ? false : { opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0, transition: { duration: dur(0.55), ease: SOFT } }}
        exit={{ opacity: 0, y: 24, transition: { duration: dur(0.3), ease: EASE } }}
      >
        <div className="flex items-start justify-between gap-6 px-6 pb-5 pt-6 md:px-8 md:pt-8">
          <div className="flex flex-col gap-2">
            <h2 id={titleId} className="font-serif text-[28px] font-light leading-[1.1] tracking-[-0.02em] md:text-[32px]">
              {t("Brochures")}
            </h2>
            <p className="font-sans text-sm text-brand-black/60">{t("Pick one to open it in a new tab.")}</p>
          </div>
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            aria-label={t("Close")}
            className="-me-2 -mt-1 flex size-11 shrink-0 items-center justify-center text-brand-black transition-transform duration-300 hover:rotate-90"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
        <ul className="overflow-y-auto overscroll-contain px-6 pb-6 md:px-8 md:pb-8">
          {brochures.map((b, i) => (
            <motion.li
              key={b.url}
              className="border-t border-brand-black/10 last:border-b"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: dur(0.4), ease: SOFT, delay: dur(0.12 + Math.min(i, 10) * 0.03) } }}
            >
              <a
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/b flex items-center gap-3 py-4 font-sans text-base text-brand-black"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="shrink-0 transition-transform duration-300 group-hover/b:translate-y-0.5">
                  <path d="M7 1v8m0 0L3.5 5.5M7 9l3.5-3.5M2 12.5h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-medium decoration-1 underline-offset-4 group-hover/b:underline">{t(b.label)}</span>
                {b.size && <span className="ms-auto shrink-0 text-sm tabular-nums text-brand-black/50">{t("{n} MB", { n: b.size })}</span>}
              </a>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
