import { site, visits } from "@/lib/site";
import { Btn } from "./Btn";

export function Closing({ title = "Ready when you are.", cta = "Book an assessment" }: { title?: string; cta?: string }) {
  return (
    <section className="wrap closing">
      <h2 className="h-1">{title}</h2>
      <p className="lead">Assessment and first treatment, <span className="num">{visits[0].price}</span>.</p>
      <div className="actions center">
        <Btn href="/book">{cta}</Btn>
        <Btn href={site.phoneHref} variant="tinted" icon="phone">Call the clinic</Btn>
      </div>
    </section>
  );
}
