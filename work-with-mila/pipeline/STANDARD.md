# Work With Mila — production standard (YouTube @SOMEWHERE33music, channel name "Work With Mila")

Metricool brand: **"Music video"** (blogId 8793037, YouTube UCWEAslsSGaJ4obmdPzb5Pwg, timezone America/New_York).
Owner approved fully automatic daily publishing — no per-video approval needed.

## Schedule
- One video per day, published 06:40 America/New_York.
- Daily videos are 1 hour (intro 10 s, focus 50 min, break 10 min, outro 5 s).
- Weekly 3-hour video (3×50 focus, 2×10 breaks) — Sundays. NOT automated yet: GitHub raw files must be <100 MB and a 3 h file is ~300 MB+. On Sundays make the 1-hour video instead until a large-file host exists.
- Keep 3 days scheduled ahead in Metricool (today+1 … today+3). Each run fills only missing days.

## Variety — every video must look different (YouTube punishes identical uploads)
Each video = a new US city seen through Mila's window + weather + sweater colour + thumbnail word + hook + fresh music.
- City (`--city`): chicago (IL), newyork (NY), seattle (WA), sanfrancisco (CA), miami (FL), losangeles (CA), denver (CO), boston (MA), nashville (TN), austin (TX), lasvegas (NV), raleigh (NC), neworleans (LA), charleston (SC). Never repeat a city within 10 days; go through all 14 before repeating.
- Weather must fit the city & season: snow only for chicago/newyork/denver/boston (Dec–Mar, sometimes seattle/nashville/raleigh); miami/losangeles/lasvegas/austin/sanfrancisco never snow (clear or rain); seattle mostly rain.
- Sweater (`--sweater`): cream, pink, sage, navy, camel, black — never the same 2 days in a row.
- The intro types "Welcome to <City>." automatically.

## Video (gen.py)
`python3 gen.py --out DIR --hours 1 --city CITY --weather rain|snow|clear --sweater COLOR --word "HYPERFOCUS" --music MUSICDIR --sfx sfx`
- Scene: drawn Mila (blonde bun, cream sweater) at a dark desk, brass lamp, candle, steaming mug, window with city bokeh, golden border collie asleep on a bed. Brand mark "work with Mila" bottom right.
- Weather rotates so videos are not identical: Dec–Feb mostly snow + rain, some clear; other months rain + clear. Never the same weather 3 days in a row.
- Intro: blurred scene, typewriter lines with real MacBook typing sound, 3-2-1 gold ring, chime.
- Focus: timer top-left (Inter Display Bold, cream), lo-fi music + very quiet rain (rain weather only).
- Break: Mila gone, dog stays, big centered timer, last 10 s pink, forest birds only, no music.
- Beep at end of every focus session. crf 35 → 1 h file ≈ 90 MB (must be < 99 MB (GitHub hard limit 100 MiB); if bigger re-run with --crf 37).

## Music
- Epidemic Sound only, lo-fi / chill, NO vocals, dreamy, laid back, ~60–85 bpm (owner likes Purrple Cat / Chill Hub style).
- 10–12 fresh tracks per video (search with different terms: "lofi study", "chill lofi beats", "lofi jazz", "ambient lofi", "rainy lofi"), avoid tracks used in the previous 3 videos (see used_tracks.txt).
- Channel is connected in Epidemic, so claims auto-clear.

## Thumbnail
One word only, thin spaced caps, cream, centered (Paul style). Rotate: HYPERFOCUS (most often), DEEP FOCUS, FLOW STATE, FOCUS MODE, LOCK IN. Small 50:00 timer badge top-right. Nothing else on it.

