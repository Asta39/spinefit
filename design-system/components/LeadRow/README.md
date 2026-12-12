# LeadRow

A row in Desk's lead queue: who, where they came from, what they want, its status and when it's due.

- `status`: `overdue`, `due`, `new`, `booked`, `waiting`. Overdue rows sort first.
- `due` is relative while it's urgent ("22 min ago") and absolute once booked ("Mon 10:00").
- Never show a clinical reason in the row: the list may be visible at reception.
- The row opens the lead as a sheet; Enter and Space work as well as a tap.
