import type { Metadata } from "next";
import { Btn } from "@/components/Btn";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { Loop } from "@/components/Loop";
import { faqs, site, visits } from "@/lib/site";

export const metadata: Metadata = {
  title: "Your first visit",
  description: "What happens at your first physiotherapy visit at Spinefit, GNF Mall, Karen: what we ask, what we look at, what to bring and what it costs.",
};

const steps = [
  { when: "Before you come", title: "Pick a time", body: "Book online, on WhatsApp or by phone. We confirm your time on WhatsApp." },
  { when: "When you arrive", title: "Come up to the second floor", body: `We are in unit F 205 at GNF Mall, on Karen-Ngong Road.${site.parking ? ` ${site.parking}` : ""}` },
  { when: "First", title: "Tell us what hurts", body: "Your physiotherapist asks when it started, what makes it better or worse, and what your work, sport and home life ask of your body." },
  { when: "Then", title: "Show how you move", body: "They watch you bend, reach, walk or squat, and check strength and movement around the sore area, looking for what may be causing it." },
  { when: "Same visit", title: "Start treatment", body: "You get your first treatment there and then. Traction is included when your physiotherapist recommends it." },
  { when: "Before you leave", title: "Agree a plan", body: "They explain what they found in plain words, suggest how many sessions may help, and show you what to do at home." },
];

const after = [
  { title: "Some soreness is normal", body: "The treated area can feel a little sore or tired for a day or two. That usually settles on its own." },
  { title: "Do your exercises", body: "A few minutes, as often as your physiotherapist showed you. Small and regular works better than one long effort." },
  { title: "Tell us how it went", body: "If something feels worse, or you are unsure about an exercise, message us on WhatsApp before your next visit." },
  { title: "Come back as planned", body: "Follow-up visits build on the first. Your physiotherapist adjusts the plan as you improve." },
];

export default function FirstVisit() {
  return (
    <>
      <section className="wrap page-hero">
        <div className="page-hero-text">
          <h1 className="h-1">Your first visit, start to finish.</h1>
          <p className="lead">One visit covers a full assessment and your first treatment, for <strong className="num">{visits[0].price}</strong>. Here is what happens.</p>
          <div className="actions"><Btn href="/book">Book an assessment</Btn></div>
        </div>
        <div className="tile page-hero-ill" style={{ aspectRatio: "4 / 3" }}><Loop name="table" eager /></div>
      </section>

      <section className="wrap section">
        <ol className="timeline" style={{ maxWidth: 860 }}>
          {steps.map((s) => (
            <li key={s.title}>
              <span className="when">{s.when}</span>
              <div><h2 className="h-3">{s.title}</h2><p className="muted" style={{ marginTop: 8 }}>{s.body}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap section">
        <div className="grid">
          <div className="tile pad span-3">
            <h2 className="h-3">What to bring</h2>
            <ul className="checks">
              <li>Clothes you can move in</li>
              <li>Any scans, X-rays or doctor&rsquo;s letters you already have</li>
              <li>A list of the medicines you take</li>
              <li>Your surgeon&rsquo;s instructions, if you have had an operation</li>
            </ul>
          </div>
          <div className="tile pad span-3">
            <h2 className="h-3">Questions</h2>
            <Faq items={faqs.slice(1)} />
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="grid">
          <div className="tile pad span-3">
            <h2 className="h-3">What to wear</h2>
            <ul className="checks">
              <li>Loose clothes that let you bend and reach</li>
              <li>Shorts if it is a knee, hip or ankle</li>
              <li>A vest or loose top if it is a shoulder, neck or back</li>
              <li>Flat shoes you can walk in</li>
            </ul>
          </div>
          <div className="tile pad span-3">
            <h2 className="h-3">Coming with someone</h2>
            <ul className="checks">
              <li>You are welcome to bring a relative or a friend.</li>
              <li>A parent or carer stays with a child for the whole visit.</li>
              <li>After a stroke, bring the person who helps at home, so we can show them what to practise.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2 className="h-2">After your first visit.</h2>
          <p className="lead">What to expect in the days that follow.</p>
        </div>
        <ol className="treat">
          {after.map((t, i) => (
            <li key={t.title}><span className="how-n num">{i + 1}</span><h3 className="h-4">{t.title}</h3><p>{t.body}</p></li>
          ))}
        </ol>
      </section>

      <Closing />
    </>
  );
}
