"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  GalleryLightbox,
  toSlides,
} from "@/components/lightbox/gallery-lightbox";
import { cn } from "@/lib/utils";
import type { GalleryPhoto } from "@/lib/types";

/**
 * A bridal "album page" spread: one large photo cut into an organic leaf/petal
 * shape, a cream color-block layered behind it for depth, thin photo slivers
 * down the left edge (like adjacent album pages), and a script signature.
 * Every frame opens the shared lightbox.
 */
export function BridalSpread({
  photos,
  script,
  scriptSub,
}: {
  photos: GalleryPhoto[];
  script?: string;
  scriptSub?: string;
}) {
  const [index, setIndex] = useState(-1);
  const slides = useMemo(() => toSlides(photos), [photos]);

  if (photos.length === 0) return null;
  const p = photos;

  const Frame = ({
    photo,
    i,
    className,
    imageClassName,
    sizes = "50vw",
    priority = false,
  }: {
    photo: GalleryPhoto;
    i: number;
    className?: string;
    imageClassName?: string;
    sizes?: string;
    priority?: boolean;
  }) => (
    <button
      type="button"
      onClick={() => setIndex(i)}
      aria-label={`Open portrait ${i + 1}`}
      className={cn(
        "group relative block w-full overflow-hidden bg-champagne/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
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
        className={cn(
          "object-cover transition-transform [transition-duration:1000ms] ease-smooth group-hover:scale-[1.05]",
          imageClassName,
        )}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-soft/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </button>
  );

  // Organic leaf/petal mask — soft everywhere with a gentle point bottom-right.
  const LEAF =
    "rounded-[3.5rem_3.5rem_1rem_3.5rem] sm:rounded-[6rem_6rem_1.25rem_6rem]";

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-4xl"
      >
        {/* Cream color-block layered behind for depth */}
        <div className="absolute left-[3%] top-[-3%] z-0 hidden h-[56%] w-[46%] rounded-[3rem] bg-champagne/45 sm:block" />

        {/* Thin photo slivers down the left edge */}
        <div className="absolute left-0 top-[12%] z-10 hidden w-16 space-y-4 sm:block lg:w-24">
          {p[1] && (
            <Frame
              photo={p[1]}
              i={1}
              sizes="100px"
              className="aspect-[9/16] rounded-2xl shadow-[0_16px_45px_-24px_rgba(20,18,16,0.55)] ring-1 ring-soft/5"
            />
          )}
          {p[2] && (
            <Frame
              photo={p[2]}
              i={2}
              sizes="100px"
              className="aspect-[9/16] rounded-2xl shadow-[0_16px_45px_-24px_rgba(20,18,16,0.55)] ring-1 ring-soft/5"
            />
          )}
        </div>

        {/* Main organic-masked photo */}
        <div className="relative z-20 ml-auto w-[84%] sm:w-[70%]">
          <Frame
            photo={p[0]}
            i={0}
            priority
            sizes="(max-width: 768px) 84vw, 55vw"
            imageClassName="object-top"
            className={cn(
              "aspect-[4/5] shadow-[0_30px_80px_-36px_rgba(20,18,16,0.65)]",
              LEAF,
            )}
          />
        </div>

        {/* Script signature, bottom-left over the light area */}
        {script && (
          <div className="absolute bottom-4 left-2 z-30 sm:bottom-8 sm:left-4">
            <p className="font-serif text-4xl italic leading-none text-gold sm:text-5xl">
              {script}
            </p>
            {scriptSub && (
              <p className="mt-1 font-display text-base tracking-[0.35em] text-soft/70">
                {scriptSub}
              </p>
            )}
          </div>
        )}
      </motion.div>

      <GalleryLightbox
        open={index >= 0}
        index={Math.max(index, 0)}
        slides={slides}
        onClose={() => setIndex(-1)}
      />
    </div>
  );
}
