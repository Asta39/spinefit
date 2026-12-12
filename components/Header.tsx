import Link from "next/link";
import { Btn } from "./Btn";
import { MobileMenu } from "./MobileMenu";

const links = [
  { href: "/#conditions", label: "Conditions" },
  { href: "/first-visit", label: "Your first visit" },
  { href: "/prices", label: "Prices" },
  { href: "/contact", label: "Find us" },
];

export function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="brand">Spinefit</Link>
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          <Btn href="/book" size="sm">Book</Btn>
        </nav>
        <MobileMenu>
          <nav className="nav-sheet" aria-label="Main">
            {links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
            <Btn href="/book" full>Book an assessment</Btn>
          </nav>
        </MobileMenu>
      </div>
    </header>
  );
}
