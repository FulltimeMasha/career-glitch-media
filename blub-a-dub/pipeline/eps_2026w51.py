# Blub-a-Dub! week of Dec 14–20, 2026 — scripts (voice text + on-screen params)
# Markers in {braces} are timed events (reps, countdown, checks). [tags] are ElevenLabs v4 emotion tags.
N = ['One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen','Twenty']
def cnt(n, a=1, p='!'):
    return ' '.join('{%s%s}' % (N[i-1], p) for i in range(a, a+n))
def cnt_easy(n, easy, at=5, p='!'):
    return cnt(at, 1, p) + ' ' + easy + ' ' + cnt(n-at, at+1, p)
CD = "Ready? {Three…} {Two…} {One…} {GO!}"
CD_SOFT = "[softly] Ready? {Three…} {two…} {one…} {Begin.}"
REST = "Rest… breathe in… and out."

def S(k, text, **p):
    return dict(k=k, text=text, **p)

EPISODES = {}

# ---------------- Mon Dec 14 — Morning Routine ----------------
EPISODES['s002'] = dict(
  slug='sunrise-on-the-reef', fmt='short', date='2026-12-14', host='bulya', theme='morning', prop='sun', hookMove='reach',
  title=['WAKE UP', 'THE SUN!'], hookPill='3-min morning stretch', sticker=['SUPER', 'MORNING!'],
  yt_title='Sunrise on the Reef ☀️ Morning Stretch for Kids | Blub-a-Dub!',
  practiced='stretching up high, side bends, wake-up eyes (blinking and looking far and near) and the 7 days of the week',
  nowgo='brush your teeth like Krabik!', tags=['morning stretch for kids','kids exercise','days of the week','preschool learning','brain break'],
  hashtags=['#morningroutine','#kidsexercise','#brainbreak','#preschoollearning','#kidsvideos'],
  segs=[
    S('hook', "[excited] The sun is stuck! Can you push it up?"),
    S('story', "Oh no! A sleepy cloud is sitting on the sun, and the whole reef is still dark. My friends can't wake up without the sun! If we stretch really big, we can push the sun up. Will you help us?", cap='The sun is stuck under a sleepy cloud!'),
    S('safety', "First, make some space around you. Arms out wide… Nothing to bump? Great!", cap='Make some space!'),
    S('demo', "Watch me first! Reach up high… stretch, stretch, stretch… and down. Your turn! Can you do it?", move='reach', cap='Reach up high… and down!'),
    S('countdown', CD),
    S('round', "Round one! Reach up high and push the sun! " + cnt_easy(8, "Too hard? Just wave your arms!"), n=1, move='reach', label='Reach up high!', easy='Too hard? Just wave your arms!', cad=1.9),
    S('praise', "[cheerful] You kept going! Look, the sun moved up a little!", cap='You kept going!'),
    S('lesson', "Did you know? There are seven days in a week. Let's say them: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday! And today is… Monday!", lines=['7 days in a week', 'Today is MONDAY!'], vis='days', today=0),
    S('countdown', CD),
    S('round', "Round two! Bend to the side, like seaweed in the water! " + cnt(8), n=2, move='sidebend', label='Bend to the side!', easy='Too hard? Just sway!', cad=1.7),
    S('praise', "[cheerful] Strong arms! The cloud is moving away!", cap='Strong arms!'),
    S('rest', REST, gap=4),
    S('countdown', CD),
    S('round', "Round three! Wake up your eyes! Keep your head still and blink, blink! " + cnt(6), n=3, move='blink', label='Blink, blink!', cad=1.3),
    S('round', "Now look far, far away… {Far…} and close… {Near!} Far away… {Far…} and close… {Near!}", n=3, move='far-near', label='Far… and near!', cad=2.4, nocount=True),
    S('praise', "[excited] Super eyes! The sun is UP! Good morning, reef!", cap='Good morning, reef!'),
    S('lesson', "Remember: seven days in a week… and today is Monday!", lines=['7 days in a week', 'Today is MONDAY!'], vis='days', today=0),
    S('checklist', "Did we do it all? Reach up… {check!} Side bends… {check!} Wake-up eyes… {check!} Days of the week… {check!}", items=['Reach up', 'Side bends', 'Wake-up eyes', 'Days of the week']),
    S('reward', "[excited] You did it! Here is your Super Morning sticker!"),
    S('recap', "Grown-ups: today your child stretched, woke up their eyes, and learned the days of the week.", cap='Today: stretching · wake-up eyes · days of the week'),
    S('nowgo', "Now go brush your teeth like Krabik! Scrub, scrub, scrub! See you tomorrow!", cap='Brush your teeth like Krabik!', gap=2.5),
  ])

