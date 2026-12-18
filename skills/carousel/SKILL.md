---
name: carousel
description: Write a short, hook-led Instagram or LinkedIn carousel and output it as slides JSON that the carousel renderer turns into finished on-brand images.
---

# Carousel: copy to finished slides

## Rules for the copy
- **4 to 7 slides.** Shorter carousels get finished; finished carousels get saved.
- **Slide 1 is the hook and nothing else.** It names who it's for or the belief it challenges. Under 12 words.
- **One idea per slide.** If a slide needs two sentences of body, it's two slides or one sentence is cut.
- **Headline does the work.** Body text is optional and never more than 25 words.
- **Last slide gives a reason to save or follow,** not "Like and share".
- Plain words. Run the slop check.

## Slide types the renderer supports
| type | Fields | Use for |
|---|---|---|
| `cover` | `kicker`, `title`, `em` (words in `title` to set in accent italic), `photo` (optional) | Slide 1 |
| `text` | `title`, `body`, `em` | Single idea |
| `list` | `title`, `items` (2 to 4) | Steps or options |
| `stat` | `number`, `label`, `source` | One big number. `source` is required. |
| `compare` | `title`, `left` {`label`,`text`}, `right` {`label`,`text`} | Old way vs new way |
| `cta` | `title`, `body` | Last slide |

## Output
```json
{
  "name": "short-file-name",
  "brand": "brand/brewlane.json",
  "slides": [ { "type": "cover", "kicker": "...", "title": "...", "em": "..." } ]
}
```
Save it, then run:
```
node tools/carousel/render.mjs examples/carousel/<name>.json
```
PNGs (1080x1350) land in `examples/carousel/out/<name>/`.

## Self-review before showing anyone
Look at the rendered PNGs, not the JSON. Check: can slide 1 be read in one second on a phone? Is any slide crowded? Does the last slide give a reason to act? Fix and re-render.
