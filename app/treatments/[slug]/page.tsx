import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Btn } from "@/components/Btn";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { Loop } from "@/components/Loop";
import { visits, whatsappUrl } from "@/lib/site";
import { treatments } from "@/lib/treatments";

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = treatments.find((x) => x.slug === slug);
  if (!t) return {};
  const price = visits.find((v) => v.id === t.visitId)?.price;
  return { title: t.title, description: `${t.summary} At Spinefit, GNF Mall, Karen${price ? `, ${price} a visit` : ""}.` };
}

export default function TreatmentPage({ params }: PageProps<"/treatments/[slug]">) {
  return (
    <Suspense>
      <Treatment params={params} />
    </Suspense>
  );
}

async function Treatment({ params }: Pick<PageProps<"/treatments/[slug]">, "params">) {
  const { slug } = await params;
  const t = treatments.find((x) => x.slug === slug);
  if (!t) notFound();
  const visit = visits.find((v) => v.id === t.visitId);
  const ctaHref = t.cta.href === "book" ? "/book" : whatsappUrl(t.cta.message);

  return (
    <>
      <section className="wrap page-hero">
        <div className="page-hero-text">
          <Link href="/prices" className="crumb">Treatments</Link>
          <h1 className="h-1">{t.title}</h1>
          <p className="lead">{t.lead}</p>
          {visit && <p className="lead"><strong className="num">{visit.price}</strong> a visit{visit.bookable ? "." : ", with a doctor’s referral."}</p>}
          <div className="actions">
            <Btn href={ctaHref} icon={t.cta.href === "whatsapp" ? "chat" : undefined}>{t.cta.label}</Btn>
            <Btn href="/prices" variant="plain">See all prices</Btn>
          </div>
        </div>
        <div className="tile page-hero-ill"><Loop name={t.loop} eager /></div>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2 className="h-2">What happens at a visit.</h2></div>
        <ol className="treat">
          {t.steps.map((s, i) => (
            <li key={s.title}><span className="how-n num">{i + 1}</span><h3 className="h-4">{s.title}</h3><p>{s.body}</p></li>
          ))}
        </ol>
      </section>

      <section className="wrap section">
        <div className="grid">
          <div className="tile pad span-3">
            <h2 className="h-3">{t.whoTitle}</h2>
            <ul className="checks">{t.who.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="tile pad span-3">
            <h2 className="h-3">{t.knowTitle}</h2>
            <ul className="checks">{t.know.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="tile pad urgent" style={{ maxWidth: 880, margin: "0 auto" }}>
          <h2 className="h-3">{t.urgent.title}</h2>
          <p className="muted">{t.urgent.lead}</p>
          <ul className="checks">{t.urgent.signs.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2 className="h-2">Questions about {t.title.toLowerCase()}.</h2></div>
        <div className="faq-wrap"><Faq items={t.faqs} /></div>
      </section>

      <Closing title={t.cta.href === "book" ? "Ready when you are." : "Have your referral?"} />
    </>
  );
}
