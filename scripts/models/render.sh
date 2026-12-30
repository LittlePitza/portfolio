#!/usr/bin/env bash
# Renders the six machines and writes public/models. See docs/04-propuestas.md.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p tex out
for name in towork toplanner marketplace meetscribe tihub attendance; do
  for mode in still turn apart; do python3 run.py "$name" "$mode"; done
  python3 places.py "$name"
done
python3 convert.py
