# Qualitrim Carpentry — website

Marketing site for Qualitrim Carpentry Inc. (trim & finish carpentry, Toronto / GTA).
Built with [Astro](https://astro.build) + Tailwind CSS. Static output, cheap to host.

## Run it

```bash
npm install
npm run dev        # local dev at http://localhost:4321
npm run build      # static build into ./dist
npm run preview    # preview the built site
```

## What to replace (the placeholders)

Everything marked PLACEHOLDER is safe to edit without touching layout.

1. **Contact details & socials** — `src/data/site.ts` (`phone`, `email`,
   `serviceArea`, `instagram`).
2. **Quote form endpoint** — `src/data/site.ts` → `quoteFormEndpoint`.
   Paste a form URL from [Formspree](https://formspree.io) or use
   [Netlify Forms](https://docs.netlify.com/forms/setup/). Until this is set,
   the form shows a demo confirmation and sends nothing. A "setup note"
   banner appears on the quote page until you add it — it disappears
   automatically once the endpoint is filled in.
3. **Services** — `src/data/site.ts` → `services[]` (titles and copy).
4. **Projects** — `src/data/site.ts` → `projects[]`. Replace titles,
   locations, and summaries. To use real photos, swap the `<Placeholder />`
   components in `src/pages/projects.astro` and `index.astro` for
   `<img src="..." alt="..." />` (drop images in `public/`).
5. **Homepage copy** — `src/pages/index.astro` (intro, stats, process).

## Design

Visual direction and color/type decisions live in `DESIGN.md`.
Product facts live in `PRODUCT.md`.

## Deploy

The `dist/` folder is a static site. Drag it into Netlify, or connect this
repo to Netlify / Vercel / Cloudflare Pages / GitHub Pages — all free tiers
work. Netlify Forms needs no endpoint (see its docs for the small markup
change).
