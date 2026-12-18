#!/usr/bin/env node
// Brief -> campaign pack JSON, written by Claude using this repo's skills.
// Usage: node tools/studio/write-pack.mjs <brief.md> <pack-out.json> [--brand brand/brewlane.md]
// Then: node tools/studio/studio.mjs <pack-out.json>
// Auth: `ant auth login`, or set ANTHROPIC_API_KEY.
import fs from "node:fs";
import Anthropic from "@anthropic-ai/sdk";

const args = process.argv.slice(2);
const bi = args.indexOf("--brand");
const brandPath = bi >= 0 ? args.splice(bi, 2)[1] : "brand/brewlane.md";
const [briefFile, outFile] = args;
if (!briefFile || !outFile) {
  console.error("Usage: node tools/studio/write-pack.mjs <brief.md> <pack-out.json> [--brand file]");
  process.exit(2);
}

const strip = (s) => s.replace(/^---[\s\S]*?---\s*/, "");
const skill = (n) => strip(fs.readFileSync(`skills/${n}/SKILL.md`, "utf8"));
const photos = fs.readdirSync("assets/photos").filter((f) => /\.jpe?g$/.test(f)).map((f) => `assets/photos/${f}`);
const example = fs.readFileSync("examples/studio/drip-bag-launch.json", "utf8");

const system = `You write complete campaign packs for a rendering pipeline.
Follow these skills exactly:

# brand-voice
${skill("brand-voice")}

# carousel
${skill("carousel")}

# ad-variants
${skill("ad-variants")}

# content-ideas (for the Reel)
${skill("content-ideas")}

# Brand brief
${fs.readFileSync(brandPath, "utf8")}

# Output format
Reply with ONE JSON object and nothing else, in exactly the shape of this example:
${example}

Rules for the JSON:
- Use only these photo paths: ${photos.join(", ")}
- Carousel slide types: cover, text, list, stat, compare, cta. Ad templates: photo, type, split.
- Reel: 4 to 6 scenes, 2 to 3.5 seconds each, last scene type "end". Text under 9 words per scene.
- Every stat needs a real source from the brief. Otherwise don't use a stat slide.`;

const client = new Anthropic();
const stream = client.beta.messages.stream({
  model: "claude-opus-5-5",
  max_tokens: 64000,
  thinking: { type: "adaptive" },
  output_config: { effort: "high" },
  betas: ["server-side-fallback-2026-07-01"],
  fallbacks: "default",
  system,
  messages: [{ role: "user", content: fs.readFileSync(briefFile, "utf8") }],
});
const msg = await stream.finalMessage();
if (msg.stop_reason === "refusal") {
  console.error("Claude declined this request:", msg.stop_details?.category ?? "unknown");
  process.exit(1);
}
const text = msg.content.filter((b) => b.type === "text").map((b) => b.text).join("");
const pack = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
fs.writeFileSync(outFile, JSON.stringify(pack, null, 2));
console.log(`Wrote ${outFile}. Next: node tools/studio/studio.mjs ${outFile}`);
