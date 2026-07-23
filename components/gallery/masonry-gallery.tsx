"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import PhotoAlbum, {
  type Photo,
  type RenderPhotoProps,
} from "react-photo-album";
import { Camera } from "lucide-react";

import {
  GalleryLightbox,
  toSlides,
} from "@/components/lightbox/gallery-lightbox";
import type { GalleryPhoto } from "@/lib/types";

/** react-photo-album photo augmented with our blur placeholder + credit. */
interface AlbumPhoto extends Photo {
  blurDataURL: string;
  credit?: string;
}

function renderPhoto({
  imageProps: { src, alt, sizes, onClick },
  wrapperStyle,
  photo,
}: RenderPhotoProps<AlbumPhoto>) {
  return (
    <div
      style={{ ...wrapperStyle, position: "relative" }}
      onClick={onClick}
      className="group cursor-pointer overflow-hidden rounded-2xl bg-champagne/40 shadow-[0_10px_40px_-18px_rgba(20,18,16,0.5)] ring-1 ring-soft/5 transition-shadow duration-500 ease-smooth hover:shadow-[0_24px_60px_-20px_rgba(20,18,16,0.55)]"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        placeholder="blur"
        blurDataURL={photo.blurDataURL}
        className="object-cover transition-transform [transition-duration:900ms] ease-smooth group-hover:scale-[1.06]"
      />
      {/* Subtle darken + credit reveal on hover */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-soft/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      {photo.credit && (
        <span className="pointer-events-none absolute bottom-3 left-4 font-body text-xs text-warmwhite/0 transition-colors duration-500 group-hover:text-warmwhite/90">
          {photo.credit}
        </span>
      )}
    </div>
  );
}

export function MasonryGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [index, setIndex] = useState(-1);

  const albumPhotos: AlbumPhoto[] = useMemo(
    () =>
      photos.map((p) => ({
        src: p.thumb,
        width: p.width,
        height: p.height,
        alt: p.alt,
        key: p.id,
        blurDataURL: p.blurDataURL,
        credit: p.credit,
      })),
    [photos],
  );

  const slides = useMemo(() => toSlides(photos), [photos]);

  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-soft/15 bg-ivory/60 py-20 text-center">
        <Camera className="text-gold/70" size={28} strokeWidth={1.5} />
        <p className="font-body text-sm text-muted">
          Photographs will appear here once the gallery is connected.
        </p>
      </div>
    );
  }

  return (
    <>
      <PhotoAlbum
        layout="masonry"
        photos={albumPhotos}
        spacing={16}
        columns={(containerWidth) => {
          if (containerWidth < 640) return 2;
          if (containerWidth < 1024) return 3;
          return 3;
        }}
        renderPhoto={renderPhoto}
        onClick={({ index: current }) => setIndex(current)}
      />
      <GalleryLightbox
        open={index >= 0}
        index={Math.max(index, 0)}
        slides={slides}
        onClose={() => setIndex(-1)}
      />
    </>
  );
}
