// Talks to Spinefit Desk's booking API, where the diary lives. The address
// comes from NEXT_PUBLIC_BOOKING_API. Without it (the GitHub Pages preview,
// for one) the booking form falls back to a WhatsApp request.
export const bookingApi = (process.env.NEXT_PUBLIC_BOOKING_API ?? "").replace(/\/+$/, "");

// Visits with a place in the diary. Home visits stay a WhatsApp request and
// chest physiotherapy needs a referral, so neither is booked here.
export const liveVisits = ["assessment", "follow-up", "cupping"];

export type Slot = { startsAt: number; endsAt: number; free: boolean };
export type DaySlots = { day: string; slots: Slot[] };
export type Booked = { requestKey: string; visitId: string; startsAt: number; endsAt: number };
export type Reply =
  | { ok: true; booking: { visitId: string; startsAt: number; endsAt: number; status: "booked" | "cancelled" } }
  | { ok: false; code: "taken"; available: DaySlots[] }
  | { ok: false; code: string };

async function call(path: string, body?: unknown): Promise<unknown> {
  const res = await fetch(`${bookingApi}${path}`, body === undefined ? { cache: "no-store" } : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return res.json();
}

export async function getAvailability(visitId: string): Promise<DaySlots[]> {
  const r = (await call(`/availability?visit=${encodeURIComponent(visitId)}`)) as { ok: boolean; days?: DaySlots[] };
  if (!r.ok || !r.days) throw new Error("availability");
  return r.days;
}
export const postBooking = (b: { visitId: string; startsAt: number; requestKey: string; name: string; phone: string; reason: string }) => call("/bookings", b) as Promise<Reply>;
export const postCancel = (requestKey: string) => call("/bookings/cancel", { requestKey }) as Promise<Reply>;
export const postReschedule = (requestKey: string, startsAt: number) => call("/bookings/reschedule", { requestKey, startsAt }) as Promise<Reply>;

const time = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Nairobi", hour: "numeric", minute: "2-digit", hour12: false });
const date = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Nairobi", weekday: "long", day: "numeric", month: "long" });
export const clock = (ms: number) => time.format(ms);
export const longDay = (ms: number) => date.format(ms);

// The patient's own booking, kept in this browser so they can come back and
// change or cancel it. Only the time and a private key are kept: no name,
// no phone number.
const KEY = "spinefit-booking";
const listeners = new Set<() => void>();
let cache: { raw: string | null; value: Booked | null } = { raw: null, value: null };

export const bookedStore = {
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => void listeners.delete(fn);
  },
  get(): Booked | null {
    let raw: string | null = null;
    try {
      raw = window.localStorage.getItem(KEY);
    } catch {}
    if (raw !== cache.raw) {
      let value: Booked | null = null;
      try {
        value = raw ? (JSON.parse(raw) as Booked) : null;
      } catch {}
      cache = { raw, value };
    }
    // A visit that has finished is no longer shown.
    return cache.value && cache.value.endsAt > Date.now() ? cache.value : null;
  },
  set(b: Booked | null) {
    try {
      if (b) window.localStorage.setItem(KEY, JSON.stringify(b));
      else window.localStorage.removeItem(KEY);
    } catch {}
    listeners.forEach((fn) => fn());
  },
};
