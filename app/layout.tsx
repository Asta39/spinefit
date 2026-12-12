import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const outfit = localFont({ src: "../design-system/fonts/Outfit-Variable.woff2", variable: "--font-outfit", weight: "100 900", display: "swap" });

// The site stays hidden from search engines until SITE_LIVE=1 is set at build time.
const live = process.env.SITE_LIVE === "1";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Spinefit: physiotherapy at GNF Mall, Karen", template: "%s | Spinefit physiotherapy, Karen" },
  description: "Physiotherapy for back, neck and joint pain at GNF Mall on Karen-Ngong Road, Nairobi. Assessment and first treatment, KES 3,500. Book online or on WhatsApp.",
  robots: live ? undefined : { index: false, follow: false },
  openGraph: { siteName: "Spinefit", locale: "en_KE", type: "website" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-KE" className={outfit.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
