# Voice, music and effects

The film is led by the voice. The picture follows it, the music carries it, the effects make it real. All of this is made by `npm run voice` and `npm run sound`. This page says what these commands do, how to correct them, and how it is done, with the exact numbers.

**Contents**
1. The voice
2. When a take is not right
3. A real person's voice
4. The music
5. The effects
6. The mix
7. What people say about the sound, and what to change

## 1. The voice

`npm run voice` reads all `say` lines, in order, as **one** text. A narrator who reads the whole text in one go keeps the same mood and pace; lines spoken one by one sound as if they were cut together.

Which narrator:

| Narrator | Runs on | Quality |
|---|---|---|
| `qwen`: Qwen3-TTS VoiceDesign, the voice of the original film. It reads a description of a speaker and speaks like this person. | Mac with an Apple chip and at least 16 GB of memory, or a computer with an NVIDIA card with at least 8 GB | like a professional speaker |
| `kokoro`: Kokoro, voice "George", British | every computer | good and clean, a little less alive |

The kit picks the best one that runs. The description of the speaker is in `references/film-json.md`; it makes the character of the film, so change it only for a reason.

**Several takes, one winner.** The same narrator reads the same text differently each time, exactly like a person. So the kit records three takes, listens to every one of them, and records up to six more if none is good enough. For each take it checks

- is every word there, and is it the right one? (speech recognition, faster-whisper, only on this computer)
- are lines pulled together, or are there pauses inside a line?
- the pace: about 155 words a minute is calm; over 172 or under 140 costs points
- does the pitch drift away during the text?
- how natural and clean does it sound (DNSMOS, 1 to 5; good is over 3.2)

The best take gets a score up to about 100. Then the kit measures **when every single word is spoken**, and the planner places words, cuts and sounds on these moments.

`npm run voice` prints the list of takes. **Listen to the best two or three yourself, or let the person listen**: `voice/takes/.../NUMBER.wav`. A computer hears mistakes; only people hear whether it touches them.

- `npm run voice -- use 23` takes another one.
- `npm run voice -- more` records three more.

## 2. When a take is not right

| What you hear | What to change in `film.json` |
|---|---|
| A name is said wrong | Write it the way it is spoken, in `say` only: "Research X", "Kube control", "my S Q L". |
| A number or a sign is read oddly | Write it as words. |
| Two sentences run together | End the first with a full stop. Or give the second line `"wait": 0.3`. |
| No pause where one belongs | Three dots: "This one... doesn't." |
| A word gets the wrong weight | Change the order so that the important word comes last. |
| Too fast, too slow, too cheerful | `npm run voice -- more`, then choose. |
| One line is too soft | `"gain": 1.5` on this line. |

After a change of the words only the voice has to be made again. All other files stay.

## 3. A real person's voice

This is always the best choice if someone has a good voice and a quiet room. Give the person all `say` lines on one sheet. They read them in order, calmly, with one second of silence between lines, 20 cm from a phone, in a room with curtains or clothes. Then `"voice": {"file": "my-voice.m4a"}`. The kit listens to it in the same way, reports missing or changed words, and cuts it.

Ask before you use someone's voice, and never imitate a real person's voice with a narrator.

## 4. The music

A film uses one track, cut on its own beats. The kit knows five, all from Mixkit, and `npm run music` lists them; a track is fetched when it is needed. The numbers below are those of the first one, *Autofahren* by Mauro Urbina, 117 beats a minute, root note E.

In a film that begins with the scenes of `references/scenes.md`, without the page and the terminal, the music has an arc of its own: calm chords under the first scene; two beats before the second scene the pick-up, and with it the beat; for the last third the part where everything plays; with the last picture the chords again. Bars run through, and the last picture falls on the first beat of a bar.

| Scene | What plays |
|---|---|
| hook | only the quiet opening chords. They stop dead at the strike: silence is the strongest effect in the film |
| two beats before the terminal | the pick-up |
| terminal | the beat |
| room | the full arrangement |
| end card | the last chord rings out in a room, then the opening chords return, quiet |

