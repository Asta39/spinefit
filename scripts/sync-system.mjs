// Prepares the files the website takes from the design system. Runs before
// dev and build, so design-system/ stays the only copy anyone edits.
//  - app/styles/tokens.css: every token in design-system/tokens.json as a CSS variable
//  - public/illustrations/: the illustration loops and their still posters
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const system = join(root, "design-system");
const tokens = JSON.parse(readFileSync(join(system, "tokens.json"), "utf8"));

const themed = [...tokens.color.tokens, ...tokens.shadow.tokens];
const fixed = [...tokens.spacing.tokens, ...tokens.radius.tokens, ...tokens.size.tokens];
const line = (name, value) => `  --${name}: ${value};`;
// The site loads Outfit through next/font, which exposes it as --font-outfit.
const families = Object.entries(tokens.type.families).map(([k, v]) => line(`font-${k}`, v.replace(/^Outfit\b/, "var(--font-outfit)")));
const css = [
  "/* Generated from design-system/tokens.json by scripts/sync-system.mjs. Edit the tokens there, not here. */",
  ":root {",
  ...themed.map((t) => line(t.name, t.value.light)),
  ...fixed.map((t) => line(t.name, t.value)),
  ...families,
  "}",
  "",
  "[data-theme='dark'] {",
  ...themed.map((t) => line(t.name, t.value.dark)),
  "}",
  "",
].join("\n");
writeFileSync(join(root, "app", "styles", "tokens.css"), css);

const out = join(root, "public", "illustrations");
mkdirSync(out, { recursive: true });
const media = readdirSync(join(system, "illustrations")).filter((f) => /\.(mp4|jpg)$/.test(f));
for (const f of media) cpSync(join(system, "illustrations", f), join(out, f));

// The emoji-style icons for the home page facts row.
const iconsOut = join(root, "public", "icons");
mkdirSync(iconsOut, { recursive: true });
for (const f of readdirSync(join(system, "icons")).filter((f) => f.endsWith(".png"))) cpSync(join(system, "icons", f), join(iconsOut, f));
console.log(`Design system synced: ${themed.length + fixed.length} tokens, ${media.length} illustration files`);
