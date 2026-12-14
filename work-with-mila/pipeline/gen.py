#!/usr/bin/env python3
"""Work With Mila — build one focus video + thumbnail.

usage: python3 gen.py --out DIR --hours 1|3 --weather rain|snow|clear --word HYPERFOCUS
                      --music DIR(with *.mp3 lofi tracks) --sfx DIR(typing.wav rain.wav birds.mp3)
Needs: playwright (chromium), ffmpeg, Pillow, numpy; fonts in ../fonts or --fonts.
Outputs: DIR/video.mp4 (<=95MB for 1h), DIR/thumb.jpg, DIR/timestamps.txt
"""
import argparse, os, subprocess, wave, glob, shutil
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument('--out', required=True); ap.add_argument('--hours', type=int, default=1)
ap.add_argument('--weather', default='rain'); ap.add_argument('--word', default='HYPERFOCUS')
ap.add_argument('--music', required=True); ap.add_argument('--sfx', required=True)
ap.add_argument('--city', default='chicago'); ap.add_argument('--sweater', default='cream')
ap.add_argument('--audio', default=None); ap.add_argument('--short-text', default=None)
ap.add_argument('--fonts', default=None); ap.add_argument('--crf', type=int, default=35)
a = ap.parse_args()
HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = a.fonts or os.path.join(HERE, 'fonts')
OUT = os.path.abspath(a.out); os.makedirs(OUT, exist_ok=True)
W = os.path.join(OUT, 'work'); os.makedirs(W, exist_ok=True)
FPS = 24; SR = 44100
N = a.hours  # number of 50-min sessions
def sh(c): subprocess.run(c, shell=True, check=True)

# fonts next to scene.html (scene loads ../fonts relative) -> copy scene into W/scene, fonts into W/fonts
os.makedirs(os.path.join(W, 'scene'), exist_ok=True)
shutil.copy(os.path.join(HERE, 'scene.html'), os.path.join(W, 'scene', 'scene.html'))
if not os.path.exists(os.path.join(W, 'fonts')): shutil.copytree(FONTS, os.path.join(W, 'fonts'))
URL = 'file://' + os.path.join(W, 'scene', 'scene.html') + f'?w={a.weather}&h={N}&c={a.city}&s={a.sweater}'

# ---------- 1. frames ----------
def shot(pg, path): pg.screenshot(path=path, type='jpeg', quality=92)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    pg.goto(URL); pg.wait_for_timeout(900)
    os.makedirs(f'{W}/intro', exist_ok=True)
    for i in range(240):
        pg.evaluate(f'render({i/FPS})'); shot(pg, f'{W}/intro/f{i:05d}.jpg')
    for mode in ('work', 'break'):
        os.makedirs(f'{W}/raw_{mode}', exist_ok=True)
        pg.evaluate(f"MODE='{mode}'")
        for i in range(-2*FPS, 30*FPS):
            pg.evaluate(f'render({10+i/FPS})'); shot(pg, f'{W}/raw_{mode}/a{i+2*FPS:05d}.jpg')
    # thumbnail
    pg.evaluate("MODE='work'; render(15); document.getElementById('brand').setAttribute('opacity',0)")
    pg.evaluate("""(word)=>{const s=document.getElementById('s');
      const g=document.createElementNS('http://www.w3.org/2000/svg','g');
      g.innerHTML=`<rect width="1920" height="1080" fill="#000" opacity=".18"/>
      <text x="960" y="585" text-anchor="middle" font-family="Inter" font-weight="300" font-size="132" letter-spacing="46" fill="#FAF6EC">${word}</text>
      <g transform="translate(1735,110)"><circle r="62" fill="#141216" fill-opacity=".55" stroke="#E9C98B" stroke-width="5"/>
      <text y="13" text-anchor="middle" font-family="IT" font-weight="600" font-size="38" fill="#FAF6EC">50:00</text></g>`;
      s.appendChild(g);}""", ' '.join(a.word).replace('   ', '  ') if False else a.word)
    pg.wait_for_timeout(300); pg.screenshot(path=f'{W}/thumb.png')
    b.close()
Image.open(f'{W}/thumb.png').convert('RGB').resize((1280, 720), Image.LANCZOS).save(f'{OUT}/thumb.jpg', quality=92)

# seamless 30s loops (crossfade the -2..0 s pre-roll into the tail)
L = 30*FPS; D = 2*FPS; off = 2*FPS
for mode in ('work', 'break'):
    os.makedirs(f'{W}/loop_{mode}', exist_ok=True)
    A = lambda k: Image.open(f'{W}/raw_{mode}/a{k+off:05d}.jpg')
    for u in range(L):
        im = A(u) if u < L-D else Image.blend(A(u), A(u-L), (u-(L-D))/D)
        im.save(f'{W}/loop_{mode}/l{u:05d}.jpg', quality=92)
    sh(f'ffmpeg -y -loglevel error -framerate {FPS} -i {W}/loop_{mode}/l%05d.jpg -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p {W}/loop_{mode}.mp4')

