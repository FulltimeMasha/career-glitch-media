# post_info.py <id> [thumb|nothumb] -> Metricool createScheduledPost info JSON for an English-week episode
import sys, json, importlib
E = importlib.import_module('eps_2027w01_english').EPISODES
id_ = sys.argv[1]; ep = E[id_]; mode = sys.argv[2] if len(sys.argv) > 2 else 'thumb'
RAW = 'https://raw.githubusercontent.com/FulltimeMasha/career-glitch-media/main/blub-a-dub/'
short = ep['fmt'] == 'short'
ng = ep['nowgo']
text = (f"Today your child learned: {ep['learned']}.\n\nNow go {ng}!\n\n"
        "Bulya & Friends make English easy for kids 3–8: a funny problem, the new word said slowly, a \"your turn\" pause to say it out loud, "
        "a tiny song, a quick game and a recap. Watch together and repeat the words with your child.\n\n" + ' '.join(ep['hashtags']))
info = dict(autoPublish=True, draft=False, text=text, media=[RAW + f"media/{id_}-{ep['slug']}.mp4"],
            providers=[{'network': 'youtube'}],
            youtubeData=dict(title=ep['yt_title'], type='short' if short else 'video', privacy='public', tags=ep['tags'],
                             category='EDUCATION', madeForKids=True, isAiGeneratedContent=False),
            publicationDate=dict(dateTime=f"{ep['date']}T{'16:00:00' if short else '10:00:00'}", timezone='America/New_York'))
if mode == 'thumb': info['videoThumbnailUrl'] = RAW + f"covers/{id_}-{ep['slug']}{'' if short else '-a'}.jpg"
elif mode == 'frame': info['videoCoverMilliseconds'] = 2000
print(json.dumps(info, ensure_ascii=False))
