#!/bin/bash
# usage: queue3.sh id1 id2 ...  (English week 2: html + render + mix). MUSIC dir = $BAD_MUSIC (one <id>.mp3 per episode)
M=${BAD_MUSIC:?set BAD_MUSIC}
export BAD_EPS=eps_2027w01_english
cd "$(dirname "$0")"
for id in "$@"; do
  D=$(python3 -c "import json;print(json.load(open('work/$id/ep.json'))['dur'])")
  echo "[$(date +%T)] render $id $D" >> work/queue.log
  python3 build.py html $id >/dev/null; node render.mjs --page=ep-$id.html --dur=$D --out=work/$id/video.mp4 > work/$id/render.log 2>&1 || { echo "RENDER FAIL $id" >> work/queue.log; continue; }
  python3 build.py mix $id $M/$id.mp3 work/$id/video.mp4 >> work/queue.log 2>&1 || echo "MIX FAIL $id" >> work/queue.log
  echo "[$(date +%T)] done $id" >> work/queue.log
done
