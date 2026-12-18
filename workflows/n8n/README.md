# n8n workflows

Two workflows that run the skills on a schedule or a trigger, so content work starts before anyone opens a laptop. Both call the Claude API with the skill as the system prompt, and both end with a person reviewing the output. Nothing gets posted automatically.

## 1. Weekly content ideas
[`weekly-content-ideas.json`](weekly-content-ideas.json)

```
Every Monday 9 am
  → r/Coffee + r/pourover top posts this week (RSS)
  → combine
  → build request with the content-ideas skill + brand brief
  → Claude: 10 idea cards as JSON
  → parse
  → append to "Ideas" tab in Google Sheets (status: to review)
```

Swap the two RSS URLs for the communities your audience actually uses.

## 2. Repurpose a new transcript
[`repurpose-new-transcript.json`](repurpose-new-transcript.json)

```
New file in a Google Drive folder (checked hourly)
  → download as plain text
  → build request with the repurpose + brand-voice skills + brand brief
  → Claude: full content pack in Markdown
  → email the pack to a reviewer
```

Drop a podcast or webinar transcript into the folder and a week of content is in your inbox within the hour.

## Setup
1. In n8n: **Workflows → Import from file**, pick the JSON.
2. Create a **Header Auth** credential called `Anthropic API key (x-api-key)`: name `x-api-key`, value your Anthropic API key. Select it on the Claude node.
3. Connect Google Sheets / Drive / Gmail credentials on their nodes.
4. Replace the `PASTE_...` placeholders (Sheet URL, Drive folder URL, reviewer email).
5. For workflow 1, add a tab called `Ideas` with these headers: `week, status, title, pillar, format, angle, hook_belief, hook_person, hook_curiosity, picked_hook, problem, pursuit, payoff, why, source_link`.
6. Run once manually, check the output, then activate.

## Notes
- Model: `claude-opus-5-5` with adaptive thinking. Lower `effort` in the Code node to cut cost on routine runs.
- The skill text is embedded in each Code node. If you edit a skill in `skills/`, paste the new text into the matching Code node.
- The Claude node uses server-side fallbacks (`fallbacks: "default"`), so a declined request is retried on a suitable model instead of failing the run.
