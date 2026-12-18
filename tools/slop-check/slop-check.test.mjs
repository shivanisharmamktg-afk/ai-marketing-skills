import { test } from "node:test";
import assert from "node:assert/strict";
import { check } from "./slop-check.mjs";

test("flags stock AI words and moral endings", () => {
  const r = check("In today's fast-paced world, we elevate your mornings.\nIt's not just coffee, it's a ritual.\nAt the end of the day, quality matters.");
  const ids = r.findings.map((f) => f.rule);
  assert.ok(ids.includes("ai-word"));
  assert.ok(ids.includes("ai-phrase"));
  assert.ok(ids.includes("not-x-but-y"));
  assert.ok(ids.includes("moral-ending"));
  assert.ok(r.score < 80);
});

test("passes plain, specific copy", () => {
  const r = check("Roasted on Tuesday in Bengaluru.\nAt your door by Friday.\nRs 450 for 10 drip bags. Hot water and a mug, that's it.");
  assert.equal(r.findings.length, 0);
  assert.equal(r.score, 100);
});

test("flags heavy em-dash use", () => {
  const r = check("Coffee \u2014 good coffee \u2014 should be easy \u2014 always.");
  assert.ok(r.findings.some((f) => f.rule === "em-dash-heavy"));
});