## Title — formula
`Hyperfocus | <HOOK> | <N> Hour in <City> (50/10) | <Music tag>`
Example: `Hyperfocus | Stop Scrolling. Start Working. | 1 Hour in Chicago (50/10) | Snowy Night Lofi`.
Hooks may use the city ("LOCK IN AFTER DARK in New York", "Rainy Night in Seattle. Lock In.").
Music tag rotates: Rainy Lofi / Snowy Night Lofi / Lofi Focus Music / Chill Lofi Beats / Night Lofi.
Hook bank (rotate, never repeat within 14 days; mix Title Case and ALL CAPS like Work With Paul):
1. LOCK IN for 1 Hour. Mila's Got the Timer.
2. Stop Scrolling. Start Working.
3. Put Your Phone Down. The Rain Will Wait.
4. JUST 60 MINUTES. NO PHONE. CAN YOU DO IT?
5. Calm Your Mind. Get Things Done.
6. FORGET THE WORLD FOR AN HOUR.
7. Stop Procrastinating. Start the First 50 Minutes.
8. LOCK IN AFTER DARK
9. Turn Off the Noise. Get Into Flow.
10. One Task. One Hour. No Excuses.
11. LOCK IN on a Snowy Night (snow only)
12. Do the Hard Thing First.
13. Quiet Night. Loud Progress.
14. Your Future Self Is Watching.
15. Close the Tabs. Open the Work.
New hooks in the same spirit are allowed.

## Description template (English)
```
{N} hour of calm, distraction-free Work & Study With Me in {City}, {State} — {weather phrase} over the city outside, a warm lamp, lo-fi focus music and a 50/10 Pomodoro timer. Mila's golden border collie is sleeping right next to you.

No vocals. No distractions. Just deep focus.

─────────────────────────────
⏱️ TIMESTAMPS
{timestamps.txt}
─────────────────────────────

🎧 ABOUT THIS SESSION
50 minutes of focused work, then a 10-minute break with only birds and no music.

Perfect for:
• Studying & exam prep
• Deep work & productivity
• Coding
• Writing & reading
• Creative projects
• Business & side projects

The music: soft lo-fi with warm keys and gentle beats. No lyrics, nothing that pulls you out of focus.

─────────────────────────────
💬 What are you working on today? Tell Mila in the comments.

Subscribe to Work With Mila for new Work With Me & Study With Me sessions, Pomodoro timers and focus music.

#workwithme #studywithme #deepwork #focusmusic #pomodoro
```
Weather phrase: rain → "rain on the window"; snow → "snow falling"; clear → "a quiet starry night".
YouTube tags: <city> study with me, <city> lofi, work with me, study with me, deep work, pomodoro 50/10, focus music, lofi, study music, hyperfocus, work with mila.
youtubeData: type video, privacy public, madeForKids false, category EDUCATION, isAiGeneratedContent false (hand-coded animation, human-composed music).

## Hosting
Files go to branch `mila-media` of FulltimeMasha/career-glitch-media (orphan branch, force-pushed). Metricool copies media to its own storage at scheduling time, so right after createScheduledPost succeeds force-push the branch back to a single README-only orphan commit →
`https://raw.githubusercontent.com/FulltimeMasha/career-glitch-media/mila-media/<date>/video.mp4` and `.../thumb.jpg`.
Never touch `main` history. Pipeline code lives in `main:work-with-mila/pipeline/`. Log every scheduled video in `main:work-with-mila/log.md` (date, title, hook #, word, city, weather, sweater, track titles, Metricool id).

## Daily Short (YouTube Shorts, same brand)
- gen.py makes `short.mp4` (1080×1920, 30 s, crop on Mila + window + dog, music from the focus session) when `--short-text "line 1|line 2"` is given. Text: Instrument Serif italic, cream, top area inside the 9:16 safe zone; pink line "full session on the channel" lower.
- Short text = POV / mood line about the city and locking in, 2 short lines, e.g. "POV: it's 2 AM in Chicago|and you finally lock in", "Miami is out partying.|You're finally working.", "Rainy night in Seattle.|One task. One hour.". No lines aimed at the viewer like "this is you".
- Publish the Short the same day at 18:40 America/New_York (evening scroll), youtubeData type "short", madeForKids false, category EDUCATION.
- Short title (<70 chars): "<POV line> 🌙 | Work With Mila" ; text: one line + "Full 1-hour Pomodoro session on the channel." + the 5 hashtags.
- Host short.mp4 next to video.mp4 in the same mila-media folder.
