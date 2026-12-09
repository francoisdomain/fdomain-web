# francoisdomain.com

Author website of François Domain, built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages (custom domain in `public/CNAME`) by `.github/workflows/deploy.yml` on every push to `main`.

## Editing content

| What | Where |
|---|---|
| Books (one file per book per language) | `src/content/books/en/*.md`, `src/content/books/fr/*.md` |
| Privacy policy | `src/content/legal/privacy.en.md`, `privacy.fr.md` |
| Interface text (home, about, contact, menus, footer) | `src/i18n/ui.ts` |
| Images | `public/img/` |
| Book landing pages for ads | `public/lp/*.html` (standalone HTML) |
| Cookie consent and tracking (GTM, GA4, Meta Pixel, Google Ads) | `public/consent/consent.js` |

A book file has its details in the front matter (title, tagline, cover, year, pages, ISBN, Amazon links, summary, optional reviews) and the prologue as the Markdown body. Paragraphs are separated by a blank line; `<hr class="scene-break" />` marks a blank-line scene break. Set `draft: true` to hide a book. The two language versions of a book share the file name, which is also its URL (`/books/close-enough/` and `/fr/books/close-enough/`).

English pages live at the root, French pages under `/fr/`. French-speaking visitors are sent to the French page on their first visit; the "Location" menu lets anyone switch (English UK shows UK Amazon links).

## Working locally

Requires Node 22.23+.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve dist/
```