# ---------------- Tue Dec 15 — Brain Break ----------------
EPISODES['s003'] = dict(
  slug='osmi-counts-to-10', fmt='short', date='2026-12-15', host='osmi', theme='day', prop='shells', hookMove='jump',
  title=['COUNT', 'TO 10!'], hookPill='3-min jump & count game', sticker=['SUPER', 'COUNTER!'],
  yt_title='Osmi Counts to 10 🐙 Jump & Count Brain Break for Kids | Blub-a-Dub!',
  practiced='jumping, clapping, the freeze game and counting from 1 to 10',
  nowgo='find 10 toys and count them!', tags=['counting to 10','brain break for kids','kids exercise','preschool math','freeze game'],
  hashtags=['#brainbreak','#counting','#kidsexercise','#preschoollearning','#kidsvideos'],
  segs=[
    S('hook', "[excited] Osmi lost ten shells! Can you count them back?"),
    S('story', "Oh no! Osmi the octopus had ten shiny shells, but a big wave washed them all away! Every time you jump, one shell comes back. Let's count them together!", cap='Osmi lost her 10 shells!'),
    S('safety', "Make some space around you, so you can jump safely! Ready?", cap='Make some space!'),
    S('demo', "Watch me first! Bend your knees… and jump! Bend… and jump! Your turn! Can you do it?", move='jump', cap='Bend your knees… and JUMP!'),
    S('countdown', CD),
    S('round', "Round one! Ten big jumps! " + cnt_easy(10, "Too hard? Just bounce on your toes!"), n=1, move='jump', label='Jump!', easy='Too hard? Just bounce!', cad=1.3),
    S('praise', "[cheerful] Wow, you kept going! All ten shells are back!", cap='All 10 shells are back!'),
    S('lesson', "Let's count them together, slowly: one, two, three, four, five, six, seven, eight, nine, ten! Ten shells!", lines=['Let\'s count to 10!'], vis='numbers'),
    S('countdown', CD),
    S('round', "Round two! Ten claps, one for each shell! " + cnt(10), n=2, move='clap', label='Clap, clap!', easy='Too hard? Tap your knees!', cad=1.1),
    S('praise', "[cheerful] Great clapping! Strong hands!", cap='Strong hands!'),
    S('rest', REST, gap=4),
    S('countdown', CD),
    S('round', "Round three! The freeze game! Dance, dance, dance… and {FREEZE!} Great! Dance again… wiggle, wiggle… and {FREEZE!} Dance, dance, dance… and {FREEZE!} One more time… dance… and {FREEZE!}", n=3, move='freeze', label='Dance… and FREEZE!', cad=3.6, nocount=True),
    S('praise', "[excited] Super freezing! You stopped like a statue!", cap='You stopped like a statue!'),
    S('lesson', "Remember: we counted all the way to ten! Ten shells for Osmi!", lines=['We counted to 10!'], vis='numbers'),
    S('checklist', "Did we do it all? Ten jumps… {check!} Ten claps… {check!} Freeze game… {check!} Counting to ten… {check!}", items=['10 jumps', '10 claps', 'Freeze game', 'Counting to 10']),
    S('reward', "[excited] You did it! Here is your Super Counter sticker!"),
    S('recap', "Grown-ups: today your child jumped, clapped, played freeze, and counted from one to ten.", cap='Today: jumps · claps · freeze · counting to 10'),
    S('nowgo', "Now go find ten toys and count them, just like Osmi! See you tomorrow!", cap='Find 10 toys and count them!', gap=2.5),
  ])

# ---------------- Wed Dec 16 — Screen Reset ----------------
EPISODES['s004'] = dict(
  slug='bulya-in-the-fog', fmt='short', date='2026-12-16', host='bulya', theme='day', prop='fog', hookMove='eyes-lr',
  title=['FIND', 'THE FISH!'], hookPill='3-min eye game in the fog', sticker=['SUPER', 'EYES!'],
  yt_title='Bulya in the Fog 🐠 Eye Break Game for Kids | Blub-a-Dub!',
  practiced='following with the eyes left-right and up-down, looking far and near, resting the eyes, and how fish see',
  nowgo='look out the window and find 3 things far away!', tags=['eye break for kids','screen break','eye exercises for kids','preschool learning','fish facts for kids'],
  hashtags=['#eyeexercises','#screenbreak','#brainbreak','#preschoollearning','#kidsvideos'],
  segs=[
    S('hook', "[excited] Where is Bulya? Find the fish in the fog!"),
    S('story', "A thick, foggy cloud rolled over the reef, and Bulya is swimming somewhere inside it. When your eyes follow Bulya, the fog goes away! Let's play!", cap='Bulya is hiding in the fog!'),
    S('safety', "Sit nice and comfy. Keep your head still… and move only your eyes.", cap='Head still · move only your eyes'),
    S('demo', "Watch me first! My head stays still… my eyes go this way… and that way. Your turn! Can you do it?", move='eyes-lr', cap='Head still… eyes go this way and that way!'),
    S('countdown', CD),
    S('round', "Round one! Follow Bulya, left and right! {Left!} {Right!} {Left!} {Right!} {Left!} {Right!} {Left!} {Right!}", n=1, move='eyes-lr', label='Left and right!', cad=1.7, nocount=False),
    S('praise', "[cheerful] Super eyes! The fog is getting thinner!", cap='Super eyes!'),
    S('lesson', "Did you know? A fish has eyes on the sides of its head. So a fish can see this way… and that way… at the same time!", lines=['Fish have eyes', 'on the SIDES of the head!'], vis='fisheyes'),
    S('countdown', CD),
    S('round', "Round two! Up and down! {Up!} {Down!} {Up!} {Down!} {Up!} {Down!} {Up!} {Down!}", n=2, move='eyes-ud', label='Up and down!', cad=1.7),
    S('praise', "[cheerful] You kept going! I can almost see Bulya!", cap='You kept going!'),
    S('countdown', CD),
    S('round', "Round three! Look far away… and close up near! {Far!} {Near!} {Far!} {Near!} {Far!} {Near!}", n=3, move='far-near', label='Far… and near!', cad=2.3, nocount=True),
    S('praise', "[excited] There's Bulya! The fog is gone! You found the fish!", cap='You found the fish!'),
    S('rest', "Now rest your eyes. Close them softly… and count with me. {One…} {two…} {three…} {four…} {five…} Open your eyes!", cap='Close your eyes…', move='close', cad=1.6),
    S('lesson', "Remember: fish have eyes on the sides of their head!", lines=['Fish have eyes', 'on the SIDES of the head!'], vis='fisheyes'),
    S('checklist', "Did we do it all? Left and right… {check!} Up and down… {check!} Far and near… {check!} Resting eyes… {check!}", items=['Left and right', 'Up and down', 'Far and near', 'Resting eyes']),
    S('reward', "[excited] You did it! Here is your Super Eyes sticker!"),
    S('recap', "Grown-ups: today your child played an eye-following game, took an eye break, and learned how fish see.", cap='Today: eye games · eye break · how fish see'),
    S('nowgo', "Now go look out the window and find three things far away! See you tomorrow!", cap='Look out the window: find 3 things far away!', gap=2.5),
  ])

