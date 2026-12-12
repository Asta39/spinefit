"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Keyed on the path so the menu closes itself after each navigation.
export function MobileMenu({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <details className="nav-menu" key={pathname}>
      <summary aria-label="Menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 9h16M4 15h16" /></svg>
      </summary>
      {children}
    </details>
  );
}
