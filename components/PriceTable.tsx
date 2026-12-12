import type { Visit } from "@/lib/site";

export function PriceTable({ rows, heading = "Visit" }: { rows: Visit[]; heading?: string }) {
  return (
    <table className="sf-prices">
      <thead><tr><th scope="col">{heading}</th><th scope="col">Price</th></tr></thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <td><div className="sf-price-name">{r.name}</div>{r.note && <div className="sf-price-note">{r.note}</div>}</td>
            <td><div className="sf-price-amt">{r.price}</div></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