# ---------------- Thu Dec 17 — Wiggle Time ----------------
EPISODES['s005'] = dict(
  slug='krabik-feels-grumpy', fmt='short', date='2026-12-17', host='crab', theme='day', prop='cloud', hookMove='shake',
  title=['SHAKE OFF', 'GRUMPY!'], hookPill='3-min wiggle break', sticker=['SUPER', 'WIGGLES!'],
  yt_title='Krabik Feels Grumpy 🦀 Shake It Out Wiggle Break for Kids | Blub-a-Dub!',
  practiced='shaking it out, big stomps, a crab dance and naming feelings (grumpy and happy)',
  nowgo='give someone a big hug!', tags=['feelings for kids','wiggle break','kids dance','social emotional learning','brain break'],
  hashtags=['#feelings','#kidsdance','#brainbreak','#preschoollearning','#kidsvideos'],
  segs=[
    S('hook', "[excited] Krabik is SO grumpy! Can you shake it away?"),
    S('story', "[sad] Krabik woke up grumpy today. There's a little grey rain cloud right over the reef. Hmm… when we move our bodies, grumpy feelings can float away. Let's help Krabik!", cap='Krabik woke up grumpy…'),
    S('safety', "Make some space around you. Ready to wiggle?", cap='Make some space!'),
    S('demo', "Watch me first! Shake your hands… shake, shake, shake! Your turn! Can you do it?", move='shake', cap='Shake, shake, shake!'),
    S('countdown', CD),
    S('round', "Round one! Shake your hands! " + cnt_easy(10, "Too hard? Just wiggle your fingers!"), n=1, move='shake', label='Shake your hands!', easy='Too hard? Wiggle your fingers!', cad=1.2),
    S('praise', "[cheerful] You kept going! The cloud is getting smaller!", cap='You kept going!'),
    S('lesson', "It's okay to feel grumpy. Can you say it? I feel grumpy! … Saying how we feel helps us feel better.", lines=["It's okay to feel grumpy", 'Say it: "I feel grumpy!"'], vis='feelings', gap=1.2),
    S('countdown', CD),
    S('round', "Round two! Big stomps! Stomp, stomp! " + cnt(8), n=2, move='stomp', label='Big stomps!', easy='Too hard? Tap your feet!', cad=1.4),
    S('praise', "[cheerful] Strong legs! The rain stopped!", cap='Strong legs!'),
    S('rest', REST, gap=4),
    S('countdown', CD),
    S('round', "Round three! The crab dance! Step to the side, like Krabik! " + cnt(8), n=3, move='crabwalk', label='Crab dance: step to the side!', easy='Too hard? Just sway!', cad=1.5),
    S('praise', "[excited] Look! The sun came out! Krabik feels happy now!", cap='Krabik feels happy now!'),
    S('lesson', "First Krabik felt grumpy… and now Krabik feels happy! Feelings can change.", lines=['Feelings can change!', 'grumpy → happy'], vis='feelings'),
    S('checklist', "Did we do it all? Shake it out… {check!} Big stomps… {check!} Crab dance… {check!} Naming feelings… {check!}", items=['Shake it out', 'Big stomps', 'Crab dance', 'Naming feelings']),
    S('reward', "[excited] You did it! Here is your Super Wiggles sticker!"),
    S('recap', "Grown-ups: today your child moved to shake off big feelings, and practiced naming feelings: grumpy and happy.", cap='Today: shake it out · stomps · naming feelings'),
    S('nowgo', "Now go give someone a big hug! See you tomorrow!", cap='Give someone a big hug!', gap=2.5),
  ])

