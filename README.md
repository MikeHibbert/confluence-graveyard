# The Confluence Graveyard

A Forge app for Codegeist 2026 that finds stale Confluence pages and retires
them with a receipt: who wrote the page, who last read it, when it was retired,
and where its successor lives.

## Preview the demo (no Confluence account)

The demo is a self-contained local fixture with staged stale pages. It shows
the real Graveyard frontend; the resolver is stubbed locally and the receipt is
marked `demo-harness://` so it cannot be mistaken for a live Confluence write.

From this directory:

```powershell
.\demo\preview.ps1
```

or, on any platform:

```bash
cd demo
python3 -m http.server 8739 --bind 127.0.0.1
```

Open <http://127.0.0.1:8739/>. This serves the already-built bundle and does not
touch `evidence/demo.webm`.

To record the automated capture again (inside the environment that has
Playwright, esbuild and the demo dependencies):

```bash
bash demo/serve.sh
```

That rebuilds the bundle, drives the retire flow, and rewrites
`evidence/demo.webm`, `evidence/demo-list.png`, and
`evidence/demo-receipt.png`.

The staged pages live in `demo/stubs/retire-stub.js`. The capture retires the
first page, so put the strongest story first.

## Install the real app in Confluence

Prerequisites: Node.js 22.23.4+ or 24.22.1+, an Atlassian account with Forge
access, and a Confluence site.

```bash
npm ci
npm i -g @forge/cli@latest
forge login
forge lint
forge deploy
forge install --demo-site
```

`forge install --demo-site` provisions or reuses a Forge demo development site
with seeded data (`--demo-site` is available in the current getting-started
flow). Use `forge install` instead if you already have a site to install into.

If the app id in `manifest.yml` is not owned by your Atlassian account, run
`forge register` first. It assigns a new app and updates the manifest; update
the id in the submission form afterwards.

Open Confluence, then **Apps -> The Confluence Graveyard**. The app lists pages
whose `lastModified` is more than 180 days old. A brand-new page is not stale;
use the seeded demo site, an existing site with old pages, or the local demo
harness for a staged demo.

To share the app with judges, use the Developer Console's **Start sharing your
app** action after deploy and use the install link it produces.

## Tests

```bash
npm test
```

The suite covers the manifest, the resolver contract, the receipt shape, the
frontend flow, and the demo capture contract.

## Layout

- `manifest.yml` - Forge app manifest
- `src/resolver/` - Confluence resolver and receipt writer
- `src/frontend/` - Graveyard global page
- `test/` - Node test suite
- `demo/` - local preview and capture harness with staged pages
- `evidence/` - demo video and screenshots
- `docs/` - design and rebuild notes
- `JUDGE_SETUP.md`, `DESCRIPTION.md`, `CATEGORY.md` - submission notes
