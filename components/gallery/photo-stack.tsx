"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

import {
  GalleryLightbox,
  toSlides,
} from "@/components/lightbox/gallery-lightbox";
import type { GalleryPhoto } from "@/lib/types";

/** How many cards are rendered in the stack at once (front to back). */
const VISIBLE = 4;
/** Drag distance (px) past which a throw flips the card. */
const THROW = 90;

export interface StackMeta {
  title: string;
  date: string;
  location?: string;
}

/** Resting transform for a card at a given depth (0 = top / selected). */
function depthStyle(depth: number, reduced: boolean) {
  return {
    scale: 1 - depth * 0.05,
    y: depth * 16,
    x: depth * 5,
    rotate: reduced ? 0 : depth === 0 ? 0 : depth % 2 === 0 ? -2.5 : 2.5,
  };
}

/**
 * A cinematic floating stack of photo "prints".
 *
 * The top print lifts, tilts, and slides away as the next rises from
 * underneath. Flip it by dragging/swiping, wheeling one notch, the arrow
 * keys, or the on-screen controls; tap a print to open the lightbox; use the
 * dots to jump. Fully keyboard-accessible and reduced-motion aware.
 */
export function PhotoStack({
  photos,
  meta,
  aspect = "4/3",
}: {
  photos: GalleryPhoto[];
  meta: StackMeta;
  aspect?: string;
}) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const wheelCooldown = useRef(false);

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const n = photos.length;
  const slides = useMemo(() => toSlides(photos), [photos]);

  const advance = useCallback(
    (dir: 1 | -1) => {
      if (n === 0) return;
      setDirection(dir);
      setIndex((prev) => (prev + dir + n) % n);
    },
    [n],
  );

  const next = useCallback(() => advance(1), [advance]);
  const prev = useCallback(() => advance(-1), [advance]);

  const jumpTo = useCallback(
    (target: number) => {
      if (target === index) return;
      setDirection(target > index ? 1 : -1);
      setIndex(((target % n) + n) % n);
    },
    [index, n],
  );

  // Wheel: one notch flips one card, then a short cooldown releases the wheel
  // back to the page so normal scrolling is never trapped.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || n <= 1) return;

    const onWheel = (e: WheelEvent) => {
      if (wheelCooldown.current) return; // let the page scroll
      if (Math.abs(e.deltaY) < 12) return;
      e.preventDefault();
      e.stopPropagation();
      wheelCooldown.current = true;
      window.setTimeout(() => (wheelCooldown.current = false), 520);
      if (e.deltaY > 0) next();
      else prev();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [n, next, prev]);

  const onDragEnd = useCallback(
    (_: unknown, info: PanInfo) => {
      const { offset, velocity } = info;
      if (offset.x < -THROW || velocity.x < -500) next();
      else if (offset.x > THROW || velocity.x > 500) prev();
    },
    [next, prev],
  );

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setLightboxIndex(index);
      }
    },
    [prev, next, index],
  );

  if (n === 0) return null;

  // The visible window of cards, front (depth 0) to back.
  const visible = Array.from({ length: Math.min(VISIBLE, n) }, (_, depth) => ({
    depth,
    photo: photos[(index + depth) % n],
  }));

  return (
    <div className="flex flex-col items-center">
      <div
        ref={containerRef}
        role="group"
        aria-roledescription="Photo stack"
        aria-label={`${meta.title} — photo ${index + 1} of ${n}`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="relative w-full max-w-[540px] select-none rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        style={{ aspectRatio: aspect }}
      >
        <AnimatePresence initial={false} custom={direction}>
          {visible
            .slice()
            .reverse()
            .map(({ depth, photo }) => {
              const isTop = depth === 0;
              const rest = depthStyle(depth, !!reduced);

              return (
                <motion.div
                  key={photo.id}
                  custom={direction}
                  className="absolute inset-0 will-change-transform"
                  style={{ zIndex: VISIBLE - depth }}
                  initial={
                    reduced
                      ? { opacity: 0 }
                      : isTop
                        ? {
                            opacity: 0,
                            x: direction * -420,
                            rotate: direction * -10,
                            scale: 0.92,
                          }
                        : {
                            opacity: 0,
                            scale: rest.scale - 0.06,
                            y: rest.y + 28,
                            x: rest.x,
                          }
                  }
                  animate={{
                    opacity: 1,
                    ...rest,
                    transition: reduced
                      ? { duration: 0.25 }
                      : { type: "spring", stiffness: 260, damping: 30 },
                  }}
                  exit={
                    reduced
                      ? { opacity: 0, transition: { duration: 0.2 } }
                      : {
                          opacity: 0,
                          x: direction * 460,
                          y: -50,
                          rotate: direction * 14,
                          transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                        }
                  }
                  drag={isTop && !reduced ? true : false}
                  dragSnapToOrigin
                  dragElastic={0.6}
                  dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                  onDragEnd={isTop ? onDragEnd : undefined}
                  onClick={isTop ? () => setLightboxIndex(index) : undefined}
                >
                  <div
                    className={[
                      "group relative h-full w-full overflow-hidden rounded-3xl bg-warmwhite",
                      isTop
                        ? "cursor-grab shadow-[0_30px_70px_-25px_rgba(20,18,16,0.6)] ring-1 ring-gold/70 active:cursor-grabbing"
                        : "shadow-[0_18px_50px_-28px_rgba(20,18,16,0.5)] ring-1 ring-soft/10",
                    ].join(" ")}
                  >
                    {/* Paper mat / print border */}
                    <div className="absolute inset-0 rounded-3xl p-2.5">
                      <div className="relative h-full w-full overflow-hidden rounded-2xl">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          draggable={false}
                          sizes="(max-width: 640px) 90vw, 540px"
                          placeholder="blur"
                          blurDataURL={photo.blurDataURL}
                          priority={isTop}
                          className="object-cover"
                        />
                        {/* Non-top prints get a soft blur + darken to sit "behind". */}
                        {!isTop && (
                          <div className="absolute inset-0 bg-soft/10 backdrop-blur-[1px]" />
                        )}
                      </div>
                    </div>

                    {/* Caption on the selected print */}
                    {isTop && (
                      <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 rounded-b-2xl bg-gradient-to-t from-soft/80 via-soft/30 to-transparent px-5 pb-4 pt-10">
                        <p className="font-body text-[10px] uppercase tracking-widerlux text-champagne">
                          {meta.title}
                        </p>
                        <p className="mt-1 font-serif text-lg italic text-warmwhite">
                          {meta.date}
                          {meta.location ? ` · ${meta.location}` : ""}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
        </AnimatePresence>

        {/* Live region for screen readers */}
        <span className="sr-only" aria-live="polite">
          Photo {index + 1} of {n}
        </span>
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center gap-5">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous photo"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-soft/20 text-soft transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <ChevronLeft size={20} strokeWidth={1.5} />
        </button>

        <span className="min-w-[72px] text-center font-body text-sm tracking-widerlux text-muted">
          {String(index + 1).padStart(2, "0")}
          <span className="mx-1 text-soft/30">/</span>
          {String(n).padStart(2, "0")}
        </span>

        <button
          type="button"
          onClick={next}
          aria-label="Next photo"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-soft/20 text-soft transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <ChevronRight size={20} strokeWidth={1.5} />
        </button>

        <button
          type="button"
          onClick={() => setLightboxIndex(index)}
          aria-label="Open fullscreen"
          className="ml-1 flex h-11 w-11 items-center justify-center rounded-full border border-soft/20 text-soft transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <Maximize2 size={18} strokeWidth={1.5} />
        </button>
      </div>

      {/* Dot indicators / jump */}
      <div className="mt-5 flex max-w-[300px] flex-wrap justify-center gap-2">
        {photos.map((photo, i) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => jumpTo(i)}
            aria-label={`Go to photo ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            className={[
              "h-1.5 rounded-full transition-all duration-300 ease-smooth",
              i === index
                ? "w-6 bg-gold"
                : "w-1.5 bg-soft/25 hover:bg-soft/50",
            ].join(" ")}
          />
        ))}
      </div>

      <p className="mt-6 font-body text-xs text-muted/70">
        Drag, scroll, or use arrow keys · tap a photo to enlarge
      </p>

      <GalleryLightbox
        open={lightboxIndex >= 0}
        index={Math.max(lightboxIndex, 0)}
        slides={slides}
        onClose={() => setLightboxIndex(-1)}
      />
    </div>
  );
}
