import { chapters } from "@/data/chapters";
import type { TimelineEntry } from "@/lib/types";

/**
 * The ordered list of anchors for the sticky timeline navigation and the
 * scroll-spy hook. IDs here must match the `id` attribute rendered on each
 * <section> in the page. Because chapters are data-driven, the timeline stays
 * in sync automatically when chapters are added or removed.
 */
export const timeline: TimelineEntry[] = [
  { id: "hero", label: "Home" },
  ...chapters.map((c) => ({ id: c.slug, label: c.title })),
  { id: "getting-ready", label: "Getting Ready" },
  { id: "portraits", label: "Portraits" },
  { id: "highlights", label: "Highlights" },
  { id: "wishes", label: "Wishes" },
  { id: "thank-you", label: "Thank You" },
];