One beat lasts 0.513 s. All cuts and camera moves of terminal and room lie on beats, and the big changes on the first beat of a bar.

**Another track:** `npm run music -- add NAME FILE.mp3` finds its tempo, its first full bar, its quiet and full parts and its key; then write `"music": "NAME"` in `film.json`. It should be calm electronic or neo-classical music with a clear beat between 100 and 125, without singing, with a quiet beginning. The tuned effects follow its key. Use only music whose licence allows it, and note the licence.

## 5. The effects

About 2,400 single sounds are placed in the original film. None is placed by hand: the planner writes down everything that can be heard, with the exact moment, and where it is in the picture, so that it comes from the right side and distance (`tools/lib/cues.ts` → `data/cues.json`).

| In the picture | In the sound |
|---|---|
| first page slides up | paper sliding, a soft thud when it stands |
| hundreds of pages rise | one paper crackle for each page; each quieter the more there are, so that it becomes a rustling, not a noise |
| light sweeps past | moving air |
| the title is struck through | a marker stroke for each line, and a deep falling tone; the music stops |
| pages fall | card tap, tick and paper for each page; close and countable, then a rush, then countable again. Under it one low note opens up and stops |
| the last page leans on the block | one knock on wood, one deep thud, then nothing |
| into the block | rising air |
| typing | a soft mechanical key for each letter, each a little different; a deeper one for Enter |
| the machine prints | very quiet ticks |
| the block covers words | a soft landing with a deep note |
| the camera moves | quiet air, never a "whoosh" |
| a screen rises | paper sliding, soft thud |
| clicks | a mouse click, quiet; the very last one also gets two small notes |
| text is selected | marker on paper |
| pictures turn | a page turning for each |
| the logo is drawn | ink brush, from left to right; a mallet note when the dot lands |

**Recorded or made.** 9 sounds are recordings from Mixkit, 7 from Kenney (free for everything). The rest is calculated in `tools/sound.py`: air is noise whose pitch and level follow curves, thuds are falling sine tones, notes are small mallets in the key of the music. If a recording cannot be fetched, a calculated one stands in, so the film never stops for a missing file.

What makes them sound expensive: they are **quiet**, they have **short tails**, they are **never the same twice**, they all stand **in the same room** (a reverb of 1.05 s for effects, 0.42 s for the voice), and low tones are in the key of the music.

What sounds cheap: a whoosh on every move, a "ding" for every click, risers, booms, reversed cymbals, and effects as loud as the voice.

## 6. The mix

`tools/sound.py`, in this order:

1. **Voice**: every line to the same loudness, low cut at 72 Hz, a little less at 360 Hz (boxy), a little more at 3.2 kHz (clear) and 9 kHz (air), sharp s sounds softened, two gentle compressors, a trace of room.
2. **Music** steps back while someone speaks: 5 dB everywhere, 8.5 dB between 320 and 5200 Hz, where speech lives. It starts to step back a moment before the first word and returns slowly.
3. **Effects** step back 2 dB under speech.
4. Everything together: gentle compression (1.8 to 1 above −13 dB), then a limiter that looks ahead and works on the true peak.

| | Loudness |
|---|---|
| whole film | −14.2 LUFS, true peak at most −1.2 dBTP: right for YouTube, X, LinkedIn, Product Hunt and the web |
| voice | about −16.5 LUFS in the parts where it speaks, 2.5 to 4 LU above the music |
| music | −17 LUFS where it plays alone |
| effects | about −21 LUFS |

## 7. What people say, and what to change

| They say | Change |
|---|---|
| "I can't understand the voice." | `"mix": {"voice": 1.5, "music": -2}` |
| "The music is too loud." | `"mix": {"music": -3}` |
| "The effects are too much." | `"mix": {"effects": -4}` |
| "It sounds empty." | `"mix": {"music": 2, "effects": 1}` |
| "I don't like the music." | another track, see above |
| "No music." | `"music": "none"` |
| "Another voice." | another take, or another person in `voice.style`, or a real person |

After a change of `mix` or `music`: `npm run next` does the rest. The picture is drawn again only if the length has changed.
