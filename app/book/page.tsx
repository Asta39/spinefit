import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { BookingForm } from "./BookingForm";
import { bookingApi } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Book a visit",
  description: "Book physiotherapy at Spinefit, GNF Mall, Karen. Choose a visit and a time that suits you.",
};

export default function Book() {
  return (
    <>
      <section className="wrap page-hero solo" style={{ paddingBottom: 24 }}>
        <div className="page-hero-text">
          <h1 className="h-1">Book your visit.</h1>
          <p className="lead">{bookingApi ? "Choose your visit and pick a free time. It is yours as soon as you confirm." : "Choose what suits you and send it to us on WhatsApp. We confirm your exact time there."} Rather talk? Call <a className="link num" href={site.phoneHref}>{site.phoneDisplay}</a>.</p>
        </div>
      </section>
      <Suspense>
        <BookingForm />
      </Suspense>
    </>
  );
}
