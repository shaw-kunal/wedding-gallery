"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { site } from "@/data/site";

/**
 * Fullscreen cinematic hero.
 *
 * As the user scrolls, the image slowly zooms and drifts, the overlay deepens,
 * and the text fades and lifts away — an Apple-style scroll handoff into the
 * first chapter. Reduced-motion users get a still, legible hero.
 */
export function Hero({
  imageSrc,
  blurDataURL,
}: {
  imageSrc: string | null;
  blurDataURL?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.18]);
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, reduced ? 1 : 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.45, 0.75]);

  const { partnerA, partnerB } = site.couple;
  const quoteLines = site.hero.quote.text.split("\n");

  return (
    <section
      id="hero"
      ref={ref}
      className="relative h-[100svh] w-full overflow-hidden bg-soft"
    >
      {/* Background image */}
      <motion.div style={{ scale, y }} className="absolute inset-0">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={`${partnerA} and ${partnerB} on their wedding day`}
            fill
            priority
            sizes="100vw"
            placeholder={blurDataURL ? "blur" : "empty"}
            blurDataURL={blurDataURL}
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-b from-champagne to-soft" />
        )}
      </motion.div>

      {/* Darkening overlay for legibility */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-soft/30 via-soft/40 to-soft/70"
      />

      {/* Foreground content */}
      <motion.div
        style={{ opacity, y: textY }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-warmwhite"
      >
        <motion.p
          initial={{ opacity: 0, y: reduced ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 font-body text-xs uppercase tracking-widerlux text-warmwhite/80"
        >
          {site.date.display} · {site.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: reduced ? 0 : 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl leading-[1.05] tracking-tightest sm:text-7xl md:text-8xl"
        >
          {partnerA}
          <span className="mx-3 font-serif italic text-champagne">&</span>
          {partnerB}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1, ease: "easeOut" }}
          className="mt-10 space-y-1 font-serif text-lg italic text-warmwhite/90 sm:text-xl"
        >
          {quoteLines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#love-story"
        aria-label="Scroll to begin the story"
        style={{ opacity }}
        className="absolute inset-x-0 bottom-10 z-10 mx-auto flex w-fit flex-col items-center gap-2 text-warmwhite/80"
      >
        <span className="font-body text-[10px] uppercase tracking-widerlux">
          Scroll
        </span>
        <ChevronDown className="animate-scroll-hint" size={20} strokeWidth={1.5} />
      </motion.a>
    </section>
  );
}
