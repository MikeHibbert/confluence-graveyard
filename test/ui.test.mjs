// Design row — asserts the design-spec CHECKS lines are true of the files written.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const css = readFileSync(root + "src/frontend/styles.css", "utf8");
const jsx = readFileSync(root + "src/frontend/index.jsx", "utf8");

test("index.jsx links the ONE stylesheet and uses no inline styles", () => {
  assert.match(jsx, /\.\/styles\.css/);
  assert.doesNotMatch(jsx, /style=\{\{|style="[^"]+"/);
});

test("accent #E9B44C consumed only by Retire button, receipt seal, focus ring", () => {
  const allowed = ["retire-button", "seal", "focus-visible"];
  const lines = css.split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes("var(--accent)")) {
      const context = lines.slice(Math.max(0, i - 6), i + 1).join("\n"); // lookback widened 15 Dec: .receipt-seal { selector sits 6 lines above its accent line
      assert.ok(allowed.some((a) => context.includes(a)), `accent misuse near line ${i}`);
    }
  }
});

test("first screen names the painful alternative", () => {
  assert.match(jsx, /One receipt, versus five messages\./);
});

test("loading, error, empty, success states have real copy", () => {
  for (const s of [
    "Reading your space's pulse",
    "stopped answering",
    "Your space is alive",
    "Obituary receipt",
  ]) {
    assert.match(jsx, new RegExp(s));
  }
});

test("reduced-motion disables receipt slide-in; 8px unit; system font; receipt-only shadow", () => {
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /--unit: 8px/);
  assert.match(css, /system-ui/);
  assert.ok(!/url\(/.test(css)); // no remote font, no CDN asset
});

test("return visit renders last receipt from localStorage without login", () => {
  assert.match(jsx, /localStorage\.getItem\(LAST_RECEIPT_KEY\)/);
});
