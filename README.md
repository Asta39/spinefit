# Spinefit website

The public website for Spinefit physiotherapy (GNF Mall, Karen). Next.js 16, TypeScript, plain CSS.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes the production build. Every page is static.

## Where things live

- `lib/site.ts`: every clinic fact (phone, address, hours, prices, conditions, FAQs). Change facts here only.
- `app/`: one folder per page. `app/book/BookingForm.tsx` is the booking form.
- `components/`: header, footer, buttons, price table, FAQ, and `Loop` (the looping illustrations).
- `app/styles/tokens.css` is generated from `design-system/tokens.json`; component styles come from `design-system/components/bundle.css`. `site.css` is this site's own layout.
- `public/illustrations/`: the illustration loops and their still posters.

## Before launch

- The site tells search engines to stay away until it is built with `SITE_LIVE=1`.
- See `../docs/website-launch-checklist.md` for the facts the owner still has to confirm.

## Preview on GitHub Pages

Every push to `main` publishes a preview:

- Website: https://asta39.github.io/spinefit/
- Design system: https://asta39.github.io/spinefit/system/

`npm run build:pages` makes the same static copy locally in `out/`. The preview is hidden from search engines. The `design-system/` folder is the design system's source: brand book, tokens, components and illustrations. `scripts/build-system.mjs` builds its page from that source on every deploy, so editing the source and pushing updates the page.

## Design system

The site takes its tokens, component styles, font and illustrations straight from `design-system/`. `npm run sync` (run automatically before `dev` and `build`) writes `app/styles/tokens.css` and `public/illustrations/` from it; both are generated and not committed.
