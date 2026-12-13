"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Loop } from "@/components/Loop";
import { bookedStore, bookingApi, clock, getAvailability, liveVisits, longDay, postBooking, postCancel, postReschedule, type DaySlots, type Reply } from "@/lib/booking";
import { conditions, site, visits, whatsappUrl, type Loop as LoopName } from "@/lib/site";

const bookable = visits.filter((v) => v.bookable);
const loopFor: Record<string, LoopName> = { assessment: "stretch", "follow-up": "table", cupping: "cupping", home: "knee" };

// Today's date in Nairobi, read on the client only so the server-rendered
// page never shows a stale day.
const noop = () => () => {};
const nairobiToday = () => new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Nairobi" });
const nairobiHour = () => Number(new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Nairobi", hour: "2-digit", hour12: false }).slice(0, 2));
const phoneOk = (p: string) => /^(254|0)?[17]\d{8}$/.test(p.replace(/\D/g, ""));

function nextDays(today: string) {
  const start = new Date(`${today}T12:00:00Z`);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start.getTime() + i * 86400000);
    return {
      id: d.toISOString().slice(0, 10),
      open: site.open[d.getUTCDay()],
      isToday: i === 0,
      weekday: i === 0 ? "Today" : d.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" }),
      date: d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }),
      long: d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }),
    };
  });
}

type Notice = { tone: "warn" | "bad" | "good"; text: string };
const problems: Record<string, string> = {
  bad_details: "Check your name and phone number, then try again.",
  bad_time: "That time is not one we offer. Choose another.",
  too_soon: "That time is too close to now. Choose a later one.",
  too_far: "That day is too far ahead. Choose one from the list.",
  not_found: "We could not find that booking. Message us on WhatsApp and we will sort it out.",
  cancelled: "That booking was cancelled. Choose a time to book again.",
};

