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
- `app/styles/tokens.css` and `components.css`: generated from the Spinefit design system in `../spinefit-design-system`. `site.css` is this site's own layout.
- `public/illustrations/`: the illustration loops and their still posters.

## Before launch

- The site tells search engines to stay away until it is built with `SITE_LIVE=1`.
- See `../docs/website-launch-checklist.md` for the facts the owner still has to confirm.
