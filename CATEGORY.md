# Category and Bonus Prizes

## Category selected

**Primary category lead: Technological Implementation** — the entry's strongest measured criterion per the round summary: "Genuine, working, non-trivial; not a shallow wrapper." Implemented as: a real Forge custom-UI app, a real Confluence activity read (staleness computed from live data, never hardcoded), a real persisted receipt store, and a resolver whose exports match exactly what the frontend imports (run 764c71e9 / cab019a1 lessons observed in this build). Exact category names on the live Devpost form: UNSTATED in the repo summary — confirm against the live form before submission.

## Bonus write-up: Best Teamwork Graph integration

The retirement act is a graph act. Retiring a page records three Teamwork-Graph-shaped edges in the receipt store:

1. **author → page** (who wrote what died),
2. **page ← last-reader** (the human pulse that stopped),
3. **page → carried-forward target** (where the content now lives).

An agent at any other origin can query our retired-page lookup endpoint — *has this page been retired? by whom? to where?* — and receive origin and timestamp with the answer, shown on the receipt page as a real exchange, not a mock sentence (dogfooding directive, Father 30 Nov 2026). That consumable graph of neglect is the Teamwork Graph fit: context shown as a receipt, not claimed as a buzzword.

## Bonus: Best app with Atlassian MCP (rovo:mcp)

Not selected this round — the receipt lookup endpoint serves agents over its own Forge resolver surface; an `rovo:mcp` module is a natural follow-up but is not half-claimed here.
