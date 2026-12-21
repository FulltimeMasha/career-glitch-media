# voice_fetch.py <id> <status.json>  -> work/<id>/voice.mp3 + words.json (ElevenLabs word timestamps)
import sys, json, os, re, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from build import norm, split_words
id_, st = sys.argv[1], sys.argv[2]
d = json.load(open(st)); m = d['media'][0]
wd = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'work', id_); os.makedirs(wd, exist_ok=True)
url = d['generation_links'][0]['download_url']
r = subprocess.run(['curl', '-sS', '-L', '-o', os.path.join(wd, 'voice.mp3'), url])
if r.returncode: subprocess.run(['curl', '-sS', '-L', '-o', os.path.join(wd, 'voice.mp3'), d['generation_links'][0]['fallback_download_url']], check=True)
if 'words' not in m:
    print(id_, m['voice']['name'], m['model_id'], m['duration_secs'], 'no word timestamps -> whisper'); sys.exit(0)
out = []
for w in m['words']:
    if w['text'].startswith('['): continue
    parts = [p for p in split_words(w['text']) if norm(p)]
    if not parts: continue
    dd = (w['end'] - w['start']) / len(parts)
    for j, p in enumerate(parts): out.append(dict(n=norm(p), s=w['start'] + j * dd, e=w['start'] + (j + 1) * dd))
json.dump(out, open(os.path.join(wd, 'words.json'), 'w'))
print(id_, m['voice']['name'], m['model_id'], m['duration_secs'], len(out), 'words')
