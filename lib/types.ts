/**
 * Shared domain types for the Wedding Story Gallery.
 *
 * The whole site renders from data (see /data). Adding a new chapter — an
 * anniversary, a baby shower, a travel album — means adding one `Chapter`
 * object; no UI component needs to change.
 */

/** A single quote shown inside or between chapters. */
export interface Quote {
  text: string;
  author?: string;
}

/** Optional video attached to a chapter. */
export interface ChapterVideo {
  /** An embeddable URL (e.g. a Vimeo/YouTube player URL). */
  src: string;
  title: string;
  /** Poster image URL shown before playback. */
  poster?: string;
}

/**
 * A chapter of the story (Love Story, Haldi, Wedding Ceremony, …).
 *
 * Gallery images are not hardcoded — each chapter carries a Pexels search
 * `query`, and images are fetched server-side at render time. Swap the query
 * (or later, a `photos` array) to change what a chapter shows.
 */
export interface Chapter {
  title: string;
  slug: string;
  date: string;
  description: string;
  /** Pexels search query used to source this chapter's photographs. */
  query: string;
  /** How many photos to show. Falls back to DEFAULT_PAGE_LIMIT. */
  photoCount?: number;
  /**
   * Gallery presentation for this chapter.
   * - "masonry" (default): responsive masonry grid.
   * - "stack": cinematic 3D floating photo-stack (drag / wheel / keys to flip).
   */
  layout?: "masonry" | "stack";
  /** Optional per-chapter quote. */
  quote?: Quote;
  /** Optional video. */
  video?: ChapterVideo;
  /** Orientation hint passed to Pexels for nicer compositions. */
  orientation?: "landscape" | "portrait" | "square";
}

/** A normalized photo ready for the gallery + lightbox. */
export interface GalleryPhoto {
  id: string;
  src: string;
  /** A smaller source used for the masonry thumbnail. */
  thumb: string;
  /** Full-resolution source for the lightbox. */
  full: string;
  /** Download source (original). */
  download: string;
  width: number;
  height: number;
  alt: string;
  /** Photographer credit from Pexels. */
  credit?: string;
  /** Base64/SVG blur placeholder derived from the photo's average color. */
  blurDataURL: string;
}

/** A guest wish card. */
export interface Wish {
  name: string;
  message: string;
  emoji?: string;
  relation?: string;
}

/** An animated statistic. */
export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

/** An entry in the sticky timeline navigation. */
export interface TimelineEntry {
  id: string;
  label: string;
}
