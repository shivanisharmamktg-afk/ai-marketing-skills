#!/usr/bin/env node
// Content studio: one campaign pack (JSON) -> a ready-to-post folder.
//   1. Slop-checks every piece of copy
//   2. Renders the carousel (4:5)
//   3. Renders every ad in every size (1:1, 4:5, 9:16) + contact sheet + test plan
//   4. Renders a captioned Reel (MP4 + cover)
//   5. Writes captions, a posting schedule and a review checklist, then zips it all
//
// Usage: node tools/studio/studio.mjs <pack.json> [outDir] [--strict]
// Make the pack by hand, in Claude with the skills, or from a brief with tools/studio/write-pack.mjs.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { check } from "../slop-check/slop-check.mjs";
import { renderCarousel } from "../carousel/carousel.mjs";
import { renderAds } from "../ad-factory/ads.mjs";
import { renderReel } from "../reel/reel.mjs";

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const [file, outArg] = args.filter((a) => !a.startsWith("--"));
if (!file) {
  console.error("Usage: node tools/studio/studio.mjs <pack.json> [outDir] [--strict]");
  process.exit(2);
}
const pack = JSON.parse(fs.readFileSync(file, "utf8"));
const root = process.cwd();
const out = outArg || path.join("output", pack.name);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const brand = pack.brand || "brand/brewlane.json";
const step = (n, msg) => console.log(`\n[${n}/5] ${msg}`);

// ---------- 1. Slop check ----------
step(1, "Checking copy for AI tells");
const pieces = [];
const add = (where, text) => text && pieces.push({ where, text: String(text) });
(pack.carousel?.slides || []).forEach((s, i) =>
  add(`carousel slide ${i + 1}`, [s.kicker, s.title, s.body, s.label, ...(s.items || []), s.left?.text, s.right?.text].filter(Boolean).join("\n"))
);
(pack.ads?.variants || []).forEach((v) => add(`ad ${v.id}`, [v.headline, v.sub, v.primaryText, v.metaHeadline].filter(Boolean).join("\n")));
(pack.reel?.scenes || []).forEach((s, i) => add(`reel scene ${i + 1}`, [s.text, s.sub].filter(Boolean).join("\n")));
Object.entries(pack.captions || {}).forEach(([k, v]) => add(`caption: ${k}`, v));

let report = `# Copy check\n\nEvery piece of copy in this pack, scored by tools/slop-check (100 = no AI tells found).\n\n| Piece | Score | Flags |\n|---|---|---|\n`;
let worst = 100;
for (const p of pieces) {
  const r = check(p.text);
  worst = Math.min(worst, r.score);
  const flags = r.findings.map((f) => `${f.rule}: "${f.match}"`).join("; ") || "-";
  report += `| ${p.where} | ${r.score} | ${flags.replace(/\|/g, "/")} |\n`;
}
fs.writeFileSync(path.join(out, "copy-check.md"), report);
console.log(`   ${pieces.length} pieces checked, lowest score ${worst}/100`);
if (strict && worst < 80) {
  console.error("   --strict: fix the flagged copy (see copy-check.md) and run again.");
  process.exit(1);
}

// ---------- 2. Carousel ----------
step(2, "Rendering carousel");
if (pack.carousel) await renderCarousel({ ...pack.carousel, brand }, path.join(out, "carousel"), root);

// ---------- 3. Ads ----------
step(3, "Rendering ads in every size");
if (pack.ads) await renderAds({ ...pack.ads, brand }, path.join(out, "ads"), { sizes: pack.ads.sizes || ["square", "portrait", "story"], root });

// ---------- 4. Reel ----------
step(4, "Rendering Reel");
if (pack.reel) await renderReel({ ...pack.reel, brand, name: "reel" }, path.join(out, "reel"), root);

// ---------- 5. Captions, schedule, checklist, zip ----------
step(5, "Writing captions, schedule and review checklist");
let caps = `# Captions\n\n`;
for (const [k, v] of Object.entries(pack.captions || {})) caps += `## ${k}\n\n${v}\n\n`;
fs.writeFileSync(path.join(out, "captions.md"), caps);

const csv = (s = "") => `"${String(s).replace(/"/g, '""')}"`;
const sched = ["day,time,platform,asset,caption"].concat(
  (pack.schedule || []).map((r) => [r.day, r.time, r.platform, r.asset, r.caption].map(csv).join(","))
);
fs.writeFileSync(path.join(out, "schedule.csv"), sched.join("\n") + "\n");

const count = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { recursive: true }).filter((f) => /\.(png|jpg|mp4)$/.test(f)).length : 0);
fs.writeFileSync(
  path.join(out, "README.md"),
  `# ${pack.title || pack.name}

${pack.brief ? `**Brief:** ${pack.brief}\n\n` : ""}| Folder | What's in it |
|---|---|
| carousel/ | ${count(path.join(out, "carousel"))} slides, 1080x1350 |
| ads/ | ${count(path.join(out, "ads"))} files: every variant in 1:1, 4:5 and 9:16, contact sheet, test-plan.csv |
| reel/ | reel.mp4 (1080x1920, no audio: add trending audio in Instagram) + cover.jpg |
| captions.md | Caption for each post |
| schedule.csv | When and where each piece goes |
| copy-check.md | AI-tell score for every piece of copy (lowest: ${worst}/100) |

## Before posting
- [ ] Read every caption aloud once
- [ ] Check every fact and price against the brand brief
- [ ] Add audio to the Reel in the Instagram app
- [ ] Check 9:16 ads in Ads Manager preview (UI overlays)
- [ ] Get sign-off from the brand owner
`
);

const zipName = `${pack.name}-post-pack.zip`;
execFileSync("zip", ["-qr", zipName, "."], { cwd: out });
console.log(`\nDone. Post pack: ${out}/  (zipped: ${path.join(out, zipName)})`);
