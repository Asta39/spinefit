import type { Metadata } from "next";
import { Btn } from "@/components/Btn";
import { Closing } from "@/components/Closing";
import { PriceTable } from "@/components/PriceTable";
import { visits, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Prices",
  description: "Physiotherapy prices at Spinefit, Karen. Assessment and first treatment KES 3,500, follow-up KES 3,500, dry cupping KES 2,500, home visits from KES 4,500.",
};

export default function Prices() {
  return (
    <>
      <section className="wrap section" style={{ paddingTop: 40 }}>
        <div className="tile tile-dark price-stage" data-theme="dark">
          <h1 className="h-4" style={{ color: "#c7d0e6" }}>Assessment and your first treatment</h1>
          <p className="price-big">{visits[0].price}</p>
          <p style={{ maxWidth: 560 }}>Every new patient starts here. Traction is included when your physio recommends it.</p>
          <div className="actions center" data-theme="dark"><Btn href="/book">Book an assessment</Btn></div>
        </div>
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

      <Closing />
    </>
  );
}
