// Potential Impact row — value grounded in the pain actually removed, no invented metrics.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const d = readFileSync(root + "DESCRIPTION.md", "utf8");

test("entry states what the user gets and what it replaces", () => {
  for (const line of [
    "One receipt, versus five messages.",
    "stale Confluence space trustworthy again",
    "search it, read the edit history, message the author",
    "carried forward",
  ]) {
    assert.ok(d.includes(line), `impact line missing: ${line}`);
  }
});

test("no claimed ROI numbers before the product can measure them", () => {
  assert.doesNotMatch(d, /saves \d+ hours|\d+× faster|\d+% reduction/);
});
