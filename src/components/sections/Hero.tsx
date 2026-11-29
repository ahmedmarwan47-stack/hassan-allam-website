"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import RollText from "@/components/RollText";
import { useRtl, useT } from "@/i18n/LocaleProvider";

// hap.com.eg's homepage film (from its CDN, as the live site serves it): the
// 1080p cut on tablets and up, the lighter 400×700 cut on phones. It plays
// both as the muted hero loop and, with sound, in the showreel.
const HERO_FILM = {
  wide: "https://lon1.digitaloceanspaces.com/hap-medias/1920_x_1080_8mbs_v2_1080p_f5f199c55e.mp4",
  phone: "https://lon1.digitaloceanspaces.com/hap-medias/400_x_700_4mbs_v2_360p_c5202366ac.mp4",
};
// The browser plays the first <source> whose media query matches.
const FilmSources = () => (
  <>
    <source media="(min-width: 768px)" src={HERO_FILM.wide} type="video/mp4" />
    <source src={HERO_FILM.phone} type="video/mp4" />
  </>
);

/**
 * Full-screen showreel player — the background loop plays muted with no
 * controls, so this gives visitors the reel with sound. Esc or the close
 * button dismisses it; page scroll is locked while open.
 */
/**
 * Showreel overlay — rendered into <body> (so no ancestor transform can
 * confine it). The backdrop and the film fade in together while the film
 * scales up quickly into place; playback starts as it settles. Closing
 * reverses it. Escape or a click outside closes.
 */
const REEL_EASE = [0.76, 0, 0.24, 1] as const;

function ShowreelModal({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const t = useT();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  // Sound is allowed thanks to the click that opened the reel; if a browser
  // still refuses, play muted.
  const start = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {
      v.muted = true;
      v.play().catch(() => {});
    });
  }, []);

  // Start as the entrance settles (straight away under reduced motion).
  useEffect(() => {
    const timer = setTimeout(start, reduce ? 0 : 250);
    return () => clearTimeout(timer);
  }, [reduce, start]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t("Showreel")}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-16"
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] } }}
        exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.3, ease: REEL_EASE, delay: reduce ? 0 : 0.05 } }}
      />
      <motion.button
        type="button"
        onClick={onClose}
        aria-label={t("Close showreel")}
        className="absolute end-4 top-4 z-10 flex size-11 items-center justify-center text-white opacity-80 transition-[opacity,rotate] duration-300 hover:rotate-90 hover:opacity-100 md:end-8 md:top-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.3, delay: reduce ? 0 : 0.25 } }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
          <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </motion.button>
      <motion.div
        className="relative w-full max-w-[1312px] overflow-hidden bg-black"
        onClick={(e) => e.stopPropagation()}
        initial={reduce ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
        exit={{ opacity: 0, scale: 0.95, transition: { duration: reduce ? 0 : 0.3, ease: REEL_EASE } }}
      >
        <video
          ref={videoRef}
          className="block max-h-[calc(100svh-2rem)] w-full bg-black md:max-h-[calc(100svh-8rem)]"
          controls
          playsInline
          preload="auto"
        >
          <FilmSources />
        </video>
      </motion.div>
    </motion.div>
  );
}

/**
 * Hero — Figma node 16988-1082 ("videocutHAP3 1").
 * Full-bleed autoplay video background. Navbar above sits in its on-dark
 * (white) state because the footage is dark/colourful, so the section is
 * tagged data-nav-theme="dark".
 *
 * The film is hap.com.eg's homepage film (HERO_FILM above); the hero shows
 * plain black until it can play.
 */
export default function Hero() {
  const t = useT();
  const rtl = useRtl();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [canPlay, setCanPlay] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const [reelMounted, setReelMounted] = useState(false);
  // Mobile browsers (esp. iOS Safari) block autoplay unless `muted` is set as a
  // *property* — React only sets the attribute — and they often need an explicit
  // play() call. Force both, and retry once the first frame is decoded.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const tryPlay = () => {
      video.play().catch(() => {});
    };
    tryPlay();
    video.addEventListener("loadeddata", tryPlay);
    return () => video.removeEventListener("loadeddata", tryPlay);
  }, []);

  return (
    <section
      id="top"
      data-nav-theme="dark"
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-black text-white"
    >
      {/* Video background — no poster image: the hero stays black until the
          film can play, then fades it in. Autoplays muted + inline so mobile
          browsers allow it; loads first (images below the fold are lazy). */}
      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${canPlay ? "opacity-100" : "opacity-0"}`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setCanPlay(true)}
        aria-hidden
      >
        <FilmSources />
      </video>

      {/* Subtle bottom scrim so the headline + showreel link stay legible. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/45"
      />

      {/* Bottom row — matches Figma 16988:1094: headline left, showreel
          trigger (17127:2139) right, both sitting on the same baseline. */}
      <div className="relative z-10 flex h-full w-full flex-col">
        <div className="mt-auto flex w-full flex-col items-start gap-6 px-6 pb-12 md:flex-row md:items-end md:justify-between md:px-12 md:pb-16 lg:px-16">
          <Reveal delay={0.3}>
            <h1 className="max-w-[20ch] font-serif text-[clamp(2.5rem,4.2vw,3.5rem)] font-normal uppercase leading-none tracking-[-0.02em] text-white">
              {/* On /ar the headline is only the second line's text. */}
              {!rtl && (
                <>
                  {t("The Luxury")}
                  <br />
                </>
              )}
              {t("of Certainty.")}
            </h1>
          </Reveal>
          <Reveal delay={0.4}>
            <button
              type="button"
              onClick={() => {
                setReelMounted(true);
                setReelOpen(true);
              }}
              // Rests at 85% and lights up to full on hover.
              className="group flex items-center gap-2 whitespace-nowrap font-sans text-base font-medium uppercase text-white opacity-85 rtl:max-md:text-sm transition-opacity duration-500 ease-out hover:opacity-100 focus-visible:opacity-100"
            >
              {/* Play icon: on hover it slides out to the right while a
                  second one enters from the left. */}
              <span className="relative flex size-[26px] items-center justify-center overflow-hidden rounded-[2px] bg-white pl-px text-black">
                {[0, 1].map((n) => (
                  <svg
                    key={n}
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="currentColor"
                    aria-hidden
                    className={`absolute transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      n === 0 ? "group-hover:translate-x-[26px]" : "-translate-x-[26px] group-hover:translate-x-0"
                    }`}
                  >
                    <path d="M1.5 0.8v8.4L9 5 1.5 0.8Z" />
                  </svg>
                ))}
              </span>
              <RollText>{t("See the Showreel")}</RollText>
            </button>
          </Reveal>
        </div>
      </div>

      {/* Portal mounts on first open (client-only), then stays so the
          overlay can animate out. */}
      {reelMounted &&
        createPortal(
          <AnimatePresence>
            {reelOpen && <ShowreelModal key="reel" onClose={() => setReelOpen(false)} />}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
