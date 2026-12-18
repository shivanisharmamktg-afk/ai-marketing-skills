---
name: linkedin-post
description: Draft, rewrite or critique LinkedIn posts for a founder or professional so they stop the scroll, earn real engagement and read as written by a person, not assembled by AI. Not for Instagram, TikTok or X.
---

# LinkedIn posts that get read

Two jobs: get the post opened (format and hook), and make it read as human once it is (structure). Most advice only covers the first. AI-written posts usually fail on the second, and line-level edits don't fix it.

## Part 1: Format that earns the "see more" click

**The first two lines are the post.** The feed shows roughly the first 2 to 3 lines before "...see more". Those lines must:
- Open on a hard fact, a number or a specific moment. No wind-up ("I've been thinking a lot about...").
- Put a contradiction or tension inside the first three lines. Something that doesn't fit with what the reader expects.

**Body layout**
- One thought per line, blank line between them. If a line has two sentences doing two jobs, split it or cut one.
- Argue by subtraction: remove the explaining sentence rather than adding a clarifying one.
- 120 to 250 words for most posts. Longer only for a real story.
- At most one word in capitals. No emoji bullets. No hashtag wall (0 to 3 hashtags, at the end).
- Links go in the first comment if reach matters more than clicks.

**Post shapes that work** (pick one before drafting)
| Shape | Skeleton |
|---|---|
| Hard-won lesson | What happened (fact) -> what I expected -> what actually happened -> the detail that proves it |
| Contrarian take | The common belief -> why it's wrong, with one specific example -> what I do instead |
| Teardown | One specific thing (an ad, a launch, a page) -> 3 to 5 observations -> what I'd steal |
| Numbers post | One surprising number -> where it came from -> what it changes |
| Behind the work | The messy middle of something real, including what went wrong |

**Endings**: end on a fact, a result, a countdown or a dry line. Not a summary of the lesson. Not "Agree?" or "Thoughts?". If you want comments, ask a specific question only the reader can answer.

## Part 2: Structure that reads as human

These come from research on what separates human from AI writing at the level of how a piece is built, not word choice (Russell et al., *StoryScope*, arXiv:2604.03136, 2026). That study found discourse-level features alone told human and AI stories apart with 93.2% macro-F1, so polishing sentences doesn't hide AI structure. The study was on fiction; these are the findings that carry over to short posts.

1. **Never state the theme.** AI over-explains what a story means. Cut the closing line that names the lesson. If the point isn't visible without it, the post needs a better angle, not a better last line.
2. **Name things specifically.** The tool, the city, the month, the price, the exact number. Vague references ("a major brand") are an AI tell and kill credibility with the audience.
3. **Label emotions plainly.** "I was irritated." Not "something in me tightened".
4. **Don't over-tidy the causality.** AI stories run one clean cause-and-effect line where the hero decides and it works. Real ones often resolve for reasons outside your control, or don't resolve yet. Let some posts land there.
5. **Leave one detail that doesn't pay off.** The detail that was just there. One per post, and it must be true.
6. **Let the author be wrong.** Holding a view you've since dropped, with no tidy redemption. Self-deprecation that sets up a win doesn't count.
7. **Don't scene-set.** No meeting rooms, no light through the window. Start at the sentence that was said or the fact that is true.

Deliberately not used: addressing the reader directly ("you, reading this") reads as engagement bait on LinkedIn even though humans do it more in fiction.

## Revision pass (in this order)
1. Read the last line. Does it name the lesson? Delete it and check the post still ends.
2. Replace every vague reference with the specific one, or flag `[NEED: detail]`.
3. Check the resolution. If every post in a set ends with the author figuring it out, change one.
4. Replace any body-sensation emotion with the plain label.
5. Delete the establishing shot.
6. Split multi-sentence lines, then cut the weaker sentence.
7. Read the first three lines on their own. Would you click "see more"? Is the tension in there?
8. Run `node tools/slop-check/slop-check.mjs`.

## Guardrails
Never invent stories, metrics, quotes, colleagues or testimonials. If the material is thin, say so and suggest a stronger angle instead of drafting around the gap.

## When critiquing
Give the original line, the rule it breaks, and the fixed line. If the post is fundamentally weak, say so and propose a better angle rather than polishing it.
