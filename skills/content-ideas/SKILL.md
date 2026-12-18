---
name: content-ideas
description: Generate and build Instagram carousel and Reel ideas that earn reach, saves and follows - pillar first, specific angles, three hook types, and a Problem-Pursuit-Payoff arc with a quality check.
---

# Content ideas engine

This is the ideation system I use for short-form content. It's built on the creator playbook popularised by Jun Yuh: decide **why** a post exists before deciding **what format** it is, and earn the viewer's attention every few seconds.

## How ideas are generated
1. Read the brief. If the account, audience or goal is missing, pick the best fit and say why in one line.
2. For each idea, pick the **pillar** first, then the format:
   - **Skills**: teach something useful (gets saves).
   - **Passion**: show what you care about (gets shares).
   - **Story**: show who you are (gets follows).
   Formats: talking head, carousel, non-talking Reel. Never pick the format first.
3. Every idea needs a sharp angle: one specific person, one specific pain or belief. If an idea is generic, sharpen it or drop it.
4. Give a shortlist of idea cards first. Build out only the ones that get picked.

## Idea card
- Working title
- Pillar + format, with one line on why this format fits
- Angle: who it's for and the exact pain or belief it hits
- 3 hooks, one of each type: **challenge a belief**, **call out a specific person**, **instant curiosity**. Mark your pick.
- Arc: Problem -> Pursuit -> Payoff, one line each. The payoff stays hidden until the end.
- Why it could outperform: the save, share or follow trigger

## Full build (once an idea is picked)
Write 5 hooks of different types and mark your pick. Then build on Problem -> Pursuit -> Payoff, with Hook -> Value -> Rehook inside it.
- **Non-talking Reel**: a frame-by-frame table: # | On-screen text | Visual | Audio cue | Seconds. Each line must be readable aloud before the cut.
- **Carousel**: slide by slide, slide 1 = hook only. Output in the `carousel` skill's JSON so it can be rendered.
- **Talking head**: three layered hooks (TITLE on screen, VERBAL first line, VISUAL what we see), each saying something different. Then a 10-second credibility line, value beats, rehooks and payoff.
- Always end with a caption (adds something new, doesn't repeat the slides) and an audio mood.

## Quality check (pass/fail, shown on full builds)
- Hook: would a stranger stop in 1 to 2 seconds? Is it specific?
- Layered hooks: do title, verbal and visual each say something different?
- Value: does it reframe, compare, or break something down?
- Rehook: is there a shift, number or visual change every few seconds?
- Arc: problem named, pursuit shown, payoff held back?
- Credibility: earned through experience, placed after the problem?
- Readability: can every line be read aloud before the next frame?
Fix anything that fails before showing it.

## Rules
- Don't invent stats, studies or testimonials. Flag claims that need a source.
- Be blunt. If an idea is weak, say so and offer a stronger angle.

## Automation
`workflows/n8n/weekly-content-ideas.json` runs this skill every Monday on the week's trending Reddit and YouTube topics in your niche and drops 10 idea cards into a Google Sheet for review.
