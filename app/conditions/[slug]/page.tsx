import { Faq } from "@/components/Faq";
import { conditionDetail } from "@/lib/conditionDetail";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Btn } from "@/components/Btn";
import { Closing } from "@/components/Closing";
import { Loop } from "@/components/Loop";
import { conditions, visits, whatsappUrl } from "@/lib/site";

export function generateStaticParams() {
  return conditions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/conditions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = conditions.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: c.title, description: `${c.summary} Physiotherapy at GNF Mall, Karen. Assessment and first treatment, ${visits[0].price}.` };
}

export default function ConditionPage({ params }: PageProps<"/conditions/[slug]">) {
  return (
    <Suspense>
      <Condition params={params} />
    </Suspense>
  );
}

async function Condition({ params }: Pick<PageProps<"/conditions/[slug]">, "params">) {
  const { slug } = await params;
  const c = conditions.find((x) => x.slug === slug);
  if (!c) notFound();
  const others = conditions.filter((x) => x.slug !== c.slug);
  const d = conditionDetail[c.slug];

  return (
    <>
      <section className="wrap page-hero">
        <div className="page-hero-text">
          <Link href="/#conditions" className="crumb">Conditions</Link>
          <h1 className="h-1">{c.title}</h1>
          <p className="lead">{c.lead}</p>
          <div className="actions">
            <Btn href={`/book?for=${c.slug}`}>{c.cta}</Btn>
            <Btn href={whatsappUrl(`Hello Spinefit, I'd like to ask about ${c.nav.toLowerCase()}.`)} variant="tinted" icon="chat">Ask on WhatsApp</Btn>
          </div>
        </div>
        <div className="tile page-hero-ill"><Loop name={c.loop} eager /></div>
      </section>

      <section className="wrap section">
        <div className="grid">
          <div className="tile pad span-3">
            <h2 className="h-3">Does this sound like you?</h2>
            <ul className="checks">{c.sounds.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className="tile pad span-3">
            <h2 className="h-3">What your physio will look at</h2>
            <ul className="checks">{c.checks.map((s) => <li key={s}>{s}</li>)}</ul>
            <p className="small">You get your first treatment at the same visit, and a plan you agree together. <Link className="link" href="/first-visit">See what a first visit is like</Link>.</p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2 className="h-2">What treatment may involve.</h2>
          <p className="lead">Your plan depends on what the assessment finds. It usually draws on these.</p>
        </div>
        <ol className="treat">
          {d.treatment.map((t, i) => (
            <li key={t.title}><span className="how-n num">{i + 1}</span><h3 className="h-4">{t.title}</h3><p>{t.body}</p></li>
          ))}
        </ol>
      </section>

      <section className="wrap section">
        <div className="grid">
          <div className="tile pad span-3">
            <h2 className="h-3">What you can do in the meantime</h2>
            <ul className="checks">{d.home.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
          <div className="tile pad span-3 urgent">
            <h2 className="h-3">When to see a doctor first</h2>
            <p className="muted">{d.urgent.lead}</p>
            <ul className="checks">{d.urgent.signs.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2 className="h-2">Questions about {c.nav.toLowerCase().replace("children's", "children\u2019s")}.</h2></div>
        <div className="faq-wrap"><Faq items={d.faqs} /></div>
      </section>

      <section className="wrap section">
        <div className="section-head"><h2 className="h-2">Something else?</h2></div>
        <div className="grid">
          {others.map((o) => (
            <Link key={o.slug} href={`/conditions/${o.slug}`} className="tile tile-text span-3">
              <h3 className="h-3">{o.nav}</h3>
              <p>{o.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <Closing cta={c.cta} />
    </>
  );
}