# ---------------- Fri Dec 18 — Brain Break ----------------
EPISODES['s006'] = dict(
  slug='colors-of-the-reef', fmt='short', date='2026-12-18', host='osmi', theme='day', prop='coral', hookMove='jump',
  title=['BRING BACK', 'THE COLORS!'], hookPill='3-min color move game', sticker=['SUPER', 'COLORS!'],
  yt_title='Colors of the Reef 🌈 Color Movement Game for Kids | Blub-a-Dub!',
  practiced='jumping, spinning and clapping to colors, and the colors red, blue and yellow',
  nowgo='find something red in your house!', tags=['learn colors','color game for kids','brain break','kids exercise','preschool learning'],
  hashtags=['#learncolors','#brainbreak','#kidsexercise','#preschoollearning','#kidsvideos'],
  segs=[
    S('hook', "[excited] The coral lost its colors! Can you bring them back?"),
    S('story', "Oh no! All the coral on the reef turned grey. But Osmi knows a color game: when you move, the colors come back! Red, blue and yellow. Let's play!", cap='The coral turned grey!'),
    S('safety', "Make some space around you. Ready?", cap='Make some space!'),
    S('demo', "Watch me first! When you see red, we jump! Jump! Jump! Your turn! Can you do it?", move='jump', cap='RED means jump!'),
    S('countdown', CD),
    S('round', "Round one! Red! Jump on red! " + cnt(8), n=1, move='jump', label='RED: jump!', color='#FF4B4B', easy='Too hard? Bounce on your toes!', cad=1.4),
    S('praise', "[cheerful] Super jumping! The coral is red again!", cap='The coral is RED again!'),
    S('lesson', "Did you know? Red, blue and yellow are called primary colors. You can mix them to make new colors!", lines=['RED · BLUE · YELLOW', 'mix them = new colors!'], vis='colors'),
    S('countdown', CD),
    S('round', "Round two! Blue! Spin around on blue! " + cnt(5), n=2, move='spin', label='BLUE: spin around!', color='#4D7CFF', easy='Too dizzy? Turn slowly!', cad=2.4),
    S('praise', "[cheerful] You kept going! Now the coral is blue!", cap='Now the coral is BLUE!'),
    S('rest', REST, gap=4),
    S('countdown', CD),
    S('round', "Round three! Yellow! Clap on yellow! " + cnt(10), n=3, move='clap', label='YELLOW: clap!', color='#E8B400', easy='Too hard? Tap your knees!', cad=1.15),
    S('praise', "[excited] Yellow is back! The whole reef is colorful again!", cap='The reef is colorful again!'),
    S('lesson', "Red, blue and yellow! And if you mix blue and yellow… you get green, like seaweed!", lines=['BLUE + YELLOW = GREEN', 'like seaweed!'], vis='colors'),
    S('checklist', "Did we do it all? Jump on red… {check!} Spin on blue… {check!} Clap on yellow… {check!} Learning colors… {check!}", items=['Jump on red', 'Spin on blue', 'Clap on yellow', 'Learning colors']),
    S('reward', "[excited] You did it! Here is your Super Colors sticker!"),
    S('recap', "Grown-ups: today your child jumped, spun and clapped, and learned the colors red, blue and yellow.", cap='Today: jump · spin · clap · red, blue, yellow'),
    S('nowgo', "Now go find something red in your house! See you tomorrow!", cap='Find something RED at home!', gap=2.5),
  ])

