import { MasonryGallery } from "@/components/gallery/masonry-gallery";
import { PhotoStack } from "@/components/gallery/photo-stack";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow, Ornament } from "@/components/ui/ornament";
import { getChapterPhotos } from "@/lib/pexels";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";
import type { Chapter } from "@/lib/types";

/**
 * One chapter of the story. Server Component: fetches its own photos from
 * Pexels at render time. Layout alternates left/right based on `index`, and
 * everything is driven by the `chapter` data object — add a chapter to the
 * data and a new section appears here with zero code changes.
 */
export async function ChapterSection({
  chapter,
  index,
}: {
  chapter: Chapter;
  index: number;
}) {
  const photos = await getChapterPhotos(chapter);
  const reversed = index % 2 === 1;
  const chapterNumber = String(index + 1).padStart(2, "0");

  return (
    <section
      id={chapter.slug}
      aria-labelledby={`${chapter.slug}-title`}
      className="scroll-mt-24 py-24 sm:py-32"
    >
      <div className="container">
        <div
          className={cn(
            "grid items-start gap-10 lg:grid-cols-12 lg:gap-16",
          )}
        >
          {/* Text column */}
          <div
            className={cn(
              "lg:col-span-5",
              reversed ? "lg:order-2" : "lg:order-1",
              "lg:sticky lg:top-28 lg:self-start",
            )}
          >
            <Reveal direction={reversed ? "left" : "right"}>
              <div className="flex items-center gap-4">
                <span className="font-serif text-5xl italic text-champagne">
                  {chapterNumber}
                </span>
                <Eyebrow>Chapter</Eyebrow>
              </div>

              <h2
                id={`${chapter.slug}-title`}
                className="mt-4 font-display text-4xl leading-tight tracking-tightest text-soft sm:text-5xl md:text-6xl"
              >
                {chapter.title}
              </h2>

              <p className="mt-3 font-body text-sm uppercase tracking-widerlux text-gold">
                {chapter.date}
              </p>

              <p className="mt-6 max-w-prose font-body text-base leading-relaxed text-muted sm:text-lg">
                {chapter.description}
              </p>

              {chapter.quote && (
                <blockquote className="mt-8 border-l-2 border-gold/50 pl-5 font-serif text-xl italic leading-snug text-soft/80">
                  “{chapter.quote.text}”
                </blockquote>
              )}
            </Reveal>
          </div>

          {/* Gallery column */}
          <div
            className={cn(
              "lg:col-span-7",
              reversed ? "lg:order-1" : "lg:order-2",
            )}
          >
            <Reveal direction="up" delay={0.1}>
              {chapter.layout === "stack" ? (
                <div className="pt-4">
                  <PhotoStack
                    photos={photos}
                    aspect={chapter.orientation === "portrait" ? "3/4" : "4/3"}
                    meta={{
                      title: chapter.title,
                      date: chapter.date,
                      location: site.location,
                    }}
                  />
                </div>
              ) : (
                <MasonryGallery photos={photos} />
              )}
            </Reveal>

            {chapter.video && (
              <Reveal direction="up" delay={0.15} className="mt-6">
                <figure className="overflow-hidden rounded-2xl shadow-[0_16px_50px_-20px_rgba(20,18,16,0.5)]">
                  <div className="relative aspect-video w-full bg-soft">
                    <iframe
                      src={chapter.video.src}
                      title={chapter.video.title}
                      loading="lazy"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                </figure>
              </Reveal>
            )}
          </div>
        </div>

        <Ornament className="mt-24" />
      </div>
    </section>
  );
}
