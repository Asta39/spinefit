"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LiquidGlass from "liquid-glass-react";
import { site, whatsappUrl } from "@/lib/site";
import { Btn } from "./Btn";

const links = [
  { href: "/#conditions", label: "Conditions" },
  { href: "/first-visit", label: "Your first visit" },
  { href: "/prices", label: "Prices" },
  { href: "/contact", label: "Find us" },
];

// A floating pill of liquid glass, with a full-screen menu on phones.
export function Header() {
  const pathname = usePathname();
  // The menu remembers which page it was opened on, so it closes itself after a navigation.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const close = () => setOpenAt(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenAt(null); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={open ? "nav open" : "nav"}>
      <LiquidGlass className="nav-glass" cornerRadius={999} padding="0" elasticity={0} displacementScale={48} blurAmount={0.12} saturation={160} aberrationIntensity={1.5} overLight style={{ position: "fixed", top: "42px", left: "50%" }}>
        <div className="nav-in">
          <Link href="/" className="brand" onClick={close}>Spinefit</Link>
          <nav className="nav-links" aria-label="Main">
            {links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          </nav>
          <span className="nav-book"><Btn href="/book" size="sm">Book</Btn></span>
          <button type="button" className="nav-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="menu" onClick={() => setOpenAt(open ? null : pathname)}>
            <span /><span />
          </button>
        </div>
      </LiquidGlass>

      <div id="menu" className="menu" inert={!open}>
        <nav aria-label="Menu">
          {links.map((l, i) => <Link key={l.href} href={l.href} onClick={close} style={{ transitionDelay: `${60 + i * 45}ms` }}>{l.label}</Link>)}
        </nav>
        <div className="menu-foot" style={{ transitionDelay: "260ms" }}>
          <Btn href="/book" full>Book an assessment</Btn>
          <Btn href={whatsappUrl()} variant="tinted" icon="chat" full>Chat on WhatsApp</Btn>
          <p><a href={site.phoneHref} className="num">{site.phoneDisplay}</a> · {site.address.short}</p>
        </div>
      </div>
    </header>
  );
}