# ---------------- Sat Dec 19 — Wiggle Time ----------------
EPISODES['s007'] = dict(
  slug='snow-day-under-the-sea', fmt='short', date='2026-12-19', host='crab', theme='day', prop='snow', hookMove='spin',
  title=['SNOW DAY', 'UNDER THE SEA!'], hookPill='3-min winter wiggle break', sticker=['SUPER', 'SNOWFLAKE!'],
  yt_title='Snow Day Under the Sea ❄️ Winter Wiggle Break for Kids | Blub-a-Dub!',
  practiced='snowflake spins, freezing like ice, melting down slowly, and why ice floats',
  nowgo='draw a snowflake with six little arms!', tags=['winter brain break','freeze dance for kids','kids exercise','snow day','preschool science'],
  hashtags=['#brainbreak','#freezedance','#kidsexercise','#preschoollearning','#kidsvideos'],
  segs=[
    S('hook', "[excited] It's snowing under the sea! Can you spin like a snowflake?"),
    S('story', "Look! Snowflakes are falling from the sky, down into the sea! Krabik has never seen snow before. Let's play snowflake games together!", cap='Snowflakes are falling into the sea!'),
    S('safety', "Make some space around you, so you can spin! Ready?", cap='Make some space!'),
    S('demo', "Watch me first! Arms out… and spin around slowly, like a snowflake! Your turn! Can you do it?", move='spin', cap='Arms out… spin slowly!'),
    S('countdown', CD),
    S('round', "Round one! Snowflake spins! " + cnt(5), n=1, move='spin', label='Spin like a snowflake!', easy='Too dizzy? Sway side to side!', cad=2.6),
    S('praise', "[cheerful] Beautiful spinning! You kept going!", cap='Beautiful spinning!'),
    S('lesson', "Did you know? When water gets very cold, it turns into ice. And ice floats, because it is lighter than water!", lines=['Ice FLOATS!', 'it is lighter than water'], vis='ice'),
    S('countdown', CD),
    S('round', "Round two! Freeze like ice! Wiggle, wiggle… and {FREEZE!} Wiggle again… and {FREEZE!} Wiggle, wiggle… and {FREEZE!} One more… and {FREEZE!}", n=2, move='freeze', label='Wiggle… and FREEZE!', cad=3.4, nocount=True),
    S('praise', "[cheerful] Super freezing! You were solid as ice!", cap='Solid as ice!'),
    S('rest', REST, gap=4),
    S('countdown', CD),
    S('round', "Round three! The sun comes out, and the ice melts… slowly, slowly, all the way down… then grow back up! " + cnt(4), n=3, move='melt', label='Melt down… grow back up!', easy='Too hard? Just bend your knees!', cad=3.4),
    S('praise', "[excited] You melted like a real ice cube! Amazing!", cap='You melted like real ice!'),
    S('lesson', "Remember: ice is lighter than water, so ice floats!", lines=['Ice FLOATS!', 'it is lighter than water'], vis='ice'),
    S('checklist', "Did we do it all? Snowflake spins… {check!} Freeze like ice… {check!} Melting… {check!} Why ice floats… {check!}", items=['Snowflake spins', 'Freeze like ice', 'Melting', 'Why ice floats']),
    S('reward', "[excited] You did it! Here is your Super Snowflake sticker!"),
    S('recap', "Grown-ups: today your child spun, froze, melted, and learned why ice floats.", cap='Today: spin · freeze · melt · why ice floats'),
    S('nowgo', "Now go draw a snowflake with six little arms! See you tomorrow!", cap='Draw a snowflake with 6 arms!', gap=2.5),
  ])

# ---------------- Sun Dec 20 — Bedtime Calm Down ----------------
EPISODES['s008'] = dict(
  slug='goodnight-cherepusha', fmt='short', date='2026-12-20', host='turtle', theme='night', prop='night', hookMove='breathe',
  title=['SLEEPY', 'REEF'], hookPill='3-min bedtime calm down', sticker=['SUPER', 'CALM!'],
  yt_title='Goodnight, Cherepusha 🐢 Bedtime Calm Down & Breathing for Kids | Blub-a-Dub!',
  practiced='slow breathing, a soft stretch, resting the eyes, and how sea turtles rest',
  nowgo='close your eyes… goodnight!', tags=['bedtime routine for kids','breathing for kids','calm down for kids','sleep','sea turtle facts'],
  hashtags=['#bedtimeroutine','#calmdown','#breathingforkids','#preschoollearning','#kidsvideos'],
  segs=[
    S('hook', "[softly] Shh… the reef is falling asleep. Breathe with me?"),
    S('story', "[softly] The sun went down, and the sea is getting dark and quiet. Cherepusha the turtle is getting sleepy. Let's help all our friends get ready for bed, nice and slow.", cap='The reef is getting sleepy…'),
    S('safety', "[softly] Sit or lie down somewhere cozy. Make your body soft and still.", cap='Get cozy and still'),
    S('demo', "[softly] Watch me first. Breathe in through your nose… and slowly breathe out… like a gentle wave. Your turn.", move='breathe', cap='Breathe in… breathe out…'),
    S('countdown', CD_SOFT),
    S('round', "[softly] Round one. Slow breaths. Breathe in… and out… {one.} In… and out… {two.} In… and out… {three.} In… and out… {four.} In… and out… {five.}", n=1, move='breathe', label='Breathe in… and out…', cad=4.2),
    S('praise', "[softly] So calm. You're doing great.", cap='So calm!'),
    S('lesson', "[softly] Did you know? Sea turtles can't hide inside their shells. When they sleep, they rest under the water, near the rocks.", lines=['Sea turtles rest', 'under the water'], vis='turtle'),
    S('countdown', CD_SOFT),
    S('round', "[softly] Round two. A soft stretch. Reach your arms up slowly… and let them float down. {One…} {Two…} {Three…} {Four…}", n=2, move='reach', label='Soft, slow stretch', cad=3.8),
    S('praise', "[softly] Lovely, soft arms.", cap='Lovely, soft arms'),
    S('countdown', CD_SOFT),
    S('round', "[softly] Round three. Close your sleepy eyes… and count with me, very slowly. {One…} {two…} {three…} {four…} {five…}", n=3, move='close', label='Close your sleepy eyes', cad=2.6),
    S('praise', "[softly] Everyone on the reef is asleep now. You helped them!", cap='Everyone is asleep now'),
    S('lesson', "[softly] Remember: sea turtles rest under the water.", lines=['Sea turtles rest', 'under the water'], vis='turtle'),
    S('checklist', "[softly] Did we do it all? Slow breathing… {check.} Soft stretch… {check.} Sleepy eyes… {check.}", items=['Slow breathing', 'Soft stretch', 'Sleepy eyes']),
    S('reward', "[softly] You did it. Here is your Super Calm sticker."),
    S('recap', "[softly] Grown-ups: today your child practiced slow breathing, a soft stretch, and learned how sea turtles rest.", cap='Today: slow breathing · soft stretch · sea turtles'),
    S('nowgo', "[softly] Now close your eyes… Goodnight, little one. Goodnight.", cap='Close your eyes… goodnight', gap=4.0),
  ])