export function BookingForm() {
  const reasonSlug = useSearchParams().get("for");
  const reason = conditions.find((c) => c.slug === reasonSlug);
  const today = useSyncExternalStore(noop, nairobiToday, () => null);
  const days = useMemo(() => (today ? nextDays(today) : []), [today]);
  const hourNow = useSyncExternalStore(noop, nairobiHour, () => 0);
  const booked = useSyncExternalStore(bookedStore.subscribe, bookedStore.get, () => null);

  const [visitId, setVisitId] = useState("assessment");
  const [dayId, setDayId] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState(reason ? reason.nav : "");

  // The live diary, when this site is connected to one.
  const [diary, setDiary] = useState<{ visitId: string; days: DaySlots[] } | null>(null);
  const [down, setDown] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [moving, setMoving] = useState(false);
  const [sending, setSending] = useState(false);
  const [tried, setTried] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  // One key for each booking attempt, so sending it twice books once.
  const attempt = useRef<string | null>(null);

  const activeVisit = moving && booked ? booked.visitId : visitId;
  const visit = bookable.find((v) => v.id === activeVisit) ?? bookable[0];
  const live = !!bookingApi && !down && liveVisits.includes(visit.id);

  useEffect(() => {
    if (!live) return;
    let stale = false;
    getAvailability(visit.id)
      .then((d) => !stale && setDiary({ visitId: visit.id, days: d }))
      .catch(() => !stale && setDown(true));
    return () => {
      stale = true;
    };
  }, [live, visit.id, refresh]);

  const day = days.find((d) => d.id === dayId);
  const liveDays = live && diary?.visitId === visit.id ? diary.days : null;
  const loading = live && !liveDays;
  // Live: the diary's real start times. Otherwise one start time on each
  // hour the clinic is open, as a request.
  const slots: { label: string; gone: boolean; startsAt?: number }[] = !day
    ? []
    : live
      ? (liveDays?.find((d) => d.day === day.id)?.slots ?? []).map((s) => ({ label: clock(s.startsAt), gone: !s.free, startsAt: s.startsAt }))
      : Array.from({ length: day.open[1] - day.open[0] }, (_, i) => ({ label: `${day.open[0] + i}:00`, gone: day.isToday && day.open[0] + i <= hourNow }));
  const picked = slots.find((s) => s.label === time && !s.gone);
  const freeOn = (id: string) => liveDays?.find((d) => d.day === id)?.slots.filter((s) => s.free).length;
  const when = day ? `${day.long}${time ? `, ${time}` : ""}` : null;

  const message = [
    "Hello Spinefit, I'd like to book a visit.",
    `Visit: ${visit.name} (${visit.price})`,
    when ? `Requested time: ${when}` : "Requested time: the next time you have",
    name.trim() && `Name: ${name.trim()}`,
    note.trim() && `About: ${note.trim()}`,
  ].filter(Boolean).join("\n");

  const nameMissing = tried && !name.trim();
  const phoneBad = tried && !phoneOk(phone);

  // What to do with any answer from the diary.
  function settle(r: Reply, requestKey: string, done: string) {
    if (r.ok) {
      bookedStore.set(r.booking.status === "booked" ? { requestKey, visitId: r.booking.visitId, startsAt: r.booking.startsAt, endsAt: r.booking.endsAt } : null);
      attempt.current = null;
      setMoving(false);
      setDayId(null);
      setTime(null);
      setNotice({ tone: "good", text: done });
      setRefresh((n) => n + 1);
    } else if (r.code === "taken" && "available" in r) {
      // Someone took it first: show the diary as it stands now.
      setDiary({ visitId: visit.id, days: r.available });
      setTime(null);
      const left = r.available.find((d) => d.day === dayId)?.slots.filter((s) => s.free).length ?? 0;
      setNotice({ tone: "warn", text: left ? `Sorry, ${time} has just been taken. These are the times still free${day ? ` on ${day.long}` : ""}.` : `Sorry, ${time} has just been taken, and that day is now full. Choose another day.` });
    } else {
      setNotice({ tone: "bad", text: problems[r.code] ?? "That did not go through. Try again, or message us on WhatsApp." });
      if (r.code === "cancelled" || r.code === "not_found") {
        bookedStore.set(null);
        attempt.current = null;
        setMoving(false);
      }
    }
  }

  async function send(run: () => Promise<Reply>, requestKey: string, done: string) {
    setSending(true);
    setNotice(null);
    try {
      settle(await run(), requestKey, done);
    } catch {
      // Nothing is lost: pressing again sends the same request, not a second one.
      setNotice({ tone: "bad", text: "We could not reach the diary. Check your connection and press the button again." });
    }
    setSending(false);
  }

  function confirm() {
    setTried(true);
    if (!picked?.startsAt) return setNotice({ tone: "bad", text: "Choose a day and a time first." });
    const startsAt = picked.startsAt;
    if (moving && booked) return send(() => postReschedule(booked.requestKey, startsAt), booked.requestKey, "Your visit has been moved.");
    if (!name.trim() || !phoneOk(phone)) return setNotice({ tone: "bad", text: "Add your name and a phone number we can reach you on." });
    const requestKey = (attempt.current ??= crypto.randomUUID());
    send(() => postBooking({ visitId: visit.id, startsAt, requestKey, name: name.trim(), phone, reason: note.trim() }), requestKey, "You are booked.");
  }

  const showBooked = booked && !moving;
  const bookedVisit = booked && visits.find((v) => v.id === booked.visitId);

  return (
    <section className="wrap book">
      {showBooked ? (
        <div className="book-done" aria-live="polite">
          <p className="book-done-tag">{notice?.tone === "good" ? notice.text : "Your booking"}</p>
          <h2 className="h-2">{longDay(booked.startsAt)}, {clock(booked.startsAt)} to {clock(booked.endsAt)}.</h2>
          <p className="lead">{bookedVisit?.name} at {site.name}, {site.address.line1}. {bookedVisit?.price}.</p>
          {notice && notice.tone !== "good" && <p className={`book-note is-${notice.tone}`} role="alert">{notice.text}</p>}
          <div className="book-done-actions">
            <button type="button" className="sf-btn sf-btn-tinted" disabled={sending} onClick={() => { setMoving(true); setNotice(null); setDayId(null); setTime(null); }}>Change the time</button>
            <button type="button" className="sf-btn sf-btn-plain" disabled={sending} onClick={() => send(() => postCancel(booked.requestKey), booked.requestKey, "Your booking is cancelled.")}>{sending ? "Cancelling…" : "Cancel this booking"}</button>
          </div>
          <p className="fine">This booking is remembered on this phone or computer only. On another one, <a className="link" href={whatsappUrl("Hello Spinefit, I'd like to change my booking.")} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a> to change it.</p>
        </div>
      ) : (
        <form onSubmit={(e) => e.preventDefault()}>
          {moving && booked ? (
            <div className="book-q">
              <h2 className="h-3">Move your visit. <span>You keep {longDay(booked.startsAt)}, {clock(booked.startsAt)} until you confirm a new time.</span></h2>
            </div>
          ) : (
            <div className="book-q">
              <h2 className="h-3">Which visit? <span>New here? Start with an assessment.</span></h2>
              <fieldset className="sf-choices">
                <legend>Visit type</legend>
                {bookable.map((v) => (
                  <label key={v.id} className={`sf-choice${v.id === visitId ? " is-on" : ""}`}>
                    <input type="radio" name="visit" value={v.id} checked={v.id === visitId} onChange={() => { setVisitId(v.id); setTime(null); setNotice(null); }} />
                    <span className="sf-choice-dot" aria-hidden="true" />
                    <span className="sf-choice-text">
                      <span className="sf-choice-label">{v.name}</span>
                      {v.note && <span className="sf-choice-detail">{v.note}</span>}
                    </span>
                    <span className="sf-choice-price">{v.price}</span>
                  </label>
                ))}
              </fieldset>
              {notice?.tone === "good" && <p className="book-note is-good" role="status">{notice.text}</p>}
            </div>
          )}

          <div className="book-q">
            <h2 className="h-3">Pick a day and a time. <span>{live ? `${visit.name} takes ${visit.id === "assessment" ? "an hour" : visit.id === "follow-up" ? "45 minutes" : "30 minutes"}.` : "We confirm it on WhatsApp."}</span></h2>
            {notice?.tone === "warn" && <p className="book-note is-warn" role="alert">{notice.text}</p>}
            <div className="sf-slots">
              <div className="sf-days" role="group" aria-label="Day">
                {days.map((d) => (
                  <button key={d.id} type="button" className={`sf-day${d.id === dayId ? " is-on" : ""}`} aria-pressed={d.id === dayId} disabled={live && freeOn(d.id) === 0} onClick={() => { setDayId(d.id === dayId ? null : d.id); setTime(null); }}>
                    <span className="sf-day-name">{d.weekday}</span>
                    <span className="sf-day-num">{d.date}</span>
                  </button>
                ))}
              </div>
              {!day ? (
                <p className="sf-slot-empty">{live ? "Choose a day to see the times that are free." : "Choose a day to see its times, or skip this and we will offer the next time we have."}</p>
              ) : loading ? (
                <p className="sf-slot-empty" role="status">Checking the diary…</p>
              ) : slots.some((s) => !s.gone) ? (
                <div className="sf-slot-grid" role="group" aria-label={`Times on ${day.long}`}>
                  {slots.map((t) => (
                    <button key={t.label} type="button" className={`sf-slot${t.label === time ? " is-on" : ""}`} aria-pressed={t.label === time} disabled={t.gone} onClick={() => { setTime(t.label === time ? null : t.label); setNotice(null); }}>{t.label}</button>
                  ))}
                </div>
              ) : (
                <p className="sf-slot-empty">No times left on {day.long}. Choose another day.</p>
              )}
              {day && !live && <p className="fine" style={{ marginTop: 16 }}>{visit.id === "home" ? "Home visits are arranged by message, so this is a request. We will confirm the time with you." : `These are our opening hours for ${day.isToday ? "today" : day.long.split(" ")[0]}, not a live diary. If your time is taken, we will offer the closest one.`}</p>}
              {day && live && !loading && <p className="fine" style={{ marginTop: 16 }}>Times crossed out are taken. Your time is held once you confirm.</p>}
            </div>
          </div>

          {!moving && (
            <div className="book-q">
              <h2 className="h-3">{live ? "Who is the visit for?" : "Anything we should know?"} {!live && <span>Optional.</span>}</h2>
              <div className="fields">
                <div className={`sf-field${live && nameMissing ? " sf-field-error" : ""}`}>
                  <label className="sf-field-label" htmlFor="bk-name">Your name</label>
                  <div className="sf-field-box"><input id="bk-name" type="text" autoComplete="name" required={live} aria-invalid={live && nameMissing} value={name} onChange={(e) => setName(e.target.value)} /></div>
                </div>
                {live && (
                  <div className={`sf-field${phoneBad ? " sf-field-error" : ""}`}>
                    <label className="sf-field-label" htmlFor="bk-phone">Phone number</label>
                    <div className="sf-field-box"><input id="bk-phone" type="tel" inputMode="tel" autoComplete="tel" required aria-invalid={phoneBad} aria-describedby="bk-phone-help" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
                    <p className="sf-field-help" id="bk-phone-help">{phoneBad ? "Enter a Kenyan mobile number, like 0712 345 678." : "So we can reach you about this visit."}</p>
                  </div>
                )}
                <div className="sf-field">
                  <label className="sf-field-label" htmlFor="bk-note">What brings you in?{live && " (optional)"}</label>
                  <div className="sf-field-box"><input id="bk-note" type="text" maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} aria-describedby="bk-note-help" /></div>
                  <p className="sf-field-help" id="bk-note-help">A few words is enough, like &ldquo;lower back&rdquo;.</p>
                </div>
              </div>
            </div>
          )}
        </form>
      )}

      <aside className="card book-aside" aria-label="Your booking">
        <div className="ill-box"><Loop name={loopFor[(showBooked ? booked.visitId : visit.id)] ?? "stretch"} key={showBooked ? booked.visitId : visit.id} eager /></div>
        {showBooked ? (
          <>
            <dl className="sum">
              <div><dt>Visit</dt><dd>{bookedVisit?.name}</dd></div>
              <div><dt>When</dt><dd>{longDay(booked.startsAt)}, {clock(booked.startsAt)}</dd></div>
              <div><dt>Where</dt><dd>GNF Mall, F 205</dd></div>
              <div className="total"><dt className="h-4">Price</dt><dd>{bookedVisit?.price}</dd></div>
            </dl>
            <Link className="sf-btn sf-btn-tinted sf-btn-lg sf-btn-full" href="/contact">How to find us</Link>
          </>
        ) : (
          <>
            <dl className="sum" aria-live="polite">
              <div><dt>Visit</dt><dd>{visit.name}</dd></div>
              <div><dt>When</dt><dd>{when ?? (live ? "Choose a time" : "Next available")}</dd></div>
              <div><dt>Where</dt><dd>{visit.id === "home" ? "Your home" : "GNF Mall, F 205"}</dd></div>
              <div className="total"><dt className="h-4">Price</dt><dd>{visit.price}</dd></div>
            </dl>
            {live ? (
              <>
                {notice?.tone === "bad" && <p className="book-note is-bad" role="alert">{notice.text}</p>}
                <button type="button" className="sf-btn sf-btn-primary sf-btn-lg sf-btn-full" disabled={sending || loading} onClick={confirm}>{sending ? "Booking…" : moving ? "Move my visit" : "Confirm booking"}</button>
                {moving && <button type="button" className="sf-btn sf-btn-plain sf-btn-full" disabled={sending} onClick={() => { setMoving(false); setNotice(null); }}>Keep my current time</button>}
                <p className="fine" style={{ textAlign: "center" }}>{moving ? "Your current time is only released when the new one is confirmed." : <>We use your name and number to arrange this visit. <Link className="link" href="/privacy">Privacy</Link>.</>}</p>
              </>
            ) : (
              <>
                {down && liveVisits.includes(visit.id) && <p className="book-note is-warn" role="status">We cannot show live times right now, so this sends a request instead.</p>}
                <a className="sf-btn sf-btn-primary sf-btn-lg sf-btn-full" href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
                <p className="fine" style={{ textAlign: "center" }}>This opens WhatsApp with your request written out. {site.replyPromise}.</p>
              </>
            )}
          </>
        )}
      </aside>
    </section>
  );
}
