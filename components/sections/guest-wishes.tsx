import { Reveal, RevealStagger, RevealItem } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/ornament";
import { wishes } from "@/data/wishes";

/** Animated cards of guest wishes. */
export function GuestWishes() {
  return (
    <section
      id="wishes"
      aria-labelledby="wishes-title"
      className="scroll-mt-24 bg-ivory py-28 sm:py-36"
    >
      <div className="container">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <Eyebrow>With Love</Eyebrow>
          <h2
            id="wishes-title"
            className="mt-4 font-display text-4xl leading-tight tracking-tightest text-soft sm:text-6xl"
          >
            Guest Wishes
          </h2>
          <p className="mx-auto mt-5 max-w-prose font-body text-base leading-relaxed text-muted sm:text-lg">
            Blessings and notes from the people who make our world whole.
          </p>
        </Reveal>

        <RevealStagger
          className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6"
          stagger={0.1}
        >
          {wishes.map((wish) => (
            <RevealItem key={wish.name}>
              <figure className="break-inside-avoid rounded-3xl border border-soft/10 bg-warmwhite p-8 shadow-[0_10px_40px_-24px_rgba(20,18,16,0.45)] transition-transform duration-500 ease-smooth hover:-translate-y-1">
                <span className="text-3xl" aria-hidden>
                  {wish.emoji ?? "❤️"}
                </span>
                <blockquote className="mt-5 font-serif text-xl italic leading-snug text-soft/90">
                  “{wish.message}”
                </blockquote>
                <figcaption className="mt-6">
                  <span className="block font-body text-sm font-medium text-soft">
                    {wish.name}
                  </span>
                  {wish.relation && (
                    <span className="mt-0.5 block font-body text-xs uppercase tracking-widerlux text-muted">
                      {wish.relation}
                    </span>
                  )}
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
