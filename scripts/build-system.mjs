// Builds the design system's web page from the source in design-system/.
// Usage: node scripts/build-system.mjs <output folder>
import { marked } from "marked";
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "..", "design-system");
const OUT = process.argv[2];
if (!OUT) throw new Error("Give an output folder, for example: node scripts/build-system.mjs out/system");
mkdirSync(join(OUT, "illustrations"), { recursive: true });

const read = (p) => readFileSync(join(SRC, p), "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
const usage = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
const scroll = (html) => html.replace(/<table>/g, "<div class=tw><table>").replace(/<\/table>/g, "</table></div>");
const tokens = JSON.parse(read("tokens.json"));

// tokens.css: every token as a CSS variable, light and dark.
const themed = [...tokens.color.tokens, ...tokens.shadow.tokens];
const vars = (theme) => themed.map((t) => `--${t.name}:${t.value[theme]};`).join("");
const fixed = [...tokens.spacing.tokens, ...tokens.radius.tokens, ...tokens.size.tokens].map((t) => `--${t.name}:${t.value};`).join("");
const families = Object.entries(tokens.type.families).map(([k, v]) => `--font-${k}:${v};`).join("");
const fontFaces = tokens.type.fonts.map((f) => {
  const file = f.file.split("/").pop();
  cpSync(join(SRC, f.file), join(OUT, file));
  return `@font-face{font-family:${f.family};src:url(${file}) format('woff2');font-weight:${f.weight};font-style:${f.style};font-display:swap}`;
}).join("");
writeFileSync(join(OUT, "tokens.css"), `${fontFaces}:root,[data-theme=light]{${vars("light")}}[data-theme=dark]{${vars("dark")}}:root{${fixed}${families}}`);

// Token tables.
const sw = (v) => `<span class=sw style="background:${esc(v)}"></span>${esc(v)}`;
const colour = `<p>Light and dark values for every colour token.</p><table><tr><th>Token</th><th>Light</th><th>Dark</th><th>Usage</th></tr>${tokens.color.tokens.map((t) => `<tr><td><code>${t.name}</code></td><td>${sw(t.value.light)}</td><td>${sw(t.value.dark)}</td><td>${usage(t.usage)}</td></tr>`).join("")}</table>`;
const font = tokens.type.fonts[0];
const type = `<p>One family, ${esc(font.family)} (variable, weights ${font.weight.replace(" ", " to ")}, SIL Open Font License 1.1), with the system font as fallback.</p>${tokens.type.groups.map((g) => `<h2>${esc(g.name)}</h2>${g.styles.map((s) => `<div class=ts><div class=tsmeta><code>${s.name}</code><br>${s.fontSize} / ${s.lineHeight}, weight ${s.fontWeight}<br><span class=muted>${usage(s.usage)}</span></div><div class=sample style="font-size:${s.fontSize};line-height:${s.lineHeight};font-weight:${s.fontWeight};letter-spacing:${s.letterSpacing ?? 0};${s.textTransform ? `text-transform:${s.textTransform};` : ""}color:var(--ink-heading)">${esc(s.sample)}</div></div>`).join("")}`).join("")}`;
const table = (title, group, head = "Value", pick = (v) => v) => `<h2>${title}</h2>${group.note ? `<p>${usage(group.note)}</p>` : ""}<table><tr><th>Token</th><th>${head}</th><th>Usage</th></tr>${group.tokens.map((t) => `<tr><td><code>${t.name}</code></td><td>${esc(pick(t.value))}</td><td>${usage(t.usage)}</td></tr>`).join("")}</table>`;
const space = table("Spacing", tokens.spacing) + table("Radius", tokens.radius) + table("Sizes", tokens.size) + table("Shadows", tokens.shadow, "Light value", (v) => v.light);

// Components: each preview becomes a light and a dark frame beside its notes.
const head = `<link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="bundle.css"><script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js"></script><script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js"></script><script src="bundle.js"></script>`;
const frame = (name, theme) => {
  const html = read(`components/${name}/preview.html`).replace(/<!--[\s\S]*?-->\s*/, "").replace(/<html[^>]*>/, `<html lang="en" data-theme="${theme}">`).replace(/<head>/, `<head>${head}`);
  writeFileSync(join(OUT, `${name}-${theme}.html`), html);
};
const height = (name) => (read(`components/${name}/preview.html`).match(/@dsCard[^>]*height=(\d+)/) ?? [0, 200])[1];
const names = readdirSync(join(SRC, "components"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
for (const n of names) { frame(n, "light"); frame(n, "dark"); }
const components = names.filter((n) => existsSync(join(SRC, "components", n, "README.md"))).map((n) => {
  const doc = marked.parse(read(`components/${n}/README.md`));
  const h = Number(height(n)) + 16;
  return `<section class=comp><div class=compdoc>${doc.startsWith("<h1") ? doc : `<h1>${n}</h1>${doc}`}</div><div class=frames>${["light", "dark"].map((t) => `<div><div class=lbl>${t === "light" ? "Light" : "Dark"}</div><iframe src="${n}-${t}.html" title="${n}, ${t}" style="height:${h}px"></iframe></div>`).join("")}</div></section>`;
}).join("");
for (const f of ["bundle.css", "bundle.js"]) cpSync(join(SRC, "components", f), join(OUT, f));

// Illustrations: the loops.
const loops = [["stretch", "Stretch", "Home page hero"], ["table", "On the table", "Hands-on treatment"], ["knee", "Knee", "Knee and sports injuries"], ["desk", "Desk", "Back and neck pain"], ["surgery", "Crutches", "After surgery"], ["stroke", "A careful step", "Stroke and neurological care"], ["child", "First steps", "Children's development"], ["message", "Message", "How it works, step 1"], ["plan", "Plan", "How it works, step 3"], ["chest", "Chest", "Chest physiotherapy"], ["cupping", "Cupping", "Dry cupping"]];
for (const [n] of loops) for (const e of ["mp4", "jpg"]) cpSync(join(SRC, "illustrations", `${n}.${e}`), join(OUT, "illustrations", `${n}.${e}`));
cpSync(join(SRC, "illustrations", "illustrations.css"), join(OUT, "illustrations.css"));
const illustrations = `<p>Ink line and stipple characters, generated as a still and then as an eight-second loop that flows and returns to its starting pose. White is knocked out so each one sits on any light tile. Under reduced motion the still shows instead.</p><div class=illgrid>${loops.map(([n, t, u]) => `<figure><div class=illbox><video class=illv src="illustrations/${n}.mp4" poster="illustrations/${n}.jpg" muted loop playsinline autoplay preload="metadata" aria-label="${t} illustration"></video></div><figcaption><strong>${t}</strong> ${u}</figcaption></figure>`).join("")}</div>`;

const brand = marked.parse(read("README.md"));
const copy = marked.parse(read("copy-ctas-and-booking.md").replace(/^# .*\n/, ""));

const css = `
*{box-sizing:border-box} html{scroll-behavior:smooth;scroll-padding-top:72px}
body{font-family:var(--font-sans);color:var(--ink);background:#fff;font-size:17px;line-height:1.5;margin:0;-webkit-font-smoothing:antialiased}
nav{position:sticky;top:0;z-index:5;background:rgba(255,255,255,.8);-webkit-backdrop-filter:saturate(1.8) blur(20px);backdrop-filter:saturate(1.8) blur(20px);border-bottom:1px solid rgba(0,0,0,.08)}
nav div{max-width:980px;margin:0 auto;padding:0 20px;height:52px;display:flex;gap:22px;align-items:center;overflow-x:auto;white-space:nowrap;font-size:14px}
nav a{color:var(--ink);text-decoration:none;opacity:.8} nav a:hover{opacity:1} nav a.brand{font-weight:600;color:var(--navy);opacity:1;margin-right:auto}
main{max-width:980px;margin:0 auto;padding:0 20px 120px}
header.top{padding:72px 0 8px} .meta{font-size:15px;color:var(--ink-secondary);margin:0 0 12px} .big{font-size:clamp(40px,7vw,72px);font-weight:600;letter-spacing:-.03em;color:var(--ink-heading);line-height:1.02;margin:0 0 16px} .lede{font-size:21px;color:var(--ink-secondary);max-width:640px;margin:0 0 40px}
.cover{width:100%;height:288px;border:0;border-radius:28px;display:block}
section{padding-top:88px} h1{font-size:clamp(32px,5vw,48px);line-height:1.08;letter-spacing:-.02em;color:var(--ink-heading);font-weight:600;margin:0 0 20px}
h2{font-size:28px;line-height:1.15;letter-spacing:-.01em;color:var(--ink-heading);font-weight:600;margin:56px 0 12px} h3{font-size:20px;font-weight:600;margin:32px 0 8px}
p,li{max-width:720px} ul,ol{padding-left:22px} li{margin:6px 0} a{color:var(--link)}
code{font-family:ui-monospace,Menlo,monospace;font-size:.82em;background:var(--surface-sunken);padding:1px 5px;border-radius:5px}
.tw{overflow-x:auto} table{border-collapse:collapse;width:100%;font-size:14.5px;margin:16px 0} th,td{text-align:left;vertical-align:top;padding:9px 12px;border-bottom:1px solid var(--line)} th{background:var(--surface-sunken);font-weight:600}
.sw{display:inline-block;width:16px;height:16px;border-radius:5px;border:1px solid rgba(0,0,0,.15);vertical-align:-3px;margin-right:6px}
.ts{display:grid;grid-template-columns:220px 1fr;gap:24px;padding:16px 0;border-bottom:1px solid var(--line);align-items:center} .tsmeta{font-size:13px} .muted{color:var(--ink-secondary)} .sample{min-width:0;overflow-wrap:anywhere}
section.comp{border-top:1px solid var(--line);padding-top:28px;margin-top:44px} .compdoc h1{font-size:28px;margin:0 0 8px} .compdoc p,.compdoc li{font-size:16px}
.frames{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px} .frames iframe{display:block;width:100%;border:1px solid var(--line);border-radius:18px} .lbl{font-size:13px;color:var(--ink-secondary);margin:0 0 6px}
.illgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:24px} figure{margin:0} .illbox{aspect-ratio:1;padding:24px;border-radius:36px;background:radial-gradient(120% 90% at 50% 0%,#fff 0%,#f5f5f7 60%,#ececf0 100%);box-shadow:var(--shadow-tile)} figcaption{font-size:15px;color:var(--ink-secondary);padding:12px 8px 0} figcaption strong{color:var(--ink);font-weight:600;margin-right:6px}
@media (max-width:760px){.frames,.illgrid{grid-template-columns:1fr}.ts{grid-template-columns:1fr;gap:6px}header.top{padding-top:44px}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`;
const sections = [
  ["brand", "Brand book", "Brand book", scroll(brand)],
  ["copy", "Copy", "Copy, CTAs and booking", scroll(copy)],
  ["colour", "Colour", "Colour tokens", scroll(colour)],
  ["type", "Type", "Typography", type],
  ["space", "Spacing", "Spacing, radius, sizes and shadows", scroll(space)],
  ["illustrations", "Illustrations", "Illustrations", illustrations],
  ["components", "Components", "Components", `<p>Each component as it renders in light and dark. Namespace <code>window.Spinefit</code>, React 18.</p>${components}`],
];
const fontFile = font.file.split("/").pop();
const html = `<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Spinefit design system</title>
<link rel="preload" href="${fontFile}" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="illustrations.css"><style>${css}</style></head><body>
<nav><div><a class=brand href="#top">Spinefit design system</a>${sections.map(([id, short]) => `<a href="#${id}">${short}</a>`).join("")}<a href="../">Website preview</a></div></nav>
<main id=top><header class=top><p class=big>Spinefit design system</p><p class=lede>The rules for the public website and for Spinefit Desk: how it looks, how it reads, and the parts it is built from.</p><iframe class=cover src="Cover-light.html" title="Cover"></iframe></header>
${sections.map(([id, , title, body], i) => `<section id=${id}><h1>${i + 1}. ${title}</h1>${body}</section>`).join("\n")}
</main>
<script>function fit(f){try{var d=f.contentDocument;if(!d||!d.body)return;f.style.height=(Math.max(d.body.scrollHeight,d.documentElement.scrollHeight)+4)+'px'}catch(e){}}
var fr=[].slice.call(document.querySelectorAll('.frames iframe'));fr.forEach(function(f){f.addEventListener('load',function(){setTimeout(function(){fit(f)},800)})});setTimeout(function(){fr.forEach(fit)},2500);
if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('video').forEach(function(v){v.removeAttribute('autoplay');v.pause()});</script>
</body></html>`;
writeFileSync(join(OUT, "index.html"), html);
console.log(`Design system page written to ${OUT} (${names.length} components)`);
