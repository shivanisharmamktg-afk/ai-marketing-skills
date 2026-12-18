// Ad factory module: variants -> PNGs in any size, a contact sheet, and test-plan.csv.
import fs from "node:fs";
import path from "node:path";
import { loadBrand, imgUrl, esc, emphasise, baseCss, screenshotAll } from "../lib/render-html.mjs";

export const SIZES = {
  square: { w: 1080, h: 1080, use: "Feed 1:1" },
  portrait: { w: 1080, h: 1350, use: "Feed 4:5" },
  story: { w: 1080, h: 1920, use: "Stories / Reels 9:16" },
};

function adHtml(v, brand, w, h, root) {
  const c = brand.colors;
  const M = 72;
  const tall = h > w * 1.4; // 9:16
  // Story placements: keep copy out of the top 250px and bottom 340px (app UI covers them).
  const safeTop = tall ? 250 : M, safeBottom = tall ? 340 : M;
  const scale = (tall ? 1.12 : h > w ? 1.06 : 1) * (v.template === "type" && h > w ? 1.15 : 1);
  const hs = (n) => Math.round(n * scale);
  const css = `${baseCss(brand, w, h)}
.a{position:relative;width:${w}px;height:${h}px;overflow:hidden}
.mark{font-family:'${brand.fonts.head}',serif;font-size:40px;font-weight:700;letter-spacing:-0.03em}
.ph{position:absolute;inset:0;background-size:cover;background-position:center}
.chip{display:inline-block;background:${c.accent};color:#fff;font-weight:700;font-size:28px;padding:14px 26px;border-radius:999px;letter-spacing:.02em}
.sub{font-size:34px;line-height:1.35}`;
  const mark = (light) =>
    `<div class="mark" style="color:${light ? c.paper : c.ink}">${esc(brand.wordmark).replace(/(lane)$/, `<i style="font-style:normal;color:${light ? "#F2A58F" : c.accent}">$1</i>`)}</div>`;
  const logoPos = `position:absolute;top:${tall ? safeTop - 90 : M}px;left:${M}px`;

  const T = {
    photo: () => `<div class="a">
      <div class="ph" style="background-image:url('${imgUrl(v.photo, root)}');background-position:${v.pos || "center"}"></div>
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(28,18,13,.55) 0%,rgba(28,18,13,0) 22%,rgba(28,18,13,0) ${tall ? 40 : 45}%,rgba(28,18,13,.92) ${tall ? 70 : 78}%)"></div>
      <div style="${logoPos}">${mark(true)}</div>
      <div style="position:absolute;left:${M}px;right:${M}px;bottom:${safeBottom}px;color:${c.paper}">
        <div class="h" style="font-size:${hs(v.size || 84)}px;margin-bottom:30px">${emphasise(v.headline, v.em)}</div>
        ${v.sub && tall ? `<div class="sub" style="margin-bottom:30px;opacity:.9">${esc(v.sub)}</div>` : ""}
        ${v.offer ? `<span class="chip">${esc(v.offer)}</span>` : ""}
      </div>
    </div>`,

    type: () => {
      const accent = v.bg === "accent";
      return `<div class="a" style="background:${accent ? c.accent : c.paper};color:${accent ? "#fff" : c.ink}">
      <div style="${logoPos}">${mark(accent)}</div>
      <div style="position:absolute;left:${M}px;right:${M}px;top:${safeTop}px;bottom:${safeBottom}px;display:flex;flex-direction:column;justify-content:center">
        <div class="h" style="font-size:${hs(v.size || 104)}px">${emphasise(v.headline, v.em).replace(/<em>/g, accent ? '<em style="color:#2B1D16">' : "<em>")}</div>
        ${v.sub ? `<div class="sub" style="margin-top:36px;opacity:.85;max-width:820px">${esc(v.sub)}</div>` : ""}
      </div>
      ${v.offer ? `<div style="position:absolute;left:${M}px;bottom:${safeBottom}px"><span class="chip" style="${accent ? `background:${c.ink}` : ""}">${esc(v.offer)}</span></div>` : ""}
    </div>`;
    },

    // Photo right (square/portrait) or photo top (story), copy in the other half.
    split: () => {
      const vert = h > w; // stack on 4:5 and 9:16
      const photoBox = vert ? `left:0;right:0;top:0;height:${Math.round(h * (tall ? 0.5 : 0.48))}px` : "left:50%;top:0;right:0;bottom:0";
      const textBox = vert
        ? `left:${M}px;right:${M}px;top:${Math.round(h * (tall ? 0.5 : 0.48)) + 50}px;bottom:${safeBottom + 100}px`
        : `left:${M}px;width:440px;top:0;bottom:0`;
      return `<div class="a" style="background:${c.paper}">
      <div class="ph" style="${photoBox};background-image:url('${imgUrl(v.photo, root)}');background-position:${v.pos || "center"}"></div>
      <div style="${logoPos}">${mark(vert)}</div>
      <div style="position:absolute;${textBox};display:flex;flex-direction:column;justify-content:center">
        <div class="h" style="font-size:${vert ? hs(84) : v.size || 72}px">${emphasise(v.headline, v.em)}</div>
        ${v.sub ? `<div class="sub" style="margin-top:30px;font-size:${vert ? 34 : 30}px;color:#4A3A30">${esc(v.sub)}</div>` : ""}
      </div>
      ${v.offer ? `<div style="position:absolute;left:${M}px;bottom:${safeBottom}px"><span class="chip">${esc(v.offer)}</span></div>` : ""}
    </div>`;
    },
  };
  if (!T[v.template]) throw new Error(`Unknown template "${v.template}" in ${v.id}`);
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${T[v.template]()}</body></html>`;
}

/**
 * Render every variant in every requested size.
 * sizes: keys of SIZES. Output: <outDir>/<id>.png for one size, or <outDir>/<size>/<id>.png for several.
 */
export async function renderAds(spec, outDir, { sizes = ["square"], root = process.cwd(), sheet = true } = {}) {
  const brand = loadBrand(path.resolve(root, spec.brand || "brand/brewlane.json"));
  const files = [];
  for (const size of sizes) {
    const { w, h } = SIZES[size];
    const dir = sizes.length > 1 ? path.join(outDir, size) : outDir;
    const pages = spec.variants.map((v) => ({ html: adHtml(v, brand, w, h, root), out: path.join(dir, `${v.id}.png`) }));
    await screenshotAll(pages, { width: w, height: h });
    files.push(...pages.map((p) => p.out));
  }

  // Test plan: one row per variant, with what it tests and what decides it.
  const csvEsc = (s = "") => `"${String(s ?? "").replace(/"/g, '""')}"`;
  const header = ["round", "variant_id", "angle", "hook_type", "template", "image_headline", "primary_text", "meta_headline", "cta", "tests", "decide_on"];
  const rows = spec.variants.map((v) =>
    [v.round, v.id, v.angle, v.hookType, v.template, v.headline, v.primaryText, v.metaHeadline, v.cta, v.tests, v.decideOn].map(csvEsc).join(",")
  );
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "test-plan.csv"), [header.join(","), ...rows].join("\n") + "\n");

  if (sheet) {
    const first = sizes[0];
    const dir = sizes.length > 1 ? path.join(outDir, first) : outDir;
    const { w, h } = SIZES[first];
    const cols = 4, cell = 360, gap = 16, label = 40, ch = Math.round((cell * h) / w);
    const nrows = Math.ceil(spec.variants.length / cols);
    const W = cols * cell + (cols + 1) * gap, H = nrows * (ch + label) + (nrows + 1) * gap;
    const html = `<!doctype html><html><head><style>${baseCss(brand, W, H)}
figure{margin:0}.g{display:grid;grid-template-columns:repeat(${cols},${cell}px);gap:${gap}px;padding:${gap}px}
.g img{width:${cell}px;height:${ch}px;display:block;border-radius:8px}
.g div{font-size:18px;font-weight:600;height:${label}px;padding-top:8px}</style></head><body><div class="g">
${spec.variants.map((v) => `<figure><img src="${imgUrl(path.join(dir, v.id + ".png"), root)}"><div>${esc(v.id)}</div></figure>`).join("")}
</div></body></html>`;
    await screenshotAll([{ html, out: path.join(outDir, "_contact-sheet.jpg") }], { width: W, height: H });
  }
  return files;
}
