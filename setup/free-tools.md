# Free tools setup (no subscriptions)

Everything in this repo runs on free plans. Pay-as-you-go API credits are the only cost, and that's a few rupees per run. Set things up in this order, because later steps need the earlier ones.

Plan limits below are from each vendor's pricing page as reported in November 2026. Check the pricing page before relying on them.

| Tool | Free option | Limits that matter | Use it for |
|---|---|---|---|
| Claude API | Pay as you go | Small minimum credit top-up | Every automated Claude step (n8n, Make, `tools/`) |
| n8n | Self-hosted Community Edition, free forever. Cloud: 14-day trial | Self-hosted runs only while your laptop is on | The two workflows in `workflows/n8n/` |
| Make | Free plan | 1,000 credits a month, 2 active scenarios, runs every 15 min at most | A second automation demo |
| Zapier | Free plan | 100 tasks a month, two-step Zaps only | Skip unless a JD names Zapier |
| ManyChat | Free plan | Contact cap on free (check current limit) | Comment-to-DM on your own Instagram |
| Canva, CapCut | Free | Some templates and effects are paid | Manual polish |

---

## 1. Claude API key (10 minutes)
1. Go to **console.anthropic.com** and sign up. This is a separate account from your claude.ai login.
2. **Billing**: add a card and buy the smallest credit amount.
3. **API keys → Create key**. Name it `portfolio`. Copy it somewhere safe. It's shown only once.
4. Set a **monthly spend limit** in Billing so nothing can run away.

On your Mac, for the repo's tools, run `ant auth login` (browser sign-in, no key to paste) or `export ANTHROPIC_API_KEY=...` in Terminal.

## 2. n8n on your Mac (15 minutes)
1. Install Node.js: download the **LTS** installer from nodejs.org and run it.
2. Open **Terminal** and run:
   ```
   npx n8n
   ```
   Type `y` if asked to install. When you see "Editor is now accessible", open **http://localhost:5678**.
3. Create the owner account. It stays on your Mac.
4. **Credentials → Add credential → Header Auth**: name it `Anthropic API key (x-api-key)`, set Name to `x-api-key` and Value to your key.
5. **Workflows → Import from file** → pick `workflows/n8n/weekly-content-ideas.json`.
6. The Google Sheets node needs a Google login. On a laptop install, n8n will ask you to set up a Google OAuth client, which takes about 10 minutes. Follow the link in the credential screen. If that's a pain, start the **n8n Cloud trial** instead, where Google sign-in is one click. Your workflows export and import the same way.
7. Click **Execute workflow** and check the Sheet fills up.

n8n only runs while Terminal is open. That's fine for demos and screen recordings.

## 3. ManyChat comment-to-DM on your Instagram (20 minutes)
This is the most common "Instagram automation" ask, and you can show it working live on your own account.
1. Your Instagram must be a **professional** (creator or business) account: Settings → Account type.
2. Sign up at **manychat.com** with Instagram and allow the permissions.
3. **Automation → New → Quick Automation → "Auto-DM links from comments"**.
4. Trigger: a specific post or Reel, keyword `TOOLKIT`.
5. DM: "Here's the AI marketing toolkit I built: [link to your GitHub repo]. The carousel and ad renderers are in tools/."
6. Turn it on, post a Reel about the toolkit, and comment `TOOLKIT` from another account to test.
7. Screen-record the comment arriving and the DM going out. That recording is your proof.

## 4. Make scenario: brief sheet to copy (20 minutes)
This shows you can use Make as well as n8n.
1. Sign up at **make.com** (free plan).
2. Create a Google Sheet with columns `brief | audience | status | copy`.
3. New scenario:
   - **Google Sheets → Watch new rows**
   - **HTTP → Make a request**: POST `https://api.anthropic.com/v1/messages`, headers `x-api-key`, `anthropic-version: 2023-06-01`, `content-type: application/json`. Body: model `claude-opus-5-5`, max_tokens 4000, and the `brand-voice` skill text as `system`. The user message is the brief.
   - **Google Sheets → Update a row**: put the reply text in `copy` and set `status` to `drafted`.
4. Set it to run every 15 minutes (the free plan's fastest). Add a brief, wait, and record the copy appearing.

## 5. Record the proof
- Mac: **Cmd + Shift + 5 → Record selected portion**. It's free and built in.
- Keep each recording to 60 to 90 seconds: show the trigger, the workflow running, and the output.
- Put the videos in your repo README (GitHub plays MP4s dragged into a README edit box) and in your LinkedIn Featured section.

## What to skip
- Paid tools like Jasper or Copy.ai. JDs name them less often than Claude, ChatGPT, n8n and Make.
- Zapier paid plans. If a JD insists on Zapier, a free two-step Zap (Google Form → Gmail) is enough to show you know it.
