---
name: repurpose
description: Turn one long piece (podcast or video transcript, webinar, blog, founder talk) into a week of platform-native content - carousel, Reel scripts, LinkedIn post, X thread, newsletter and short quotes.
---

# Repurpose one long piece into a week of content

Content teams are asked to "repurpose" in almost every JD. Done badly, it means pasting the same summary everywhere. Done well, each platform gets a different angle cut from the same source, written the way people use that platform.

## Inputs
- The source: transcript, article or notes. Longer is fine.
- The brand brief (demo: `brand/brewlane.md`).
- Optional: which platforms, and the goal (reach, saves, leads).

## Step 1: Mine the source
Before writing anything, pull out and list:
- **Moments**: 5 to 8 specific stories, numbers, opinions or surprising lines. Quote them with a timestamp or paragraph reference.
- **Tensions**: anything that goes against what most people believe.
- **How-tos**: any steps or process that can be taught.

Rank the moments by how well they'd stop a stranger scrolling. Only the top ones get used. Never invent a moment that isn't in the source.

## Step 2: Match moments to formats
| Format | Best moment type | Shape |
|---|---|---|
| Instagram carousel | How-to or list | 5 to 7 slides. Slide 1 = hook only. One idea per slide. Last slide = save/follow reason. |
| Reel / Short (x2) | Tension or story | 20 to 40 seconds. Hook in first 2 seconds on screen AND spoken. Payoff held to the end. |
| LinkedIn post | Opinion or lesson with proof | Use the `linkedin-post` skill rules. |
| X / Threads | List or tension | Hook post + 4 to 6 posts, each works alone. |
| Newsletter section | The deepest idea | 150 to 250 words, one link. |
| Quote cards (x3) | The best single lines | Under 20 words each, word for word from the source. |

Each format must use a **different** main moment or a different angle on it. If two pieces say the same thing, change one.

## Step 3: Write
- Follow `skills/brand-voice` rules.
- Write natively: carousels are skimmed, Reels are heard, LinkedIn is read in the feed preview, newsletters are read slowly.
- Keep source quotes exact. Mark paraphrases clearly.

## Output
1. **Moment map**: the ranked list from Step 1, with where each one is used.
2. Each piece, under its own heading, ready to paste.
3. **Posting plan**: a 7-day table (day, platform, piece, goal).
4. Carousel slides also as JSON in the format `tools/carousel/render.mjs` reads, so they can be rendered straight away.

## Quality check
- [ ] Every piece traces back to a real moment in the source
- [ ] No two pieces lead with the same idea
- [ ] Every hook makes sense to someone who hasn't seen the source
- [ ] Slop check passes on all copy
