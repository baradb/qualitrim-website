# Qualitrim Carpentry — website

Marketing site for Qualitrim Carpentry Inc. (trim & finish carpentry, Toronto / GTA).
Plain static HTML, CSS, and JavaScript — **no build step, no dependencies.**

## Run it

Just open `index.html` in a browser. (Or, to test links cleanly, run any
static server, e.g. `python3 -m http.server` and visit the printed URL.)

## File layout

```
index.html        Home
projects.html     Project gallery (filterable)
services.html     Services
quote.html        Request-a-quote form
css/style.css     All styling (edit tokens at the top to retune colors/fonts)
js/main.js        Nav, scroll reveals, project filter, quote form
assets/           Favicon + placeholder image (drop real photos here)
```

## What to replace (the placeholders)

Everything marked `PLACEHOLDER` in the HTML is safe to edit.

1. **Contact details** — phone, email, Instagram. These appear in the footer
   of every page (`index/projects/services/quote.html`) and in the quote page's
   contact sidebar. Search for `(000) 000-0000` and `hello@qualitrim.example`
   and replace each. (The footer is copied into each page, so update all four —
   that's the trade-off of plain HTML.)
2. **Quote form endpoint** — open `js/main.js` and set `SITE.quoteFormEndpoint`
   to a form URL from [Formspree](https://formspree.io) or
   [Netlify Forms](https://docs.netlify.com/forms/setup/). Until it's set, the
   form shows a demo confirmation (sends nothing) and a setup banner on the
   quote page — both disappear once the endpoint is filled in.
3. **Project photos** — in `index.html` and `projects.html`, each project is a
   `<figure class="plate">`. Replace `<img src="assets/placeholder.svg" …>`
   with your real photo (`<img src="assets/my-photo.jpg" alt="…">`). Drop the
   image files in `assets/`.
4. **Add / remove projects** — in `projects.html`, copy an
   `<article class="project-card" data-category="…">` block, set its
   `data-category` to one of the filter buttons, and edit the text.
5. **Copy** — headings and body text are written directly in the HTML.

## Retuning the look

Colors and fonts are CSS variables at the top of `css/style.css` (`:root`).
Change them in one place and the whole site follows. Visual decisions are
documented in `DESIGN.md`; product facts in `PRODUCT.md`.

## Deploy

It's a plain static site, so any host works with zero config:

- **Vercel** — import the repo; no framework/build settings needed (it just
  serves the files). Every push to `main` redeploys.
- Netlify, Cloudflare Pages, GitHub Pages — all work the same way.
