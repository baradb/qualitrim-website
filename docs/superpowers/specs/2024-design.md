# Qualitrim Carpentry Website — Design Doc

## Intent and why
A standalone marketing website for Qualitrim Carpentry Inc., a trim & finish
carpentry business serving Toronto/GTA (custom carpentry, wall paneling,
wainscoting, door and window trim). The site exists to turn visitors into
quote requests: the quality of past work builds trust, and every page points
toward a "Get a Quote" action. This is a Persuade surface — design is doing
the selling.

## Goals
- Make a first-time visitor trust the craftsmanship within one viewport.
- Get visitors to request a quote (primary conversion).
- Show past projects in a browsable gallery.
- Be trivially cheap to host and easy for a non-technical owner to update.

## Non-goals
- No booking system, payments, accounts, or CMS.
- No blog (can be added later).
- No real content yet: placeholders throughout, clearly marked for swap.

## Anti-goals
- Generic "AI template" look. The site must feel like a real craftsman's brand.
- A homepage that buries the work or the quote button.

## Constraints
- Owner provides real photos, copy, and contact info later.
- Instagram content cannot be scraped; gallery uses placeholders.
- Static site, free/cheap hosting (GitHub Pages / Netlify / Vercel).

## Approaches considered
1. **Astro + Tailwind (chosen).** Static output, fast, free hosting, component
   reuse, easy for owner to edit text/images. Best fit for a content-light
   marketing site that must stay cheap and maintainable.
2. Plain HTML/CSS. Simplest to host but no componentization; gallery and shared
   layout get copy-pasted and painful to maintain.
3. Next.js. More power than needed; pulls toward a server and more complexity
   for zero benefit on a static brochure site.

Chosen: Astro + Tailwind.

## How it gets built
- **Astro + Tailwind CSS**, static build.
- Pages: Home, Projects, Services, Quote/Contact.
- Shared Header (with persistent Get-a-Quote CTA) and Footer.
- Projects defined as data (array/JSON) so the owner adds entries without
  touching layout; placeholder images via local SVG placeholders.
- Quote form posts to a form service (Formspree/Netlify Forms) — wired with a
  placeholder endpoint the owner swaps in.
- Design world chosen via impeccable new-work: warm, craftsman, photography-first.
- Placeholders marked with an obvious convention so the owner finds them.

## Left to the builder
- Exact visual world (type, palette, motion) — decided via impeccable.
- Responsive breakpoints and component internals, following stack idioms.
