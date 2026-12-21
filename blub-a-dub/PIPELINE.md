# Blub-a-Dub! weekly production pipeline

Run every Monday. Produce the 7 Shorts (Mon–Sun) and 2 long videos (Wed, Sat) of the coming week from `plan/`, upload them here, and schedule them in Metricool. Follow the `blub-a-dub-episode` skill for every episode (story + movement + sea lesson + timer, 3-2-1-GO countdown, rep counter, rounds, praise, checklist, reward, "Now go…").

## Fixed settings
- Metricool brand **Blub-a-Dub**, blogId `8792476`, timezone `America/New_York`, network YouTube only (for now).
- Shorts: 3 min (≤ 180 s, YouTube Shorts limit), 1080×1920, all text/HUD inside x 35–980, y 220–1470. Publish **16:00** daily.
- Long: 5–10 min, 1920×1080 (use the 16:9 wrapper `horiz_patch.js`). Publish **Wed and Sat 10:00**.
- `youtubeData`: `madeForKids: true`, `category: "EDUCATION"`, `type: "short"` or `"video"`, title ≤ 100 chars, 5 tags; `autoPublish: true`, `draft: false`.
- Public media URL: `https://raw.githubusercontent.com/FulltimeMasha/career-glitch-media/main/blub-a-dub/media/<file>.mp4`. COVERS ARE MANDATORY for every video (Masha's rule): Shorts get a drawn vertical cover 1080×1920 (`covers/<id>-<slug>.jpg`, text inside the safe zone), long videos get two 1280×720 thumbnails A/B (`covers/<id>-<slug>-a.jpg`, `-b.jpg`). Draw them in code like `renderCover`/`renderThumb` in scene.html and `pipeline/trailer_cover.js`: big 2-line hook text with dark outline, pink pill with the promise, the hero big + friends, sparkles. Pass the cover to Metricool as `videoThumbnailUrl` (raw GitHub URL; for long videos use variant A). If Metricool rejects the thumbnail (channel not verified), schedule without it, use `videoCoverMilliseconds` for Shorts, and mention it in the report — the covers still go to `covers/`.
- Voice: ElevenLabs voice **Masharu** (voice_id `RZXROvrfFQt0j63LUcjI`), model `eleven_v4`, emotion tags, ONE take, English. Use the returned word timestamps to sync mouths, counts and cues.
- Music & SFX: Epidemic Sound connector (playful children's music, no vocals, a different track per video; bubble pop, cartoon whoosh, magic shimmer). Music ~0.13 under voice, ~0.3 in gaps. Countdown beeps: `beep.wav` (3-2-1), `go.wav`, rest chimes `chime.wav`. Final loudness −14 LUFS (`loudnorm=I=-14:TP=-1.5:LRA=11`).
- No medical claims ("eye break", never "improves vision"). Never mention a stat you can't source.

## Engine (in `pipeline/`)
- `scene.html` — canvas engine: `background()`, `drawBulya/drawOsmi/drawTurtle/drawCrab` (moods: happy, wave, bounce, closed), `eye()`, `bubble()`, `pill()`, `txt()`, `bigCount()`, `burst()`, `star()`, `tracker()`, `bubbleWipe()`; episode 1 lives in `renderOld()`/`renderHook()`.
- `trailer_code.js` — examples of every playlist scene (morning sunrise, screen reset, brain break counter + "Round 1 of 3", wiggle rain-cloud → sun, bedtime night + breathing), `ring()` timer, `check()` checkmark, `letters()` bouncy title, `squad()`.
- `horiz_patch.js` — wraps any 9:16 render into 16:9 (append after the episode code).
- `render.mjs` — `node render.mjs --page=<file>.html --dur=<sec> --out=<file>.mp4` (Playwright → ffmpeg, 30 fps); `--sheet=t1,t2,...` writes check frames to `sheet/`.
- Fonts: `fonts/Fredoka600.woff2`, `fonts/Fredoka700.woff2` (Fred family).
- Setup in a fresh container: `ln -sf $(npm root -g) node_modules` inside `pipeline/` (Playwright and Chromium are preinstalled).

## Per video
1. Take the row from the plan. Write the English script with timing (hook 0–3 s with the key frame + challenge line, no greeting; story; demo "Watch me first!"; 3-2-1-GO; 2–3 rounds with counter + timer ring; rest card; praise; checklist + reward; parent recap line; "Now go…").
2. Generate the voice (one take), download it, read word timestamps.
3. Write `ep-<id>.html` = scene.html + new episode code (reuse characters and helpers; the episode code sets `window.renderFrame`). Long videos: append `horiz_patch.js`.
4. Check 8–12 frames with `--sheet` (safe zone, nothing overlapping, faces visible), fix, then render.
5. Mix voice + music + SFX with ffmpeg, mux, loudnorm. Verify duration (Shorts ≤ 180 s).
6. Save to `media/<id>-<slug>.mp4` (ids: `s002…` Shorts, `l001…` long). Then draw its covers (see Settings: covers are mandatory) and save them to `covers/`.

## After the week is built
- `git add blub-a-dub && git commit && git push` (push with `-c push.negotiate=true`).
- Schedule each video in Metricool (title, description with "Today your child practiced: …" + "Now go…" line + 5 searched hashtags like #brainbreak #kidsexercise #eyeexercises #preschoollearning #kidsvideos, tags, madeForKids true).
- Mark rows `done (<file>)` in the plan and commit.
- On the last Monday of a plan, also write next month's plan in `plan/` with the same structure (rotate playlists: Mon Morning, Tue Brain Break, Wed Screen Reset, Thu Wiggle, Fri Brain Break, Sat Wiggle, Sun Bedtime; long Wed/Sat; add seasonal/holiday themes).
- Send Masha a short summary in Russian: what was scheduled, any problems.

## English-learning episodes (test week Dec 21–27, 2026)
- Engine `pipeline/lesson.js` (appended after `episode.js` when the episode has `engine='lesson'`): kinds hook, story, word (object + word said twice), yourturn (2-s repeat pause), chant, count, game (question + pause), answer, checklist, praise, reward, nowgo. Objects drawn in code (`obj()`), word chips at top, gray→color fix for the colors episode.
- Scripts: `pipeline/eps_2026w52_english.py`; run with `BAD_EPS=eps_2026w52_english`. ElevenLabs returns word timestamps for Shorts (`voice_fetch.py`); long takes fall back to faster-whisper. `queue2.sh` renders + mixes.
- Plan: `plan/english-test-week.md`.
