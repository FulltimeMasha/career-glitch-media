#!/bin/bash
# tpfix.sh file.mp4 -> re-limit audio if true peak > -1.0 dBTP after AAC
f=$1
tp=$(ffmpeg -hide_banner -i "$f" -af loudnorm=I=-14:print_format=json -f null - 2>&1 | grep input_tp | grep -o '[-0-9.]*')
if python3 -c "import sys;sys.exit(0 if float('$tp')>-1.0 else 1)"; then
  ffmpeg -v error -y -i "$f" -map 0:v -map 0:a -c:v copy -af "volume=-0.4dB,alimiter=limit=0.80:level=false:attack=2:release=50,aresample=48000" -c:a aac -b:a 192k -movflags +faststart "${f%.mp4}.tmp.mp4" && mv "${f%.mp4}.tmp.mp4" "$f"
  ffmpeg -hide_banner -i "$f" -af loudnorm=I=-14:print_format=json -f null - 2>&1 | grep -E 'input_i|input_tp' | tr -d '\n'; echo " fixed $f (was $tp)"
else echo "ok $f TP $tp"; fi
