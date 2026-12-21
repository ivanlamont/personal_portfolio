# Ivan J. Lamont: personal site

An editorial profile of Ivan J. Lamont, independent CTO, technical leader and advisor. React 19, TypeScript, React Router and Vite,
with every route prerendered to static HTML at build time.

## Requirements

- Node.js 22.12+ (or 24+), npm

```sh
npm ci
npm start        # dev server on http://localhost:5172
npm test         # Vitest + Testing Library
npm run build    # type-check, client build, SSR build, prerender into dist/
npm run preview  # serve dist/ locally
```

`npm run build` writes a fully static site to `dist/`: one HTML file per page (both `work/index.html` and
`work.html`, so clean URLs work on any host), a `404.html`, redirect pages for the old site's URLs, and hashed
assets. The production origin defaults to https://ivan.maltino.net (override with `SITE_URL`) to emit absolute canonical/Open Graph URLs plus
`sitemap.xml` and `robots.txt`.

## Contact form

The browser never holds AWS or email credentials. Set `VITE_CONTACT_ENDPOINT` (see `.env.example`) to a
server-side function that accepts JSON `{ firstName, email, organisation, type, comment }` and sends the email.
Without it, the form explains itself and offers the email address instead. A honeypot field drops simple bots.

## Content and data

- `src/content/facts.ts`: every figure on the site, with its source. Change numbers here, not in pages.
- `src/content/contributions.json`: GitHub contribution calendar snapshot (fetched 2026-12-20). Refresh with
  `gh api graphql` (`contributionsCollection { contributionCalendar { ... } }`).
- `src/test/content.test.ts`: a guard that fails the build if forbidden claims appear (see the file).

## Images and tooling

- `python scripts/images.py` regenerates the responsive WebP images and `src/content/images.gen.ts` from
  originals in `src/assets/source/` (git-ignored). Pillow strips EXIF/GPS data.
- `node scripts/screenshots.mjs <url> <outDir> [paths...] --widths=1440,390` takes full-page screenshots through
  headless Chrome's DevTools protocol and reports any console errors (handy for catching hydration bugs).
- `scripts/og.html` is the source of `public/og.jpg` (render it with headless Chrome at 1200x630).

See `docs/DESIGN-NOTES.md` for the concept, and `docs/screenshots/` for desktop, tablet and phone captures.
