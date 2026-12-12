import type { Metadata } from "next";
import Link from "next/link";
import { Btn } from "@/components/Btn";
import { conditions, site, visits, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "For doctors",
  description: "How to refer a patient to Spinefit physiotherapy at GNF Mall, Karen: what we treat, what to send and how your patient books.",
};

const referMessage = "Hello Spinefit, I am a doctor and I'd like to refer a patient.";

// Wording to confirm with the clinic before launch: see docs/website-launch-checklist.md.
const steps = [
  { when: "1", title: "Write a short referral", body: "A letter or a note is enough: the diagnosis or your working diagnosis, any surgery and its date, and any limits on movement or weight-bearing you want us to keep to." },
  { when: "2", title: "Give it to your patient, or send it to us", body: "Your patient can bring the letter to their first visit. With their consent, you can also send it to the clinic on WhatsApp." },
  { when: "3", title: "We book them in", body: `Your patient books online, on WhatsApp or by phone. The first visit is a full assessment and first treatment, for ${visits[0].price}.` },
];

export default function ForDoctors() {
  return (
    <>
      <section className="wrap page-hero solo">
        <div className="page-hero-text">
          <h1 className="h-1">Referring a patient to Spinefit.</h1>
          <p className="lead">We are a physiotherapy clinic at {site.address.line1}, {site.address.line2}. Here is what we treat and how to send someone to us.</p>
          <div className="actions">
            <Btn href={whatsappUrl(referMessage)} icon="chat">Refer on WhatsApp</Btn>
            <Btn href={site.phoneHref} variant="tinted" icon="phone">Call the clinic</Btn>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h-2">How to refer.</h2>
        <ol className="timeline" style={{ maxWidth: 860, marginTop: 32 }}>
          {steps.map((s) => (
            <li key={s.title}>
              <span className="when num">Step {s.when}</span>
              <div><h3 className="h-3">{s.title}</h3><p className="muted" style={{ marginTop: 8 }}>{s.body}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap section">
        <div className="grid">
          <div className="tile pad span-3">
            <h2 className="h-3">What we treat</h2>
            <ul className="checks">
              {conditions.map((c) => <li key={c.slug}><Link className="link" href={`/conditions/${c.slug}`}>{c.nav}</Link></li>)}
              <li>Chest physiotherapy</li>
            </ul>
          </div>
          <div className="tile pad span-3">
            <h2 className="h-3">Good to know</h2>
            <ul className="checks">
              <li>Chest physiotherapy needs a doctor&rsquo;s referral. Everything else can be booked directly.</li>
              <li>After surgery, we work to the surgeon&rsquo;s instructions.</li>
              <li>Home visits are available for patients who cannot travel, from KES 4,500.</li>
              <li><span>Every price is on the <Link className="link" href="/prices">prices page</Link>.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap closing">
        <h2 className="h-1">A question about a patient?</h2>
        <p className="lead">Message or call, and a physiotherapist will get back to you.</p>
        <div className="actions center">
          <Btn href={whatsappUrl(referMessage)} icon="chat">Message the clinic</Btn>
          <Btn href={site.phoneHref} variant="tinted" icon="phone">Call the clinic</Btn>
        </div>
      </section>
    </>
  );
}
