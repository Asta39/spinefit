Spinefit is a physiotherapy clinic at GNF Mall, Karen-Ngong Road, Nairobi. This system serves two products: the public website, whose job is to turn a person in pain into a booked first visit, and Spinefit Desk, the staff tool for leads, bookings and clock-in. Both follow Apple's habits: one clear thing per screen, type doing the work, one tint for actions, motion that explains. The website is bright, Apple-white and alive with a few looping line illustrations. Desk is dense, quiet and fast.

## Principles

1. **One job per screen.** Every website screen has one primary action, and it is almost always "Book an assessment". Every Desk screen answers "what needs me now?".
2. **Facts over adjectives.** Prices, times, place and what happens next. Never a claim the clinic cannot prove.
3. **Calm for people in pain.** No pop-ups, no countdowns, no autoplay video or sound. Motion is slow and looping only in illustrations, and it stops under reduced motion.
4. **Works on a cheap Android phone on mobile data.** One variable font file (45 KB) and illustrations drawn in SVG, a few KB each. Glass always has a solid fallback.
5. **Status is never colour alone.** Every state carries a word or an icon too.

## Voice and copy

- Write in the patient's words: "back pain that won't settle", not "lumbar dysfunction". Use the clinical term once, in brackets, if people search for it.
- Second person, sentence case, short sentences. "You", never "our valued patients". The clinic is "we".
- Every line must be checkable. Write "KES 3,500 for your assessment and first session", never "affordable care".
- Use "may help", as the Physiotherapy Council's code requires. Never promise outcomes, timeframes or a number of sessions.
- No exclamation marks, no emoji, no em dashes in headlines. Avoid: seamless, holistic journey, world-class, cutting-edge, "say goodbye to".
- Keep conditions qualified as the facts are: "Sunday 9:00 to 15:00, by booking only".
- Errors give one sentence on what happened and one on how to fix it: "That number looks short. Enter a Kenyan mobile number, like 0712 345 678."

The full copy, call-to-action and booking-flow rules are in the **Copy, CTAs and booking** section.

## Colour

