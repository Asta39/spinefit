# TextField

A labelled single-line input with help text or an inline error below it.

- The label always sits above the field. `placeholder` is an example, never the label.
- Set `type`, `inputMode` and `autoComplete`. Phone: `type="tel"`, `autoComplete="tel"`, `prefix="+254"`.
- `help` explains why we ask ("We send your confirmation on WhatsApp"). `error` replaces it: one sentence on what happened, one on how to fix it.
- `optional` adds "(optional)" after the label. Required fields carry no asterisk; ask only what you need.
- Validate when the person leaves the field, keep what they typed, and move focus to the first error on submit.
- Input text is 16px so phones don't zoom in.
