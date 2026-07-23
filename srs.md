# Prompt for Claude

You are an expert UI/UX designer and senior frontend engineer specializing in Next.js, React, Tailwind CSS, Framer Motion, and modern web experiences.

Your task is to design and implement a premium **Wedding Story Gallery** website.

This is **not** a normal photo gallery.

The goal is to create an emotional storytelling experience similar to Apple's product pages—smooth, elegant, immersive, and memorable.

---

# Tech Stack

* Next.js 15 (App Router)
* React
* TypeScript
* Tailwind CSS
* Framer Motion
* GSAP (only where necessary)
* Lenis (smooth scrolling)
* shadcn/ui
* yet-another-react-lightbox
* React Photo Album (or equivalent masonry gallery)

The code should be production-ready.

Use Server Components wherever possible.

Components should be reusable and modular.

---

# Theme

Luxury

Minimal

Elegant

Premium

Emotional

Modern

The website should feel like a cinematic wedding album rather than a collection of images.

Avoid flashy animations.

Prefer subtle, smooth, premium interactions.

---

# Color Palette

Warm White

Ivory

Champagne

Gold Accents

Soft Black

Muted Gray

Rose Gold (optional)

---

# Typography

Use elegant fonts.

Example:

Heading:

* Cormorant Garamond
* Playfair Display

Body:

* Inter
* Manrope

Large typography similar to Apple.

Lots of whitespace.

---

# Landing Hero

The first screen should contain:

Large fullscreen wedding image.

Couple name

Wedding date

Location

A small quote

Example:

"Two hearts.
One journey.
Forever begins here."

A subtle scroll indicator.

As the user scrolls,

the hero image slowly zooms,

text fades,

and the next section appears.

---

# Website Structure

Home

↓

Love Story

↓

Engagement

↓

Haldi

↓

Mehendi

↓

Sangeet

↓

Wedding Ceremony

↓

Reception

↓

Family Moments

↓

Friends

↓

Behind the Scenes

↓

Wedding Highlights

↓

Thank You

Every section should feel like its own chapter.

---

# Sticky Timeline Navigation

On desktop,

show a vertical sticky timeline.

Example

○ Love Story

○ Engagement

○ Haldi

○ Mehendi

○ Sangeet

○ Wedding

○ Reception

○ Family

○ Reception

The active section should highlight automatically while scrolling.

---

# Every Chapter

Each event contains

Large title

Date

Short paragraph

Photo gallery

Optional video

Quote

Animated transition

Layout should alternate.

Example

Text Left

Gallery Right

Then

Gallery Left

Text Right

---

# Gallery

Do NOT use a boring grid.

Use a responsive masonry gallery.

Images should have

Rounded corners

Soft shadows

Hover animation

Click to fullscreen

Keyboard navigation

Swipe on mobile

Lazy loading

Blur placeholders

Smooth transitions

---

# Lightbox

Fullscreen viewer.

Previous / Next

Zoom

Thumbnail strip

Image counter

Download button

Share button

ESC closes

Arrow keys navigate

---

# Wedding Highlights

A premium section.

Large featured photographs.

Magazine style layout.

Different image sizes.

Editorial spacing.

---

# Memory Quotes

Between sections,

insert beautiful quotes.

Examples

"The little moments become the biggest memories."

"Together is a beautiful place to be."

"Forever starts with today."

Fade them into view while scrolling.

---

# Statistics Section

Example

250+

Photos

8

Events

500+

Guests

2

Families

1

Beautiful Story

Animate numbers on scroll.

---

# Guest Wishes

Beautiful card layout.

Example

❤️

"We wish both of you endless happiness."

Cards should animate while appearing.

---

# Thank You Section

Large image

Simple message

"Thank you for celebrating this beautiful journey with us."

---

# Footer

Minimal.

Couple initials.

Wedding date.

Designed with love.

---

# Animations

Use tasteful animations only.

Examples

Fade In

Slide Up

Scale

Parallax

Image Reveal

Text Reveal

Smooth Scrolling

Avoid excessive motion.

Everything should feel calm and premium.

---

# Mobile Experience

Mobile-first.

Timeline becomes horizontal.

Images remain large.

No tiny thumbnails.

Touch-friendly interactions.

Perfect spacing.

Excellent performance.

---

# Performance

Use next/image.

Image optimization.

Lazy loading.

Code splitting.

Dynamic imports.

Avoid unnecessary JavaScript.

Lighthouse score should target 95+.

---

# Accessibility

Keyboard navigation.

ARIA labels.

Alt text.

Focus states.

Color contrast.

Reduced motion support.

Semantic HTML.

---

# Folder Structure

Organize everything cleanly.

Example

/app

/components

/ui

/gallery

/timeline

/lightbox

/sections

/hooks

/lib

/data

/public/images

/styles

Every feature should be modular.

---

# Data Model

Images should come from JSON or TypeScript objects instead of being hardcoded.

Each event should have

* title
* slug
* date
* description
* cover image
* gallery images
* optional videos
* quotes

The website should automatically render sections from this data.

---

# Future Extensibility

Design the architecture so new events can be added by updating only the data.

Examples

Anniversary

Baby Shower

Housewarming

Birthday

Travel Album

Graduation

without changing UI components.

---

# Overall Goal

Create a website that feels like a luxury digital wedding album.

The experience should be emotionally engaging, visually stunning, responsive, performant, and maintainable.

Focus on storytelling, premium visual design, smooth interactions, clean architecture, and reusable components.

The final result should look polished enough to be showcased in a professional frontend portfolio and should leave visitors with the feeling that they have experienced a beautifully crafted story rather than simply viewed a collection of photographs.
