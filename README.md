# AI marketing skills

A working toolkit for AI-assisted content marketing: Claude skills, small Node tools and n8n workflows that take a brief or a long piece of content and turn it into finished, on-brand posts, ads and articles.

Everything runs on one made-up brand, **Brewlane** (a Bengaluru specialty coffee D2C brand), so you can see real inputs and real outputs side by side. Swap [`brand/brewlane.md`](brand/brewlane.md) and [`brand/brewlane.json`](brand/brewlane.json) for your own brand and the rest keeps working.

![Carousel rendered by tools/carousel](examples/carousel/out/cafe-habit/_preview.jpg)

## What's inside

| # | Project | What it does | Type | Example output |
|---|---|---|---|---|
| A | [Brand voice kit](skills/brand-voice/SKILL.md) + [slop checker](tools/slop-check/) | Writes in the brand's voice, then flags the patterns that make copy read as AI-written. The checker is a tested CLI that scores copy out of 100. | Skill + Node tool | [before / after](examples/brand-voice/) |
| B | [Repurposing engine](skills/repurpose/SKILL.md) | Turns one transcript into a week of content: carousel, 2 Reels, LinkedIn, thread, newsletter, quote cards and a posting plan. | Skill + n8n workflow | [content pack](examples/repurpose/content-pack.md) |
| C | [Carousel generator](skills/carousel/SKILL.md) | Copy goes in as JSON, finished 1080x1350 slides come out in the brand's fonts, colours and photo style. | Skill + Node tool | [6 slides](examples/carousel/out/cafe-habit/) |
| D | [Ad variant factory](skills/ad-variants/SKILL.md) | One brief becomes a structured test: angles, then hooks, then visuals, with rendered ads and a CSV test plan. | Skill + Node tool | [10 ads + test plan](examples/ad-variants/out/) |
| E | [Content ideas engine](skills/content-ideas/SKILL.md) | Pillar-first Instagram ideation with three hook types and a Problem, Pursuit, Payoff arc. Runs weekly on Reddit trends. | Skill + n8n workflow | [idea cards + full build](examples/content-ideas/idea-cards.md) |
| F | [Answer-first blog (AEO / GEO)](skills/aeo-blog/SKILL.md) | Articles built to be cited by ChatGPT, Perplexity and Google AI Overviews: question H1, 40 to 60 word answer, sourced claims, FAQ schema. | Skill | [article + handoff](examples/aeo-blog/how-long-do-coffee-beans-stay-fresh.md) |
| G | [LinkedIn posts](skills/linkedin-post/SKILL.md) | Hook and format rules for the feed, plus structure rules from 2026 research on what separates human from AI writing. | Skill | [critique + rewrite](examples/linkedin-post/before-after.md) |

![Ad variants rendered by tools/ad-factory](examples/ad-variants/out/_contact-sheet.jpg)

## Why these seven

I read current job descriptions for content, social, growth and AI marketing roles (India and global, December 2026) and built for what they ask for most:

| What JDs ask for | Where it's covered |
|---|---|
| A daily AI stack for content, and knowing where AI helps and where it doesn't | All skills. Each one has explicit "don't invent" guardrails and a human review step. |
| Repurposing long-form into carousels, Reels, posts and newsletters | B, C |
| Writing prompts that hold brand voice, and editing AI output to a high standard | A, G |
| Building your own automations (n8n, Zapier, Claude Code, APIs) | B, E workflows, `tools/` |
| Ad creative and copy variants for testing | D |
| AEO / GEO: getting cited in AI search | F |
| Founder-led content | G |

## Quick start

Needs Node 20+.

```bash
npm install
npx playwright install chromium     # once, for rendering images

# Check copy for AI tells
node tools/slop-check/slop-check.mjs examples/brand-voice/before.md

# Render a carousel from JSON
node tools/carousel/render.mjs examples/carousel/cafe-habit.json

# Render ad variants + test plan
node tools/ad-factory/render-ads.mjs examples/ad-variants/ads.json

# Run any skill with the Claude API
ant auth login        # or: export ANTHROPIC_API_KEY=...
node tools/run-skill.mjs repurpose examples/repurpose/transcript.md --out pack.md

# Tests
npm test
```

### Using the skills in Claude
Each folder in `skills/` is a standard Claude skill (a `SKILL.md` with a name and description). Upload the folder in Claude's skill settings, or copy it into `.claude/skills/` for Claude Code, and Claude will use it when the task matches.

### Using the n8n workflows
See [`workflows/n8n/`](workflows/n8n/README.md). Import the JSON, add your Anthropic key and Google credentials, paste your Sheet or Drive folder link, done.

## How it fits together

```
brief / transcript / trend feed
        │
        ▼
  skills/ (what to write, and the rules)  ──►  tools/slop-check (is it human?)
        │
        ├──► tools/carousel     → slides PNG
        ├──► tools/ad-factory   → ads PNG + test-plan.csv
        └──► workflows/n8n      → Google Sheet / review email
                                         │
                                         ▼
                                  a person reviews and posts
```

Nothing posts automatically. Every flow ends with a person reviewing the output.

## Repo map

```
brand/          demo brand brief (text) and design tokens (JSON)
skills/         7 Claude skills
tools/          slop-check, carousel renderer, ad factory, run-skill CLI
workflows/n8n/  importable n8n workflows
examples/       real inputs and outputs for every project
assets/photos/  stock photos used in examples (Pixabay, credits in credits.json)
```

## Notes
- Brewlane, its founder and its numbers are made up for demonstration.
- Photos are from Pixabay under the Pixabay Content License. See [`assets/photos/credits.json`](assets/photos/credits.json).
- The `[SOURCE NEEDED]` flags in the blog example are deliberate: the skill never invents citations.

Built by Shivani Sharma.
