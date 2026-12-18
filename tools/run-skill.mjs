#!/usr/bin/env node
// Run any skill in this repo against an input file with the Claude API.
// Usage: node tools/run-skill.mjs <skill-name> <input-file> [--brand brand/brewlane.md] [--out output.md]
// Auth: `ant auth login`, or set ANTHROPIC_API_KEY.
import fs from "node:fs";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";

const args = process.argv.slice(2);
const flag = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 ? args.splice(i, 2)[1] : dflt;
};
const brandPath = flag("--brand", "brand/brewlane.md");
const outPath = flag("--out");
const [skill, inputFile] = args;
if (!skill || !inputFile) {
  console.error("Usage: node tools/run-skill.mjs <skill-name> <input-file> [--brand file] [--out file]");
  console.error("Skills:", fs.readdirSync("skills").join(", "));
  process.exit(2);
}

const strip = (s) => s.replace(/^---[\s\S]*?---\s*/, "");
const skillText = strip(fs.readFileSync(path.join("skills", skill, "SKILL.md"), "utf8"));
const voiceText = skill === "brand-voice" ? "" : strip(fs.readFileSync("skills/brand-voice/SKILL.md", "utf8"));
const brandText = fs.readFileSync(brandPath, "utf8");
const input = fs.readFileSync(inputFile, "utf8");

const system = [
  skillText,
  voiceText && `# Voice rules (apply to all copy)\n${voiceText}`,
  `# Brand brief\n${brandText}`,
].filter(Boolean).join("\n\n");

const client = new Anthropic();
const stream = client.beta.messages.stream({
  model: "claude-opus-5-5",
  max_tokens: 64000,
  thinking: { type: "adaptive" },
  output_config: { effort: "high" },
  betas: ["server-side-fallback-2026-07-01"],
  fallbacks: "default",
  system,
  messages: [{ role: "user", content: input }],
});

stream.on("text", (t) => process.stdout.write(t));
const msg = await stream.finalMessage();

if (msg.stop_reason === "refusal") {
  console.error("\nClaude declined this request:", msg.stop_details?.category ?? "unknown");
  process.exit(1);
}
if (outPath) {
  const text = msg.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  fs.writeFileSync(outPath, text);
  console.error(`\nSaved to ${outPath}`);
}
