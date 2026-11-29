# Sekerera Wall Art

Custom wall art site, rebuilt as an Astro project.

## Development

Run these commands:

    bun install
    bun run dev

Then open http://localhost:4321.

## Build

    bun run build
    bun run preview

## Structure

- src/pages/index.astro - the page
- src/components/* - one component per section
- src/data/site.ts - all site copy and image references
- src/styles/global.css - design tokens and styles
- public/images/*.svg - placeholder art (swap for real images)

## Swap the placeholders

Replace public/images/art-*.svg with your own images. Keep the same filenames,
or update src/data/site.ts and src/components/Mother.astro (the second
mother-section image is inline) to point at new paths.

## Update the email

Search for hello@sekerera.com in:

- src/data/site.ts
- src/components/Order.astro

## What's better than the original

- Componentized, one file per section
- Content is data, not markup
- Accessible mobile menu
- Working order form via mailto
- Reveal-on-scroll with reduced-motion support
- Skip link plus focus rings
- Smarter image loading
- OG / Twitter meta tags
- Fully typed data
- Self-contained SVG placeholders