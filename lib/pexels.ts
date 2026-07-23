import "server-only";

import { blurDataURLFromColor } from "@/lib/utils";
import type { Chapter, GalleryPhoto } from "@/lib/types";

/**
 * Server-only Pexels client.
 *
 * Photos are fetched at render time in Server Components and cached with
 * Next's data cache (revalidated on an interval), so the API key never reaches
 * the browser and we avoid hammering Pexels on every request.
 */

const PEXELS_ENDPOINT = "https://api.pexels.com/v1/search";

interface PexelsPhoto {
  id: number;
  width: number;
  height: number;
  url: string;
  photographer: string;
  avg_color: string | null;
  alt: string | null;
  src: {
    original: string;
    large2x: string;
    large: string;
    medium: string;
    small: string;
    portrait: string;
    landscape: string;
    tiny: string;
  };
}

interface PexelsSearchResponse {
  photos: PexelsPhoto[];
  total_results: number;
}

function getApiKey(): string | undefined {
  // The user's env uses PEXEL_API; also accept the more conventional names.
  return (
    process.env.PEXEL_API ||
    process.env.PEXELS_API_KEY ||
    process.env.PEXELS_API
  );
}

function defaultCount(): number {
  const raw = Number.parseInt(process.env.DEFAULT_PAGE_LIMIT ?? "", 10);
  return Number.isFinite(raw) && raw > 0 ? raw : 12;
}

function revalidateSeconds(): number {
  const raw = Number.parseInt(process.env.PEXELS_REVALIDATE_SECONDS ?? "", 10);
  return Number.isFinite(raw) && raw > 0 ? raw : 86400;
}

function toGalleryPhoto(photo: PexelsPhoto, fallbackAlt: string): GalleryPhoto {
  const color = photo.avg_color ?? "#d9cbb8";
  return {
    id: String(photo.id),
    src: photo.src.large,
    thumb: photo.src.large,
    full: photo.src.large2x,
    download: photo.src.original,
    width: photo.width,
    height: photo.height,
    alt: photo.alt?.trim() || fallbackAlt,
    credit: photo.photographer,
    blurDataURL: blurDataURLFromColor(color),
  };
}

/**
 * Search Pexels for a query and return normalized gallery photos.
 * Returns an empty array (never throws) if the key is missing or the request
 * fails — the UI degrades gracefully to an empty gallery.
 */
export async function searchPexels(
  query: string,
  count: number = defaultCount(),
  orientation: "landscape" | "portrait" | "square" = "landscape",
): Promise<GalleryPhoto[]> {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.warn(
      "[pexels] No API key found (set PEXEL_API in .env.local). Galleries will be empty.",
    );
    return [];
  }

  const params = new URLSearchParams({
    query,
    per_page: String(Math.min(Math.max(count, 1), 80)),
    orientation,
  });

  try {
    const res = await fetch(`${PEXELS_ENDPOINT}?${params.toString()}`, {
      headers: { Authorization: apiKey },
      next: { revalidate: revalidateSeconds() },
    });

    if (!res.ok) {
      console.warn(`[pexels] "${query}" → HTTP ${res.status}`);
      return [];
    }

    const data = (await res.json()) as PexelsSearchResponse;
    return data.photos.map((p) => toGalleryPhoto(p, `${query} photograph`));
  } catch (error) {
    console.warn(`[pexels] Failed to fetch "${query}":`, error);
    return [];
  }
}

/** Fetch the photos for a single chapter. */
export async function getChapterPhotos(
  chapter: Chapter,
): Promise<GalleryPhoto[]> {
  return searchPexels(
    chapter.query,
    chapter.photoCount ?? defaultCount(),
    chapter.orientation ?? "landscape",
  );
}

/** Fetch a curated set of large photos for the editorial Highlights section. */
export async function getHighlightPhotos(
  query: string,
  count = 7,
): Promise<GalleryPhoto[]> {
  return searchPexels(query, count, "landscape");
}
