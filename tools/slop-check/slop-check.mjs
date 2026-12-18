#!/usr/bin/env node
// slop-check: flags the patterns that make marketing copy read as AI-written.
// Usage: node tools/slop-check/slop-check.mjs <file.md|file.txt> [--json]
//        echo "text" | node tools/slop-check/slop-check.mjs -
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const RULES = JSON.parse(fs.readFileSync(path.join(here, "rules.json"), "utf8"));

export function check(text) {
  const findings = [];
  const lines = text.split(/\r?\n/);

  lines.forEach((line, i) => {
    const n = i + 1;
    for (const rule of RULES.patterns) {
      const re = new RegExp(rule.pattern, "gi");
      let m;
      while ((m = re.exec(line)) !== null) {
        findings.push({ line: n, rule: rule.id, match: m[0], why: rule.why, fix: rule.fix });
        if (!re.global) break;
      }
    }
    // Headlines with exclamation marks
    if (/^#{1,3}\s.*!/.test(line)) {
      findings.push({ line: n, rule: "hype-headline", match: line.trim(), why: "Exclamation mark in a headline reads as hype.", fix: "Remove it. Let the words do the work." });
    }
    // Emoji used as bullets
    if (/^\s*(\p{Extended_Pictographic})\s/u.test(line)) {
      findings.push({ line: n, rule: "emoji-bullet", match: line.trim().slice(0, 40), why: "Emoji bullets are a common AI/LinkedIn template tell.", fix: "Use plain lines or a simple dash." });
    }
  });

  // Em-dash density across the whole text
  const words = (text.match(/\S+/g) || []).length;
  const dashes = (text.match(/\u2014/g) || []).length;
  if (dashes > 0 && dashes / Math.max(words, 1) > RULES.emDashPerWord) {
    findings.push({ line: 0, rule: "em-dash-heavy", match: `${dashes} em-dashes in ${words} words`, why: "Heavy em-dash use is one of the most recognised AI tells.", fix: "Use full stops, commas or brackets instead." });
  }

  // Moralising last line
  const last = lines.map((l) => l.trim()).filter(Boolean).pop() || "";
  if (new RegExp(RULES.moralEnding, "i").test(last)) {
    findings.push({ line: lines.lastIndexOf(lines.filter((l) => l.trim()).pop()) + 1, rule: "moral-ending", match: last.slice(0, 80), why: "Ending by stating the lesson is the strongest structural AI tell.", fix: "Delete the line and end on the last concrete fact." });
  }

  const score = Math.max(0, 100 - findings.length * RULES.penaltyPerFinding);
  return { score, words, findings };
}

function main() {
  const args = process.argv.slice(2);
  const asJson = args.includes("--json");
  const file = args.find((a) => !a.startsWith("--"));
  if (!file) {
    console.error("Usage: node slop-check.mjs <file|-> [--json]");
    process.exit(2);
  }
  const text = file === "-" ? fs.readFileSync(0, "utf8") : fs.readFileSync(file, "utf8");
  const result = check(text);

  if (asJson) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(`\nHuman score: ${result.score}/100  (${result.words} words, ${result.findings.length} flags)\n`);
    for (const f of result.findings) {
      const where = f.line ? `line ${f.line}` : "whole text";
      console.log(`- [${f.rule}] ${where}: "${f.match}"\n    why: ${f.why}\n    fix: ${f.fix}`);
    }
    if (!result.findings.length) console.log("No AI tells found. Still read it aloud once.");
  }
  process.exit(result.score >= RULES.passScore ? 0 : 1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
