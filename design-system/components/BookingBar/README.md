# BookingBar

The sticky bottom bar on phones: a large "Book an assessment" button plus WhatsApp and call icon buttons.

- Show it only after the hero's booking button has scrolled out of view; hide it on the booking page itself.
- It pads itself with `env(safe-area-inset-bottom)` and uses `shadow-sheet`.
- `detail` sits under the button: "KES 3,500 · see open times".
- It is never a pop-up or overlay and never covers the form.
