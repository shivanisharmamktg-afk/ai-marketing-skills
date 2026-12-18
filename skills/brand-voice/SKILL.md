---
name: brand-voice
description: Write or edit any marketing copy so it sounds like the brand and like a person, not like AI. Use for captions, ads, emails, scripts and posts, and to review a draft before it goes out.
---

# Brand voice

Most AI copy fails in two ways. It sounds like every other brand, and it sounds like a machine. This skill fixes both: it loads the brand's voice, then checks the draft against the patterns that give AI writing away.

## Before writing
1. Read the brand brief (for the demo, `brand/brewlane.md`). Note the audience, proof points and the use/avoid word list.
2. If the task doesn't say who the copy is for, pick one audience from the brief and say which in one line.
3. Only use proof points from the brief. If the copy needs a fact you don't have, write `[NEED: fact]` instead of inventing one.

## Writing rules
- **One reader, one idea.** If a piece is trying to say two things, split it or cut one.
- **Open with the most interesting true thing.** Not a question, not a scene-setter.
- **Specific beats general.** A date, a place, a number, a name. "Roasted on Tuesday" over "freshly roasted".
- **Say the feeling plainly.** "I was annoyed" over "something in me tightened".
- **Stop when the point is made.** Don't add a last line that explains the lesson.
- **Short words.** If a 9-year-old wouldn't know the word, there's usually a simpler one.

## AI tells to remove
Run `node tools/slop-check/slop-check.mjs <file>` for the mechanical ones. It flags:
- Stock AI words: delve, elevate, unlock, seamless, game-changer, tapestry, testament, realm, landscape (figurative), navigate (figurative), "in today's fast-paced world".
- "It's not X, it's Y" and "not just X, but Y" constructions.
- Rule-of-three lists used out of habit ("faster, smarter, better").
- Em-dashes used as the main punctuation.
- Ending on a moral ("Because at the end of the day...").
- Hype punctuation: exclamation marks in headlines, emoji used as bullets.

Then do the judgment pass the script can't:
1. Read the last line. If it states the lesson, delete it and check the piece still works.
2. Find every vague phrase ("a major brand", "many customers") and make it specific or flag it.
3. Read it aloud. Any sentence you wouldn't say to a colleague gets rewritten.

## When reviewing someone else's draft
Give line-level notes: the original line, what's wrong in a few words, and the fixed line. Don't rewrite the whole thing unless it's beyond saving; if it is, say so and suggest a better angle.

## Output
- The copy.
- A 3-line check: audience, the one idea, any `[NEED: ...]` flags.
