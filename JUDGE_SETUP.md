# Judge Setup Instructions

## Install

1. Install link: **PENDING** — supplied by the human act of `forge deploy` + Forge "start sharing your app" on the Atlassian developer site. This file will carry the real link the day it exists; no link is fabricated before that.
2. Free Atlassian Cloud Developer License: choose the free developer site at sign-up when prompted by Atlassian (per eligibility in the round summary; the Devpost round page itself is NOT READ — verify its wording before submission).

## What you will see

- First screen: stale-page counts and a dated list of dead pages with last-viewed evidence.
- One button, **Retire**. The obituary receipt appears with author, last reader, retirement date, and the carried-forward link.
- Second visit: your last receipt (kept browser-side) is already on screen.

## Demo

- demo_section: Recorded local demo: evidence/demo.webm (262,385 bytes, chromium drive of the real retire flow) and evidence/demo-receipt.png (receipt state). The public YouTube upload is a Father-only gate and stays PENDING.

## Permissions requested and why

- **Read Confluence content + activity** — to compute staleness (no views/edits within the window) and fill the receipt (author, last reader).
- **External fetch: none** — the app calls only Atlassian APIs through the Forge resolver; no remote font, no CDN asset.
- **Forge storage** — the receipt/obituary store, which also serves the retired-page lookup endpoint another agent may call.

## Troubleshooting

- "Confluence stopped answering. The list will return when it does." → the Retry button reloads the list; nothing else needed.
- Empty state is honest: "Nothing is dead here. Your space is alive." — that is success, not failure.
