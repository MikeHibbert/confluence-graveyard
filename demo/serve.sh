#!/usr/bin/env bash
# Graveyard demo work order (round_key codegeist2026).
# Serves the built frontend with src/resolver/retire.js stubbed to a real receipt,
# drives the full retire flow with playwright chromium, records evidence/demo.webm,
# prints the DEMO_CAPTURE receipt line, then stops the server. No submission, ever.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
EVIDENCE="$ROOT/evidence"
PORT="${DEMO_PORT:-8739}"

cleanup() { [ -n "${SRV_PID:-}" ] && kill "$SRV_PID" 2>/dev/null; wait 2>/dev/null; }
trap cleanup EXIT

# 1) Build the real frontend with the resolver + bridge stubbed (shipped files untouched).
cd "$ROOT/demo" || { echo "DEMO_CAPTURE: FAILED url=local reason=cd-demo"; exit 1; }
cp ../src/frontend/index.jsx src/index.jsx 2>/dev/null || { mkdir -p src; cp ../src/frontend/index.jsx src/index.jsx; }
cp ../src/frontend/styles.css src/styles.css || { echo "DEMO_CAPTURE: FAILED url=local reason=no-styles-css"; exit 1; }
cp ../src/frontend/styles.css styles.css
# resolve the imports index.jsx actually makes: '../resolver/retire' and './styles.css'
mkdir -p src/resolver resolver && cp stubs/retire-stub.js src/resolver/retire.js && cp stubs/retire-stub.js resolver/retire.js
cp stubs/forge-bridge-stub.js src/forge-bridge-stub.js
./node_modules/.bin/esbuild mount.jsx \
  --jsx=automatic --bundle --loader:.jsx=jsx --loader:.css=css --external:'prefers-reduced-motion*' --external:prefers-reduced-motion --format=iife --outfile=bundle.js \
  --alias:@forge/bridge=./src/forge-bridge-stub.js \
  >build.log 2>&1 || { echo "DEMO_CAPTURE: FAILED url=local reason=esbuild-see-build.log"; exit 1; }

cat > index.html <<'HTML'
<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="styles.css">
<title>Graveyard — demo</title></head><body><div id="root"></div>
<script src="bundle.js"></script></body></html>
HTML

# 2) Serve.
python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SRV_PID=$!
for i in $(seq 1 20); do curl -sf "http://127.0.0.1:$PORT/index.html" >/dev/null && break; sleep 0.25; done
curl -sf "http://127.0.0.1:$PORT/index.html" >/dev/null || { echo "DEMO_CAPTURE: FAILED url=local reason=server-did-not-serve"; exit 1; }

# 3) Drive the full retire flow with playwright chromium, record video.
mkdir -p "$EVIDENCE"
OUT="$(PLAYWRIGHT_BROWSERS_PATH="${PLAYWRIGHT_BROWSERS_PATH:-/root/.cache/ms-playwright}" DEMO_PORT=$PORT python3 capture.py 2>capture.err)"
if [ $? -ne 0 ]; then echo "DEMO_CAPTURE: FAILED url=local reason=$(head -1 capture.err | cut -c1-160)"; exit 1; fi
[ -s "$EVIDENCE/demo.webm" ] || { echo "DEMO_CAPTURE: FAILED url=local reason=empty-webm"; exit 1; }
echo "$OUT" >&2
echo "DEMO_CAPTURE: OK url=local png=$(ls -1 "$EVIDENCE"/*.png 2>/dev/null | wc -l) webm=1 bytes=$(stat -c%s "$EVIDENCE/demo.webm" 2>/dev/null) dir=$EVIDENCE"
