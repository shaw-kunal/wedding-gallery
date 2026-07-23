import { Fragment } from "react";

import { Hero } from "@/components/sections/hero";
import { ChapterSection } from "@/components/sections/chapter-section";
import { MemoryQuote } from "@/components/sections/memory-quote";
import { GettingReady } from "@/components/sections/getting-ready";
import { Portraits } from "@/components/sections/portraits";
import { Highlights } from "@/components/sections/highlights";
import { StatsSection } from "@/components/sections/stats-section";
import { GuestWishes } from "@/components/sections/guest-wishes";
import { ThankYou } from "@/components/sections/thank-you";
import { Footer } from "@/components/layout/footer";

import { chapters } from "@/data/chapters";
import { memoryQuotes, site } from "@/data/site";
import { searchPexels } from "@/lib/pexels";

/**
 * The single-page wedding story.
 *
 * The whole page renders from data: chapters map to <ChapterSection>s (which
 * fetch their own photos), and memory quotes are woven in between every few
 * chapters. Everything is a Server Component except the small interactive
 * islands (hero scroll, gallery/lightbox, counters, timeline).
 */
export default async function HomePage() {
  const [heroPhoto] = await searchPexels(site.hero.query, 1, "landscape");

  return (
    <>
      <Hero
        imageSrc={heroPhoto?.full ?? null}
        blurDataURL={heroPhoto?.blurDataURL}
      />

      {chapters.map((chapter, index) => {
        // Weave a memory quote in after every third chapter.
        const showQuote = (index + 1) % 3 === 0;
        const quote = memoryQuotes[Math.floor(index / 3) % memoryQuotes.length];
        return (
          <Fragment key={chapter.slug}>
            <ChapterSection chapter={chapter} index={index} />
            {showQuote && quote && <MemoryQuote quote={quote} />}
          </Fragment>
        );
      })}

      <GettingReady />
      <Portraits />
      <Highlights />
      <StatsSection />
      <GuestWishes />
      <ThankYou />
      <Footer />
    </>
  );
}
