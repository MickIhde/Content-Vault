#!/usr/bin/env bash
# Startet Studio und Demo-Seite, setzt die Inhalte zurück und nimmt auf.  Mit "--test" gegen die lokale Test-API.
set -euo pipefail
cd "$(dirname "$0")/.."
pids=()
aufraeumen() { for p in "${pids[@]}"; do pkill -P "$p" 2>/dev/null || true; kill "$p" 2>/dev/null || true; done; }
trap aufraeumen EXIT
if [ "${1:-}" = "--test" ]; then
  export SANITY_STUDIO_PROJECT_ID=testprojekt SANITY_STUDIO_DATASET=production SANITY_STUDIO_API_HOST=http://localhost:4000 SANITY_DEMO_TOKEN=test-token
  node test/mock-api.mjs & pids+=($!)
fi
node_modules/.bin/sanity build --yes dist
node_modules/.bin/sanity preview dist --port 3333 & pids+=($!)
node site/server.mjs & pids+=($!)
for url in http://localhost:3333 ${SANITY_STUDIO_API_HOST:+http://localhost:4000/v1/users/me}; do
  for _ in $(seq 60); do curl -sf -o /dev/null "$url" && break; sleep 1; done
done
node scripts/seed.mjs
node scripts/record.mjs
