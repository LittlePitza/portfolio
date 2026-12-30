#!/usr/bin/env bash
# Renders Luis and writes public/character. See docs/05-personaje.md.
set -euo pipefail
cd "$(dirname "$0")"
for mode in still openstill; do STEP=.02 python3 character_render.py "$mode"; done
for mode in open gaze blink; do STEP=.024 python3 character_render.py "$mode"; done
STEP=.03 python3 character_render.py walk
python3 objects.py
python3 character_convert.py
