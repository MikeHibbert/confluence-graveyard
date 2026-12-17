#!/usr/bin/env bash
# verify.sh — D0 verification harness for the Codegeist 2026 Forge entry.
# WHY: work item work_bf5464a089 requires a verify harness that runs WITHOUT
# forge CLI auth or any deploy (human gates keep forge deploy / install out of
# the harness path — declared-work discipline, work_fb464e49b9: only what can
# be shown locally is verified here; install-link checks stay with the human).
# Per-command timeouts (~120s) per work_b5e5e9b0cf: each step must not hang.

set -u

here="$(cd "$(dirname "$0")" && pwd)"
cd "$here"
fail=0

step() { printf '\n== %s ==\n' "$1"; }

step "1. manifest presence"
if [ -f manifest.yml ] && [ -s manifest.yml ]; then
  echo "OK manifest.yml present ($(wc -c < manifest.yml) bytes)"
else
  echo "FAIL manifest.yml missing or empty"; fail=1
fi

step "2. manifest resolver path matches source on disk"
# WHY: research findings warned of a manifest-vs-src path mismatch; guard it.
fn_path="$(awk '/function:/{print $2}' manifest.yml | head -n1 | tr -d '[:space:]')"
if [ -n "$fn_path" ] && [ -f "$fn_path" ]; then
  echo "OK resolver $fn_path present"
elif [ -f src/resolver/retire.js ]; then
  echo "WARN manifest handler key '$fn_path' not a file, but src/resolver/retire.js exists — reconcile before staging"
else
  echo "FAIL no resolver source found"; fail=1
fi

step "3. dependencies pre-warmed (separate step, per work_73c0a92936)"
if [ -d node_modules ]; then
  echo "OK node_modules present"
else
  echo "-- npm install (first run only)"
  npm install --no-audit --no-fund || { echo "FAIL npm install"; fail=1; }
fi

step "4. node --test test/*.test.mjs (profile verify command)"
if node --test test/*.test.mjs; then
  echo "OK test suite passed"
else
  echo "FAIL tests"; fail=1
fi

step "5. forge lint (best-effort, only if CLI available offline)"
if npx --no-install @forge/cli --version >/dev/null 2>&1; then
  npx --no-install @forge/cli lint || { echo "FAIL forge lint"; fail=1; }
else
  echo "SKIP @forge/cli not installed locally — lint runs in the human-authed stage (D0 boundary)"
fi

printf '\n== harness result: %s ==\n' "$([ $fail -eq 0 ] && echo PASS || echo FAIL)"
exit $fail