# ---------------- Wed Dec 16 — LONG: Morning Routine ----------------
EPISODES['l001'] = dict(
  slug='7-minute-morning-wake-up', fmt='long', date='2026-12-16', host='bulya', theme='morning', prop='sun', hookMove='reach',
  title=['WAKE UP', 'THE REEF!'], hookPill='7-minute morning wake up', sticker=['SUPER', 'MORNING!'],
  thumb=['WAKE UP', 'THE REEF!'], thumbB=['7-MINUTE', 'MORNING WAKE UP!'], thumbPill='7-min morning moves',
  wake=dict(osmi=1, crab=3, turtle=5),
  yt_title='7-Minute Morning Wake Up with Bulya & Friends ☀️ Kids Morning Exercise | Blub-a-Dub!',
  practiced='stretching, jumping, crab walking, an eye game, slow breathing, and how wind makes waves',
  nowgo='get dressed like a superhero!', tags=['morning exercise for kids','kids workout','morning routine for kids','brain break','preschool learning'],
  hashtags=['#morningroutine','#kidsworkout','#brainbreak','#preschoollearning','#kidsvideos'],
  segs=[
    S('hook', "[excited] Everyone is still asleep! Let's wake up the whole reef!"),
    S('story', "Good morning! I'm Bulya. The sun is coming up over the reef, but all my friends are still sleeping. Every time we move, a friend wakes up! Are you ready to wake up the whole reef with me?", cap='Everyone is still asleep!'),
    S('safety', "First, make some space around you. Arms out wide… nothing to bump? Great!", cap='Make some space!'),
    # Block 1 — stretch, wakes Osmi
    S('story', "Let's start with Osmi the octopus. Osmi loves to stretch all eight arms! Let's stretch to wake Osmi up.", cap='Wake up Osmi with a big stretch!', host='bulya'),
    S('demo', "Watch me first! Reach up high… and slowly down to your toes. Your turn! Can you do it?", move='reach', cap='Reach up high… and down to your toes!'),
    S('countdown', CD),
    S('round', "Round one! Reach up high… and down! " + cnt_easy(12, "Too hard? Just reach up!", at=6), n=1, move='reach', label='Reach up… and down!', easy='Too hard? Just reach up!', cad=2.6),
    S('praise', "[excited] Osmi is awake! Good morning, Osmi! You kept going!", cap='Good morning, Osmi!', wake='osmi'),
    # Block 2 — jumps
    S('story', "[cheerful] Now let's wake up the sun even more! Jumping makes our bodies warm and awake.", cap='Jump to wake up the sun!', host='osmi', swap=True),
    S('demo', "Watch me first! Bend your knees… and jump! Bend… and jump! Your turn!", move='jump', cap='Bend your knees… and JUMP!'),
    S('countdown', CD),
    S('round', "Round two! Fifteen big jumps! " + cnt_easy(15, "Too hard? Bounce on your toes!", at=7), n=2, move='jump', label='Jump!', easy='Too hard? Bounce on your toes!', cad=1.5),
    S('praise', "[cheerful] Strong legs! The sun is getting brighter!", cap='Strong legs!'),
    S('rest', REST, gap=5),
    S('lesson', "Did you know? Up above the sea, the wind makes the waves. When it's windy, the waves get big! When the wind is calm, the sea is calm too.", lines=['The wind makes waves!', 'windy = big waves'], vis='waves'),
    # Block 3 — crab walk, wakes Krabik
    S('story', "Who's that sleeping in the sand? It's Krabik! Krabik loves to walk sideways. Let's crab walk to wake Krabik up!", cap='Crab walk to wake up Krabik!', host='bulya', swap=True),
    S('demo', "Watch me first! Step to the side… and step back. Side… and back. Your turn!", move='crabwalk', cap='Step to the side, like a crab!'),
    S('countdown', CD),
    S('round', "Round three! Crab walk! " + cnt_easy(12, "Too hard? Just sway side to side!", at=6), n=3, move='crabwalk', label='Crab walk to the side!', easy='Too hard? Just sway!', cad=1.8),
    S('praise', "[excited] Krabik is awake! Good morning, Krabik!", cap='Good morning, Krabik!', wake='crab'),
    # Block 4 — eye game
    S('story', "Now let's wake up our eyes! Keep your head still, and follow me with your eyes only.", cap='Wake up your eyes!', host='bulya', swap=True),
    S('demo', "Watch me first! My head stays still… my eyes go this way… and that way. Your turn!", move='eyes-lr'),
    S('countdown', CD),
    S('round', "Round four! Follow me, left and right! {Left!} {Right!} {Left!} {Right!} {Left!} {Right!}", n=4, move='eyes-lr', label='Follow with your eyes!', cad=1.8),
    S('round', "Now up and down! {Up!} {Down!} {Up!} {Down!}", n=4, move='eyes-ud', label='Up and down!', cad=1.8),
    S('round', "Now blink, blink, blink! " + cnt(6), n=4, move='blink', label='Blink, blink!', cad=1.2),
    S('praise', "[cheerful] Super eyes! Your eyes are wide awake!", cap='Super eyes!'),
    S('rest', REST, gap=5),
    S('lesson', "Remember: the wind makes the waves. Windy day, big waves! Calm day, calm sea!", lines=['The wind makes waves!', 'calm wind = calm sea'], vis='waves'),
    # Block 5 — breathing, wakes Cherepusha
    S('story', "[softly] Shh… Cherepusha the turtle is still sleeping. Turtles like to wake up slowly. Let's breathe slowly to wake Cherepusha.", cap='Breathe slowly to wake up Cherepusha', host='bulya', swap=True),
    S('demo', "[softly] Watch me first. Breathe in through your nose… and out through your mouth. Your turn.", move='breathe', cap='Breathe in… and out…'),
    S('countdown', CD),
    S('round', "Round five. Slow breaths. In… and out… {one.} In… and out… {two.} In… and out… {three.} In… and out… {four.} In… and out… {five.}", n=5, move='breathe', label='Breathe in… and out…', cad=4.2),
    S('praise', "[excited] Cherepusha is awake! Good morning, Cherepusha! The whole reef is awake!", cap='The whole reef is awake!', wake='turtle'),
    S('checklist', "Did we do it all? Big stretch… {check!} Jumps… {check!} Crab walk… {check!} Eye game… {check!} Slow breathing… {check!}", items=['Big stretch', 'Jumps', 'Crab walk', 'Eye game', 'Slow breathing']),
    S('reward', "[excited] You did it! You woke up the whole reef! Here is your Super Morning sticker!"),
    S('recap', "Grown-ups: today your child stretched, jumped, crab walked, played an eye game, practiced slow breathing, and learned that the wind makes waves.", cap='Today: stretch · jumps · crab walk · eye game · breathing'),
    S('nowgo', "Now go get dressed like a superhero! Super fast, super strong! See you tomorrow!", cap='Get dressed like a superhero!', gap=3),
  ])

