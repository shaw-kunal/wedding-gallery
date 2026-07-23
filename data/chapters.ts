import type { Chapter } from "@/lib/types";

/**
 * The story, chapter by chapter.
 *
 * The homepage renders these in order, alternating the layout (text left /
 * gallery right, then reversed). To add a new event — Anniversary, Baby
 * Shower, Housewarming, Travel Album — append an object here. No component
 * changes required.
 */
export const chapters: Chapter[] = [
  {
    title: "Love Story",
    slug: "love-story",
    date: "Where it all began",
    description:
      "Before the lights and the music, there were two people and a quiet certainty. A chance meeting, a first coffee that lasted five hours, and a friendship that slowly, unmistakably, turned into forever.",
    query: "romantic couple in love",
    photoCount: 8,
    layout: "stack",
    quote: { text: "Every love story is beautiful, but ours is my favourite." },
  },
  {
    title: "Engagement",
    slug: "engagement",
    date: "12th December 2025",
    description:
      "A ring, a question, and a yes whispered through happy tears. Surrounded by the people who love them most, Abhinash and Kanchan promised each other the beginning of everything.",
    query: "engagement ring proposal couple",
    photoCount: 9,
    quote: { text: "And so the adventure begins." },
  },
  {
    title: "Haldi",
    slug: "haldi",
    date: "11th February 2026",
    description:
      "Turmeric, laughter, and a glow that came from more than the sun. A morning drenched in marigold yellow, blessings, and the joyful chaos of family.",
    query: "haldi ceremony indian wedding yellow",
    photoCount: 9,
    orientation: "portrait",
    quote: { text: "A little mess, a lot of love." },
  },
  {
    title: "Mehendi",
    slug: "mehendi",
    date: "12th February 2026",
    description:
      "Intricate henna traced slow and deep, hiding a groom's initials and a hundred small secrets. Music drifted through the courtyard as stories were told, hand in painted hand.",
    query: "mehndi henna hands bride",
    photoCount: 9,
    orientation: "portrait",
    quote: { text: "The deeper the colour, the deeper the love." },
  },
  {
    title: "Sangeet",
    slug: "sangeet",
    date: "13th February 2026",
    description:
      "Two families, one dance floor, and zero inhibitions. Rehearsed performances dissolved into pure celebration as the night stretched on, glittering and loud and unforgettable.",
    query: "indian wedding dance celebration night",
    photoCount: 10,
    quote: { text: "We danced like nobody was watching. Everybody was." },
  },
  {
    title: "Wedding Ceremony",
    slug: "wedding-ceremony",
    date: "14th February 2026",
    description:
      "Seven vows, seven steps, and a lifetime sealed around the sacred fire. In the hush between the mantras, two lives quietly became one.",
    query: "indian wedding ceremony bride groom",
    photoCount: 12,
    layout: "stack",
    quote: {
      text: "I have found the one whom my soul loves.",
    },
    video: {
      src: "https://player.vimeo.com/video/76979871",
      title: "Wedding Ceremony Film",
    },
  },
  {
    title: "Reception",
    slug: "reception",
    date: "15th February 2026",
    description:
      "Champagne toasts, a first dance under warm string lights, and a room full of people who love them. A perfect final flourish to an unforgettable week.",
    query: "wedding reception elegant evening",
    photoCount: 10,
    quote: { text: "To love, laughter, and happily ever after." },
  },
  {
    title: "Family Moments",
    slug: "family-moments",
    date: "Throughout the celebrations",
    description:
      "The hands that raised them, the arms that held them, the blessings that surrounded them. These are the faces that made a wedding feel like home.",
    query: "family portrait wedding happy",
    photoCount: 8,
    quote: { text: "Family is where our story starts." },
  },
  {
    title: "Friends",
    slug: "friends",
    date: "Throughout the celebrations",
    description:
      "The chosen family — the co-conspirators, the shoulder-to-cry-on, the last ones on the dance floor. Every great celebration is really about them.",
    query: "friends celebration party joy",
    photoCount: 8,
    quote: { text: "Good times and crazy friends make the best memories." },
  },
  {
    title: "Behind the Scenes",
    slug: "behind-the-scenes",
    date: "The unscripted moments",
    description:
      "The stolen glances, the nervous laughs, the quiet exhale before walking in. The candid, in-between frames that turned out to be the whole story.",
    query: "candid wedding photographer moment",
    photoCount: 8,
    quote: { text: "The best moments are the ones nobody planned." },
  },
];

/** A dedicated, editorial photo query for the Highlights section. */
export const highlightsQuery = "elegant wedding photography editorial";
