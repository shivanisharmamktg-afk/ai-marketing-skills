#!/usr/bin/env node
// Carousel renderer: slides JSON -> 1080x1350 PNGs in the brand's look.
// Usage: node tools/carousel/render.mjs <carousel.json> [outDir]
import fs from "node:fs";
import path from "node:path";
import { loadBrand, imgUrl, esc, emphasise, baseCss, screenshotAll } from "../lib/render-html.mjs";

const W = 1080, H = 1350, M = 88;

const file = process.argv[2];
if (!file) {
  console.error("Usage: node tools/carousel/render.mjs <carousel.json> [outDir]");
  process.exit(2);
}
const spec = JSON.parse(fs.readFileSync(file, "utf8"));
const root = process.cwd();
const brand = loadBrand(path.resolve(root, spec.brand || "brand/brewlane.json"));
const c = brand.colors;
const outDir = process.argv[3] || path.join(path.dirname(file), "out", spec.name);
const total = spec.slides.length;

const css = `${baseCss(brand, W, H)}
.s{position:relative;width:${W}px;height:${H}px;padding:${M}px;overflow:hidden}
.paper{background:${c.paper}}
.sand{background:${c.sand}}
.ink{background:${c.ink};color:${c.paper}}
.top{position:absolute;top:${M - 20}px;left:${M}px;right:${M}px;display:flex;justify-content:space-between;align-items:center;font-size:26px;font-weight:600;z-index:3}
.mark{font-family:'${brand.fonts.head}',serif;font-size:40px;font-weight:700;letter-spacing:-0.03em}
.mark i{color:${c.accent};font-style:normal}
.ink .photo~.top .mark i{color:#F2A58F}
.count{font-variant-numeric:tabular-nums;opacity:.6;letter-spacing:.04em}
.kicker{font-size:28px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:${c.accent}}
.ink .kicker{color:#F2A58F}
.body{font-size:38px;line-height:1.4;max-width:860px}
.paper .body,.sand .body{color:#4A3A30}
.ink .body{color:#E9DFD2}
.foot{position:absolute;left:${M}px;right:${M}px;bottom:${M - 24}px;display:flex;justify-content:space-between;font-size:24px;opacity:.65;z-index:3}
.wrap{position:absolute;left:88px;right:88px;top:190px;bottom:170px;display:flex;flex-direction:column;justify-content:center}
.photo{position:absolute;inset:0;background-size:cover;background-position:center}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(28,18,13,.7) 0%,rgba(28,18,13,.05) 22%,rgba(28,18,13,.05) 38%,rgba(28,18,13,.82) 72%,rgba(28,18,13,.94) 100%)}
.frame{position:absolute;right:${M}px;bottom:${M + 40}px;width:400px;height:560px;border-radius:220px 220px 24px 24px;background-size:cover;background-position:center}
.li{display:flex;gap:36px;align-items:flex-start;padding:34px 0;border-top:2px solid rgba(43,29,22,.14)}
.li:last-child{border-bottom:2px solid rgba(43,29,22,.14)}
.ln{font-family:'${brand.fonts.head}',serif;font-size:64px;font-weight:600;color:${c.accent};width:70px;flex:none;line-height:1}
.lt{font-size:46px;line-height:1.32;padding-top:6px}
.lt b{font-weight:700}
.num{font-family:'${brand.fonts.head}',serif;font-weight:650;font-size:300px;line-height:.9;letter-spacing:-0.05em;color:${c.accent}}
.cmp{display:flex;gap:28px;margin-top:70px;align-items:stretch}
.cc{flex:1;border-radius:28px;padding:44px 40px;min-height:0}
.cc.old{background:rgba(43,29,22,.06)}
.cc.new{background:${c.ink};color:${c.paper}}
.cl{font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin-bottom:26px}
.old .cl{color:${c.muted}} .new .cl{color:#F2A58F}
.ct{font-family:'${brand.fonts.head}',serif;font-size:60px;line-height:1.12;font-weight:520}
.old .ct{color:${c.muted};text-decoration:line-through;text-decoration-thickness:3px;text-decoration-color:rgba(200,85,61,.7)}
.btnless{align-self:flex-start;display:inline-block;margin-top:56px;font-size:32px;font-weight:600;border-bottom:3px solid ${c.accent};padding-bottom:6px}`;

