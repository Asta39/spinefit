"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState, useSyncExternalStore } from "react";
import { Loop } from "@/components/Loop";
import { conditions, site, visits, whatsappUrl, type Loop as LoopName } from "@/lib/site";

const bookable = visits.filter((v) => v.bookable);
const loopFor: Record<string, LoopName> = { assessment: "stretch", "follow-up": "table", cupping: "table", home: "knee" };

// Today's date in Nairobi, read on the client only so the server-rendered
// page never shows a stale day.
const noop = () => () => {};
const nairobiToday = () => new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Nairobi" });
const nairobiHour = () => Number(new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Nairobi", hour: "2-digit", hour12: false }).slice(0, 2));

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

export function BookingForm() {
  const reasonSlug = useSearchParams().get("for");
  const reason = conditions.find((c) => c.slug === reasonSlug);
  const today = useSyncExternalStore(noop, nairobiToday, () => null);
  const days = useMemo(() => (today ? nextDays(today) : []), [today]);
  const hourNow = useSyncExternalStore(noop, nairobiHour, () => 0);

  const [visitId, setVisitId] = useState("assessment");
  const [dayId, setDayId] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [note, setNote] = useState(reason ? reason.nav : "");

  const visit = bookable.find((v) => v.id === visitId) ?? bookable[0];
  const day = days.find((d) => d.id === dayId);
  // One start time on each hour the clinic is open that day. Times already
  // gone today are shown crossed out.
  const slots = day
    ? Array.from({ length: day.open[1] - day.open[0] }, (_, i) => {
        const h = day.open[0] + i;
        return { label: `${h}:00`, gone: day.isToday && h <= hourNow };
      })
    : [];
  const when = day ? `${day.long}${time ? `, ${time}` : ""}` : null;

  const message = [
    "Hello Spinefit, I'd like to book a visit.",
    `Visit: ${visit.name} (${visit.price})`,
    when ? `Requested time: ${when}` : "Requested time: the next time you have",
    name.trim() && `Name: ${name.trim()}`,
    note.trim() && `About: ${note.trim()}`,
  ].filter(Boolean).join("\n");

  return (
    <section className="wrap book">
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="book-q">
          <h2 className="h-3">Which visit? <span>New here? Start with an assessment.</span></h2>
          <fieldset className="sf-choices">
            <legend>Visit type</legend>
            {bookable.map((v) => (
              <label key={v.id} className={`sf-choice${v.id === visitId ? " is-on" : ""}`}>
                <input type="radio" name="visit" value={v.id} checked={v.id === visitId} onChange={() => setVisitId(v.id)} />
                <span className="sf-choice-dot" aria-hidden="true" />
                <span className="sf-choice-text">
                  <span className="sf-choice-label">{v.name}</span>
                  {v.note && <span className="sf-choice-detail">{v.note}</span>}
                </span>
                <span className="sf-choice-price">{v.price}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <div className="book-q">
          <h2 className="h-3">Pick a day and a time. <span>We confirm it on WhatsApp.</span></h2>
          <div className="sf-slots">
            <div className="sf-days" role="group" aria-label="Day">
              {days.map((d) => (
                <button key={d.id} type="button" className={`sf-day${d.id === dayId ? " is-on" : ""}`} aria-pressed={d.id === dayId} onClick={() => { setDayId(d.id === dayId ? null : d.id); setTime(null); }}>
                  <span className="sf-day-name">{d.weekday}</span>
                  <span className="sf-day-num">{d.date}</span>
                </button>
              ))}
            </div>
            {day ? (
              <div className="sf-slot-grid" role="group" aria-label={`Times on ${day.long}`}>
                {slots.map((t) => (
                  <button key={t.label} type="button" className={`sf-slot${t.label === time ? " is-on" : ""}`} aria-pressed={t.label === time} disabled={t.gone} onClick={() => setTime(t.label === time ? null : t.label)}>{t.label}</button>
                ))}
              </div>
            ) : (
              <p className="sf-slot-empty">Choose a day to see its times, or skip this and we will offer the next time we have.</p>
            )}
            {day && <p className="fine" style={{ marginTop: 16 }}>These are our opening hours for {day.weekday === "Today" ? "today" : day.long.split(" ")[0]}, not a live diary. If your time is taken, we will offer the closest one.</p>}
          </div>
        </div>

        <div className="book-q">
          <h2 className="h-3">Anything we should know? <span>Optional.</span></h2>
          <div className="fields">
            <div className="sf-field">
              <label className="sf-field-label" htmlFor="bk-name">Your name</label>
              <div className="sf-field-box"><input id="bk-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></div>
            </div>
            <div className="sf-field">
              <label className="sf-field-label" htmlFor="bk-note">What brings you in?</label>
              <div className="sf-field-box"><input id="bk-note" type="text" value={note} onChange={(e) => setNote(e.target.value)} aria-describedby="bk-note-help" /></div>
              <p className="sf-field-help" id="bk-note-help">A few words is enough, like &ldquo;lower back&rdquo;.</p>
            </div>
          </div>
        </div>
      </form>

      <aside className="card book-aside" aria-label="Your booking">
        <div className="ill-box"><Loop name={loopFor[visit.id] ?? "stretch"} key={visit.id} eager /></div>
        <dl className="sum" aria-live="polite">
          <div><dt>Visit</dt><dd>{visit.name}</dd></div>
          <div><dt>When</dt><dd>{when ?? "Next available"}</dd></div>
          <div><dt>Where</dt><dd>{visit.id === "home" ? "Your home" : "GNF Mall, F 205"}</dd></div>
          <div className="total"><dt className="h-4">Price</dt><dd>{visit.price}</dd></div>
        </dl>
        <a className="sf-btn sf-btn-primary sf-btn-lg sf-btn-full" href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
        <p className="fine" style={{ textAlign: "center" }}>This opens WhatsApp with your request written out. {site.replyPromise}.</p>
      </aside>
    </section>
  );
}
