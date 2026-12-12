import Link from "next/link";
import { Btn } from "@/components/Btn";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { Loop } from "@/components/Loop";
import { PriceTable } from "@/components/PriceTable";
import { conditions, faqs, mapsEmbed, mapsUrl, site, visits, whatsappUrl } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Physiotherapy",
  name: "Spinefit",
  url: site.url,
  telephone: "+254181843045",
  priceRange: "KES 2,500 to 4,500",
  address: { "@type": "PostalAddress", streetAddress: "GNF Mall, second floor, F 208, Karen-Ngong Road", addressLocality: "Nairobi", addressCountry: "KE" },
};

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
        <div className="actions center">
          <Btn href="/book">Book an assessment</Btn>
          <Btn href={whatsappUrl()} variant="tinted" icon="chat">Chat on WhatsApp</Btn>
        </div>
        <div className="tile stage">
          <div className="stage-ill"><Loop name="stretch" eager /></div>
          <span className="cap keep num" style={{ left: "12%", top: "22%" }}>Rated {site.reviews.rating} from {site.reviews.count} Google reviews</span>
          <span className="cap" style={{ right: "11%", top: "34%" }}>{site.address.short}</span>
          <span className="cap" style={{ left: "16%", bottom: "20%" }}>Home visits from KES 4,500</span>
          <span className="cap" style={{ right: "13%", bottom: "14%" }}>Replies on WhatsApp in 15 minutes</span>
        </div>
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
          {[surgery, stroke].map((c) => (
            <Link key={c.slug} href={`/conditions/${c.slug}`} className="tile tile-text span-2">
              <h3 className="h-3">{c.nav}</h3>
              <p>{c.summary}</p>
            </Link>
          ))}
          <Link href={`/conditions/${children.slug}`} className="tile tile-dark tile-text span-2">
            <h3 className="h-3">{children.nav}</h3>
            <p>{children.summary}</p>
          </Link>
        </div>
      </section>

      <section className="wrap section">
        <div className="tile split">
          <div>
            <h2 className="h-2">Your first visit, start to finish.</h2>
            <ol className="steps">
              <li><span className="n">1</span><div><p className="h-4">Pick a time</p><p className="small">Online, on WhatsApp or by phone. About 30 seconds.</p></div></li>
              <li><span className="n">2</span><div><p className="h-4">Tell us what hurts</p><p className="small">Your physio asks about the pain and what your days ask of your body.</p></div></li>
              <li><span className="n">3</span><div><p className="h-4">Show how you move</p><p className="small">They look for what may be causing it.</p></div></li>
              <li><span className="n">4</span><div><p className="h-4">Start treatment</p><p className="small">Your first treatment the same day, and a plan you agree together.</p></div></li>
            </ol>
            <div className="actions">
              <Btn href="/book">Book an assessment</Btn>
              <Btn href="/first-visit" variant="plain">What to expect</Btn>
            </div>
          </div>
          <div className="split-ill"><Loop name="table" /></div>
        </div>
      </section>

      <section className="wrap section">
        <div className="tile tile-dark price-stage" data-theme="dark">
          <p className="h-4" style={{ color: "#c7d0e6" }}>Assessment and your first treatment</p>
          <p className="price-big">{visits[0].price}</p>
          <p style={{ maxWidth: 560 }}>Traction is included when your physio recommends it. Follow-up sessions cost the same.</p>
          <div className="price-glass"><PriceTable rows={visits.slice(1)} heading="Other visits" /></div>
        </div>
      </section>

      <section className="wrap section">
        <div className="grid">
          <div className="tile pad span-3">
            <h2 className="h-3" style={{ fontSize: "clamp(28px, 3vw, 40px)" }}>Find us.</h2>
            <p>{site.address.line1}.<br />{site.address.line2}.</p>
            <dl className="facts">
              {site.hours.weekdays && (<><dt>Monday to Saturday</dt><dd>{site.hours.weekdays}</dd></>)}
              <dt>Sunday</dt><dd>{site.hours.sunday}</dd>
              {site.parking && (<><dt>Parking</dt><dd>{site.parking}</dd></>)}
              <dt>Phone</dt><dd><a className="link" href={site.phoneHref}>{site.phoneDisplay}</a></dd>
              <dt>Reviews</dt><dd><a className="link" href={mapsUrl} target="_blank" rel="noopener noreferrer">{site.reviews.rating} from {site.reviews.count} on Google</a></dd>
            </dl>
            <iframe className="map" src={mapsEmbed} title="Map showing Spinefit at GNF Mall, Karen-Ngong Road" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div className="tile pad span-3">
            <h2 className="h-3" style={{ fontSize: "clamp(28px, 3vw, 40px)" }}>Questions.</h2>
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
