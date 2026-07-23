import type { Quote, Stat } from "@/lib/types";

/**
 * Top-level, non-chapter content for the site.
 * Change the couple, date, and location here — nothing else needs editing.
 */
export const site = {
  couple: {
    partnerA: "Abhinash",
    partnerB: "Kanchan",
    /** Used in the footer and share text. */
    initials: "A & K",
  },
  hashtag: "#AbhinashKiKanchan",
  date: {
    display: "14th February 2026",
    iso: "2026-02-14",
  },
  location: "The Leela Palace, Udaipur",
  hero: {
    query: "indian wedding couple sunset",
    quote: {
      text: "Two hearts.\nOne journey.\nForever begins here.",
    } satisfies Quote,
  },
  portraits: {
    eyebrow: "Bride & Groom",
    title: "The Portraits",
    query: "indian bride groom couple portrait",
    count: 6,
    caption:
      "I knew I was in love with you because my reality is finally better than my dreams.",
  },
  gettingReady: {
    eyebrow: "Getting Ready",
    title: "The Bride",
    query: "indian bride makeup getting ready jewellery",
    count: 3,
    script: "Kanchan",
    scriptSub: "Bride",
    caption:
      "The calm before the vows — soft light, steady hands, and a heart full of butterflies.",
  },
  thankYou: {
    query: "wedding couple silhouette sunset",
    message:
      "Thank you for celebrating this beautiful journey with us. Your love and blessings made every moment brighter.",
  },
  footer: {
    tagline: "Designed with love.",
  },
} as const;

/** Memory quotes fade in between chapters, in this order. */
export const memoryQuotes: Quote[] = [
  { text: "The little moments become the biggest memories." },
  { text: "Together is a beautiful place to be." },
  { text: "Forever starts with today." },
  { text: "In all the world, there is no heart for me like yours." },
];

/** Animated statistics. */
export const stats: Stat[] = [
  { value: 250, suffix: "+", label: "Photographs" },
  { value: 8, label: "Celebrations" },
  { value: 500, suffix: "+", label: "Guests" },
  { value: 2, label: "Families" },
  { value: 1, label: "Beautiful Story" },
];
