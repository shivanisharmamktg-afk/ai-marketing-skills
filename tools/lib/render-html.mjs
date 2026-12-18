// Shared helpers: load a brand, turn image paths into data URLs, screenshot HTML to PNG.
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

export function loadBrand(brandPath) {
  return JSON.parse(fs.readFileSync(brandPath, "utf8"));
}

export function imgUrl(p, baseDir) {
  if (!p) return "";
  if (/^https?:/.test(p)) return p;
  const abs = path.resolve(baseDir, p);
  const ext = path.extname(abs).slice(1).replace("jpg", "jpeg");
  return `data:image/${ext};base64,${fs.readFileSync(abs).toString("base64")}`;
}

export const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Wrap the words listed in `em` with an accent-italic span.
export function emphasise(text = "", em) {
  let out = esc(text);
  for (const phrase of [].concat(em || [])) {
    if (phrase) out = out.replace(esc(phrase), `<em>${esc(phrase)}</em>`);
  }
  return out.replace(/\n/g, "<br>");
}

export function baseCss(brand, w, h) {
  const c = brand.colors;
  return `@import url('${brand.fonts.googleCss}');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px;overflow:hidden}
body{font-family:'${brand.fonts.body}',sans-serif;color:${c.ink};background:${c.paper};-webkit-font-smoothing:antialiased}
.h{font-family:'${brand.fonts.head}',serif;font-weight:560;letter-spacing:-0.01em;line-height:1.04;font-variation-settings:'opsz' 96}
em{white-space:nowrap;font-style:italic;color:${c.accent};font-weight:600}
.ink em{color:#F2A58F}`;
}

export async function screenshotAll(pages, { width, height, transparent = false }) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  for (const { html, out } of pages) {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await page.setContent(html, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const jpg = /\.jpe?g$/i.test(out);
    await page.screenshot({ path: out, type: jpg ? "jpeg" : "png", omitBackground: transparent && !jpg, ...(jpg ? { quality: 85 } : {}) });
    console.log("wrote", out);
  }
  await browser.close();
}
