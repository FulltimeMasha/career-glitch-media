#!/usr/bin/env python3
"""Blub-a-Dub! weekly builder.
  build.py text   <id>                 -> prints the one-take TTS text
  build.py align  <id> <voice.mp3>     -> whisper word times, timeline, ep-<id>.html, voice track
  build.py mix    <id> <music.mp3>     -> music+voice+sfx mix, loudnorm -14 LUFS, mux into media/<id>-<slug>.mp4
Work files go to $BAD_WORK/<id>/ (default ./work).
"""
import sys, os, re, json, subprocess, difflib, importlib
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.environ.get('BAD_WORK', os.path.join(HERE, 'work'))
SFX = os.environ.get('BAD_SFX', os.path.join(HERE, 'sfx'))
SR = 44100
EPS = importlib.import_module(os.environ.get('BAD_EPS', 'eps_2026w51')).EPISODES
NUM = {str(i): w for i, w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split())}
WNUM = {v: k for k, v in NUM.items()}
GAP = dict(word=0.9, yourturn=2.4, chant=0.8, count=0.8, game=2.4, answer=0.8, hook=0.15, story=0.45, safety=0.5, demo=1.6, countdown=0.0, round=0.5, praise=0.6, rest=1.0, lesson=1.0, checklist=1.0, reward=1.0, recap=0.6, nowgo=2.5)

def strip_tags(s): return re.sub(r'\[[^\]]*\]\s*', '', s)
def tts_text(ep):
    return '\n'.join(re.sub(r'[{}]', '', sg['text']) for sg in ep['segs'])
def norm(w):
    w = w.lower().replace('’', "'")
    w = re.sub(r"[^a-z0-9]", '', w)
    return NUM.get(w, w)
def split_words(s):
    return [p for p in re.split(r"[\s\-—–…]+|\.\.\.", s) if p]
def seg_tokens(sg):
    txt = strip_tags(sg['text']); toks = []
    for m in re.finditer(r'\{([^}]*)\}|([^{]+)', txt):
        if m.group(1) is not None:
            ws = split_words(m.group(1))
            for j, w in enumerate(ws):
                n = norm(w)
                if n: toks.append(dict(n=n, mk=(j == 0), raw=m.group(1)))
        else:
            for w in split_words(m.group(2)):
                n = norm(w)
                if n: toks.append(dict(n=n, mk=False))
    return toks
def disp(raw):
    w = re.sub(r'[^A-Za-z]', '', raw).lower()
    if w in WNUM: return WNUM[w]
    if w == 'go': return 'GO!'
    if w == 'check': return ''
    if w in ('far',): return 'FAR'
    return w.upper() + ('!' if w not in ('begin',) else '')

