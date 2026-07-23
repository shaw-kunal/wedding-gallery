"use client";

import { useCallback } from "react";
import Lightbox, { useLightboxState } from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Download from "yet-another-react-lightbox/plugins/download";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Captions from "yet-another-react-lightbox/plugins/captions";
import { Share2 } from "lucide-react";

import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/plugins/captions.css";

import type { GalleryPhoto } from "@/lib/types";

/**
 * A lightbox slide plus the fields we need for sharing/credit. Kept as a
 * standalone interface (rather than `extends Slide`) because YARL's `Slide` is
 * a union type; this stays structurally assignable to it while carrying extras.
 */
export interface GallerySlide {
  type?: "image";
  src: string;
  shareUrl: string;
  alt?: string;
  title?: string;
  description?: string;
  width?: number;
  height?: number;
  download?: string;
}

/** Toolbar button that shares the current photo (Web Share API + clipboard fallback). */
function ShareButton({ slides }: { slides: GallerySlide[] }) {
  const { currentIndex } = useLightboxState();

  const onShare = useCallback(async () => {
    const slide = slides[currentIndex];
    if (!slide) return;
    const url = slide.shareUrl || slide.src;
    try {
      if (navigator.share) {
        await navigator.share({ title: slide.title ?? "Wedding photo", url });
      } else {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      /* user dismissed the share sheet — ignore */
    }
  }, [slides, currentIndex]);

  return (
    <button
      type="button"
      className="yarl__button"
      aria-label="Share this photo"
      onClick={onShare}
    >
      <Share2 size={22} strokeWidth={1.5} />
    </button>
  );
}

export function toSlides(photos: GalleryPhoto[]): GallerySlide[] {
  return photos.map((p) => ({
    src: p.full,
    alt: p.alt,
    title: p.alt,
    description: p.credit ? `Photograph by ${p.credit}` : undefined,
    width: p.width,
    height: p.height,
    download: p.download,
    shareUrl: p.src,
  }));
}

export function GalleryLightbox({
  open,
  index,
  slides,
  onClose,
}: {
  open: boolean;
  index: number;
  slides: GallerySlide[];
  onClose: () => void;
}) {
  return (
    <Lightbox
      open={open}
      close={onClose}
      index={index}
      slides={slides}
      plugins={[Thumbnails, Zoom, Counter, Download, Fullscreen, Captions]}
      counter={{ container: { style: { top: "unset", bottom: 0 } } }}
      carousel={{ finite: false, padding: "8px" }}
      thumbnails={{
        position: "bottom",
        width: 96,
        height: 64,
        borderRadius: 8,
        gap: 12,
        padding: 0,
      }}
      zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
      captions={{ descriptionTextAlign: "center" }}
      animation={{ fade: 400, swipe: 400 }}
      styles={{
        container: { backgroundColor: "rgba(20, 18, 16, 0.96)" },
      }}
      toolbar={{
        buttons: [
          <ShareButton key="share" slides={slides} />,
          "download",
          "close",
        ],
      }}
      render={{
        iconPrev: () => <span className="text-3xl font-serif">‹</span>,
        iconNext: () => <span className="text-3xl font-serif">›</span>,
      }}
    />
  );
}
