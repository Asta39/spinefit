import Link from "next/link";
import { Btn } from "@/components/Btn";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { Loop } from "@/components/Loop";
import { PricePanel } from "@/components/PricePanel";
import { conditions, faqs, mapsEmbed, mapsUrl, site, visits, whatsappUrl, type Loop as LoopName } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Physiotherapy",
  name: "Spinefit",
  url: site.url,
  telephone: "+254181843045",
  priceRange: "KES 2,500 to 4,500",
  address: { "@type": "PostalAddress", streetAddress: "GNF Mall, second floor, F 208, Karen-Ngong Road", addressLocality: "Nairobi", addressCountry: "KE" },
};

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const facts = [
  { icon: "star", title: `${site.reviews.rating} on Google`, note: `From ${site.reviews.count} reviews` },
  { icon: "building", title: "GNF Mall, Karen", note: "Second floor, unit F 208" },
  { icon: "chat", title: "Replies in 15 minutes", note: "On WhatsApp, when open" },
  { icon: "home", title: "Home visits", note: "From KES 4,500" },
];

const how: { loop: LoopName; title: string; body: string }[] = [
  { loop: "message", title: "Message us", body: "Book online or tell us what hurts on WhatsApp. We confirm your time there." },
  { loop: "table", title: "Assessed and treated", body: "One visit covers a full assessment and your first treatment." },
  { loop: "plan", title: "Leave with a plan", body: "You know what is going on, what to do at home and when to come back." },
];

export default function Home() {
  const [back, knee, surgery, stroke, children] = conditions;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="wrap hero">
        <h1 className="h-hero">Physiotherapy that starts with how you move.</h1>
        <p className="lead">
          At GNF Mall on Karen-Ngong Road. Your first visit is a full assessment and your first treatment, for <strong className="num">{visits[0].price}</strong>.
        </p>
        <div className="tile stage">
          <div className="stage-ill"><Loop name="stretch" eager /></div>
        </div>
        <div className="actions center">
          <Btn href="/book">Book an assessment</Btn>
          <Btn href={whatsappUrl()} variant="tinted" icon="chat">Chat on WhatsApp</Btn>
        </div>
        <ul className="hero-facts num">
          {facts.map((f) => (
            <li key={f.icon}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${base}/icons/${f.icon}.png`} alt="" width={56} height={56} />
              <p><strong>{f.title}</strong><span>{f.note}</span></p>
            </li>
          ))}
        </ul>
      </section>

      <section id="conditions" className="wrap section">
        <div className="section-head">
          <h2 className="h-2">What brings you in?</h2>
          <p className="lead">Start with what hurts. We&rsquo;ll take it from there.</p>
        </div>
        <div className="grid">
          {[back, knee].map((c) => (
            <Link key={c.slug} href={`/conditions/${c.slug}`} className="tile tile-feature span-3">
              <h3 className="h-3" style={{ fontSize: "clamp(28px, 3vw, 40px)" }}>{c.title}</h3>
              <p>{c.summary}</p>
              <span className="pill-link">See how we help</span>
              <div className="ill-box"><Loop name={c.loop} /></div>
            </Link>
          ))}
          {[surgery, stroke, children].map((c) => (
            <Link key={c.slug} href={`/conditions/${c.slug}`} className="tile tile-small span-2">
              <div className="ill-box"><Loop name={c.loop} /></div>
              <h3 className="h-3">{c.nav}</h3>
              <p>{c.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2 className="h-2">How it works.</h2>
          <p className="lead">Three steps, and the first one takes a minute.</p>
        </div>
        <ol className="how">
          {how.map((h, i) => (
            <li key={h.loop}>
              <div className="ill-box"><Loop name={h.loop} /></div>
              <span className="how-n num">{i + 1}</span>
              <h3 className="h-3">{h.title}</h3>
              <p>{h.body}</p>
            </li>
          ))}
        </ol>
        <div className="actions center" style={{ marginTop: 40 }}>
          <Btn href="/book">Book an assessment</Btn>
          <Btn href="/first-visit" variant="plain">What to expect</Btn>
        </div>
      </section>

      <section className="wrap section">
        <PricePanel />
      </section>

      <section className="wrap section">
        <div className="reviews">
          <p className="reviews-stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((n) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={n} src={`${base}/icons/star.png`} alt="" width={40} height={40} />
            ))}
          </p>
          <h2 className="reviews-score num"><span>{site.reviews.rating}</span> out of 5 on Google.</h2>
          <p className="lead">From {site.reviews.count} people who have been treated here.</p>
          {site.reviews.quotes.length > 0 && (
            <ul className="reviews-quotes">
              {site.reviews.quotes.map((q) => (
                <li key={q.name}><blockquote>{q.text}</blockquote><p className="small">{q.name}, on Google</p></li>
              ))}
            </ul>
          )}
          <div className="actions center">
            <Btn href={mapsUrl} variant="tinted">Read the reviews on Google</Btn>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="find">
          <div className="find-text">
            <h2 className="h-2">Find us.</h2>
            <p className="lead">{site.address.line1}.<br />{site.address.line2}.</p>
            <dl className="find-facts num">
              <div><dt>Monday to Friday</dt><dd>{site.hours.monFri}</dd></div>
              <div><dt>Saturday</dt><dd>{site.hours.saturday}</dd></div>
              <div><dt>Sunday</dt><dd>{site.hours.sunday}</dd></div>
              {site.parking && (<div><dt>Parking</dt><dd>{site.parking}</dd></div>)}
              <div><dt>Phone</dt><dd><a className="link" href={site.phoneHref}>{site.phoneDisplay}</a></dd></div>
              <div><dt>Reviews</dt><dd><a className="link" href={mapsUrl} target="_blank" rel="noopener noreferrer">{site.reviews.rating} from {site.reviews.count} on Google</a></dd></div>
            </dl>
            <div className="actions">
              <Btn href={mapsUrl}>Get directions</Btn>
              <Btn href={site.phoneHref} variant="tinted" icon="phone">Call the clinic</Btn>
            </div>
          </div>
          <iframe className="map find-map" src={mapsEmbed} title="Map showing Spinefit at GNF Mall, Karen-Ngong Road" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2 className="h-2">Questions.</h2>
          <p className="lead">What people ask before a first visit.</p>
        </div>
        <div className="faq-wrap">
          <Faq items={faqs} />
          <p className="faq-more">Something else? <a className="link" href={whatsappUrl("Hello Spinefit, I have a question before I book.")} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>.</p>
        </div>
      </section>

      <section className="wrap section">
        <Link href="/for-doctors" className="doctors">
          <p><strong>Referring a patient?</strong> <span>What we treat, what to send and how your patient books.</span></p>
          <span className="pill-link">For doctors</span>
        </Link>
      </section>

      <Closing />
    </>
  );
}
