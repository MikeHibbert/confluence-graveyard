// Innovation/Idea row — the ritual with a felt consequence, not the obvious chat sidebar.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const jsx = readFileSync(root + "src/frontend/index.jsx", "utf8");
const d = readFileSync(root + "DESCRIPTION.md", "utf8");

test("no prompt box and no chat sidebar on the first screen", () => {
  assert.doesNotMatch(jsx, /textarea|"chat"|Rovo chat/i);
});

test("the receipt is the artifact: author, last reader, date, carried-forward, origin", () => {
  for (const w of ["authorValue", "lastReaderValue", "retiredAtValue", "carriedToValue", "originEndpoint"]) {
    assert.match(jsx, new RegExp(`receipt\\.${w}`));
  }
});

test("one-at-a-time ceremony, not bulk auto-delete", () => {
  assert.ok(!/retire (all|every)\b/i.test(d), 'no bulk-offer wording'); // reworded 15 Dec: DESCRIPTION may contrast against 'bulk auto-delete'; the bar is that no bulk retirement is OFFERED
  assert.match(jsx, /onClick=\{\(\) => retire\(page\)\}/); // single-page act
});
