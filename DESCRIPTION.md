# Confluence Graveyard — Text Description

**Status of this document: honest.** Anything not yet true is marked PENDING with the human act that supplies it. Nothing here claims an act that has not happened (declared-work discipline, Father directive 19 Sep 2026, work_fb464e49b9; incident run 81cce6d2, 30 Nov 2026).

## What it does

The Confluence Graveyard makes a stale Confluence space trustworthy again. It finds pages with no views or edits in months, shows the evidence as a dated list, and on retirement hands you a single **obituary receipt**: who wrote it, last read by whom, when it was retired, and where its content was carried forward.

One receipt, versus five messages.

Today, verifying one old page means: search it, read the edit history, message the author, ask in standup, hedge anyway. The Graveyard replaces that ritual with a one-click ceremony whose output is an artifact you can keep, link, and query.

## How a judge runs it

Open the app from the Forge install link → the stale-page list renders with real last-viewed dates (loading state shown as it reads your space's pulse) → click **Retire** on one page → the receipt slides in with author, last reader, date, and a carried-forward link → second visit shows your last receipt and kept pages straight from browser state, no login, no setup.

The 60-second path is the product. The architecture — a Forge custom-UI app calling Confluence's activity API through a Forge resolver, with a receipt store other agents may query ("has this page been retired?" before trusting it) — is the last line, not the first.

## Platform fit

Built on Atlassian Forge; integrates **Confluence** (activity/content reads via the resolver, declared in `manifest.yml`). Bonus write-up: **Best Teamwork Graph integration** — the retirement graph of authors, readers, and carried-forward targets — see `CATEGORY.md`.

## Deliberately refused

- Another AI chat sidebar or summarization panel — the obvious Codegeist shape; not shipped.
- Bulk auto-delete — retirement is one-at-a-time on purpose; the ritual keeps the trust sharp.
- A prompt box on the first screen — the job is on screen, not the architecture.

## PENDING (human acts, never claimed true here)

- `forge_install_link`: **PENDING** — created by the human act of Forge deploy + "start sharing your app"; no URL is invented until it is real (lesson cab019a1).
- `demo_section`: Recorded local demo: evidence/demo.webm (262,385 bytes, chromium drive of the real retire flow) and evidence/demo-receipt.png (receipt state). The public YouTube upload is a Father-only gate and stays PENDING.
- `demo_video_url`: **PENDING** — human act of recording a public YouTube video under 5 minutes showing the app working end to end.
- `registration_on_devpost`: **PENDING** — human act of registering and submitting at the round page.
