# AI marketing skills

A working toolkit for AI-assisted content marketing: Claude skills, small Node tools and n8n workflows that take a brief or a long piece of content and turn it into finished, on-brand posts, ads and articles.

Everything runs on one made-up brand, **Brewlane** (a Bengaluru specialty coffee D2C brand), so you can see real inputs and real outputs side by side. Swap [`brand/brewlane.md`](brand/brewlane.md) and [`brand/brewlane.json`](brand/brewlane.json) for your own brand and the rest keeps working.

![Carousel rendered by tools/carousel](examples/carousel/out/cafe-habit/_preview.jpg)

## The flagship: content studio

One command turns a campaign pack into a ready-to-post folder:

```
brief ──► Claude + skills write the pack ──► slop check every line ──► carousel (4:5)
                                                                   ├─► every ad in 1:1, 4:5 and 9:16
                                                                   ├─► captioned Reel (MP4 + cover)
                                                                   └─► captions, schedule, review checklist, zip
```

```bash
node tools/studio/write-pack.mjs examples/studio/brief.md my-pack.json   # Claude writes the pack (needs API key)
node tools/studio/studio.mjs my-pack.json                                 # renders everything
```

The example run is in [`examples/studio/out/`](examples/studio/out/): 5 carousel slides, 12 ads (4 variants in 3 sizes), a 12-second Reel and the copy check. It takes about 40 seconds on a laptop.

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
| H | [Brand pitch](skills/brand-pitch/SKILL.md) | Brand context goes in. Out comes a brand read, 3 campaign ideas, one sample system built for that brand, and a pitch DM. | Skill | uses A to G + studio |
| I | [Content studio](tools/studio/) + [Reel maker](tools/reel/reel.mjs) | The whole pipeline above. | Node tools | [post pack](examples/studio/out/) |

![Ad variants rendered by tools/ad-factory](examples/ad-variants/out/_contact-sheet.jpg)

## Why these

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
| Ad copy, design and editing done by the marketer themselves | C, D, I |

## Pitching a brand with this kit

1. Run the **brand-pitch** skill with the brand's site, socials and the JD.
2. Copy `brand/brewlane.json`, change the colours and fonts to theirs, and point the pack at it.
3. Have Claude write a pack for one of the campaign ideas, then run the studio.
4. Send the short pitch DM with a link to the rendered pack, labelled as an unsolicited concept.

## Free tools
No subscriptions needed. See [`setup/free-tools.md`](setup/free-tools.md) for n8n on your laptop, Make and ManyChat free plans, and the Claude API.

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

# Full content studio run
node tools/studio/studio.mjs examples/studio/drip-bag-launch.json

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
skills/         8 Claude skills
tools/          studio, reel maker, slop-check, carousel renderer, ad factory, run-skill CLI
setup/          free tools setup guide
workflows/n8n/  importable n8n workflows
examples/       real inputs and outputs for every project
assets/photos/  stock photos used in examples (Pixabay, credits in credits.json)
```

## Notes
- Brewlane, its founder and its numbers are made up for demonstration.
- Photos are from Pixabay under the Pixabay Content License. See [`assets/photos/credits.json`](assets/photos/credits.json).
- The `[SOURCE NEEDED]` flags in the blog example are deliberate: the skill never invents citations.

Built by Shivani Sharma.
