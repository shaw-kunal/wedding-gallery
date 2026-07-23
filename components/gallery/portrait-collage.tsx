"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  GalleryLightbox,
  toSlides,
} from "@/components/lightbox/gallery-lightbox";
import { Ornament, Eyebrow } from "@/components/ui/ornament";
import { LeafSprig } from "@/components/ui/leaf";
import { cn } from "@/lib/utils";
import type { GalleryPhoto } from "@/lib/types";

/**
 * An editorial "album spread" collage of the couple's portraits — layered
 * frames with a photo-on-photo inset, an arch-topped portrait, a script name
 * + love-line card, and botanical accents. Deliberately not a uniform grid.
 * Every frame opens the shared lightbox.
 */
export function PortraitCollage({
  photos,
  names,
  eyebrow,
  caption,
}: {
  photos: GalleryPhoto[];
  names: string;
  eyebrow: string;
  caption: string;
}) {
  const [index, setIndex] = useState(-1);
  const slides = useMemo(() => toSlides(photos), [photos]);

  if (photos.length === 0) return null;
  const p = photos;

  /** A single clickable, hover-zooming photo frame. */
  const Frame = ({
    photo,
    i,
    className,
    sizes = "(max-width: 768px) 90vw, 40vw",
    priority = false,
  }: {
    photo: GalleryPhoto;
    i: number;
    className?: string;
    sizes?: string;
    priority?: boolean;
  }) => (
    <button
      type="button"
      onClick={() => setIndex(i)}
      aria-label={`Open portrait ${i + 1}`}
      className={cn(
        "group relative block w-full overflow-hidden bg-champagne/40 shadow-[0_16px_50px_-24px_rgba(20,18,16,0.55)] ring-1 ring-soft/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
        className,
      )}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        blurDataURL={photo.blurDataURL}
        className="object-cover transition-transform [transition-duration:900ms] ease-smooth group-hover:scale-[1.05]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-soft/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </button>
  );

  return (
    <div className="relative">
      {/* Botanical accents */}
      <LeafSprig className="pointer-events-none absolute -top-10 -left-6 hidden w-24 rotate-[18deg] text-champagne/70 md:block lg:w-28" />
      <LeafSprig className="pointer-events-none absolute -bottom-6 right-0 hidden w-28 -rotate-[135deg] text-champagne/60 md:block lg:w-32" />

      <div className="grid items-start gap-5 md:grid-cols-12 md:gap-6">
        {/* Left: main portrait with an overlapping inset print */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative md:col-span-7"
        >
          <Frame
            photo={p[0]}
            i={0}
            priority
            sizes="(max-width: 768px) 90vw, 55vw"
            className="aspect-[4/5] rounded-3xl"
          />
          {p[1] && (
            <div className="absolute -bottom-10 right-5 z-20 hidden w-40 rounded-2xl bg-warmwhite p-2 shadow-[0_24px_60px_-24px_rgba(20,18,16,0.6)] md:block lg:w-48">
              <Frame
                photo={p[1]}
                i={1}
                sizes="200px"
                className="aspect-[3/4] rounded-xl"
              />
            </div>
          )}
        </motion.div>

        {/* Right: arch-topped portrait + name / love-line card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-5 md:col-span-5"
        >
          {p[2] && (
            <Frame
              photo={p[2]}
              i={2}
              className="aspect-[3/4] rounded-t-full rounded-b-3xl"
            />
          )}
          <div className="rounded-3xl border border-soft/10 bg-ivory px-7 py-9 text-center">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h3 className="mt-4 font-display text-3xl leading-tight tracking-tightest text-soft sm:text-4xl">
              {names}
            </h3>
            <Ornament className="my-5" />
            <p className="font-serif text-lg italic leading-snug text-soft/70">
              “{caption}”
            </p>
          </div>
        </motion.div>
      </div>

      {/* Filmstrip of supporting frames */}
      {p.length > 3 && (
        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 md:mt-16 md:gap-6">
          {p.slice(3, 6).map((photo, k) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: k * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Frame
                photo={photo}
                i={k + 3}
                sizes="(max-width: 640px) 45vw, 30vw"
                className={cn(
                  "rounded-3xl",
                  k === 1 ? "aspect-[3/4]" : "aspect-[4/5]",
                )}
              />
            </motion.div>
          ))}
        </div>
      )}

      <GalleryLightbox
        open={index >= 0}
        index={Math.max(index, 0)}
        slides={slides}
        onClose={() => setIndex(-1)}
      />
    </div>
  );
}
