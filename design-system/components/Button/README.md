# Button

Buttons start an action; the label says the action as a verb plus what the person gets ("Book an assessment", never "Submit").

- `variant`: `primary` (filled `action`) once per screen, for the most likely action. `tinted` for secondary actions like "Chat on WhatsApp". `plain` for tertiary ones like "Call the clinic". `destructive` only inside a confirmation, never as the default.
- `size`: `lg` (52px, `control-lg`) for the main booking action on phones and in `BookingBar`; `md` (44px) everywhere else; `sm` (36px) only in Desk toolbars on tablet and desktop. Its hit area is still 44px.
- `icon`: `chat`, `phone`, `check`, `clock`, `alert`. Icon-only buttons need `label`, which becomes the accessible name.
- `loading`: shows a spinner in place of the label, keeps the width and disables the button.
- `href`: renders a link styled as a button (for `wa.me` and `tel:` links).
- `fullWidth`: phones only. On wider screens a button sizes to its label.
- Pressed state scales to 0.97 in 120ms; hover only applies on devices with a fine pointer.
