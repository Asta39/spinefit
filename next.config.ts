import type { NextConfig } from "next";

// GITHUB_PAGES=1 builds the preview copy for GitHub Pages: plain static files
// served from https://asta39.github.io/spinefit/. Without it the site builds
// as a normal Next.js app for the real host.
// Cache Components is off because static export does not support it yet, and
// every page here is static anyway.
const pages = process.env.GITHUB_PAGES === "1";
const basePath = pages ? "/spinefit" : "";

const nextConfig: NextConfig = {
  ...(pages ? { output: "export" as const, basePath, trailingSlash: true } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
