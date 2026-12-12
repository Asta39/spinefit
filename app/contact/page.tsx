import type { Metadata } from "next";
import { Btn } from "@/components/Btn";
import { mapsEmbed, mapsUrl, site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Find us",
  description: "Spinefit physiotherapy is on the second floor of GNF Mall, unit F 208, Karen-Ngong Road, Nairobi. Call, WhatsApp or get directions.",
};

export default function Contact() {
  return (
    <section className="wrap section" style={{ paddingTop: 40, paddingBottom: 96 }}>
      <div className="grid">
        <div className="tile pad span-3" style={{ justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <h1 className="h-1">Find us.</h1>
            <p className="lead">{site.address.line1}.<br />{site.address.line2}.</p>
            <dl className="facts">
              <dt>Monday to Friday</dt><dd>{site.hours.monFri}</dd>
              <dt>Saturday</dt><dd>{site.hours.saturday}</dd>
              <dt>Sunday</dt><dd>{site.hours.sunday}</dd>
              {site.parking && (<><dt>Parking</dt><dd>{site.parking}</dd></>)}
              <dt>Phone</dt><dd><a className="link" href={site.phoneHref}>{site.phoneDisplay}</a></dd>
            </dl>
            <p className="small">{site.replyPromise}.</p>
          </div>
          <div className="actions">
            <Btn href={whatsappUrl()} icon="chat">Chat on WhatsApp</Btn>
            <Btn href={site.phoneHref} variant="tinted" icon="phone">Call the clinic</Btn>
            <Btn href={mapsUrl} variant="plain">Get directions</Btn>
          </div>
        </div>
        <div className="tile span-3" style={{ minHeight: 520 }}>
          <iframe className="map" style={{ height: "100%", aspectRatio: "auto" }} src={mapsEmbed} title="Map showing Spinefit at GNF Mall, Karen-Ngong Road" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}
