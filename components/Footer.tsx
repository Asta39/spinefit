import Link from "next/link";
import { conditions, mapsUrl, site, whatsappUrl } from "@/lib/site";
import { Btn } from "./Btn";

export function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <h2>Spinefit physiotherapy</h2>
              <p>{site.address.line1}<br />{site.address.line2}</p>
              <p><a href={site.phoneHref} className="num">{site.phoneDisplay}</a></p>
            </div>
            <div>
              <h2>Conditions</h2>
              <ul>{conditions.map((c) => <li key={c.slug}><Link href={`/conditions/${c.slug}`}>{c.nav}</Link></li>)}</ul>
            </div>
            <div>
              <h2>Visiting</h2>
              <ul>
                <li><Link href="/first-visit">Your first visit</Link></li>
                <li><Link href="/prices">Prices</Link></li>
                <li><Link href="/book">Book a visit</Link></li>
              </ul>
            </div>
            <div>
              <h2>Clinic</h2>
              <ul>
                <li><Link href="/contact">Find us</Link></li>
                <li><a href={mapsUrl} target="_blank" rel="noopener noreferrer">Google reviews</a></li>
                <li><Link href="/privacy">Privacy</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-base">
            <p>© Spinefit. All rights reserved.</p>
            <p>Your details are only used to arrange your visit.</p>
          </div>
        </div>
      </footer>
      <div className="mbar" role="region" aria-label="Book a visit">
        <Btn href="/book">Book an assessment</Btn>
        <Btn href={whatsappUrl()} variant="tinted" icon="chat">WhatsApp</Btn>
      </div>
    </>
  );
}
