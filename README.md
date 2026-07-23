# Wedding Story Gallery

A premium, cinematic single-page wedding album — built to feel like an
Apple-style storytelling experience rather than a photo grid.

Currently telling the story of **Abhinash & Kanchan**.

---

## Getting started

### 1. Install dependencies

```bash
npm install
```

> Requires **Node.js 18.18+** (Node 20 LTS recommended).
> `pnpm install` or `yarn` work too.

### 2. Environment variables

A `.env.local` is already included with a Pexels API key. If you need to
recreate it, copy the example and add your own key from
<https://www.pexels.com/api/>:

```bash
cp .env.example .env.local
```

| Variable                    | Purpose                                            | Default |
| --------------------------- | -------------------------------------------------- | ------- |
| `PEXEL_API`                 | Pexels API key (server-only, never sent to client) | —       |
| `DEFAULT_PAGE_LIMIT`        | Photos fetched per chapter when unspecified         | `12`    |
| `PEXELS_REVALIDATE_SECONDS` | How long fetched photos are cached                  | `86400` |

### 3. Run

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

---

## How it works

Photographs are **not committed** to the repo. Each chapter carries a Pexels
search query, and images are fetched **server-side at render time** and cached
with Next's data cache — so the API key stays on the server and Pexels isn't
hit on every request.

To use **real wedding photos** instead of Pexels, see
[Swapping in real photos](#swapping-in-real-photos) below.

---

## Editing the content

Everything is data-driven. You rarely need to touch a component.

| To change…                       | Edit…                |
| -------------------------------- | -------------------- |
| Couple, date, location, hero, stats, thank-you | `data/site.ts`   |
| The chapters / events            | `data/chapters.ts`   |
| Guest wishes                     | `data/wishes.ts`     |
| Memory quotes between chapters   | `data/site.ts`       |

### Adding a new event (Anniversary, Baby Shower, Travel Album…)

Append one object to `chapters` in `data/chapters.ts`:

```ts
{
  title: "First Anniversary",
  slug: "anniversary",
  date: "14th February 2027",
  description: "One year in…",
  query: "anniversary couple celebration",
  photoCount: 9,
  quote: { text: "Still my favourite person." },
}
```

The homepage section, the sticky timeline entry, and the scroll-spy all update
automatically. No UI changes required.

### Swapping in real photos

`lib/pexels.ts` returns a normalized `GalleryPhoto[]`. To use your own images,
replace the body of `getChapterPhotos()` (and the hero/highlights/thank-you
fetches) with data that returns the same `GalleryPhoto` shape — e.g. read from
a local JSON manifest or a `/public/images/<slug>/` folder. Nothing else needs
to change.

---

## Tech stack

- **Next.js 15** (App Router, mostly Server Components)
- **React 18** + **TypeScript**
- **Tailwind CSS** — luxury palette + typography scale
- **Framer Motion** — reveals, hero scroll, counters
- **Lenis** — smooth scrolling (auto-disabled for reduced-motion)
- **yet-another-react-lightbox** — fullscreen viewer (zoom, thumbnails,
  counter, download, share)
- **react-photo-album** — responsive masonry
- **shadcn/ui-style** primitives (`Button`, `cn`)

> GSAP is intentionally omitted — Framer Motion + Lenis cover every interaction
> in the spec, and layering GSAP ScrollTrigger on top of Lenis adds coupling
> for no visible gain.

---

## Project structure

```
app/                    App Router entry, layout, global styles
  layout.tsx            Fonts, providers, timeline, metadata
  page.tsx              Data-driven page composition
  globals.css           Palette tokens + base styles
components/
  gallery/              Masonry gallery + editorial highlights grid
  lightbox/             Fullscreen lightbox wrapper
  motion/               Reveal / stagger / animated counter
  providers/            Lenis smooth-scroll provider
  sections/             Hero, chapter, memory quote, highlights, stats, …
  timeline/             Sticky chapter navigation
  ui/                   shadcn-style primitives
data/                   All content (site, chapters, wishes)
hooks/                  useActiveSection (scroll-spy)
lib/                    Pexels client, types, navigation, utils
```

---

## Accessibility & performance

- Semantic sections with `aria-labelledby`, skip-to-content link, focus rings
- Full keyboard nav (timeline anchors, lightbox arrows/ESC)
- `prefers-reduced-motion` honored in JS **and** as a global CSS safety net
- `next/image` everywhere with AVIF/WebP, lazy loading, and color-derived blur
  placeholders
- Interactive code is isolated to small client islands; the rest is server-rendered
