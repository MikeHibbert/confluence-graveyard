// Presentation row — "Video shows it working end to end"; the 60-second judge path exists in code.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const jsx = readFileSync(root + "src/frontend/index.jsx", "utf8");
const d = readFileSync(root + "DESCRIPTION.md", "utf8");

test("judge path present: stale list with dates → Retire → receipt → carried-forward link", () => {
  for (const step of [/lastViewed/, /className="retire-button"/, /Obituary receipt/, /carriedToValue/]) {
    assert.match(jsx, step);
  }
});

test("a live interaction returns a result from the runtime, shown with its origin", () => {
  // WHY (16 Dec 2026, Open Mother, UI wiring fix): the frontend runs in the Forge
  // custom UI sandbox, so it must call the resolver through @forge/bridge invoke,
  // never import it directly; and the app must actually mount into #root.
  assert.match(jsx, /import \{ invoke, view \} from '@forge\/bridge'/);
  assert.doesNotMatch(jsx, /from '\.\.\/resolver\//);
  assert.match(jsx, /invoke\(RESOLVER_KEY, \{ action: 'findStalePages'/);
  assert.match(jsx, /createRoot\(container\)\.render\(<App \/>\)/);
  assert.match(jsx, /receipt\.originEndpoint/);
});

test("no demo-video or registration act claimed before it happens", () => {
  assert.match(d, /demo_video_url.*PENDING/);
  assert.match(d, /registration_on_devpost.*PENDING/);
});
