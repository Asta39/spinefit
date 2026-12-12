# Copy, CTAs and booking

The website has one job: turn a visitor into a booked first visit, or a WhatsApp chat that becomes one. These rules shape every page around that job. They obey two Kenyan constraints: the Physiotherapy Council's code forbids exaggerated claims, and the Data Protection Act forbids using health data for marketing.

## Headlines

- The hero says the problem in the reader's words, where we are, and what happens next. Example: **"Back or neck pain? See a physiotherapist on Karen-Ngong Road."**
- The subhead carries the facts: "Your first visit is a full assessment and your first treatment, for KES 3,500. Pick an open time or message us on WhatsApp."
- An optional eyebrow above the headline names the category and place in `caption`: "PHYSIOTHERAPY · GNF MALL, KAREN".
- Every line must be something the reader can picture, prove true or false, and that a competitor couldn't use unchanged.
- Never use "Never [pain] again", "[Outcome] in [time]", "Stop [pain] for good", money-back guarantees or result guarantees. Guarantee the process only: "Reschedule free up to 2 hours before" (the policy is for the owner to confirm).
- Don't say "licensed", "certified" or "expert" until each physio's Physiotherapy Council registration is on the site to back it.

## Calls to action

| Where | Label | Style | Notes |
| --- | --- | --- | --- |
| Main booking action | Book an assessment | `Button` primary, large on phones | Microcopy under it: "KES 3,500 · see open times" |
| WhatsApp | Chat on WhatsApp | `Button` tinted | Opens WhatsApp with a neutral pre-filled message, no condition in it |
| Phone | Call the clinic | `Button` plain | The number is shown as text too: 0181 843 045 |
| Booking form submit | Confirm my booking | `Button` primary, large | |
| Condition page | Book an assessment for back pain | `Button` primary | Opens the booking flow with the visit type already chosen |

- Labels are a verb plus what the person gets. Never "Submit", "Learn more", "Get started" or "Click here".
- One primary button per screen. The first phone-width screen shows the promise, one proof point ("5.0 on Google from 14 reviews") and the primary button.
- Repeat the primary action at decision points: after "Your first visit", after prices and at the end of the page.
- On phones, the `BookingBar` sticks to the bottom once the hero's button has scrolled out of view. It holds the primary button and two icon buttons for WhatsApp and phone. It is never a pop-up or overlay.
- Header: at most six items, with "Book" as the rightmost, as a primary button.

## The booking flow

The flow takes four short steps and about 30 seconds. A `Steps` indicator shows the progress.

1. **Visit type.** Tappable `ChoiceCards`: Initial assessment (KES 3,500), Follow-up (KES 3,500), Dry cupping (KES 2,500), Compression therapy (from KES 1,500), Home visit (from KES 4,500). Coming from a condition page, the type is already selected. Chest physiotherapy shows "Needs a doctor's referral" and asks for it after the booking.
2. **Time.** `SlotPicker` with real open slots for the next 7 days. Only real availability. No "only 2 left" unless it's true and useful.
3. **Name.** One field, `autocomplete="name"`.
4. **Phone.** `type="tel"`, accepts 07…, 01… and +254. Help text says why: "We send your confirmation on WhatsApp."
5. **Optional: what brings you in.** One optional line. Help text: "A few words is enough, like 'lower back'. No medical history needed." This is never sent on WhatsApp.

Near the form, in `subhead`: "Your details are only used to arrange your visit." · "We reply within 15 minutes during opening hours." · "Prefer to chat? WhatsApp us."

**After submitting:** keep the button showing a spinner until the request is saved. Then show a confirmation screen with:
- date, time and visit type;
- a map link and "Second floor, unit F 208";
- what to wear and bring;
- how to reschedule.

The WhatsApp confirmation carries the name, date, time and place only.

**Errors** sit next to the field, keep what was typed, and say how to fix it: "Enter a Kenyan mobile number, like 0712 345 678."

## Page order

**Home**
1. Hero: eyebrow, headline, subhead, primary button, WhatsApp and call, "5.0 on Google (14)".
2. A practical strip: GNF Mall, second floor · today's hours · parking.
3. "What brings you in?": links to condition pages (back and neck pain, knee and sports injuries, after surgery, stroke and neurological care, children's development).
4. Your first visit, in four steps.
5. Prices, with the package table.
6. Your physiotherapists: names, qualifications, Council registration.
7. Google reviews, quoted with the names as Google shows them.
8. Map and hours.
9. Questions: referral, number of sessions, what to wear, insurance.
10. Final booking action.

**Condition page (for example, low back pain)**
1. A hero that matches the search: "Physiotherapy for low back pain in Karen".
2. Proof: rating and practical facts.
3. "Does this sound like you?": the problem in patients' words.
4. What the assessment checks.
5. Treatments that may be used, such as exercise, manual therapy and traction (included in the fee).
6. How many sessions: "Your physio will suggest a plan after the assessment." No promised number.
7. When to see a doctor first: red-flag symptoms.
8. Prices.
9. Questions.
10. "Book an assessment for back pain", with the visit type pre-selected.

Keep the site flat: `/conditions/low-back-pain`, `/services/home-visits`, `/book`.

## Prices

- Prices are HTML text, with `Offer` structured data, never images.
- List the single session first. Show the per-session cost for packages: 5 sessions KES 16,500 (KES 3,300 a session, KES 1,000 less than five single sessions); 10 sessions KES 30,000 (KES 3,000 a session).
- Say what's included ("Traction is included when your physio recommends it") and what's needed ("Chest physiotherapy needs a doctor's referral").
- No "Most popular" badge unless booking data shows it. Say packages are suggested after your assessment.
- Package expiry and refund terms are still to be confirmed with the owner. Don't publish packages until they are.

## Persuasion we use, and what we avoid

**We use:**
- **A tiny first step.** Tap a time, don't fill a form.
- **Visible progress.** The `Steps` indicator.
- **Social proof with its count.** "5.0 from 14 Google reviews", never the rating alone.
- **Real authority.** Names, qualifications and Council registration.
- **Clear defaults.** The visit type is pre-selected from the condition page.
- **A warm confirmation screen.**
- **Per-session prices** for packages.

**We avoid:**
- fake scarcity and countdowns;
- "Don't miss out" loss framing;
- exit pop-ups and discount pop-ups;
- guilt-trip "No thanks, I like pain" buttons;
- testimonials that name a condition or outcome without written consent;
- before-and-after claims;
- ad pixels or retargeting on condition and booking pages, because health interest is health data.
