#!/bin/bash
cd "$(dirname "$0")"
for id in "$@"; do
  read slug fmt < <(python3 -c "import eps_2026w51 as e;x=e.EPISODES['$id'];print(x['slug'],x['fmt'])")
  python3 build.py cover $id >/dev/null && node epcovers.mjs $id $slug $fmt && echo "cover $id ok"
done