def load_audio(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()
def save_wav(path, a, ch=1):
    import wave
    a = np.clip(a, -1, 1); pcm = (a * 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(ch); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())

def whisper_words(mp3, cache):
    if os.path.exists(cache): return json.load(open(cache))
    from faster_whisper import WhisperModel
    m = WhisperModel('small.en', device='cpu', compute_type='int8')
    a16 = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',mp3,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
    segs, _ = m.transcribe(a16, word_timestamps=True, beam_size=5, vad_filter=False)
    out = []
    for s in segs:
        for w in s.words:
            parts = [p for p in split_words(w.word) if norm(p)]
            if not parts: continue
            d = (w.end - w.start) / len(parts)
            for j, p in enumerate(parts): out.append(dict(n=norm(p), s=w.start + j * d, e=w.start + (j + 1) * d))
    json.dump(out, open(cache, 'w'))
    return out

def align(ep, words):
    stoks = []
    for i, sg in enumerate(ep['segs']):
        for tk in seg_tokens(sg): tk['seg'] = i; stoks.append(tk)
    a = [t['n'] for t in stoks]; b = [w['n'] for w in words]
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            stoks[blk.a + k]['s'] = words[blk.b + k]['s']; stoks[blk.a + k]['e'] = words[blk.b + k]['e']
    # interpolate unmatched
    n = len(stoks); matched = sum(1 for t in stoks if 's' in t)
    i = 0
    while i < n:
        if 's' in stoks[i]: i += 1; continue
        j = i
        while j < n and 's' not in stoks[j]: j += 1
        t0 = stoks[i - 1]['e'] if i > 0 else 0.0
        t1 = stoks[j]['s'] if j < n else (words[-1]['e'] if words else t0 + 1)
        cnt = j - i
        for k in range(cnt):
            stoks[i + k]['s'] = t0 + (t1 - t0) * k / cnt; stoks[i + k]['e'] = t0 + (t1 - t0) * (k + 1) / cnt
        i = j
    return stoks, matched / max(1, n)

STRETCH = ('word', 'yourturn', 'game', 'praise', 'story', 'chant', 'answer', 'count')
def build_timeline(ep, stoks, voice, scale=1.0, extra_rest=0.0, extra_gap=0.0):
    segs = ep['segs']; L = len(voice) / SR
    by = [[t for t in stoks if t['seg'] == i] for i in range(len(segs))]
    vs = [b[0]['s'] for b in by]; ve = [b[-1]['e'] for b in by]
    cuts = [max(0, vs[0] - 0.12)]
    for i in range(len(segs) - 1):
        cuts.append(max(ve[i] + 0.02, (ve[i] + vs[i + 1]) / 2) if vs[i + 1] > ve[i] else vs[i + 1] - 0.02)
    cuts.append(min(L, ve[-1] + 0.45))
    T = 0.1; out = []; chunks = []
    for i, sg in enumerate(segs):
        c0, c1 = cuts[i], cuts[i + 1]
        mks = [t for t in by[i] if t['mk']]
        cad = sg.get('cad')
        if sg['k'] == 'countdown': cad = 1.0
        o = dict(k=sg['k'], t0=round(T, 3))
        evv = []; evt = []
        if mks and cad:
            if sg['k'] == 'round': cad = cad * scale
            pts = [c0] + [max(c0 + 0.01, m['s'] - 0.06) for m in mks] + [c1]
            # keep cut after previous token end
            tt = T
            for j in range(len(pts) - 1):
                a0, a1 = pts[j], pts[j + 1]
                chunks.append((a0, a1, tt))
                if j >= 1:
                    m = mks[j - 1]; evv.append(round(tt + (m['s'] - a0), 3)); evt.append(disp(m['raw']))
                ln = a1 - a0
                if j == 0: tt += ln + 0.15
                else: tt += max(cad, ln + 0.05)
            T = tt
        else:
            chunks.append((c0, c1, T))
            for m in mks: evv.append(round(T + (m['s'] - c0), 3)); evt.append(disp(m['raw']))
            T += c1 - c0
        g = sg.get('gap', GAP.get(sg['k'], 0.5))
        if sg['k'] == 'rest': g += extra_rest
        if sg['k'] in STRETCH: g += extra_gap
        o['p0'] = round(T, 3)
        T += g
        o['t1'] = round(T, 3); o['ev'] = evv; o['evt'] = evt
        for key in ('cap', 'move', 'n', 'label', 'easy', 'color', 'items', 'lines', 'vis', 'today', 'nocount', 'swap', 'wake', 'word', 'obj', 'choices', 'ans', 'num', 'nums'):
            if key in sg: o[key] = sg[key]
        out.append(o)
    return out, chunks, T

def cmd_text(id_):
    print(tts_text(EPS[id_]))

def cmd_align(id_, mp3):
    ep = EPS[id_]; wd = os.path.join(WORK, id_); os.makedirs(wd, exist_ok=True)
    voice = load_audio(mp3)
    words = whisper_words(mp3, os.path.join(wd, 'words.json'))
    stoks, q = align(ep, words)
    print(f'align quality {q:.2f}  voice {len(voice)/SR:.1f}s  words {len(words)}')
    for i, sg in enumerate(ep['segs']):
        mk = [t for t in stoks if t['seg'] == i and t['mk']]
    target = ep.get('target', 176.0 if ep['fmt'] == 'short' else (425.0 if ep['slug'].startswith('7') else 592.0))
    lo, hi = 0.7, 1.9
    for _ in range(30):
        mid = (lo + hi) / 2; _, _, T = build_timeline(ep, stoks, voice, mid)
        if T > target: hi = mid
        else: lo = mid
    sc = lo; segs, chunks, T = build_timeline(ep, stoks, voice, sc)
    nrest = sum(1 for s in ep['segs'] if s['k'] == 'rest')
    if T < target - 1 and nrest:
        er = min(8.0, (target - T) / nrest); segs, chunks, T = build_timeline(ep, stoks, voice, sc, er)
    if ep.get('minDur') and T < ep['minDur']:
        ns = sum(1 for s_ in ep['segs'] if s_['k'] in STRETCH)
        eg = min(2.0, (ep['minDur'] - T) / max(1, ns)); segs, chunks, T = build_timeline(ep, stoks, voice, sc, 0.0, eg)
        print(f'stretched gaps +{eg:.2f}s on {ns} segs')
    dur = round(T + 0.3, 2)
    print(f'cad scale {sc:.2f}  duration {dur:.1f}s')
    # place voice
    vt = np.zeros(int((dur + 1) * SR), np.float32)
    for a0, a1, tt in chunks:
        seg = voice[int(a0 * SR):int(a1 * SR)].copy()
        f = min(len(seg), int(0.012 * SR))
        if f > 2: seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
        p = int(tt * SR); vt[p:p + len(seg)] += seg[:len(vt) - p]
    vt = vt[:int(dur * SR)]
    save_wav(os.path.join(wd, 'voice_v.wav'), vt)
    # envelope 30 fps
    hop = SR // 30; nfr = len(vt) // hop
    rms = np.sqrt(np.array([np.mean(vt[k * hop:(k + 1) * hop] ** 2) for k in range(nfr)]) + 1e-12)
    ref = np.percentile(rms[rms > 1e-4], 95) if np.any(rms > 1e-4) else 1
    env = np.clip(rms / ref, 0, 1); env[env < 0.08] = 0
    # host carry, blocks, wake
    host = ep['host']; cur = 0; NR = max([s.get('n', 1) for s in ep['segs'] if s['k'] == 'round'] or [1]); wake = {}
    for o, sg in zip(segs, ep['segs']):
        host = sg.get('host', host); o['host'] = host
        if sg['k'] == 'round': cur = sg['n']; o['of'] = NR
        if sg['k'] in ('checklist', 'reward', 'recap', 'nowgo'): cur = NR + 1
        o['block'] = cur
        if sg.get('wake'): wake[sg['wake']] = o['t0']
    EP = dict(id=id_, fmt=ep['fmt'], host=ep['host'], theme=ep['theme'], prop=ep.get('prop'), hookMove=ep.get('hookMove'), dur=dur,
              title=ep['title'], hookPill=ep['hookPill'], sticker=ep['sticker'], blocks=NR + 2, wake=wake,
              thumb=ep.get('thumb', ep['title']), thumbB=ep.get('thumbB', ep['title']), thumbPill=ep.get('thumbPill', ep['hookPill']),
              env=[round(float(v), 2) for v in env], segs=segs)
    for kk in ('words', 'fix', 'hookObj', 'cover', 'coverB', 'engine'):
        if kk in ep: EP[kk] = ep[kk]
    if ep.get('wake'):
        for k in ep['wake']: EP['wake'].setdefault(k, 1e9)
    json.dump(EP, open(os.path.join(wd, 'ep.json'), 'w'))
    write_html(id_, EP)
    for o in segs: print(f"{o['t0']:7.2f}-{o['t1']:7.2f} {o['k']:9s} ev={len(o['ev'])} {(o.get('cap') or o.get('label') or '')[:40]}")

def write_html(id_, EP, cover=False):
    base = open(os.path.join(HERE, 'scene.html')).read()
    code = 'window.EP=' + json.dumps(EP) + ';\n' + open(os.path.join(HERE, 'episode.js')).read()
    if EP.get('engine') == 'lesson': code += '\n' + open(os.path.join(HERE, 'lesson.js')).read() + '\n' + open(os.path.join(HERE, 'lesson2.js')).read()
    if EP['fmt'] == 'long' and not cover: code += '\n' + open(os.path.join(HERE, 'horiz_patch.js')).read()
    html = base.replace('</script></body>', '</script><script>\n' + code + '\n</script></body>')
    name = f'ep-{id_}{"-cover" if cover else ""}.html'
    open(os.path.join(HERE, name), 'w').write(html)
    return name

def sfx(name):
    return load_audio(os.path.join(SFX, name))

def cmd_mix(id_, music_path, video_path):
    ep = EPS[id_]; wd = os.path.join(WORK, id_); EP = json.load(open(os.path.join(wd, 'ep.json')))
    dur = EP['dur']; N = int(dur * SR)
    voice = load_audio(os.path.join(wd, 'voice_v.wav'))[:N]; voice = np.pad(voice, (0, N - len(voice)))
    night = EP['theme'] == 'night'
    S = {k: sfx(f) for k, f in dict(beep='beep.wav', go='go.wav', chime='chime.wav', tick='tick.wav', check='check.wav', shimmer='shimmer.wav', whoosh='whoosh.wav').items()}
    fx = np.zeros(N, np.float32)
    def put(k, t, g):
        a = S[k]; p = int(t * SR)
        if p < 0 or p >= N: return
        n = min(len(a), N - p); fx[p:p + n] += a[:n] * g
    soft = 0.45 if night else 1.0
    for i, o in enumerate(EP['segs']):
        k = o['k']
        if k == 'countdown':
            for j, e in enumerate(o['ev']): put('go' if j == len(o['ev']) - 1 else 'beep', e, 0.5 * soft)
        if k == 'round':
            for e in o['ev']: put('tick', e, 0.5 * soft)
        if k == 'rest':
            put('chime', o['t0'] + 0.1, 0.45 * soft)
            for e in o['ev']: put('tick', e, 0.3 * soft)
        if k == 'checklist':
            for e in o['ev']: put('check', e, 0.6 * soft)
        if k == 'praise': put('shimmer', o['t0'], 0.35 * soft)
        if k == 'word' and o['ev']: put('shimmer', o['ev'][0] - 0.05, 0.22)
        if k == 'yourturn': put('chime', o['p0'] + 0.05, 0.25)
        if k == 'game':
            put('chime', o['p0'] + 0.05, 0.25)
            for j in range(1, 3): put('tick', o['p0'] + j * 0.8, 0.2)
        if k == 'answer' and o['ev']: put('check', o['ev'][0], 0.5); put('shimmer', o['ev'][0], 0.3)
        if k == 'count':
            for e in o['ev']: put('tick', e, 0.35)
        if k == 'reward': put('shimmer', o['t0'], 0.6 * soft); put('check', o['t0'], 0.5 * soft)
        if i == 1 or k in ('checklist', 'nowgo') or o.get('swap'):
            if not (night and k == 'nowgo'): put('whoosh', o['t0'] - 0.5, 0.45 * soft)
    # music: loop to length with crossfade
    mu = load_audio(music_path)
    if len(mu) < N + SR:
        xf = int(2 * SR); out = mu.copy()
        while len(out) < N + SR:
            a = out[-xf:] * np.linspace(1, 0, xf) + mu[:xf] * np.linspace(0, 1, xf)
            out = np.concatenate([out[:-xf], a, mu[xf:]])
        mu = out
    mu = mu[:N]
    # ducking from voice activity
    hop = 441; nb = N // hop + 1
    act = np.array([np.sqrt(np.mean(voice[k * hop:(k + 1) * hop] ** 2) + 1e-12) for k in range(nb)]) > 0.01
    # hold 0.5 s
    holdn = 50; a2 = act.copy()
    for k in np.where(act)[0]: a2[k:k + holdn] = True; a2[max(0, k - 15):k] = True
    lo_g, hi_g = (0.10, 0.22) if night else (0.13, 0.30)
    g = np.where(a2, lo_g, hi_g).astype(np.float32)
    # smooth
    ker = np.ones(25) / 25; g = np.convolve(g, ker, mode='same')
    gain = np.interp(np.arange(N) / hop, np.arange(nb), g).astype(np.float32)
    # fade in/out music
    fi = int(0.8 * SR); fo = int(3.0 * SR)
    gain[:fi] *= np.linspace(0, 1, fi); gain[-fo:] *= np.linspace(1, 0, fo)
    # normalise sources roughly
    def rmsn(a, tgt):
        r = np.sqrt(np.mean(a[np.abs(a) > 1e-4] ** 2)) if np.any(np.abs(a) > 1e-4) else 1
        return a * (tgt / r)
    voice_n = rmsn(voice, 0.16); mu_n = rmsn(mu, 0.16)
    mix = voice_n + mu_n * gain + fx * 0.8
    if night:
        fe = int(3.0 * SR); mix[-fe:] *= np.linspace(1, 0, fe)
    peak = np.max(np.abs(mix)); mix = mix / max(1.0, peak / 0.95)
    raw = os.path.join(wd, 'mix_raw.wav'); save_wav(raw, mix)
    # loudness: gain + limiter, iterate to -14 LUFS (TP <= -1.5)
    def meas(af):
        r = subprocess.run(['ffmpeg', '-hide_banner', '-i', raw, '-af', (af + ',' if af else '') + 'loudnorm=I=-14:TP=-1.5:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
        return json.loads(r[r.rfind('{'):r.rfind('}') + 1])
    g = -14 - float(meas('')['input_i'])
    for _ in range(6):
        af = f"volume={g:.2f}dB,alimiter=limit=0.76:attack=4:release=60:level=false"
        m = float(meas(af)['input_i'])
        if abs(m + 14) < 0.15: break
        g += (-14 - m)
    af = af + ',aresample=48000'
    out = os.path.join(HERE, '..', 'media', f"{id_}-{ep['slug']}.mp4")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video_path, '-i', raw, '-af', af, '-map', '0:v', '-map', '1:a'] + (['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-maxrate', '1100k', '-bufsize', '2200k', '-pix_fmt', 'yuv420p'] if EP['fmt'] == 'long' else ['-c:v', 'copy']) + [ '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', out], check=True)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', out, '-af', 'loudnorm=I=-14:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    js = json.loads(r[r.rfind('{'):r.rfind('}') + 1])
    print('final', out, 'LUFS', js['input_i'], 'TP', js['input_tp'])

if __name__ == '__main__':
    c = sys.argv[1]
    if c == 'text': cmd_text(sys.argv[2])
    elif c == 'align': cmd_align(sys.argv[2], sys.argv[3])
    elif c == 'mix': cmd_mix(sys.argv[2], sys.argv[3], sys.argv[4])
    elif c == 'html':
        EP = json.load(open(os.path.join(WORK, sys.argv[2], 'ep.json'))); print(write_html(sys.argv[2], EP))
    elif c == 'cover':
        EP = json.load(open(os.path.join(WORK, sys.argv[2], 'ep.json'))); print(write_html(sys.argv[2], EP, cover=True))
