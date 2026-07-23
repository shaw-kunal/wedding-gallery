import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { Ornament } from "@/components/ui/ornament";
import { searchPexels } from "@/lib/pexels";
import { site } from "@/data/site";

/** Closing section: one large image and a simple, heartfelt message. */
export async function ThankYou() {
  const [photo] = await searchPexels(site.thankYou.query, 1, "landscape");

  return (
    <section
      id="thank-you"
      aria-labelledby="thank-you-title"
      className="relative flex min-h-[100svh] scroll-mt-24 items-center justify-center overflow-hidden bg-soft"
    >
      {photo ? (
        <Image
          src={photo.full}
          alt={`${site.couple.partnerA} and ${site.couple.partnerB}`}
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={photo.blurDataURL}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-champagne to-soft" />
      )}

      <div className="absolute inset-0 bg-soft/60" />

      <Reveal className="relative z-10 mx-auto max-w-3xl px-6 text-center text-warmwhite">
        <Ornament className="mb-8 [&_span]:from-warmwhite/40 [&_span]:to-warmwhite/40" />
        <h2
          id="thank-you-title"
          className="font-display text-4xl leading-tight tracking-tightest sm:text-6xl"
        >
          Thank You
        </h2>
        <p className="mx-auto mt-6 max-w-xl font-serif text-xl italic leading-relaxed text-warmwhite/90 sm:text-2xl">
          {site.thankYou.message}
        </p>
        <p className="mt-10 font-display text-3xl italic text-champagne sm:text-4xl">
          {site.couple.partnerA} &amp; {site.couple.partnerB}
        </p>
      </Reveal>
    </section>
  );
}