# ---------- 2. timeline ----------
# intro 10s | S1 3000 | B 600 | S2 3000 | B 600 | ... | S_N 3000 | (N==1: final break 600) | outro 5
segs = [('intro', 10)]
for i in range(N):
    segs.append(('work', 3000))
    if i < N-1: segs.append(('break', 600))
if N == 1: segs.append(('final', 600))
segs.append(('outro', 5))
starts = []; t = 0
for k, d in segs: starts.append(t); t += d
TOTAL = t
def hms(s): return f'{s//3600}:{s%3600//60:02d}:{s%60:02d}' if s >= 3600 else f'{s//60:02d}:{s%60:02d}'
ts = []; wi = 0; bi = 0
for (k, d), s0 in zip(segs, starts):
    if k == 'intro': ts.append(f'00:00 — Intro')
    elif k == 'work': wi += 1; ts.append(f'{hms(s0)} — Focus Session {wi}' if N > 1 else f'{hms(s0)} — Focus Session (50 min)')
    elif k in ('break', 'final'): bi += 1; ts.append(f'{hms(s0)} — Break {bi}' if N > 1 else f'{hms(s0)} — Break (10 min)')
    elif k == 'outro': ts.append(f'{hms(s0)} — Outro')
open(f'{OUT}/timestamps.txt', 'w').write('\n'.join(ts) + '\n')

# ---------- 3. video segments ----------
B = '/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf'
S = os.path.join(W, 'fonts', 'InstrumentSerif-Italic.ttf')
def timer(total, size, x, y, color, en=''):
    e = f":enable='{en}'" if en else ''
    return (f"drawtext=fontfile={B}:fontsize={size}:fontcolor={color}:x={x}:y={y}{e}:"
            f"text='%{{eif\\:floor(ceil({total}-t)/60)\\:d\\:2}}\\:%{{eif\\:mod(ceil({total}-t),60)\\:d\\:2}}'")
def txt(s, size, y, color, a0, a1):
    return (f"drawtext=fontfile={S}:fontsize={size}:fontcolor={color}:x=(w-tw)/2:y={y}:"
            f"alpha='min(1,max(0,t-{a0}))*min(1,max(0,{a1}-t))':enable='between(t,{a0},{a1})':text='{s}'")
open(f'{W}/work.filter', 'w').write(timer(3000, 60, 70, 58, '0xFAF6EC'))
mid = ','.join([txt('Nice work. Take a 10-minute break.', 58, 330, '0xFAF6EC', 0, 7),
                txt('Stretch, drink some water, rest your eyes.', 40, 410, '0xF2C4CE', 0.6, 7),
                timer(600, 150, '(w-tw)/2', '(h-th)/2+40', '0xFAF6EC', 'between(t,0,589.999)'),
                timer(600, 150, '(w-tw)/2', '(h-th)/2+40', '0xF2C4CE', 'between(t,590,599.999)'),
                txt('Back to deep work.', 58, '(h-th)/2-120', '0xFAF6EC', 596, 600)])
open(f'{W}/break.filter', 'w').write(mid)
fin = ','.join([txt('Nice work. Take a 10-minute break.', 58, 330, '0xFAF6EC', 0, 7),
                txt('Stretch, drink some water, rest your eyes.', 40, 410, '0xF2C4CE', 0.6, 7),
                timer(600, 150, '(w-tw)/2', '(h-th)/2+40', '0xFAF6EC', 'between(t,0,589.999)'),
                timer(600, 150, '(w-tw)/2', '(h-th)/2+40', '0xF2C4CE', 'between(t,590,599.999)')])
open(f'{W}/final.filter', 'w').write(fin)
open(f'{W}/outro.filter', 'w').write(txt('Session complete. See you next time.', 66, '(h-th)/2', '0xFAF6EC', 0, 5))
ENC = f'-c:v libx264 -preset slow -tune animation -crf {a.crf} -g 240 -pix_fmt yuv420p -r {FPS}'
sh(f'ffmpeg -y -loglevel error -framerate {FPS} -i {W}/intro/f%05d.jpg -frames:v 240 {ENC} {W}/v_intro.mp4')
sh(f'ffmpeg -y -loglevel error -stream_loop -1 -i {W}/loop_work.mp4 -t 3000 -filter_script:v {W}/work.filter {ENC} {W}/v_work.mp4')
need = {k for k, _ in segs}
if 'break' in need: sh(f'ffmpeg -y -loglevel error -stream_loop -1 -i {W}/loop_break.mp4 -t 600 -filter_script:v {W}/break.filter {ENC} {W}/v_break.mp4')
if 'final' in need: sh(f'ffmpeg -y -loglevel error -stream_loop -1 -i {W}/loop_break.mp4 -t 600 -filter_script:v {W}/final.filter {ENC} {W}/v_final.mp4')
sh(f'ffmpeg -y -loglevel error -stream_loop -1 -i {W}/loop_break.mp4 -t 5 -filter_script:v {W}/outro.filter {ENC} {W}/v_outro.mp4')
open(f'{W}/vlist.txt', 'w').write(''.join(f"file 'v_{k}.mp4'\n" for k, _ in segs))

