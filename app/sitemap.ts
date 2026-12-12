import type { MetadataRoute } from "next";
import { conditions, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/first-visit", "/prices", "/book", "/contact", "/for-doctors", "/privacy", ...conditions.map((c) => `/conditions/${c.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}

// Needed for the static GitHub Pages build.
export const dynamic = "force-static";
