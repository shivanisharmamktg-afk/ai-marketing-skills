#!/usr/bin/env node
// Ad factory CLI: ads.json -> PNG per variant (per size), contact sheet, test-plan.csv.
// Usage: node tools/ad-factory/render-ads.mjs <ads.json> [outDir] [--sizes square,portrait,story]
import fs from "node:fs";
import path from "node:path";
import { renderAds, SIZES } from "./ads.mjs";

const args = process.argv.slice(2);
const si = args.indexOf("--sizes");
const sizes = si >= 0 ? args.splice(si, 2)[1].split(",") : ["square"];
const [file, outArg] = args;
if (!file) {
  console.error(`Usage: node tools/ad-factory/render-ads.mjs <ads.json> [outDir] [--sizes ${Object.keys(SIZES).join(",")}]`);
  process.exit(2);
}
for (const s of sizes) if (!SIZES[s]) throw new Error(`Unknown size "${s}". Use: ${Object.keys(SIZES).join(", ")}`);
const spec = JSON.parse(fs.readFileSync(file, "utf8"));
await renderAds(spec, outArg || path.join(path.dirname(file), "out"), { sizes });