- **Apple white.** The page is `surface`, pure white (#ffffff), as on apple.com. Alternate sections with `surface-sunken` bands (#f5f5f7) to pace a long page; cards, sheets and form panels are `surface-raised`. Desk's grouped lists sit on `surface-sunken`.
- Running text is `ink`. Supporting text is `ink-secondary`. `ink-tertiary` is only for placeholders and the quietest metadata, on `surface` or `surface-raised`.
- Headlines use `ink-heading`: navy in light, warm white in dark.
- **One tint.** `action` fills primary buttons, selected slots and active tabs, and nothing else. Text on it is `on-action`. Secondary buttons use `action-tint` with `on-action-tint`.
- `navy` and `navy-deep` are the brand: logo ground, footer band, illustration ink. `clinical` is an illustration highlight only. It is 3.1:1 on `surface`, so it is never text.
- Links in running text are `link`, always underlined.
- Status: `success`, `warning` and `critical`, each with a `-tint` background for badges and banners. Always pair them with a word ("Overdue", "Confirmed") or an icon.
- Dividers are `line`. Anything that marks the edge of a control (text field, unselected slot, checkbox) is `line-control`, which holds 3:1.
- Every text token is 4.5:1 or better on the surfaces its usage note names, in both themes.
- Dark mode follows the system setting. There is no in-app switch. In dark, `action` lightens, so text on it turns dark through `on-action`.
- WhatsApp buttons use the system's own button styles, not WhatsApp green. One tint per screen.

## Typography

- **One family: Outfit**, a geometric sans-serif with no serifs, used for the website and Desk alike. It ships as one variable file (`fonts/Outfit-Variable.woff2`, weights 100 to 900, about 45 KB) under the SIL Open Font License 1.1, so it can be self-hosted and bundled. The device's system font is the fallback while it loads (`font-display: swap`).
- Weights in use: 400 for text, 500 for card headlines, 600 for headlines, labels and buttons. Never below 400: thin weights break up on low-end screens.
- Website hero: `display-hero` from 768px up, `display-1` on phones. Section headlines are `display-2`; card headlines are `display-3`.
- Running text is `body` at 17px with 26px leading. Never set running text below 16px on a phone.
- Labels and button text are `callout` at 600. Help text is `subhead`. `footnote` is the smallest size for anything people must read. `caption` is only for uppercase badge and eyebrow labels.
- Tracking tightens as size grows: -0.025em at hero size, 0 at body size. Outfit's round, open letters need the tighter tracking at large sizes to hold together as words.
- Keep running text within `content-max`, about 70 characters a line.
- Set prices, times and counts with `font-variant-numeric: tabular-nums` so columns line up.
- Size type in rem so it follows the reader's text-size setting.
- Preload the font file on every page: `<link rel="preload" href="/fonts/Outfit-Variable.woff2" as="font" type="font/woff2" crossorigin>`.

## Space, size and layout

- Spacing steps are the `space-*` tokens on a 4px base. Don't invent in-between values.
- Page margins: `space-4` on phones, `space-6` on tablets, `space-10` on desktop. The content area is at most `page-max` wide.
- Section spacing: `space-12` on phones, `space-16` on tablets, `space-24` on desktop.
- **Targets.** Everything tappable has a hit area of at least `target-min` (44 × 44px), including icon buttons and links in lists. Keep at least `space-2` between neighbouring targets.
- **Button heights.** Small is `control-sm`, for Desk toolbars on tablet and desktop only, padded to a 44px hit area. Regular is `control-md`, the default everywhere. Large is `control-lg`, for the main booking action on phones and in the sticky booking bar.
- Text fields, slot cards and segmented controls are `control-md` tall.
- Desk list rows are at least `row-height` tall.
- On phones the primary action may span the content width. On wider screens buttons size to their label.
- Respect safe areas: pad the sticky booking bar with `env(safe-area-inset-bottom)`.

## Shape and depth

- Radii: `radius-sm` for badges, `radius-md` for fields and slots, `radius-lg` for cards, `radius-xl` for sheets, `radius-tile` for the website's two cards. **Every button is a pill** (`radius-pill`), as are segmented controls, chips and glass capsules.
- **Few cards.** On the website, content sits straight on the white page, separated by space and hairlines. Only two things are cards: the dark price panel (solid `navy`, one per page at most) and the booking summary (a soft light from above, a white top edge and `shadow-tile`). Don't box sections, illustrations or lists. In Desk, cards stay flat with a `line` border.
- Shadows: `shadow-gloss` on primary buttons, `shadow-tile` on the booking summary card, `shadow-sheet` for bottom sheets, `shadow-pop` for menus and toasts.
- **Gloss, the way apple.com does it.** The website header is a floating pill of liquid glass (the open-source `liquid-glass-react`, MIT), and the phone menu is a full screen of frosted glass: `backdrop-filter: saturate(1.8) blur(28px)`. Buttons carry a lit top edge (`--gloss-fill` and `shadow-gloss`). Gradients are only ever light: top-lit fills and the sheen on one large number. No coloured gradient washes, no glow, no glass in Desk.

## Controls and states

- **Button hierarchy.** Use `primary` (filled `action`) once per screen, for the most likely action. `tinted` (`action-tint`) is for secondary actions such as "Chat on WhatsApp". `plain` (text only, `link` colour) is for tertiary actions. `destructive` (`critical` fill) only appears inside a confirmation, never as the default.
- Every button has a pressed state: scale to 0.97 over 120ms with `ease-out`, and `action-pressed` on primary fills. Hover styles apply only under `@media (hover: hover) and (pointer: fine)`, so they don't stick on phones or the reception tablet.
- Keyboard focus is a 2px solid `focus` ring with a 2px gap in the surface colour, using `:focus-visible`. Never remove it.
- Disabled controls drop to 40% opacity and say why nearby. Prefer leaving a button enabled and explaining what is missing when it is tapped.
- Actions that take time show a spinner inside the button and keep its width. Disable the button while the action runs.
- **Text fields.** The label always sits above the field. Placeholders give an example only. Help text sits below in `subhead`. Use the right `type`, `inputmode` and `autocomplete`: phone fields are `type="tel"` with `autocomplete="tel"`.
- **Validation.** Validate a field when the person leaves it, not on every keystroke and not only on submit. The error replaces the help text, starts with an icon, keeps what they typed, and the first error takes focus on submit.
- Offer choices over typing: visit type and time are tappable cards, not dropdowns.
- Prefer undo over "Are you sure?". Confirm only what cannot be undone, such as deleting a patient record, and name the thing being deleted.

## Motion

- Easing: `ease-out` is `cubic-bezier(0.23, 1, 0.32, 1)` for things entering or reacting. `ease-in-out` is `cubic-bezier(0.77, 0, 0.175, 1)` for things moving on screen. Sheets use `cubic-bezier(0.32, 0.72, 0, 1)`. Never `ease-in`.
- Durations: press 120ms; tooltip 150ms; menu 200ms; sheet 300ms in and 240ms out. Nothing in the interface takes longer than 300ms except a sheet.
- Animate only `transform` and `opacity`. Never `transition: all`.
- Enter from `scale(0.96)` and `opacity: 0`, never from `scale(0)`. Menus grow from their trigger; dialogs stay centred.
- A drag-to-dismiss sheet follows the finger and settles with a spring (no bounce). Everything else uses CSS transitions.
- Don't animate what staff do a hundred times a day in Desk: switching tabs, opening a row, typing.
- Illustrations loop slowly: 8 seconds a cycle, flowing, at most two in view at a time. Under `prefers-reduced-motion`, show the still poster instead of playing the loop.
- Under `prefers-reduced-motion: reduce`, replace slides and scales with a 200ms fade. Under `prefers-contrast: more`, swap `line` for `line-control`.

## Illustration and imagery

- The website works without photography. The current site's stock-style photos are not used.
- **Style: ink line and stipple.** Loose hand-drawn outlines in `navy`, dotted stipple shading on clothes and furniture, solid navy for hair, shoes and plants, white bodies, a squiggle and a few spark ticks for life. No other colour. People have simple friendly faces and big, soft bodies.
- **They move, and the movement flows.** Each drawing loops one true movement (a side stretch, kneading hands, a knee bending, a neck roll, a knee lifting on crutches, a supported step, a toddler finding their feet) over 8 seconds, slow and continuous like a yoga flow, ending on the frame it starts on. Loops are short muted videos (H.264, 720px, about 250 to 600 KB) with a still poster, placed with the `illv` class from `illustrations/illustrations.css`, which knocks out the white so they sit on any light tile. Never on a dark tile, and never inside a transformed wrapper.
- **How they are made.** The seven so far (`stretch`, `table`, `knee`, `desk`, `surgery`, `stroke`, `child`) are generated in Higgsfield: the still with Nano Banana Pro, using `stretch.png` as the style reference, then the loop with Kling 3.0 using the still as both first and last frame. The master stills are the `.png` files in `illustrations/`. The earlier coded SVG versions are kept in `illustrations/coded/`.
- Each illustration answers a question: the body map on the booking page, what traction does, the walk from the GNF Mall entrance to F 208. Use one per page section at most. Never use one as wallpaper.
- Illustrated characters may be AI-generated, in the house style above and checked by a person before use. No AI-generated photographs of people, no stock smiles, no anatomy that looks like a medical textbook.
- If the owner agrees to a shoot of the real rooms and team, with signed consent, real photos may replace drawings in "Your physio" and "The clinic". Show hands, equipment and space, not posed smiles.
- No patient photos, ever, without written consent on file.

## Iconography

- Icons are 24px-grid line icons at a 1.5px stroke, matching the text weight beside them. Use `icon-md` in buttons and rows and `icon-sm` in badges and small buttons.
- Icons take the colour of the text next to them.
- An icon never stands alone for an action unless it is a known one (phone, close, back), and it always has an accessible label.
- WhatsApp is shown with a plain chat-bubble icon and the word "WhatsApp", not the WhatsApp logo.

## Logo

- The logo is in navy and is not yet part of this system. Until the owner provides the original file, set the name "Spinefit" in Outfit 600 in `ink-heading`. Never redraw the mark.

## Desk (the staff tool)

- Desk uses Outfit too, at the text sizes only: `title` and below.
- The home screen is the queue: overdue leads first, then today's arrivals, then unfinished notes.
- Rows show status with a `Badge` and a word. Overdue is `critical`, due soon is `warning`, done is `success`.
- On tablet and desktop: a sidebar of at most five sections. On phones: a tab bar of the same five.
- Quick actions (book, log payment, clock in) open as sheets. They are never new pages.
