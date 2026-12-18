#!/usr/bin/env node
// Ad factory: ads.json -> one 1080x1080 PNG per variant, a contact sheet, and test-plan.csv.
// Usage: node tools/ad-factory/render-ads.mjs <ads.json> [outDir]
import fs from "node:fs";
import path from "node:path";
import { loadBrand, imgUrl, esc, emphasise, baseCss, screenshotAll } from "../lib/render-html.mjs";

const S = 1080, M = 72;
const file = process.argv[2];
if (!file) {
  console.error("Usage: node tools/ad-factory/render-ads.mjs <ads.json> [outDir]");
  process.exit(2);
}
const spec = JSON.parse(fs.readFileSync(file, "utf8"));
const root = process.cwd();
const brand = loadBrand(path.resolve(root, spec.brand || "brand/brewlane.json"));
const c = brand.colors;
const outDir = process.argv[3] || path.join(path.dirname(file), "out");

const css = `${baseCss(brand, S, S)}
.a{position:relative;width:${S}px;height:${S}px;overflow:hidden}
.mark{font-family:'${brand.fonts.head}',serif;font-size:40px;font-weight:700;letter-spacing:-0.03em}
.mark i{color:${c.accent};font-style:normal}
.ph{position:absolute;inset:0;background-size:cover;background-position:center}
.chip{display:inline-block;background:${c.accent};color:#fff;font-weight:700;font-size:28px;padding:14px 26px;border-radius:999px;letter-spacing:.02em}
.sub{font-size:34px;line-height:1.35}`;

const mark = (light) => `<div class="mark" style="color:${light ? c.paper : c.ink}">${esc(brand.wordmark).replace(/(lane)$/, `<i style="color:${light ? "#F2A58F" : c.accent}">$1</i>`)}</div>`;

// Three visual templates so the visual can be tested separately from the copy.
const T = {
  // Full-bleed product photo, copy on a dark band at the bottom.
  photo: (v) => `<div class="a">
    <div class="ph" style="background-image:url('${imgUrl(v.photo, root)}');background-position:${v.pos || "center"}"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(28,18,13,.55) 0%,rgba(28,18,13,0) 25%,rgba(28,18,13,0) 45%,rgba(28,18,13,.92) 78%)"></div>
    <div style="position:absolute;top:${M}px;left:${M}px">${mark(true)}</div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:${M}px;color:${c.paper}">
      <div class="h" style="font-size:${v.size || 84}px;margin-bottom:30px">${emphasise(v.headline, v.em)}</div>
      ${v.offer ? `<span class="chip">${esc(v.offer)}</span>` : ""}
    </div>
  </div>`,

  // Text only on brand colour. Fast to make, good for testing hooks.
  type: (v) => `<div class="a" style="background:${v.bg === "accent" ? c.accent : c.paper};color:${v.bg === "accent" ? "#fff" : c.ink}">
    <div style="position:absolute;top:${M}px;left:${M}px">${mark(v.bg === "accent")}</div>
    <div style="position:absolute;left:${M}px;right:${M}px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">
      <div class="h" style="font-size:${v.size || 104}px">${emphasise(v.headline, v.em).replace(/<em>/g, v.bg === "accent" ? '<em style="color:#2B1D16">' : "<em>")}</div>
      ${v.sub ? `<div class="sub" style="margin-top:36px;opacity:.85;max-width:820px">${esc(v.sub)}</div>` : ""}
    </div>
    ${v.offer ? `<div style="position:absolute;left:${M}px;bottom:${M}px"><span class="chip" style="${v.bg === "accent" ? `background:${c.ink}` : ""}">${esc(v.offer)}</span></div>` : ""}
  </div>`,

  // Photo on the right, copy on the left.
  split: (v) => `<div class="a" style="background:${c.paper}">
    <div class="ph" style="left:50%;background-image:url('${imgUrl(v.photo, root)}');background-position:${v.pos || "center"}"></div>
    <div style="position:absolute;top:${M}px;left:${M}px">${mark(false)}</div>
    <div style="position:absolute;left:${M}px;width:440px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">
      <div class="h" style="font-size:${v.size || 72}px">${emphasise(v.headline, v.em)}</div>
      ${v.sub ? `<div class="sub" style="margin-top:30px;font-size:30px;color:#4A3A30">${esc(v.sub)}</div>` : ""}
    </div>
    ${v.offer ? `<div style="position:absolute;left:${M}px;bottom:${M}px"><span class="chip">${esc(v.offer)}</span></div>` : ""}
  </div>`,
};

const pages = spec.variants.map((v) => {
  if (!T[v.template]) throw new Error(`Unknown template "${v.template}" in ${v.id}`);
  return {
    html: `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${T[v.template](v)}</body></html>`,
    out: path.join(outDir, `${v.id}.png`),
  };
});
await screenshotAll(pages, { width: S, height: S });

// Test plan: one row per variant, with what it tests and what decides it.
const csvEsc = (s = "") => `"${String(s).replace(/"/g, '""')}"`;
const header = ["round", "variant_id", "angle", "hook_type", "template", "image_headline", "primary_text", "meta_headline", "cta", "tests", "decide_on"];
const rows = spec.variants.map((v) =>
  [v.round, v.id, v.angle, v.hookType, v.template, v.headline, v.primaryText, v.metaHeadline, v.cta, v.tests, v.decideOn].map(csvEsc).join(",")
);
fs.writeFileSync(path.join(outDir, "test-plan.csv"), [header.join(","), ...rows].join("\n") + "\n");
console.log("wrote", path.join(outDir, "test-plan.csv"));

// Contact sheet so the whole set can be reviewed at a glance.
const cols = 4, cell = 360, gap = 16, label = 40;
const nrows = Math.ceil(spec.variants.length / cols);
const W = cols * cell + (cols + 1) * gap, H = nrows * (cell + label) + (nrows + 1) * gap;
const sheet = `<!doctype html><html><head><style>${baseCss(brand, W, H)}
.g{display:grid;grid-template-columns:repeat(${cols},${cell}px);gap:${gap}px;padding:${gap}px}
.g img{width:${cell}px;height:${cell}px;display:block;border-radius:8px}
figure{margin:0}
.g div{font-size:18px;font-weight:600;height:${label}px;padding-top:8px}</style></head><body><div class="g">
${spec.variants.map((v) => `<figure><img src="${imgUrl(path.join(outDir, v.id + ".png"), root)}"><div>${esc(v.id)}</div></figure>`).join("")}
</div></body></html>`;
await screenshotAll([{ html: sheet, out: path.join(outDir, "_contact-sheet.jpg") }], { width: W, height: H });
