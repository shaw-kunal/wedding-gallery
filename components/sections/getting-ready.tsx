import { BridalSpread } from "@/components/gallery/bridal-spread";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow, Ornament } from "@/components/ui/ornament";
import { searchPexels } from "@/lib/pexels";
import { site } from "@/data/site";

/**
 * "Getting Ready" — a bridal album-page spread (organic leaf mask, cream
 * color-block, edge slivers, script signature). Server Component: fetches the
 * photos and hands them to the spread.
 */
export async function GettingReady() {
  const { gettingReady } = site;
  const photos = await searchPexels(
    gettingReady.query,
    gettingReady.count,
    "portrait",
  );

  return (
    <section
      id="getting-ready"
      aria-labelledby="getting-ready-title"
      className="scroll-mt-24 bg-ivory py-28 sm:py-36"
    >
      <div className="container">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <Eyebrow>{gettingReady.eyebrow}</Eyebrow>
          <h2
            id="getting-ready-title"
            className="mt-4 font-display text-4xl leading-tight tracking-tightest text-soft sm:text-6xl"
          >
            {gettingReady.title}
          </h2>
          <p className="mx-auto mt-5 max-w-prose font-body text-base leading-relaxed text-muted sm:text-lg">
            {gettingReady.caption}
          </p>
        </Reveal>

        <BridalSpread
          photos={photos}
          script={gettingReady.script}
          scriptSub={gettingReady.scriptSub}
        />

        <Ornament className="mt-24" />
      </div>
    </section>
  );
}