# ---------------- Sat Dec 19 — LONG: Brain Break ----------------
EPISODES['l002'] = dict(
  slug='10-minute-brain-break-count-move-learn', fmt='long', date='2026-12-19', host='osmi', theme='day', prop='party', hookMove='jump',
  title=['OSMI\'S', 'PARTY!'], hookPill='10-minute brain break', sticker=['SUPER', 'BRAIN!'],
  thumb=['COUNT,', 'MOVE & LEARN!'], thumbB=['10-MINUTE', 'BRAIN BREAK!'], thumbPill='numbers · shapes · moves',
  yt_title='10-Minute Brain Break: Count, Move & Learn 🐙 Numbers & Shapes for Kids | Blub-a-Dub!',
  practiced='jumping, clapping, squats, balancing, eye circles, counting to 10, and five shapes (circle, square, triangle, star, heart)',
  nowgo='tidy up your toys!', tags=['brain break','kids exercise','learn shapes','counting for kids','preschool learning'],
  hashtags=['#brainbreak','#learnshapes','#kidsexercise','#preschoollearning','#kidsvideos'],
  segs=[
    S('hook', "[excited] Osmi is having a party! Can you count and move with us?"),
    S('story', "Hi! I'm Osmi! Today is my reef party, and we need party balloons! There are five shape balloons hiding on the reef. Every round you finish, we find one balloon. Let's count, move and learn!", cap="Find 5 shape balloons for Osmi's party!"),
    S('safety', "First, make some space around you, so you can jump and move safely. Ready?", cap='Make some space!'),
    # Round 1 — jumps / circle
    S('lesson', "The first balloon is a circle! A circle is round, like a bubble. Round and round!", lines=['A CIRCLE', 'is round, like a bubble!'], vis='shape:circle'),
    S('demo', "Watch me first! Bend your knees… and jump! Bend… and jump! Your turn! Can you do it?", move='jump', cap='Bend your knees… and JUMP!'),
    S('countdown', CD),
    S('round', "Round one! Ten big jumps! " + cnt_easy(10, "Too hard? Bounce on your toes!"), n=1, move='jump', label='Jump!', easy='Too hard? Bounce on your toes!', cad=1.5),
    S('rest', REST, gap=5),
    S('countdown', CD),
    S('round', "Again! Ten more jumps! " + cnt(10), n=1, move='jump', label='Jump again!', easy='Too hard? Bounce on your toes!', cad=1.5),
    S('praise', "[excited] You kept going! We found the circle balloon!", cap='We found the CIRCLE!'),
    # Round 2 — claps / square
    S('lesson', "The next balloon is a square! A square has four sides, all the same. Let's count them: one, two, three, four!", lines=['A SQUARE', 'has 4 sides!'], vis='shape:square', swap=True),
    S('demo', "Watch me first! Clap your hands high… clap! Clap! Your turn!", move='clap', cap='Clap, clap!'),
    S('countdown', CD),
    S('round', "Round two! Ten claps! " + cnt_easy(10, "Too hard? Tap your knees!"), n=2, move='clap', label='Clap, clap!', easy='Too hard? Tap your knees!', cad=1.3),
    S('rest', REST, gap=5),
    S('countdown', CD),
    S('round', "Again! Ten more claps! " + cnt(10), n=2, move='clap', label='Clap again!', cad=1.3),
    S('praise', "[cheerful] Strong hands! We found the square balloon!", cap='We found the SQUARE!'),
    # Round 3 — squats / triangle
    S('lesson', "Next is a triangle! A triangle has three sides and three pointy corners. One, two, three!", lines=['A TRIANGLE', 'has 3 sides!'], vis='shape:triangle', swap=True),
    S('demo', "Watch me first! Sit down like on a little chair… and stand up tall! Your turn!", move='squat', cap='Sit down… and stand up tall!'),
    S('countdown', CD),
    S('round', "Round three! Ten squats! " + cnt_easy(10, "Too hard? Just bend your knees a little!"), n=3, move='squat', label='Squat… and stand up!', easy='Too hard? Bend your knees a little!', cad=2.0),
    S('rest', REST, gap=5),
    S('countdown', CD),
    S('round', "Again! Ten more squats! " + cnt(10), n=3, move='squat', label='Squat again!', cad=2.0),
    S('praise', "[excited] Strong legs! We found the triangle balloon!", cap='We found the TRIANGLE!'),
    # Round 4 — balance / star
    S('lesson', "The next balloon is a star! A star has five points. Let's count them: one, two, three, four, five!", lines=['A STAR', 'has 5 points!'], vis='shape:star', swap=True),
    S('demo', "Watch me first! Stand on one foot… arms out like a starfish… and hold! Your turn!", move='balance', cap='Stand on one foot… and hold!'),
    S('countdown', CD),
    S('round', "Round four! Stand on one foot and count to ten! " + cnt_easy(10, "Wobbly? That's okay, try again!", p='…'), n=4, move='balance', label='Stand on one foot!', easy="Wobbly? That's okay!", cad=1.4),
    S('rest', "Now switch feet!", gap=2),
    S('countdown', CD),
    S('round', "Other foot! " + cnt(10, p='…'), n=4, move='balance', label='Now the other foot!', cad=1.4),
    S('praise', "[cheerful] Great balance! We found the star balloon!", cap='We found the STAR!'),
    # Round 5 — eyes / heart
    S('story', "The last balloon is hiding somewhere! Let's use our eyes to find it. Keep your head still, and follow Bulya with your eyes only.", cap='Head still · follow Bulya with your eyes', host='bulya', swap=True),
    S('demo', "Watch first! Bulya swims in a big circle… round and round. Your turn!", move='eyes-circle'),
    S('countdown', CD),
    S('round', "Round five! Big circles with your eyes! " + cnt(4), n=5, move='eyes-circle', label='Circles with your eyes!', cad=3.2),
    S('round', "Now left and right! {Left!} {Right!} {Left!} {Right!} {Left!} {Right!}", n=5, move='eyes-lr', label='Left and right!', cad=1.7),
    S('rest', "Now close your eyes and rest them… {One…} {two…} {three…} {four…} {five…} Open!", move='close', cap='Close your eyes…', cad=1.6),
    S('lesson', "Look! The last balloon is a heart! We found all five shapes: circle, square, triangle, star and heart!", lines=['A HEART!', 'We found all 5 shapes!'], vis='shape:heart'),
    S('praise', "[excited] Hooray! The party can start! Let's count to ten together: one, two, three, four, five, six, seven, eight, nine, ten! Party time!", cap='Party time!'),
    S('checklist', "Did we do it all? Jumps… {check!} Claps… {check!} Squats… {check!} Balance… {check!} Eye circles… {check!}", items=['Jumps', 'Claps', 'Squats', 'Balance', 'Eye circles']),
    S('reward', "[excited] You did it! Here is your Super Brain sticker!"),
    S('recap', "Grown-ups: today your child jumped, clapped, squatted, balanced, played an eye game, counted to ten, and learned five shapes.", cap='Today: jumps · claps · squats · balance · eyes · 5 shapes'),
    S('nowgo', "Now go tidy up your toys, super fast! See you tomorrow!", cap='Tidy up your toys!', gap=3),
  ])
