import { visits } from "@/lib/site";
import { Btn } from "./Btn";

// The dark price panel: the first-visit price, what it covers, and (on the
// home page) the other visits beside it.
export function PricePanel({ heading = "h2", list = true }: { heading?: "h1" | "h2"; list?: boolean }) {
  const Heading = heading;
  const first = visits[0];
  const [currency, ...amount] = first.price.split(" ");
  return (
    <div className={`tile tile-dark price-stage${list ? "" : " solo"}`} data-theme="dark">
      <div className="price-main">
        <Heading className="price-eyebrow">Assessment and your first treatment</Heading>
        <p className="price-big num" aria-label={first.price}>
          <span className="cur" aria-hidden="true">{currency}</span>
          <span className="amt" aria-hidden="true">{amount.join(" ")}</span>
        </p>
        <ul className="price-incl">
          <li>A full assessment</li>
          <li>Your first treatment, the same visit</li>
          <li>Traction when your physio recommends it</li>
        </ul>
        <div className="actions"><Btn href="/book" size="lg">Book an assessment</Btn></div>
      </div>
      {list && (
        <div className="price-list">
          <h3>Other visits</h3>
          <ul>
            {visits.slice(1).map((v) => (
              <li key={v.id}>
                <div><p className="name">{v.name}</p>{v.note && <p className="note">{v.note}</p>}</div>
                <p className="amt num">{v.price}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
