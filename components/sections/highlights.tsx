import { MasonryGallery } from "@/components/gallery/masonry-gallery";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow, Ornament } from "@/components/ui/ornament";
import { getHighlightPhotos } from "@/lib/pexels";
import { highlightsQuery } from "@/data/chapters";

/** The premium "Wedding Highlights" section — a mixed masonry. Server Component. */
export async function Highlights() {
  const photos = await getHighlightPhotos(highlightsQuery, 11);

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-title"
      className="scroll-mt-24 bg-ivory py-28 sm:py-36"
    >
      <div className="container">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <Eyebrow>The Album</Eyebrow>
          <h2
            id="highlights-title"
            className="mt-4 font-display text-4xl leading-tight tracking-tightest text-soft sm:text-6xl"
          >
            Wedding Highlights
          </h2>
          <p className="mx-auto mt-5 max-w-prose font-body text-base leading-relaxed text-muted sm:text-lg">
            A handful of frames that hold the whole feeling — the ones we keep
            coming back to.
          </p>
        </Reveal>

        <MasonryGallery photos={photos} />

        <Ornament className="mt-24" />
      </div>
    </section>
  );
}
