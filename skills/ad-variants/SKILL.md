---
name: ad-variants
description: Turn one ad brief into a structured set of Meta or Google ad variants (angles x hooks x formats), render static ads, and produce a test plan that says what each test will teach you.
---

# Ad variant factory

Performance teams don't need 50 random ad versions. They need a small set where each variant tests one thing, so the results actually teach you something.

## Inputs
- Brief: product, offer, audience, goal (sales, leads, installs), budget if known.
- Brand brief (demo: `brand/brewlane.md`).

## Step 1: Pick angles (3 to 4)
An angle is the reason someone would buy. Common ones:
- **Pain**: the problem they have now ("Rs 1,200 a week on cafe coffee").
- **Outcome**: life after buying ("cafe cup at your desk in 3 minutes").
- **Proof**: a specific fact that builds trust ("roast date on every pack").
- **Identity**: who they become ("the friend who knows good coffee").
- **Objection**: answer the reason they'd say no ("no machine needed").

Only use angles the brief supports with real proof.

## Step 2: Hooks per angle (3 each)
Each angle gets 3 hooks of different types: a statement, a question, a number. Hooks are the first line of primary text and the headline on the image. Under 8 words for image headlines.

## Step 3: Assemble variants
For each angle, write:
- Primary text (under 125 characters before "See more")
- Image headline (under 8 words)
- Meta headline (under 40 characters)
- CTA button (from Meta's list: Shop now, Learn more, Sign up, Get offer)

## Step 4: Test plan
Never change more than one thing between two variants you compare.
- **Round 1, angle test**: one hook per angle, same visual template. Learns which reason to buy works.
- **Round 2, hook test**: 3 hooks inside the winning angle.
- **Round 3, visual test**: winning copy on different templates (product, lifestyle, text-only).

For each round give: what's being tested, the variants, the metric that decides it (CTR for hooks, cost per purchase for angles), and a rough minimum spend or impressions before calling it.

## Output
1. Angle table with the proof behind each.
2. `ads.json` in the format `tools/ad-factory/render-ads.mjs` reads (see `examples/ad-variants/ads.json`).
3. Rendered ads (run the tool) and `test-plan.csv`.

## Guardrails
- No claim without proof from the brief. No fake reviews or fake scarcity.
- Check Meta's ad policies for the category (health, finance, education claims need extra care).
