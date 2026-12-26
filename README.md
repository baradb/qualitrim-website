# Qualitrim Carpentry — website

Marketing site for Qualitrim Carpentry Inc. (trim & finish carpentry, Toronto / GTA).
Built with **Next.js (App Router) + React + TypeScript + Tailwind CSS**.

## Run it

```bash
npm install
npm run dev      # local dev at http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## File layout

```
app/
  layout.tsx         Root layout (header, footer, metadata, fonts)
  page.tsx           Home
  projects/page.tsx  Project gallery
  services/page.tsx  Services
  quote/page.tsx     Request-a-quote form
  globals.css        All styling + design tokens (edit :root to retune)
components/
  Header.tsx         Nav + mobile menu (one place — no more per-page copies)
  Footer.tsx         Footer
  QuoteForm.tsx      Quote form with validation + states (client)
  ProjectGallery.tsx Filterable project grid (client)
  Placeholder.tsx    Placeholder photo plate
  MouldingProfile.tsx  Moulding-profile line art
  Reveal.tsx         Scroll-reveal wrapper (client)
lib/site.ts          Contact details, services, projects (edit here)
public/              logo.png, placeholder.svg, favicon.svg
```

## What to replace (the placeholders)

1. **Contact details** — `lib/site.ts` (`phone`, `email`, `instagram`, etc.).
   Changed in one place, used across every page.
2. **Quote form endpoint** — `lib/site.ts` → `quoteFormEndpoint`. Paste a URL
   from [Formspree](https://formspree.io) or [Netlify Forms](https://docs.netlify.com/forms/setup/).
   Until set, the form shows a demo confirmation (sends nothing) and a setup
   banner — both disappear once the endpoint is filled in.
3. **Projects** — `lib/site.ts` → `projects[]` (titles, categories, locations).
4. **Project photos** — replace `components/Placeholder.tsx` usages with a real
   image. Drop photos in `public/` and use `<img src="/your-photo.jpg" …>` or
   Next's `<Image>`.
5. **Services / copy** — `lib/site.ts` → `services[]`, and page copy in `app/`.

## Retuning the look

Colors and fonts are CSS variables at the top of `app/globals.css` (`:root`).
Visual decisions live in `DESIGN.md`; product facts in `PRODUCT.md`.

## Deploy

Vercel auto-detects Next.js — no configuration needed. Connect the GitHub repo
(`baradb/qualitrim-website`) and every push to `main` redeploys.
