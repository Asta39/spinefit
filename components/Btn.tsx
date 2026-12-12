import Link from "next/link";
import type { ReactNode } from "react";

const icons = {
  chat: <path d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4.5 19l1-4A7.5 7.5 0 1 1 20 11.5Z" />,
  phone: <path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.5 6a2 2 0 0 1 2-2Z" />,
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "tinted" | "plain";
  size?: "sm" | "md" | "lg";
  icon?: keyof typeof icons;
  full?: boolean;
};

export function Btn({ href, children, variant = "primary", size = "lg", icon, full }: Props) {
  const cls = ["sf-btn", `sf-btn-${variant}`, size !== "md" && `sf-btn-${size}`, full && "sf-btn-full"].filter(Boolean).join(" ");
  const inner = (
    <span className="sf-btn-label" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {icon && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {icons[icon]}
        </svg>
      )}
      {children}
    </span>
  );
  if (href.startsWith("/")) return <Link href={href} className={cls}>{inner}</Link>;
  const external = href.startsWith("http");
  return <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>;
}