# ---------- 4. audio ----------
rng = np.random.default_rng(3)
def wav_read(path):
    with wave.open(path) as f:
        x = np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(float)/32768
        return x.reshape(-1, f.getnchannels()).mean(1)
def wav_write(path, x):
    x = np.int16(np.clip(x, -1, 1)*32767); st = np.stack([x, x], 1)
    with wave.open(path, 'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(st.tobytes())
sh(f'ffmpeg -y -loglevel error -i {a.sfx}/typing.mp3 -ac 1 -ar {SR} {W}/typing_m.wav')
n = SR*10; out = np.zeros(n)
if a.weather == 'rain':
    sh(f'ffmpeg -y -loglevel error -i {a.sfx}/rain.mp3 -t 10 -ac 1 -ar {SR} {W}/rain10.wav')
    r = wav_read(f'{W}/rain10.wav'); r = np.pad(r, (0, max(0, n-len(r))))[:n]
    out += r/np.abs(r).max()*0.035*np.clip(np.arange(n)/SR/3, 0, 1)
ty = wav_read(f'{W}/typing_m.wav'); ty /= np.abs(ty).max()
CITY_NAMES = {'chicago':'Chicago','newyork':'New York','seattle':'Seattle','sanfrancisco':'San Francisco','miami':'Miami','losangeles':'Los Angeles','denver':'Denver','boston':'Boston','nashville':'Nashville','austin':'Austin','lasvegas':'Las Vegas','raleigh':'Raleigh','neworleans':'New Orleans','charleston':'Charleston'}
LINES = [f'Welcome to {CITY_NAMES.get(a.city, "Chicago")}.', f'{N}-Hour Hyperfocus Session', '⏱  Pomodoro 50 min focus / 10 min rest', '☕  Get comfortable.', '🎧  Turn on sound.']
pos = int(.3*SR)
for st0, s in zip([0.4, 1.5, 2.7, 4.1, 5.2], LINES):
    Lx = int(len(s)/22*SR); i = int(st0*SR)
    if pos+Lx > len(ty): pos = int(.3*SR)
    seg = ty[pos:pos+Lx].copy(); pos += Lx; fd = int(.04*SR)
    seg[:fd] *= np.linspace(0, 1, fd); seg[-fd:] *= np.linspace(1, 0, fd); out[i:i+len(seg)] += .55*seg
def tone(t0, f, dur, amp, dec):
    i = int(t0*SR); Lx = int(dur*SR); x = np.arange(Lx)/SR
    out[i:i+Lx] += amp*(np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x))*np.exp(-dec*x)*np.clip(x*400, 0, 1)
for t0 in (7, 8, 9): tone(t0, 880, .25, .18, 18)
out *= .9/np.abs(out).max(); wav_write(f'{W}/a_intro.wav', out)
t = np.arange(int(2.5*SR))/SR
wav_write(f'{W}/chime.wav', (np.sin(2*np.pi*1318.5*t)+.5*np.sin(2*np.pi*659.25*t)+.25*np.sin(2*np.pi*2637*t))*np.exp(-2.2*t)*np.clip(t*300, 0, 1)*.35)
t = np.arange(int(1.3*SR))/SR
wav_write(f'{W}/beep.wav', (np.sin(2*np.pi*988*t)+.2*np.sin(2*np.pi*1976*t))*np.clip(t*60, 0, 1)*np.clip((1.1-t)*8, 0, 1)*.32)
if a.audio:
    sh(f'ffmpeg -y -loglevel error -i {W}/a_intro.wav -ss 10 -i {a.audio} -filter_complex "[0:a]aresample=44100,aformat=channel_layouts=stereo[x];[1:a]aresample=44100,aformat=channel_layouts=stereo[y];[x][y]concat=n=2:v=0:a=1" -c:a aac -b:a 96k {W}/final_audio.m4a')
