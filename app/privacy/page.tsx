import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy", description: "How the Spinefit website handles your information." };

// Draft. A Kenyan data-protection lawyer must review this before launch.
export default function Privacy() {
  return (
    <section className="wrap section" style={{ paddingTop: 56, paddingBottom: 96 }}>
      <div className="prose">
        <h1 className="h-1">Privacy</h1>
        <p className="lead">The short version: this website does not store your details. What you tell us goes straight to the clinic so we can arrange your visit.</p>
        <h2>What this website collects</h2>
        <ul>
          <li>The booking page builds a WhatsApp message from the visit, the time and the notes you choose. Nothing is sent until you press send in WhatsApp, and the message goes to the clinic&rsquo;s WhatsApp number.</li>
          <li>This website sets no advertising or tracking cookies.</li>
          <li>The map on our pages is provided by Google, which may collect information when the map loads.</li>
        </ul>
        <h2>What the clinic does with your details</h2>
        <ul>
          <li>We use your name, phone number and what you tell us about your condition to book and provide your care.</li>
          <li>We do not sell your details or use them for advertising.</li>
          <li>Health information is sensitive personal data under Kenya&rsquo;s Data Protection Act, 2019. Only the staff involved in your care see it.</li>
        </ul>
        <h2>Your rights</h2>
        <p>You can ask what we hold about you, ask us to correct it, or ask us to delete it where the law allows. Call the clinic on <a className="link" href={site.phoneHref}>{site.phoneDisplay}</a> or ask at the front desk.</p>
        <p className="small">Last updated December 2026.</p>
      </div>
    </section>
  );
}
