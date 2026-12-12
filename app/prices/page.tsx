import type { Metadata } from "next";
import Link from "next/link";
import { Btn } from "@/components/Btn";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { PricePanel } from "@/components/PricePanel";
import { PriceTable } from "@/components/PriceTable";
import { visits, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Prices",
  description: "Physiotherapy prices at Spinefit, Karen. Assessment and first treatment KES 3,500, follow-up KES 3,500, dry cupping KES 2,500, home visits from KES 4,500.",
};

const pages: Record<string, string> = { cupping: "/treatments/dry-cupping", chest: "/treatments/chest-physiotherapy", };

const priceFaqs = [
  { q: "Is the assessment charged separately from treatment?", a: `No. ${visits[0].price} covers the full assessment and your first treatment in one visit.` },
  { q: "Is the price per visit?", a: "Yes. Each price on this page is for one visit." },
  { q: "Why does a home visit say \u201cfrom\u201d?", a: "The price depends on how far your physiotherapist travels. Tell us your area and we will give you the exact price before you book." },
  { q: "How many visits will I need?", a: "It depends on what the assessment finds. Your physiotherapist suggests a plan at the end of your first visit, and you decide together." },
  { q: "How do I pay?", a: "Ask us when you book and we will tell you the ways you can pay at the clinic." },
];

export default function Prices() {
  return (
    <>
      <section className="wrap section" style={{ paddingTop: 40 }}>
        <PricePanel heading="h1" list={false} />
      </section>

      <section className="wrap section">
        <div className="grid">
          <div className="span-4">
            <h2 className="h-2" style={{ marginBottom: 32 }}>Every price, up front.</h2>
            <PriceTable rows={visits} />
          </div>
          <div className="tile pad span-2" style={{ alignSelf: "start" }}>
            <h2 className="h-3">Not sure which visit?</h2>
            <p className="muted">Tell us what is going on and we will point you to the right one.</p>
            <Btn href={whatsappUrl("Hello Spinefit, I'm not sure which visit to book.")} variant="tinted" icon="chat" full>Ask on WhatsApp</Btn>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2 className="h-2">What each visit is.</h2>
          <p className="lead">In plain words, so you can pick the right one.</p>
        </div>
        <dl className="visits-about">
          {visits.map((v) => (
            <div key={v.id}>
              <dt><span className="h-4">{v.name}</span><span className="num">{v.price}</span></dt>
              <dd>
                {v.about}
                {pages[v.id] && <> <Link className="link" href={pages[v.id]}>Read more about {v.name.toLowerCase()}</Link>.</>}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2 className="h-2">Questions about prices.</h2></div>
        <div className="faq-wrap"><Faq items={priceFaqs} /></div>
      </section>

      <Closing />
    </>
  );
}
