#!/bin/bash
# usage: queue2.sh id1 id2 ...  (English test week: html + render + mix)
M=/tmp/claude-0/-home-claude-career-glitch-media/35be9fed-c795-55bc-bc0c-cb985e7b0407/scratchpad/music
export BAD_EPS=eps_2026w52_english
cd "$(dirname "$0")"
for id in "$@"; do
  D=$(python3 -c "import json;print(json.load(open('work/$id/ep.json'))['dur'])")
  echo "[$(date +%T)] render $id $D" >> work/queue.log
  python3 build.py html $id >/dev/null; node render.mjs --page=ep-$id.html --dur=$D --out=work/$id/video.mp4 > work/$id/render.log 2>&1 || { echo "RENDER FAIL $id" >> work/queue.log; continue; }
  python3 build.py mix $id $M/$id.mp3 work/$id/video.mp4 >> work/queue.log 2>&1 || echo "MIX FAIL $id" >> work/queue.log
  echo "[$(date +%T)] done $id" >> work/queue.log
done
