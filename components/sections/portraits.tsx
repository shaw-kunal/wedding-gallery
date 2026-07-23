import { PortraitCollage } from "@/components/gallery/portrait-collage";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow, Ornament } from "@/components/ui/ornament";
import { searchPexels } from "@/lib/pexels";
import { site } from "@/data/site";

/**
 * "The Portraits" — an editorial album-spread of the couple's photoshoot.
 * Server Component: fetches portrait photos and hands them to the collage.
 */
export async function Portraits() {
  const { portraits, couple } = site;
  const photos = await searchPexels(
    portraits.query,
    portraits.count,
    "portrait",
  );

  return (
    <section
      id="portraits"
      aria-labelledby="portraits-title"
      className="scroll-mt-24 bg-warmwhite py-28 sm:py-36"
    >
      <div className="container">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <Eyebrow>{portraits.eyebrow}</Eyebrow>
          <h2
            id="portraits-title"
            className="mt-4 font-display text-4xl leading-tight tracking-tightest text-soft sm:text-6xl"
          >
            {portraits.title}
          </h2>
          <p className="mx-auto mt-5 max-w-prose font-body text-base leading-relaxed text-muted sm:text-lg">
            A quiet afternoon, the two of them, and a camera — the portraits that
            became the cover of our story.
          </p>
        </Reveal>

        <PortraitCollage
          photos={photos}
          names={`${couple.partnerA} & ${couple.partnerB}`}
          eyebrow={portraits.eyebrow}
          caption={portraits.caption}
        />

        <Ornament className="mt-24" />
      </div>
    </section>
  );
}
