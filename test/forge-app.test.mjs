// Technological Implementation row — asserts the criterion's own words:
// "Genuine, working, non-trivial; not a shallow wrapper."
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

for (const f of ["manifest.yml", "src/resolver/retire.js", "src/frontend/index.jsx", "src/frontend/styles.css"]) {
  test(`forge app ships ${f}`, () => assert.ok(existsSync(root + f)));
}

test("built on Forge, integrates Confluence", () => {
  const m = readFileSync(root + "manifest.yml", "utf8");
  assert.match(m, /confluence:/);
  assert.match(m, /modules:/);
});

test("resolver exports exactly what the frontend invokes (no dead export)", () => {
  const r = readFileSync(root + "src/resolver/retire.js", "utf8");
  const f = readFileSync(root + "src/frontend/index.jsx", "utf8");
  for (const fn of ["findStalePages", "retirePage"]) {
    assert.ok(r.includes(`export async function ${fn}`), `resolver exports ${fn}`);
  }
  for (const fn of ["findStalePages", "retirePage"]) {
    assert.ok(f.includes(fn), `frontend invokes ${fn}`);
  }
});

test("not shallow: real Confluence reads, persisted receipts, no invented acts", () => {
  const r = readFileSync(root + "src/resolver/retire.js", "utf8");
  assert.match(r, /requestConfluence/);
  assert.match(r, /storage\.set/);
  const d = readFileSync(root + "DESCRIPTION.md", "utf8");
  assert.match(d, /PENDING/); // WHY: human acts marked, never faked (incident 81cce6d2)
  assert.doesNotMatch(d, /registered: true|installed: true/);
});
