# SlotPicker

Pick a day, then one open time; the booking flow's second step.

- `days`: `[{id, weekday, date, slots:[{time, available}]}]`, for the next seven opening days, from real availability.
- Taken times stay visible, dashed and struck through, so the rhythm of the day reads at a glance. Never fake scarcity.
- A day with no open time says so and points to WhatsApp.
- Value is `"<day id> <time>"`. Each slot is 44px tall.