else:
    tracks = sorted(glob.glob(os.path.join(a.music, '*.mp3')))
    rng.shuffle(tracks)
    need_music = 3000*N + 60
    lst = []; tot = 0
    while tot < need_music:
        for tr in tracks:
            lst.append(tr); tot += float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', tr]))
            if tot >= need_music: break
    open(f'{W}/playlist.txt', 'w').write(''.join(f"file '{x}'\n" for x in lst))
    sh(f'ffmpeg -y -loglevel error -f concat -safe 0 -i {W}/playlist.txt -ar {SR} -ac 2 {W}/music_all.wav')
    amb = f"{a.sfx}/rain.mp3" if a.weather == 'rain' else None
    parts = []
    for idx, ((k, d), s0) in enumerate(zip(segs, starts)):
        pth = f'{W}/a_{idx}.wav'
        if k == 'intro': shutil.copy(f'{W}/a_intro.wav', pth)
        elif k == 'work':
            mo = sum(1 for kk, _ in segs[:idx] if kk == 'work')*3000
            base = (f"[0:a]atrim={mo}:{mo+3000},asetpts=N/SR/TB,volume=0.8,afade=t=in:d=3,afade=t=out:st=2994:d=6[m]")
            if amb:
                sh(f'ffmpeg -y -loglevel error -i {W}/music_all.wav -stream_loop -1 -i {amb} -filter_complex "{base};[1:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:3000,asetpts=N/SR/TB,volume=0.05[r];[m][r]amix=inputs=2:normalize=0" {pth}')
            else:
                sh(f'ffmpeg -y -loglevel error -i {W}/music_all.wav -filter_complex "{base}" -map "[m]" {pth}')
        else:
            sh(f'ffmpeg -y -loglevel error -stream_loop -1 -i {a.sfx}/birds.mp3 -af "aresample={SR},aformat=channel_layouts=stereo,atrim=0:{d},asetpts=N/SR/TB,volume=0.7,afade=t=in:d=3,afade=t=out:st={max(0,d-5)}:d=5" {pth}')
        parts.append(pth)
    ins = ' '.join(f'-i {x}' for x in parts)
    sh(f'ffmpeg -y -loglevel error {ins} -filter_complex "concat=n={len(parts)}:v=0:a=1" {W}/bed.wav')
    # signals: chime at each work start, beep at each work end
    fx = []
    for (k, d), s0 in zip(segs, starts):
        if k == 'work': fx += [('chime', s0), ('beep', s0+3000)]
    fins = ' '.join(f'-i {W}/{nm}.wav' for nm, _ in fx)
    dl = ';'.join(f'[{i+1}]adelay={int(t0*1000)}|{int(t0*1000)}[f{i}]' for i, (_, t0) in enumerate(fx))
    mix = '[0]' + ''.join(f'[f{i}]' for i in range(len(fx)))
    sh(f'ffmpeg -y -loglevel error -i {W}/bed.wav {fins} -filter_complex "{dl};{mix}amix=inputs={len(fx)+1}:normalize=0:duration=first[o]" -map "[o]" -c:a aac -b:a 96k {W}/final_audio.m4a')

# ---------- 5. mux ----------
sh(f'cd {W} && ffmpeg -y -loglevel error -f concat -safe 0 -i vlist.txt -i final_audio.m4a -map 0:v -map 1:a -c copy -shortest -movflags +faststart {OUT}/video.mp4')
size = os.path.getsize(f'{OUT}/video.mp4')
print(f'DONE video.mp4 {size/1e6:.1f} MB, {TOTAL}s')

# ---------- 6. vertical Short (30 s) ----------
if a.short_text:
    lines = a.short_text.split('|')
    sf = os.path.join(W, 'fonts', 'InstrumentSerif-Italic.ttf')
    dt = []
    for i, ln in enumerate(lines):
        safe = ln.replace("'", "\u2019").replace(':', '\\:')
        dt.append(f"drawtext=fontfile={sf}:fontsize=76:fontcolor=0xFAF6EC:shadowcolor=0x000000@0.6:shadowx=0:shadowy=3:x=(w-tw)/2:y={330+i*92}:alpha='min(1,max(0,(t-{0.4+i*0.5})*2))':text='{safe}'")
    dt.append(f"drawtext=fontfile={sf}:fontsize=44:fontcolor=0xF2C4CE:x=(w-tw)/2:y=1400:text='full session on the channel'")
    vf = 'scale=-2:1920,crop=1080:1920:(iw-1080)*0.8:0,' + ','.join(dt)
    sh(f'ffmpeg -y -loglevel error -stream_loop -1 -i {W}/loop_work.mp4 -ss 60 -t 30 -i {W}/final_audio.m4a -t 30 -vf "{vf}" -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -r {FPS} -af "afade=t=in:d=1,afade=t=out:st=28:d=2" -c:a aac -b:a 128k -shortest -movflags +faststart {OUT}/short.mp4')
    print('DONE short.mp4')