const mark = `<div class="mark">${esc(brand.wordmark).replace(/(lane)$/, "<i>$1</i>")}</div>`;
const top = (i) => `<div class="top">${mark}<div class="count">${i + 1} / ${total}</div></div>`;

const T = {
  cover: (s, i) => `<div class="s ink">
    ${s.photo ? `<div class="photo" style="background-image:url('${imgUrl(s.photo, root)}');background-position:${s.pos || "center"}"></div><div class="shade"></div>` : ""}
    ${top(i)}
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:${M + 70}px;z-index:2">
      ${s.kicker ? `<div class="kicker" style="margin-bottom:28px">${esc(s.kicker)}</div>` : ""}
      <div class="h" style="font-size:${s.size || 112}px">${emphasise(s.title, s.em)}</div>
    </div>
    <div class="foot" style="opacity:.8"><span>${esc(brand.handle)}</span><span>Swipe</span></div>
  </div>`,

  text: (s, i) => `<div class="s ${s.theme || "paper"}">
    ${top(i)}
    <div style="position:absolute;left:${M}px;right:${M}px;top:${s.photo ? 230 : 190}px;${s.photo ? "" : "bottom:170px;display:flex;flex-direction:column;justify-content:center"}">
      ${s.kicker ? `<div class="kicker" style="margin-bottom:30px">${esc(s.kicker)}</div>` : ""}
      <div class="h" style="font-size:${s.size || 92}px;max-width:${s.photo ? 860 : 900}px">${emphasise(s.title, s.em)}</div>
      ${s.body ? `<div class="body" style="margin-top:44px;${s.photo ? "max-width:470px;font-size:40px" : ""}">${emphasise(s.body)}</div>` : ""}
    </div>
    ${s.photo ? `<div class="frame" style="background-image:url('${imgUrl(s.photo, root)}');background-position:${s.pos || "center"}"></div>` : ""}
  </div>`,

  list: (s, i) => `<div class="s ${s.theme || "paper"}">
    ${top(i)}
    <div class="wrap">
      <div class="h" style="font-size:${s.size || 96}px;margin-bottom:56px">${emphasise(s.title, s.em)}</div>
      ${s.items.map((it, k) => `<div class="li"><div class="ln">${k + 1}</div><div class="lt">${emphasise(it)}</div></div>`).join("")}
    </div>
  </div>`,

  stat: (s, i) => `<div class="s ${s.theme || "sand"}">
    ${top(i)}
    <div class="wrap">
      <div class="num">${esc(s.number)}</div>
      <div class="h" style="font-size:64px;margin-top:40px;max-width:860px">${emphasise(s.label, s.em)}</div>
    </div>
    <div class="foot"><span>Source: ${esc(s.source || "[SOURCE NEEDED]")}</span></div>
  </div>`,

  compare: (s, i) => `<div class="s ${s.theme || "paper"}">
    ${top(i)}
    <div class="wrap">
      <div class="h" style="font-size:${s.size || 96}px">${emphasise(s.title, s.em)}</div>
      <div class="cmp">
        <div class="cc old"><div class="cl">${esc(s.left.label)}</div><div class="ct">${esc(s.left.text)}</div></div>
        <div class="cc new"><div class="cl">${esc(s.right.label)}</div><div class="ct">${emphasise(s.right.text, s.right.em)}</div></div>
      </div>
    </div>
  </div>`,

  cta: (s, i) => `<div class="s ink">
    ${top(i)}
    <div class="wrap">
      <div class="h" style="font-size:${s.size || 96}px">${emphasise(s.title, s.em)}</div>
      ${s.body ? `<div class="body" style="margin-top:48px">${emphasise(s.body)}</div>` : ""}
      ${s.action ? `<div class="btnless">${esc(s.action)}</div>` : ""}
    </div>
    <div class="foot"><span>${esc(brand.handle)}</span></div>
  </div>`,
};

const pages = spec.slides.map((s, i) => {
  if (!T[s.type]) throw new Error(`Unknown slide type "${s.type}" on slide ${i + 1}`);
  return {
    html: `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${T[s.type](s, i)}</body></html>`,
    out: path.join(outDir, `slide-${i + 1}.png`),
  };
});

await screenshotAll(pages, { width: W, height: H });
