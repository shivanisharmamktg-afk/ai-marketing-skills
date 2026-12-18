---
name: brand-pitch
description: Turn a brand's public context into a job or freelance pitch - a sharp read of where the brand is, 3 campaign ideas, and one sample system built for them (content pack, ad set or automation) - ready to send to a hiring manager or founder.
---

# Brand pitch kit

The strongest application isn't a CV. It's "I looked at what you're doing, here's what I'd do next, and here's a working sample I built for you." This skill produces that in one pass.

## Inputs
- **Brand**: name, website, Instagram/LinkedIn handles.
- **What I know**: anything from the JD, recent launches, campaigns, press, founder posts. Paste text or links.
- **Role**: the job or project I'm pitching for, and who will read it (founder, CMO, hiring manager).
- Optional: which sample system to build (default: pick the one that fits the role best).

If facts are missing, work from what's given and list what to check. Never present a guess as a fact about the brand. Label assumptions `(assumption)`.

## Step 1: Brand read (half a page)
- **What they sell, to whom, at what price.** One line each.
- **Where they are now**: stage, channels they're active on, what their content looks like today. Quote or describe 2 to 3 real recent posts or ads if provided.
- **What's working**: 2 things, specific.
- **The gap**: 1 or 2 opportunities, each tied to something observable (e.g. "Reels get 5x the views of carousels but they post 1 Reel a month").
- No flattery, no criticism for its own sake. Write as a colleague who already works there.

## Step 2: Three campaign ideas
For each:
- **Name** (plain, not punny)
- **The insight**: the true thing about the audience it's built on
- **The idea** in 2 sentences
- **What it looks like**: 2 to 3 concrete executions (a Reel, a carousel, a creator collab, a WhatsApp flow)
- **How we'd know it worked**: one metric
- **Effort**: low / medium / high

Make the three different in kind: one quick win (could ship this week), one content series (a recurring format they can own), one bigger swing.

## Step 3: One sample system, built for them
Pick one and actually build it with the other skills in this kit:
| Role is about... | Build |
|---|---|
| Social / content | `repurpose` or `content-ideas` on their real material -> a week of posts, rendered with `tools/studio` |
| Performance / growth | `ad-variants` -> 6 to 10 rendered ads + test plan |
| Founder brand / comms | `linkedin-post` -> 3 posts in the founder's voice from their public talks |
| SEO / content marketing | `aeo-blog` -> one article for a question their customers ask |
| Marketing ops / automation | An n8n workflow sketch for their funnel, with the Claude steps written |

Use their real brand colours and fonts if known (put them in a brand JSON). Mark it clearly as an unsolicited sample, not official brand work.

## Step 4: The pitch message
Write two versions:
- **Email / LinkedIn DM (under 120 words)**: one line on why them, one line on the gap, what I built, a link, a low-pressure ask ("Happy to walk you through it in 15 minutes").
- **Cover note for a formal application (under 250 words)**.

Rules: plain language, no "I'm passionate about", no "I came across your brand", no flattery. Open with the observation. Run the brand-voice slop checks.

## Output
1. Brand read
2. Three campaign ideas
3. The sample system (files or links) with a one-line "how it was made"
4. Pitch message (short and long)
5. **Check before sending**: facts to verify, assumptions made

## Guardrails
- Don't publish anything as the brand or use their logo in a way that looks official. Samples are labelled "Concept by [my name], not affiliated with [brand]".
- Don't invent their numbers. If a gap depends on a number you don't have, phrase it as a question to ask them.
