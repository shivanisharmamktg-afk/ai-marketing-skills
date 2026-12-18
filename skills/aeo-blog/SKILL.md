---
name: aeo-blog
description: Write or refresh blog articles in an answer-first AEO/GEO format so ChatGPT, Perplexity, Google AI Overviews and Claude can extract and cite them - question H1, 40 to 60 word answer, sourced claims, FAQ schema and a handoff block.
---

# Answer-first blog writer (AEO / GEO)

Search is moving into AI answers. To get cited there, a page has to answer the question cleanly in the first lines, back every claim with a source, and be easy for a machine to lift a paragraph from. Every article follows the same structure.

## Inputs
- **Target question**: the exact thing a person would type into an AI engine.
- Brand brief (demo: `brand/brewlane.md`) and any brand research or product pages to link.
- For refreshes: the existing article and its URL (keep the URL where practical).

If the target question is missing, ask once, then proceed.

## Article structure
1. **H1 = the question**, phrased the way a reader asks it. Exactly one H1.
2. **Direct answer first.** Paragraph one is a 40 to 60 word answer that still makes sense if lifted out of the page. The core answer appears within the first 100 words.
3. **One concrete example early.** A single realistic scenario that shows the answer in practice.
4. **Four to six H2s**, each phrased as the reader's next real question. No H3s unless truly needed.
5. **One dense paragraph per H2.** Names, numbers, how it works, comparisons. Specific beats everything.
6. **Every claim gets a number and a source.** Link the original study, guideline or official data, not news coverage. Give sample size and comparison where relevant.
7. **Brand claims sit next to their proof.** When the brand's product comes up, say how the claim was tested or where the proof is, and link it.
8. **"What this means" close**: a paragraph that answers the question again at a higher level, written to be quoted.
9. **FAQ** (H2 "Frequently asked questions"): 3 to 4 related questions with short direct answers. Add FAQ schema.
10. **Byline** with a named reviewer and their real credentials, plus author schema.
11. **Internal links** to related articles.

## Length
Let the question set the length. Answer fully; don't pad to a word count.

## Comparison pages
- A dated table with one row per product. Never lump brands together.
- Prose after the table that concedes real competitor strengths.
- End with buyer scenarios, including when a competitor is the better choice.
- ItemList + FAQ schema.

## Guardrails
- Plain language, no hype. Write for the reader in the moment they're asking.
- Never invent studies, numbers, quotes or URLs. Use `[SOURCE NEEDED: claim]` instead of guessing.

## Output
The article in Markdown, then a **handoff block**:
- Target question
- Title (H1)
- Suggested URL, clean and question-shaped (e.g. `/learn/how-long-do-coffee-beans-stay-fresh`)
- The opening answer, copied, with its word count
- Sources and internal links used
- Schema to add, with JSON-LD for the FAQ
- For refreshes: what changed

## Final checklist
- [ ] One H1, phrased as a question
- [ ] 40 to 60 word standalone answer in paragraph one
- [ ] One concrete example
- [ ] 4 to 6 question-shaped H2s
- [ ] Every claim has a number and a primary source, or a SOURCE NEEDED flag
- [ ] Brand claims sit beside their proof
- [ ] "What this means" close
- [ ] 3 to 4 question FAQ with schema
- [ ] Byline and credentials
- [ ] Handoff block complete
