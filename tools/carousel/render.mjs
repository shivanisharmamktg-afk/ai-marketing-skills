#!/usr/bin/env node
// Carousel renderer CLI. Usage: node tools/carousel/render.mjs <carousel.json> [outDir]
import fs from "node:fs";
import path from "node:path";
import { renderCarousel } from "./carousel.mjs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node tools/carousel/render.mjs <carousel.json> [outDir]");
  process.exit(2);
}
const spec = JSON.parse(fs.readFileSync(file, "utf8"));
await renderCarousel(spec, process.argv[3] || path.join(path.dirname(file), "out", spec.name));
