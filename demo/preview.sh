#!/usr/bin/env bash
# Serves the built demo bundle for screen recording. Does not run capture.py,
# so this never overwrites evidence/demo.webm.
set -eu

cd "$(dirname "$0")"
PORT="${DEMO_PORT:-8739}"

echo "The Confluence Graveyard demo: http://127.0.0.1:$PORT/"
echo "This serves the built demo bundle; it does not record or replace evidence/demo.webm."
echo "Press Ctrl+C to stop."

exec python3 -m http.server "$PORT" --bind 127.0.0.1
