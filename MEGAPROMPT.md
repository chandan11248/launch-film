# MEGAPROMPT: a premium film out of one sentence, made by any AI

**For the person:** make a new, empty folder and put this file into it. Open your AI tool in this folder (one that may run commands on your computer) and write the line below. It is made for Macs and Linux (tested on a Mac with an Apple chip, with DeepSeek V4.1 Flash in OpenCode); on Windows, run `wsl --install` in PowerShell once and do everything in the Ubuntu window. Node.js has to be installed (nodejs.org, the LTS version); everything else is fetched by itself. Once it is unpacked, `node tools/install.mjs` also gives you the skill `/film` in OpenCode, Claude Code, Codex, Cursor, Cline, Antigravity and every other tool that knows skills. From then on one line is enough, in any folder: `/film the history of the bicycle`.

> Read the first 80 lines of MEGAPROMPT.md and do what they say, step by step. My wish: (for example: a film about the history of the bicycle; or: a launch film for my app, it is in the folder ...).

**For the AI:** only the first 80 lines of this file are for you. After them comes the program as plain text. Do not read it: the first command below unpacks it.

(If you cannot run commands: find the guides `references/story.md`, `references/film-json.md` and `references/footage.md` further down, write the three files in the conversation, tell the person which commands to run, and let them paste back what is printed.)

---

# Launch film

This kit makes a finished film out of one sentence: 35 to 80 seconds, 1920 x 1080, 60 frames a second, with 3D scenes, words that slide up one after another, a narrator, music and hundreds of placed sound effects. It can be about anything; about the person's own app or command line tool it shows the real terminal and the real screens. All the technical work is solved and tested. You write no animation code: you are the author and the director. You find the idea and write the story, and the program makes the film.

## Start here

**Do not write any file yet.** Set up first.

Run these commands in the folder in which this file is, one after the other. The first one takes the program out of this file, checks it, and puts it into this same folder:

```
sed -n '/UNPACK:BEGIN$/,/UNPACK:END$/p' MEGAPROMPT.md > unpack.mjs && node unpack.mjs MEGAPROMPT.md
npm install
npm run doctor
```

The first one must answer `OK    106 files unpacked`. Everything stays in this one folder; you never have to change it.

`npm run doctor` checks the computer, fetches what is missing, and prints one line for everything the film needs. If it says `MISS`, do what stands after `FIX` and run it again. Lines with `npm warn` do not matter. If your tool stops `npm install` before it is finished, run it again. If `node` is not found: install the LTS version of Node.js from nodejs.org. If it says that `libatomic.so.1` is missing (a bare Linux): `sudo apt-get update && sudo apt-get install -y libatomic1`.

Then write the wish of the person, word for word as they said it, into the file `wish.txt` in this folder, and run `npm run next`. It prints the word `NEXT:` and one single step. From here on the whole work is this loop:

1. Run `npm run next`.
2. Do exactly the step that stands after `NEXT:`, and nothing else.
3. Go back to 1, until it says `finished`.

`npm run next` knows all steps in the right order. For each one it prints everything you have to know (the guide, an example, the rules), says what to write or to run, looks at what you made, and names every mistake. Read what it prints from start to end; the `NEXT:` stands at the bottom. You do not have to plan ahead, look for files or remember anything. Whenever you are unsure, lost, or come back later: `npm run next`.

Some steps take longer than your tool may wait. They go on working by themselves and come back after about 90 seconds with `NOT DONE YET`. This is not an error. Run the same command again until it says `OK`. Nothing is started twice and nothing is lost.

## Rules

1. **Write only `wish.txt`, `idea.txt`, `facts.txt`, `answers.txt`, `film.json`, `terminal.json`, `shots.json` and your own pictures.** Never edit files in `src/` or `tools/`. They fit together exactly, and a "small repair" there is the most common way to break the film. If something does not work, the reason is nearly always in your own files or on the computer, and the message says where.
2. **Only what is true.** Never invent a number, a date, a customer, a quote, an output or a screen, and show a real product as it is. Every number needs a source in `facts`. (Only a made-up story may make things up, and then its people are made up as well.) A film about somebody else's product says that it is not made by them.
3. **Nothing private in the picture:** no keys, passwords, e-mail addresses, customer data, names of home folders. Use example data. Never read out or print the contents of `.env` files.
4. **One command at a time**, in the film's folder, and wait for it to come back. No `&`, no `nohup`, no servers started by hand.
5. **Believe the messages.** Every command ends with `OK`, or with `STOP` and what to do. When there is a `STOP`, do what stands after `FIX`, or run the command that stands after `or run:`. Do not guess, do not write a whole file again for one mistake, and do not go on.
6. **Never say something works when you have not seen its `OK` or `PASS`.**
7. **Do not pass on the sound files** in `public/sfx` and `public/music`. Their licence allows them inside a film, not as files. The kit fetches them by itself on every computer.

## If something goes wrong

1. Read the last lines again. `STOP` is followed by what happened, and by `FIX` and what to do.
2. Run `npm run next`, then `npm run doctor`. One of them nearly always knows.
3. `Could not read package.json` or `Missing script`: you are in the wrong folder, or the set-up above was left out. Go to the folder in which `film.example.json` is; if there is none, begin with "Start here".
4. The same step fails three times in the same way: stop. Tell the person what you tried and show them the exact message. Do not try random changes, and do not leave a step out.

## What is where

| File | What it is |
|---|---|
| `references/steps.md` | Every step in detail, what to do when the person wants something changed, what the kit cannot do, and more help with errors |
| `references/idea.md` | From a wish to an idea; eight questions for the finished text |
| `references/scenes.md` | Every picture the film can show, what it says, and how it is written |
| `references/story.md` | A film about the person's own product: how to write the story, with three complete examples |
| `references/film-json.md` | Every field of `film.json` |
| `references/footage.md` | `terminal.json` and `shots.json`, and what to do when a recording fails |
| `references/voice-and-sound.md` | Narrator, music, effects, mix: how to correct them and how they are made |
| `references/motion.md` | The motion design with every number, for judging pictures or building something new |
| `references/changing-the-engine.md` | Only if the engine itself has to be changed: how it is built, and the mistakes not to make again |
| `references/credits.md` | Who made what this kit uses, and the licences |
| `src/`, `tools/` | The program. `npm run` shows all commands. |

# END OF THE INSTRUCTIONS

Stop reading here. What follows is for the first command above.



```js
// UNPACK:BEGIN
// Takes the files out of the megaprompt and checks each one. Run it again at any time to put changed files of the kit back;
// your own files (film.json, terminal.json, shots.json, pictures) are never touched.
import { createHash } from 'node:crypto';
import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
const [from = 'MEGAPROMPT.md', to = '.'] = process.argv.slice(2), end = (s, code) => { console.log(s); process.exit(code); };
if (!existsSync(from)) end(`STOP  there is no file ${from} in this folder\n      FIX: run this in the folder in which MEGAPROMPT.md is`, 1);
const all = readFileSync(from, 'utf8').replace(/\r\n/g, '\n').split('\n'), files = [], bad = []; let now = null, count = 0;
for (const l of all) {
  const m = l.match(/^=====FILE ([\w./-]+) ([0-9a-f]{16})=====$/), z = l.match(/^=====END OF (\d+) FILES=====$/);
  if (m) files.push((now = { name: m[1], want: m[2], lines: [] })); else if (z) { count = +z[1]; now = null; } else if (now) now.lines.push(l);
}
for (const f of files) { f.text = f.lines.join('\n') + '\n'; if (createHash('sha256').update(f.text).digest('hex').slice(0, 16) !== f.want || f.name.startsWith('/') || f.name.includes('..')) bad.push(f.name); }
if (!count || files.length !== count || bad.length) end(`STOP  this copy of the megaprompt is damaged: ${files.length} of ${count || 'unknown'} files found${bad.length ? `, changed: ${bad.join(', ')}` : ''}. Nothing was written.\n      FIX: get the original file again. Copy it as a file; do not copy and paste its text.`, 1);
const taken = existsSync(join(to, 'tools/manifest.json')) ? [] : files.filter((f) => existsSync(join(to, f.name))); // another project lives here
if (taken.length) end(`STOP  this folder already holds other files of the same name: ${taken.slice(0, 5).map((f) => f.name).join(', ')}. Nothing was written.\n      FIX: make a new, empty folder, put MEGAPROMPT.md into it, and start again there`, 1);
for (const f of files) { const p = join(resolve(to), f.name); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, f.text); if (f.text.startsWith('#!')) chmodSync(p, 0o755); }
end(`OK    ${files.length} files unpacked${to === '.' ? '' : ` into ${to}`}. Next: npm install`, 0);
// UNPACK:END
```

=====FILE references/changing-the-engine.md f43cb75781a3824e=====
# Changing the engine

**Do not start here.** A film for another product never needs a change in `src/` or `tools/`. This page is for the case that the person explicitly wants something the three files cannot do, and knows that this costs time and may break something.

Before you change anything:

1. Finish the film without the change, so that there is always something that works.
2. Copy the whole folder. Work in the copy.
3. Change one thing. Then run `npm run types`, `npm run plan`, `npm run look`, and look at the sheets. Only then change the next thing.
4. `npm run doctor` says which files of the kit were changed. Original files can always be copied back from the skill.

## How it is built

```
film.json ──┐
voice/take.wav ─► data/voice.json ──┤   tools/plan.ts          src/Film.tsx
public/casts/*.json ────────────────┼─►  decides when and ──► data/plan.json ──► draws frame n
public/web/*.json ──────────────────┤    where everything is        │
data/logo.json ─────────────────────┘                               └► data/cues.json ──► tools/sound.py ──► mix.wav
```

- **`src/plan.ts` is the contract.** It describes `data/plan.json`: every time in seconds, every place in units. The scenes only read it. They decide nothing.
- **`tools/plan.ts` decides.** All rules of timing are there, and only there: how long after the voice, on which beat, how close.
- **`src/*.ts` draws.** Each frame is a pure function of its number. `ease`, `chain`, `camera`, `cast`, `floor`, `colour` never touch the browser, because the planner and the sound use the same functions. That is why a sound can never drift from its picture.
- **`tools/lib/cues.ts` lists everything that can be heard**, computed with the same cameras, and `tools/sound.py` plays it.

| To change | Look at |
|---|---|
| the motion of the words | `RISE`, `GO`, `LEAD`, `STAGGER` at the top of `src/type.tsx`; `wordline` in `src/room.ts` |
| the curves | `src/ease.ts` |
| the light | `KEY`, `SKY`, `AIR` in `src/render3d.ts`; `soft` and the sun in `src/camera.ts` |
| the cameras | `hookShot`, `fly`, `walk` in `src/camera.ts`; the moves are made in `tools/plan.ts` |
| the pages in the hook | `body` in `src/hook.ts`: one function for each kind |
| a new kind of line | a name in `tools/lib/film.ts` (checks), a branch in `tools/plan.ts` (timing), then the scene |
| the sounds | `effects()` in `tools/sound.py` |

## Rules for new pictures

- A frame depends only on its number. No `Math.random()`, `Date.now()`, `setTimeout`, CSS animation, `requestAnimationFrame`, video element or web request while drawing. Several browsers draw frames in any order.
- Everything that has to load is loaded once, behind `delayRender` and `continueRender`.
- Say in seconds, not in frames. Take times from the plan.
- New things in the 3D scenes use `MeshLambertMaterial` and cast and receive shadows. Shiny materials, bloom and emissive glow destroy the paper look.
- A new move needs a new sound, and a new sound a move.

## Mistakes that were made once, so that you do not make them again

| What went wrong | Why | What the kit does |
|---|---|---|
| Words ended their slide in little ticks | browsers put text on whole pixels | each word is drawn once on a canvas of double size, and the picture slides |
| Words jumped to and fro in every second frame | `will-change: transform` changes how text is drawn from frame to frame | it is not used; `npm run verify` looks for flicker |
| The first words had the wrong gaps | they were measured before the font was there | the film waits for `document.fonts.load` |
| Blank frames when the camera dives into a surface | the near plane cut it away | the near plane follows the height of the camera |
| A visible horizon behind the floor | the floor was a little darker than the background | sun, sky and air add up to exactly 1 |
| The brand colour jumped at the join of two scenes | light changes the colour of a surface | the colour of the block is corrected for each scene (× 1.058, × 1.104) |
| Pages passed through each other when they fell | each was moved for itself | angles are solved from the last page backwards |
| The target left the picture during a long zoom | the sideways move was even, the zoom was not | the sideways move follows the size of the picture |
| The marker covered the row below | the screen was still scrolling | the cut is made when the row is complete; the marker follows the row when it moves |
| The cursor flew across the screen after a cut | it was smoothed across the cut | cuts are listed, and smoothing starts anew |
| The logo and name stood 87 pixels off centre | the width was guessed | widths are measured with the real font |
| The last picture froze, then ticked | the slow move ended a little too early, on whole pixels | the move ends at exactly 100 %, 1.4 s before the end |
| The film stood still before the end card | the card waits for the first beat of a bar, the camera did not know | the camera closes in until it lifts off |
| Four frames of bare floor between two screens | with only two screens, they stood at the two ends of the arc, a turn of 76 degrees | two screens stand as close together as three do: 40 degrees |
| Six to fourteen frames of bare floor between two 3D scenes | the things sank the moment the camera set off, and the block ran ahead of it out of the picture | they stand a quarter of a second longer, and the block travels on the same curve as the camera |
| The camera stood still for two seconds in front of a photograph | the sentence was long, and there was no move until the next picture | between two moves of a scene the camera always glides on |
| The road through the years had a bend, and its first mark lay beside it | the first year was spoken so early that the block still came from the scene before, and the line followed the block | the road is straight; the block only says how far it reaches |
| The bar of 85 percent rose while the other number was spoken | bars rose in the order in which they stand | each one rises when its own number is spoken |
| A name of three words stood 31 pixels beside the middle | it was measured with joined letters ("Th" as one), and the browser joins none where letters are spaced by hand; the gap between words was measured too small as well | both are measured as they are drawn: `APART` and `gap` in `tools/lib/text.ts` |
| Letters like p pushed their line up to the one above | only that line was raised | every line above it is raised as well |
| Three seconds of film took six minutes to draw | a web page is a very large picture, and while the marker ran it was painted and sent to the graphics chip again for each of the 64 passes of a frame | what is painted onto a surface changes once for each frame (`Math.round(t * 60)`); only things that move are different in every pass |
| "Run it again" did not repair an empty frame | the finished parts were used again, the faulty one too | `npm run verify` throws the faulty part away, and only this part is drawn anew |
| An AI ran the same useless command for hours | a tool proposed it again and again | a tool that stops twice for the same reason says so; `npm run set` says when nothing has changed |
| A text was on the page, and still the tool waited for it | the first place where it stood was a closed menu | any visible place counts |
| Work stopped or a recording had a hole | the laptop had gone to sleep | long work keeps a Mac awake; a hole is noticed, and the recording is not saved |
| The computer ran short of memory while the film was drawn | six pictures at a time need 9 GB, and other programs were open | only as many are drawn at a time as fit next to the open programs (1.5 GB each, 4 GB stay free), and fewer when memory gets short in between |
| The Mac warned about memory while the voice was made | the library turned the whole text into sound at once: 13 GB for two seconds | piece by piece and with a limit: 7 GB, and exactly the same sound |
| The voice said one sentence, the screen showed another | a line was changed, its words on the screen were not | a sentence on the screen that is not spoken there is a mistake; a short caption ("Found again.") is fine |
| "1240 rows" was spoken "twelve forty rows" | four digits were read as a year | they are a year only where a year stands: "in 2020", "the 2020 paper" |
| The heading of the first page was cut off | the date beside it lies on its own white sheet, and this was always 400 pixels wide | the sheet is as wide as the date, and a long heading gets smaller |
| One louder line cost four minutes of drawing | the fingerprint of the picture held the volume and the music too | it holds only what can be seen; a change of the sound takes less than a minute |
| Some players refused the file | H.264 level 5.0 was chosen by itself | level 4.2 with 4 reference frames |
| Loud clicks and thuds next to a soft voice | every effect was set to the same peak | effects are set by ear-weighted loudness and step back under the voice |
| The mix was right, the film was too loud at its peaks, and mixing again changed nothing | the compression to AAC can lift a peak by half a decibel or more | the mix is compressed once as a test, and the limiter leaves as much room as is needed: `packed` in `tools/sound.py` |
| A check said "fine" although it had measured nothing | errors were hidden | an empty measurement is a failure |
| A hidden key was printed in a log | a whole `.env` file was shown | the kit never reads or prints `.env` |
| A program stopped after 10 minutes in the middle of its work | the tool that ran it has a time limit | long work runs on its own and can be resumed |
=====FILE references/command.md 4782e51f07a42709=====
# The command /film

`node tools/install.mjs` copies the text below into the AI tools of this computer. In the text, `$ARGUMENTS` stands for what the person writes after `/film`.

---

A person wants a film. This is their wish, word for word:

<wish>
$ARGUMENTS
</wish>

You make this film, from this one sentence to the finished video file with voice, music and sound. It can be about anything: a story, a history, a launch, an explanation, a greeting, a poem. You do not have to know how: a program on this computer leads you. It always names one single next step and prints everything you need for it.

## What you do

1. Run this command, with the wish between the quotation marks (leave out quotation marks that stand inside the wish, and write "dollars" instead of the sign):

       node "FILM_HOME/tools/start.mjs" "THE WISH"

   Is the wish empty? Then run it without a wish: it goes on with the last film.
   Does the wish only ask for a change of a film that is there already ("darker", "other music", "shorter")? Then make no new film: run `npm run next -- change` in the folder of that film, and do what it says. (The command above without a wish names the films that are there.)

2. It prints the folder of this film. Begin every command with `cd "THAT FOLDER" && `.

3. Run `npm run next` there. Read all of it: the text above explains, and at the bottom stands `NEXT:` with your step. Do exactly this step.

4. Run `npm run next` again. Go on like this until it says `finished`. These are about 15 to 25 rounds. Do not stop before.

## What counts

- You are the author and the director: the idea, the facts, the sentences and the choice of the pictures come from you. Be bold there. Everything technical is done by the program.
- Write only the text files that `npm run next` asks for, in the folder of the film. Write no program code, no HTML and no tests, make no commits, use no other video program, and never change anything in `src/` or `tools/`. You do not have to read the programs there either: `npm run next` prints what counts, checks everything and names each mistake together with its repair. Rules for programming that you were given elsewhere do not apply to this work.
- Never invent a number, a date, a name or a quote. Look it up as the program shows you. (Only a made-up story may make them up, and then its people are made up as well.)
- `STOP` means: do what stands after `FIX`, or run the command after `or run:`. Then run `npm run next` again.
- `NOT DONE YET` is no mistake. The work goes on in the background. Run the same command again, as often as needed.
- Run one command at a time and wait for it. If your tool lets you choose how long a command may take, choose at least two minutes.
- Do not ask the person whether you should go on. Ask only if the wish could mean two quite different films, or if something is missing that only they can know (the name, the day or the place of their own event). Ask at the very beginning, everything in one message.

## At the end

Tell the person in a few plain sentences, in their own language: where the video is (the whole path), what one sees and hears in it, where the numbers come from, which lines have to stand below the film when it is published (`photos/credits.txt`, if it is there), and that they can simply say what they want changed.
=====FILE references/credits.md 911cf409bf94e928=====
# Credits and licences

What this kit is built from, who made it, and what one has to keep in mind.

| What | By | Licence | What it means for the film |
|---|---|---|---|
| Remotion 4.0.545, draws the frames in a browser | Remotion AG | Remotion licence | **Free for private persons, for companies with up to 3 people, for non-profits and for trying it out. Larger companies need a company licence: remotion.dev/license.** |
| three.js, React, TypeScript, esbuild, xterm.js, fontkit, Playwright | their authors | MIT or Apache 2.0 | nothing to do |
| The fonts: Geist and Geist Mono, Archivo, Literata, Outfit | Vercel with Basement Studio; Omnibus-Type; TypeTogether; the Outfit project | SIL Open Font License 1.1 | may be used in every film |
| Pictures fetched with `npm run things` and `npm run photo` | the photographers, via Wikimedia Commons | public domain, CC0, CC BY, a few CC BY-SA | for CC BY the name has to be mentioned. The last picture of the film names them, and the lines of `photos/credits.txt` belong into the text below the film |
| Symbols of companies and products | their owners | mostly too simple for copyright, but protected as **trademarks** | they may be shown when the film is about them, as in a report. They must not look as if their owner had made or recommended the film: `not_by` puts "An independent film. Not made by ..." on the last picture |
| Photographed pages of the web | their owners | a quotation: the source of what the film says | show the one passage that matters, and name the page; `photos/credits.txt` has the address |
| The music: "Autofahren" by Mauro Urbina, "Mountains" by Andrew Ev, "Masking the Masters" by Eugenio Mininni, "Dreaming of You" by Michael Ramir C., "Hollidays" by Grigoriy Nuzhny | the composers, via Mixkit | Mixkit Stock Music Free License | free for commercial and private films on the web: YouTube, social media, online advertisements, podcasts, teaching. **Not allowed: TV and radio, CDs and DVDs, video games**, and it must not be published as music. If a platform reports a claim, Mixkit asks to be told: team@mixkit.co. Source: mixkit.co/license, read in December 2026. |
| 9 sound effects | Mixkit | Mixkit Sound Effects Free License | free in every kind of film, also on TV. **Must not be passed on as files, in a tool or in a template.** That is why this kit does not contain them: it fetches them from Mixkit on every computer, once. |
| 7 sound effects | Kenney (kenney.nl), via OpenGameArt | CC0 | free for everything; they are part of the kit, in `tools/effects.json` |
| Qwen3-TTS VoiceDesign, the narrator | Qwen team, Alibaba Cloud | Apache 2.0 | the voice is made up and belongs to no real person. Some platforms ask for a note when a voice is made by a computer; say so if they do. |
| Kokoro 82M, the small narrator | hexgrad; ONNX version by thewh1teagle | Apache 2.0 / MIT | the same |
| faster-whisper, Whisper small.en: listens to the takes | SYSTRAN, OpenAI | MIT | only runs on this computer |
| DNSMOS P.835: how natural a voice sounds | Microsoft | MIT (code), CC BY 4.0 (model) | only runs on this computer |
| ffmpeg | the FFmpeg team | LGPL / GPL | only runs on this computer |

Ideas that shaped the way of working:

- **cinetic** by Leonxlnx (MIT, github.com/Leonxlnx/cinetic): look at stills before motion, words masked and in the time of the voice, no template look.
- **video-shotcraft** by Vincentwei1021 (Apache 2.0, github.com/Vincentwei1021/video-shotcraft): one idea per shot, a sound for every move, checking a film with numbers.

All 3D scenes, cameras, the text motion, the terminal recorder and the sound design were written for this kit.

**In the hands of the person who makes a film:** the right to show the product, its logo, its screens and everything on them; a source for every claim; and permission from every real person who can be seen, heard or read in it.
=====FILE references/film-json.md 80ebe6473cfb34ea=====
# film.json: every field

`film.json` is the whole film in words. The planner reads it, places every shot, word and sound, and tells you in plain words what is wrong. JSON has no comments and no comma after the last entry of a list. A quotation mark inside a text is written `\"`.

**To change one place, you do not have to write the whole file again:** `npm run set -- terminal.2.show "New words"` changes `show` in the second line of `terminal` and nothing else. `npm run set -- hook.4` takes out the fourth line of `hook`. Lines are counted from 1.

```json
{
  "name": "Stillup",
  "url": "stillup.example",
  "accent": "#2f9e6e",
  "logo": "logo.svg",
  "look": { "floor": "paper", "type": "modern" },
  "music": "autofahren",
  "voice": { "style": "documentary" },
  "mix": { "music": 0 },
  "hook":     { "page": { }, "copies": 320, "lines": [ ] },
  "terminal": { "recording": "check", "lines": [ ] },
  "room":     { "lines": [ ] },
  "end":      { "lines": [ ] },
  "facts":    [ { "claim": "3 dead links", "source": "printed by: stillup check site" } ]
}
```

## Top level

| Field | Needed | What it is |
|---|---|---|
| `name` | yes | The product's name as it is written. It stands next to the logo at the end. |
| `url` | yes | Where people find it, without `https://`. It is the last thing on the screen. |
| `accent` | yes | The brand colour, `#` and six digits. The block, the marker and `*marked*` words have it. A strong, middle-bright colour is best. Black, white and pale colours are changed until they can be seen, and you are told. |
| `logo` | no | An SVG (best) or a large PNG with a transparent background. A mark made of a few strokes is drawn like a pen would. Any other logo spreads like ink. A logo at least 2.6 times as wide as high is taken as a complete wordmark, and the name is not written beside it. Without a logo, the block itself is the mark, which looks good too. |
| `look` | no | `floor`: `"paper"` (white, the default), `"night"` (dark) or `"tint"` (a light tone of the accent colour). `type`: `"modern"` (the default), `"classic"` (elegant, with serifs), `"friendly"` (round) or `"loud"` (wide and heavy). |
| `not_by` | no | Whose product this is, when the film is not made by them: `"Google"`. The last picture then says: "An independent film. Not made by Google." Leave it out for the person's own product. |
| `music` | no | `"autofahren"` (the music of the original film), `"mountains"`, `"masters"`, `"dreaming"`, `"hollidays"`, `"none"`, or a track you added with `npm run music -- add NAME FILE.mp3`. `npm run music` says what each one is like. |
| `voice` | no | See below. Without it the kit chooses the best narrator this computer can run. |
| `mix` | no | Louder or quieter in dB: `{"voice": 0, "music": -2, "effects": -3}`. 1 is just audible, 3 is clear, 6 is a lot. |
| `hook`, `terminal` | no | Scenes; leave out what the product does not have. |
| `room`, `end` | yes | Scenes. |
| `facts` | when there are numbers | One entry for each number that is shown or spoken, with its source. |

### voice

| Field | What it is |
|---|---|
| `engine` | `"qwen"`: the narrator of the original film (Mac with an Apple chip, or an NVIDIA card). `"kokoro"`: small, runs on every computer. Leave it out to let the kit choose. |
| `style` | One of the narrators of the kit: `"documentary"` (a calm man, the default), `"storyteller"` (a warm woman), `"friend"` (a bright young woman), `"trailer"` (a deep, powerful man). Or, for `qwen` only, a description of a speaker in one or two English sentences, for example: "Studio voice-over for a science film. An old professor, dry and kind, British English, slow." Keep the calm: a selling voice ruins the film. |
| `seeds` | Numbers of the first takes, e.g. `[59, 11, 23]`. Every number is another speaker. |
| `file` | A recording of a real person who reads all `say` lines in order, with a short pause between them: `"voice": {"file": "my-voice.m4a"}`. It replaces the narrator. |

## Lines

Every scene is a list of lines. A line is one thought: what is said, what is shown, and what happens in the picture.

| Field | Where | What it is |
|---|---|---|
| `do` | every line | What happens; see the scenes below. |
| `say` | nearly every line | The spoken words. No digits and no symbols. At most 16 words, better 12. |
| `show` | most lines | The words on the screen, at most 11, better 2 to 6. They are the most important words of `say`, or a very short caption; if you change `say`, change `show` too. `*stars*` around words give them the accent colour. A list sets the line breaks: `["You write", "a guide."]`. Without a list the breaks are chosen for you. |
| `note` | `many`, `wide`, `pictures` | A small line below: a source, or "A real run on an example site." At most 9 words. |
| `wait` | any | Seconds of silence before the line. |
| `hold` | any | Seconds of silence after the line. Give a strong moment 0.3 to 0.6. |
| `size` | any | A smaller size for `show`, in pixels. Rarely needed. |
| `gain` | any | Louder or quieter voice for this line, in dB, between -6 and 6. |
| `sync` | any | When a word on the screen is spoken differently and lands at the wrong moment: `{"2020.": "twenty"}`, the word shown and the word spoken. |

### hook

`page` describes the sheet of paper the film opens on:

| Field | Needed | What it is |
|---|---|---|
| `kind` | yes | `"article"` (text and a chart), `"mail"` (a letter), `"table"` (an invoice or a list), `"code"` (a source file). |
| `brand` | yes | The small heading: the journal, the sender, the file name. |
| `title` | yes | A list of 1 to 4 short lines, at most 24 letters each. |
| `small` | no | One small line under the title. |
| `date`, `after` | no | Top right. When the page is struck through, `date` turns into `after`: `"2020"` becomes `"Retracted"`, `"Online"` becomes `"Not found"`. |
| `source` | yes | The address of the real page, or `"illustration"` when it is an example. |

`copies` is how many pages rise, from 20 to 700. If the words show a number (`"542 papers cite it."`), that number is used.

The lines, in this order:

| `do` | How many | What happens |
|---|---|---|
| `page` | 1 to 4 | The page stands in front of us; words at the left. |
| `many` | 1 | Hundreds of pages rise behind it. |
| `time` | 0 or 1 | Light sweeps across, time passes. It can be silent. |
| `strike` | 0 or 1 | The title is struck through. `"on": "dead"` names the spoken word at which it happens; otherwise it is the last one. |
| `question` | 1 | All pages fall, one after the other, and stop at the block. Then this question. |

### terminal

`recording` is the name of a recording in `terminal.json` (see `references/footage.md`). `colors` (optional) replaces colours of the program that are hard to read: `{"#5f5f5f": "#a5a39b"}`; normally this happens by itself.

| `do` | Needs | What happens |
|---|---|---|
| `type` | | The next typed command of the recording. The first line must be a `type`. The first and the last one show words; in between, the command itself is the picture, so leave `show` out. If the last line is also a `type`, that command opens the app: the camera dives into the cursor and comes out in the room. |
| `wide` | `show` | The camera leans back and shows the whole screen, words at the left. |
| `think` | `show` | The screen blurs, big words stand in front of it. Good for the question behind the command. |
| `mark` | `text` | The block covers `text` on the screen, like a marker. `text` must stand on one row, letter by letter as printed, at most 48 letters. At least one `mark` is needed. |

`"recording": "other"` on a line switches to another recording. `"step": 2` picks a typed command by its number.

### room

| `do` | Needs | What happens |
|---|---|---|
| `screen` | `screen`, `say`, `show` | A picture of the app rises. What was described for it in `shots.json` happens: clicks, a side panel, a scroll, a selection. `"on": "click"` names the spoken word at which the last click happens. 1 to 5 screens, 3 or 4 are best. |
| `pictures` | `say`, `show` | 2 to 8 pairs of pictures stand in a row and turn round from before to after. Once, and never as the first line. |

`show` stands on the upper edge of the screen in one row, so at most about 26 letters.

**The other scenes.** Eighteen more pictures can stand in `room`: `symbol`, `page`, `words`, `gate`, `number`, `bars`, `timeline`, `cards`, `stairs`, `chat`, `bridge`, `photos`, `order`, `crowd`, `maze`, `grow`, `wave`, `time`. What each one shows, what it says and how it is written stands in `references/scenes.md`. A film that is about an idea, a history or an event is made of them alone. In a film about an app, one or two of them between the screens give it air: a `number` that proves something, a `maze` for the trouble before, `cards` for three things it does. As soon as one of them is used, the camera travels round the scenes in a half circle, and in the end all of them stand together once more.

Their fields: `items` (a list of `name`, `text`, `date`, `value`, `image`, `back`, `best`), `number`, `ask` and `answer`, `word`, `image` (of `symbol` and `page`), `text` (the words that are marked on a `page`), and `on`, the spoken word at which it happens.

### end

Exactly two lines: `{"do": "name", "say": "Stillup."}` and `{"do": "tagline", "say": "Links that still work.", "show": "Links that still work."}`.

## Length

45 to 80 seconds is right. The planner prints the length. It places everything on the beat of the music, so cutting one line may shorten the film by two seconds or by four.
=====FILE references/footage.md 5d38694bc4b3fb98=====
# Footage: the real terminal and the real app

Two files describe what is recorded. The tools do the recording. Nothing is ever acted or drawn: what the program does not print is not in the film.

- `terminal.json` + `npm run record -- NAME` → the terminal scene
- `shots.json` + `npm run shots -- NAME` → the screens of the room

## Before you record

1. **Run the product yourself first**, in a normal terminal or browser. Find the one command and the one page that show best what it does.
2. **Make a demo folder** with harmless example data, outside anyone's home folder if the program prints paths, for example `/tmp/demo`. Real customer data, keys, e-mail addresses and home folder names must not appear. The tools look for them and stop, but you know better than any tool what is private.
3. **Prefer short, clear output.** 10 to 40 rows, at most 96 letters wide. Turn off progress bars that redraw hundreds of times if the program allows it.

## terminal.json

```json
{
  "check": {
    "folder": "/tmp/demo",
    "prompt": "~/my-website $",
    "setup": ["export PATH=\"$PWD/bin:$PATH\""],
    "steps": [
      { "type": "stillup check site", "until": "dead links", "timeout": 20 },
      { "type": "stillup web site", "until": "is open at", "timeout": 20 }
    ]
  }
}
```

`check` is the name you choose; `film.json` calls it with `"recording": "check"`. One recording can hold several commands. Each `type` line of the terminal scene uses the next one.

| Field | What it is |
|---|---|
| `folder` | Where the shell starts. Default: the film's own folder. |
| `prompt` | What stands before the command: a short folder name that fits your product, like `~/birds $` or `~/shop $`. Without it there is only `$`. |
| `setup` | Commands run before the recording begins and wiped from the screen: paths, sample data, a clean state. |
| `env` | Extra variables, e.g. `{"NO_UPDATE_CHECK": "1"}`. |
| `allow` | Texts that look private but are meant to be public, e.g. `["hello@example.com"]`. |
| `steps` | What is typed, in order. |

A step:

| Field | What it is |
|---|---|
| `type` | Text typed letter by letter, then Enter. Keep commands under 40 letters; they stand very large in the film. |
| `paste` | Text that is pasted at once, then Enter. |
| `until` | A text that shows the program has finished: words from the *last* thing it prints, on one row. Always give it. Without it the tool waits until nothing moves any more. |
| `timeout` | Seconds to wait for it. Default 60. For an AI program that thinks for minutes, 600. |
| `quiet` | Seconds without any change that count as finished. Default 1.2. |
| `clear` | `true` empties the screen before typing. |
| `enter` | `false`: type, but do not press Enter. |
| `key` | Press one key instead: `ctrl-c`, `escape`, `tab`, `up`, `down`, `enter`, `space`, ... |
| `wait` | Do nothing for some seconds. |

After recording, the tool prints every row of the screen with its number. **Copy the `text` of a `mark` from there**, letter by letter. `npm run screen -- check` prints it again, `npm run screen -- check 3.5` shows second 3.5.

Long waits do no harm: the planner cuts to the moment that matters and never plays a wait. Full-screen programs (chat interfaces, editors, `htop`) work as well; the screen is 96 letters wide and 46 rows high.

**If it does not work**

| What you see | What to do |
|---|---|
| `"..." was not printed`, and the screen shows an error | The command fails. Run it in a normal terminal in the same folder and repair it there. |
| The same, but the output looks right | `until` is not exactly what is printed, or it breaks across two rows. Run the command after `or run:`; it puts a row in that was really printed. |
| `command not found` | The shell starts clean, without your personal settings. `setup` has to name the folder of the program: `export PATH="/full/path/bin:$PATH"`. If the tool finds the program, it prints the finished command after `or run:`. |
| `... in "setup" ... failed` | This line of `setup` does nothing. Correct it or take it out. The shell starts in `folder`, so every path in `setup` is seen from there. |
| It shows a home folder, a key or an address | Use a neutral folder and example data. It was not saved. |
| The program wants a sign-in | Sign in once outside the recording, then record. |

## shots.json

```json
{
  "base": "http://localhost:4173",
  "start": "npm run dev",
  "width": 900,
  "screens": {
    "list":   { "open": "/", "wait": "dead links" },
    "detail": { "open": "/", "wait": "dead links", "steps": [{ "click": "our starter recipe" }] },
    "report": { "open": "/report", "wait": "Summary", "steps": [{ "scroll": 600 }] },
    "note":   { "open": "/doc/1", "wait": "Abstract", "steps": [{ "drag": "The sentence that is selected with the mouse." }] }
  }
}
```

| Field | What it is |
|---|---|
| `base` | The address of the app. Public pages work too: `"https://example.com"`. |
| `start` | The command that starts the app. The tool starts it if nothing answers at `base`, and stops it again. **Do not start a server yourself in the same terminal; it would block you.** |
| `folder` | The folder in which `start` runs. |
| `width` | How wide the browser window is. **Smaller is bigger:** 900 to 1020 keeps the text readable in the film, 1400 makes it tiny. The tool tells you when the text gets too small. |
| `dark` | `true` for the app's dark design. |
| `hide` | CSS selectors of things nobody should see: cookie banners, chat bubbles. `[".cookie-banner"]` |
| `allow` | Texts that look private but may be shown. |

A screen:

| Field | What it is |
|---|---|
| `open` | The page, seen from `base`. |
| `wait` | A text that is on the finished page, or a number of seconds. Give a text whenever you can. |
| `before` | What happens before the first picture: `[{"click": "Sign in"}, {"fill": ["Search", "bread"]}, {"press": "Enter"}, {"open": "/other"}, {"scroll": 400}]`. Each may have its own `wait`. |
| `steps` | What the viewer sees happening: up to three `click`s, or one `drag`, or one `scroll`. |
| `width`, `dark`, `hide` | As above, for this screen only. |

`click`, `drag` and `fill` find things by the text one can read on them, exactly as it is written. If a thing has no text, use a CSS selector: `"click": "css=button.menu"`.

- **click** takes the picture before, the picture with the pointer above it, and the picture after. If a panel opens at the right side, the film slides it in. If the click leads to another page, that page is the picture after. If the thing stands further down, the page is scrolled there before the first picture.
- **drag** selects a sentence with the mouse. It needs an app that marks selected text.
- **scroll** stands alone. The number is how many pixels the page moves up; 400 to 900 is good.

**Pictures you already have** (a desktop app, a phone app, a design):

```json
"screens": {
  "window": { "image": "window.png" },
  "after":  { "image": "window.png", "click": [0.72, 0.31], "then": "window-after.png" },
  "phone":  { "image": "phone.png", "phone": true }
}
```

Use large pictures, at least 2000 pixels wide, 16:10. `click` is a place as shares of width and height. `phone` stands an upright picture on a plain ground. `top` (0 to 1) chooses the part of a picture that is too tall.

**Before and after** (for programs that change pictures): `"pictures": [["before-1.png", "after-1.png"], ["before-2.png", "after-2.png"]]`, 2 to 8 pairs, cut square.

**An app that needs a sign-in:** `npm run shots -- login` opens a browser window; the person signs in and closes it. The session stays in `.login.json` in this folder. Never share that file, never print it.

**If it does not work**

| What you see | What to do |
|---|---|
| `"start": "..." did not bring up http://...` | Its last messages are printed. If one of them names another address, the finished command that corrects `base` stands after `or run:`. |
| `answers with error 404` | There is no such page. The pages that exist are listed; choose one of them. |
| `"..." did not appear on http://...` | `wait` is not exactly what stands on the page. The texts of the page are listed; copy one of them. |
| `"..." is not on the page` | The tool lists what can be clicked. Use one of these texts, exactly. |
| `nothing changes when ... is clicked` | The click works but nothing visible happens at once. Add `"wait": "a text that appears"` to the step. |
| `is an empty page` | The picture was taken too early. Add `wait`. |
| `most of its text is ... hard to read` | Set the smaller `width` it suggests, and take the picture again. |
| `the right 38 % of the picture are empty` | The same: set the `width` it suggests. (Where nothing is clicked and nothing gets lost, the tool makes the page narrower by itself.) |

## Look at every picture

Open each file in `public/web/` before you go on. Is it the right page? Is it finished loading? Is there a cookie banner, a test name, an error message, someone's face or address? What is wrong here is wrong in the film.
=====FILE references/idea.md b9fdc7f2e7b303e7=====
# From a wish to an idea

A wish names a subject: "the history of the bicycle". A film needs a thought about it. Whether the film is boring or good is decided here, in eight short lines, before anything is drawn.

## What do they really want?

| They say | What a good film gives them |
|---|---|
| "a story about ...", a tale, a legend | One who wants something, something that stands in the way, and a turn that nobody saw coming. See "When it is a story" below. |
| "the history of ..." | How one thing led to the next, and how small it was when it began. Not a list of dates. |
| "the launch of ..." | Something is possible now that was not possible yesterday. Not a list of features. |
| "explain ..." | The moment in which it clicks. One picture for it, not five definitions. |
| "compare ..." | A clear verdict: this one for you, that one for others. |
| "a video for our party, shop, course" | The feeling of being there, and then when and where. If the name, the day or the place is missing, ask for it: only they know it. |
| "happy new year", "thank you", a poem | One picture for one feeling. Say what this year, this person or this rain is like, not that you wish somebody all the best. |
| "an advertisement for ..." | The one moment in which somebody is glad to have it. Not how good it is. |
| "a video about me, our team" | The one thing that nobody else has done or would have done. |

## Find the "but"

A film without a "but" is a list, and nobody remembers a list. Look for the one contrast that is hidden in the subject:

small and large, then and now, everybody and one, slow and fast, noise and order, closed and open, difficult and simple, far and near.

Write it as one sentence with "but": "Everybody thinks ..., but ...", "It looks like ..., but ...", "For fifty years ..., but then ...". This is answer 4, and it decides which pictures fit.

## The thought

The one sentence that stays when everything else is forgotten. Test it: put the name of another subject into it. If it still fits, it is not the thought yet.

| Weak: it fits everything | Strong: it fits only here |
|---|---|
| The bicycle has changed the world. | For fifty years nobody thought of pedals. |
| Our bakery makes the best bread in town. | This street gets its smell back. |
| Lighthouses are fascinating buildings. | One lamp, and a whole coast could sleep. |

Never use: the future of, revolutionary, next level, journey, unlock, power of, more than just, welcome to, introducing. These words are in every bad film.

## When it is a story

A story needs four things and nothing else: **one** who wants something, what stands in the way, the moment in which it turns, and what is different afterwards. The block of colour is your hero. It is the one in the crowd, it finds the way through the maze, climbs the steps and goes over the bridge: write your sentences so that they belong to it.

- Begin in the middle: not "Once upon a time there was a fox", but "Every evening the fox looked at the same hill".
- Tell what one sees and hears, not what it means. "He waited until the lamp went out" is stronger than "He was very sad".
- Each scene makes it harder or easier for the hero. A scene that changes nothing goes out.
- Picture and words tell the same hour: a blue sky is no night, and snow is no summer.
- The turn stands alone: one short sentence, with `"hold": 0.6`.
- The last sentence does not explain the story. It shows its last picture.
- For somebody who cannot sleep, a child or a love story: soft words, `look.type` `classic` or `friendly`. For a dark one: `night` and `loud`.
- **What may be made up:** in a made-up story everything, numbers as well, but then its people are made up too. An old tale is told as it was handed down. What the person told you about themselves is told as they told it, and nothing is added. A story about a real person, company or event is no `story` but `history` or `portrait`, and needs facts.

## The colour

One colour runs through the whole film as a solid block. A company has its own colour: `npm run colour -- "https://its-website.com"` finds it. Use exactly this one. For everything else take the colour of the thing itself (the crust of a loaf, the red of an old frame, the blue of deep water), strong and not too pale. Never black, white or grey.

## Three examples

The wish "make a video about the history of the bicycle":

```
1. Kind: history
2. Viewer: people who ride to work every day and never asked where the bicycle comes from
3. Thought: For fifty years nobody thought of pedals.
4. Surprise: Everybody thinks pedals were there from the start, but people pushed themselves along with their feet
5. Colour: #c8452d, the red of old steel frames
6. Name: The bicycle
7. Last line: A short history on two wheels
8. Owner: nobody
```

The wish "we open our bakery on 5 March, make something nice":

```
1. Kind: invite
2. Viewer: people who pass this corner every morning and buy their bread in a supermarket
3. Thought: This street gets its smell back.
4. Surprise: Nobody misses fresh bread, but everybody stops when they smell it
5. Colour: #c98a2b, the crust of a loaf
6. Name: Miller's
7. Last line: Opening 5 March, 12 Mill Lane
8. Owner: the person
```

The wish "tell me a story about a little lighthouse keeper":

```
1. Kind: story
2. Viewer: grown-ups who watch it in the evening and have somebody they could call
3. Thought: Somebody was awake for you.
4. Surprise: She thinks nobody sees her light, but every ship has slowed down to greet it
5. Colour: #e0a526, the lamp in the fog
6. Name: The keeper
7. Last line: A story about being seen
8. Owner: nobody
```

Now do the same for the wish of your person: your own words, your own "but".

## Read it like a stranger

Below stands the text of your film. Read it aloud, as somebody who has never heard of the subject. Then answer these eight questions honestly:

1. Read only the first sentence. Does a stranger want to hear the second one? If not, begin with the surprise.
2. Put the name of another subject into every sentence. Does a sentence still fit? Then it says nothing. Write what is true only here.
3. Is there a place where the story turns, a "but", "until" or "then"?
4. Does every picture show what the voice says at this moment? A maze is a long way, a crowd is one who is different, a bridge brings two sides together. If picture and words do not belong together, change the words or take another picture.
5. Does every sentence follow from the one before, as if you told it to a friend? Or is it only a list?
6. Is the last sentence the thought of the film, so good that one wants to say it again?
7. Does somebody who knows nothing about the subject understand every sentence and every number at once? Say what is counted, in everyday words: not "it beats eighty-five percent of competitors", but "out of a hundred programmers, it beats eighty-five".
8. Which sentence is the weakest of all? Write it anew in three different ways, and take the best one.
=====FILE references/motion.md 484ac72fd97dad22=====
# The motion design, written down exactly

You do not need this page to make a film: the engine does all of it by itself. Read it when someone asks how it is done, when you judge pictures from `npm run look`, or when you build a new scene and it has to feel like the same film. Every number here is the one in the code. The file that holds it is named each time.

**Contents**
1. The ten rules
2. Words: up into place, one after another
3. Curves and durations
4. The 3D look: paper, soft light, no computer-graphics shine
5. Hook: the pages that fall
6. Terminal: printed type on a dark floor
7. Room: the real app as standing screens
8. End card: the room becomes the logo
9. Joins between scenes
10. Colours and type
11. How to see that it is right

## 1. The ten rules

1. **Nothing bounces, nothing overshoots, nothing shakes.** Things arrive fast and settle softly, or leave slowly and go. Expensive films are calm.
2. **Words slide straight up into place, one after another.** No fading in, no letters one by one, no scaling, no blur, no typewriter effect.
3. **The voice leads.** A word lands when it is spoken. The cuts fall on the beat of the music. Never the other way round.
4. **One idea in the picture at a time.** Large words, or a busy picture, not both fighting. When words stand in front of something, that thing goes dark or out of focus.
5. **One object carries the story.** The block of brand colour is in every scene and changes its job: survivor, cursor, marker, dot of the logo.
6. **The camera never quite stops.** Between two moves it still drifts a little. A frozen picture looks like a slide.
7. **Every move has a reason.** The camera goes where the voice points. No spinning logos, no flying through nothing.
8. **Real light.** Soft shadows, focus, motion blur. No glow, no lens flare, no gradients, no glass.
9. **Few colours.** Paper, ink, and the brand colour for the one thing that matters.
10. **Every sound has a picture and every picture has its sound.** See `voice-and-sound.md`.

## 2. Words: up into place, one after another

`src/type.tsx`

| What | Value |
|---|---|
| A word starts to move | 0.17 s before it is spoken, so it is read while it is heard |
| It slides up | 0.62 s, curve (0.16, 1, 0.3, 1): fast at first, then a long soft landing |
| It comes from | below its own line, hidden by a mask as high as the line |
| Words without a voice | one every 0.17 s |
| They leave | upwards, 0.34 s each, curve (0.7, 0, 0.84, 0), one every 0.025 s |
| They stay | at least 0.35 s after the last word has started, normally until the next thought |
| Font | Geist, weight 500 (name on the end card 560, small notes 440) |
| Letter spacing | −3.5 % of the size (notes −1.2 %) |
| Line height | 1.06 |
| Space between words | 0.175 of the size |
| Size | 100 to 176 px in a picture 1920 wide; never under 56; notes 36 |
| Left edge | 160 px, always the same |

Three details make the difference between smooth and cheap:

- **Slide a picture of the word, not the word.** Browsers put live text on whole pixels, so a slow landing ends in little ticks. The engine draws each word once on a canvas at twice its size and moves that picture by fractions of a pixel.
- **Wait for the font.** Measure and draw words only after `document.fonts.load(...)` has finished, or the first frames have another font and other gaps.
- **Give the mask some air:** 0.11 of the size above and below, 0.05 at the sides, taken back with negative margins. Otherwise the tails of g and y are cut off.

The same thing in its smallest form, for any Remotion project:

```tsx
import React, { useLayoutEffect, useRef } from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';

const arrive = Easing.bezier(0.16, 1, 0.3, 1), leave = Easing.bezier(0.7, 0, 0.84, 0);
const part = (x: number) => Math.min(1, Math.max(0, x));

const Word: React.FC<{ text: string; size: number; color: string; y: number }> = ({ text, size, color, y }) => {
  const box = useRef<HTMLSpanElement>(null), pic = useRef<HTMLCanvasElement>(null), pad = Math.ceil(size * 0.1);
  useLayoutEffect(() => {
    const c = pic.current!, g = c.getContext('2d')!, w = box.current!.offsetWidth + pad * 2, h = Math.ceil(size * 1.06) + pad * 2;
    c.width = w * 2; c.height = h * 2; c.style.width = `${w}px`; c.style.height = `${h}px`;
    g.scale(2, 2); g.font = `500 ${size}px "Geist Variable"`; g.letterSpacing = `${-0.035 * size}px`; g.fillStyle = color;
    const m = g.measureText(text); g.fillText(text, pad, pad + (size * 1.06 + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2);
  }, [text, size, color, pad]);
  return <span ref={box} style={{ position: 'relative', display: 'inline-block', transform: `translateY(${y}px)` }}><span style={{ visibility: 'hidden' }}>{text}</span><canvas ref={pic} style={{ position: 'absolute', left: -pad, top: -pad }} /></span>;
};

/** `at`: the second each word is spoken. `out`: the second they leave. */
export const Line: React.FC<{ words: { text: string; at: number }[]; size: number; color: string; out: number }> = ({ words, size, color, out }) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <div style={{ whiteSpace: 'nowrap', fontFamily: '"Geist Variable"', fontSize: size, fontWeight: 500, letterSpacing: '-0.035em', lineHeight: 1.06 }}>
      {words.map((w, i) => {
        const y = (1 - arrive(part((t - w.at + 0.17) / 0.62)) - leave(part((t - out - i * 0.025) / 0.34))) * size * 1.3;
        return <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', height: size * 1.28, padding: `${size * 0.11}px ${size * 0.05}px`, margin: `${-size * 0.11}px ${size * 0.125}px ${-size * 0.11}px ${-size * 0.05}px`, boxSizing: 'border-box' }}><Word text={w.text} size={size} color={color} y={y} /></span>;
      })}
    </div>
  );
};
```

## 3. Curves and durations

`src/ease.ts`. All are cubic Béziers that never leave the range 0 to 1.

| Name | Curve | For |
|---|---|---|
| `arrive` | 0.16, 1, 0.3, 1 | words and things coming into place |
| `leave` | 0.7, 0, 0.84, 0 | words going |
| `smooth` | 0.45, 0, 0.35, 1 | slow drifts, screens sinking |
| `swoop` | 0.6, 0, 0.1, 1 | camera moves from one thing to the next; cards turning |
| `hand` | 0.5, 0, 0.2, 1 | the mouse pointer |
| `glide` | 0.5, 0, 0.15, 1 | the block moving to a word and covering it |
| `dive` | 0.72, 0, 0.9, 0.32 | into the block, faster and faster |
| `emerge` | 0.1, 0.7, 0.12, 1 | out of the block, at full speed from the first frame |
| `crane` | 0.55, 0, 0.18, 1 | the long rise at the end |
| `ink` | 0.45, 0, 0.25, 1 | the pen that draws the logo |
| `push` | 0.33, 0.33, 0.6, 1 | the last slow move on the end card |

| Move | Seconds |
|---|---|
| a word comes / goes | 0.62 / 0.34 |
| the block covers words | 0.44 (0.60 on another shot) |
| the camera goes to a detail | 0.75 |
| the camera goes to the next thing | 1.05 to 1.5 |
| the slow closing in after it | until the next move |
| into or out of a scene | 0.9 to 1.5 / 1.15 |
| a screen or page rises | 0.85 / 0.60 |
| the crane | 2.15 |

**How camera moves are put together** (`src/camera.ts`): every move only adds its difference, so a new one may begin before the last has settled, and there is never a corner in the speed. Distances change by ratio, not by amount (`exp` of a sum of `log`s), so a zoom feels even. When a zoom is long, the sideways move follows the size of the picture, or the target leaves the frame on the way.

## 4. The 3D look

`src/render3d.ts`, `src/Canvas3D.tsx`

Everything is matte paper on a paper floor. The realism does not come from materials but from **averaging: every frame is drawn 64 times and the results are added up.** Each of the 64 passes differs a little in

- the **light**: 40 % of the passes take a point on the disc of the sun (soft-edged shadows), 60 % a direction from the whole sky (the dark where things touch);
- the **lens**: a point on a small opening, the plane in focus stays put (true depth of field);
- the **moment**: the shutter is open for half a frame, 1/120 s (true motion blur);
- a fraction of a **pixel** (clean edges).

The sun gives 50 % of the light, the sky 30 %, even air 20 %. Together exactly 1, so the open floor has exactly the paper colour and no horizon can be seen. The pattern of the 64 passes is always the same (Halton numbers), so nothing flickers. Sums are kept in 32-bit textures. A tiny dither at the end (less than one step of 255) avoids bands in the soft shadows.

Never use random numbers without a fixed seed, `Date.now()`, CSS animations or `requestAnimationFrame`: frames are drawn out of order in several browsers at once, and each frame must depend on its number only.

## 5. Hook: the pages that fall

`src/hook.ts`, `src/chain.ts`, `hookShot` in `src/camera.ts`

1. **Second 0:** the first page is already sliding up (1.25 s). The first frame is never empty; it is what people see before they press play.
2. Two or three thoughts stand at the left while the camera moves back very slowly.
3. **The pages rise** 0.55 s before the word that counts them: each takes 0.60 s, and they come faster and faster, all within 2.3 s. The camera climbs to 11 units at the same time.
4. **Time passes:** the sun turns round the scene in under a second and the shadows sweep across.
5. **The strike:** a bar of brand colour runs through each line of the title in 0.22 s, one line every 0.085 s, exactly on the word. The date in the corner slides up and away and the new one slides in.
6. **The fall:** each page is struck by the one before. Page *i* leans on page *i + 1*, so angles are solved from the far end backwards and no page ever passes through another. It starts slowly, one can count the first five; it rushes through the middle, hundreds in a second; the last ten fall slowly again, like knocks. About 4.5 s for 542 pages.
7. **Silence.** The last page leans on the block, and the block does not move. Then the question.

What makes it look real: a page speeds up while it falls (power 1.75) and settles without a rebound (power 2.1); neighbours stand 0.36 of a page height apart; the path begins straight and winds into a spiral, so the wave comes back past the camera.

## 6. Terminal: printed type on a dark floor

`src/night.ts`, `src/paint.ts`, `src/cast.ts`, `fly` in `src/camera.ts`

- The recording is not a video. It is the exact screen, letter by letter, with its colours, for every moment. It is drawn anew for every frame in Geist Mono at the size at which the camera sees it, so it is sharp even when one letter fills the picture.
- It lies on a dark floor (`#10100f`) and the camera looks down on it, tilted 9 to 45 degrees.
- **The block is the real cursor.** It follows the recorded cursor with a lag of 22 ms, so each key gives it a small push. Then it leaves its place and covers the words that matter, and these words turn dark on the brand colour.
- When the block covers a row, all other rows go down to 9 % of their brightness within 0.4 s. When words stand in front of the screen, it goes out of focus by a third of a row.
- Widths of the picture, in letters: a command alone 36 to 60, a detail 44 to 65, an answer 84, the wide shot 62 to 122.
- Typing is played at its real speed, a long command a little faster. **Waiting is cut out**: the film jumps to the moment when the answer appears, and the note says that waits are shortened.
- After a `mark` comes a hard cut on the beat. A smooth camera move after every sentence is tiring; one cut wakes people up.

## 7. Room: the real app as standing screens

`src/room.ts`, `src/floor.ts`, `walk` in `src/camera.ts`

- The screens stand in a bright room, along a curve on the floor, in the order in which they are visited. Pictures of the app are on them, 2040 × 1290, slightly lit from inside (14 %) so that they are not grey.
- For every screen the same three moves: the camera swoops over (1.1 s) at 9 degrees from the side; the screen rises from the floor (0.85 s); the camera closes in slowly and turns to the front until the next one.
- The words rise from behind the upper edge of the screen. The edge is their mask.
- **The pointer is a small solid arrow** that floats in front of the screen, comes from below, slows down before the target, rests 0.3 s, and dips for the click. The hover state of the button appears before the click, as in life. A panel slides in from the right in 0.5 s. Selected text fills from left to right while the pointer moves along it.
- Pictures that show before and after stand in a row and turn 180 degrees one after the other, every 0.128 s.

## 8. End card: the room becomes the logo

1. The camera rises above the room in 2.15 s and looks straight down.
2. One sees that the screens stood on a line. This line is inked in like a brush stroke (1.35 s) while the screens sink where the brush passes. If the logo is made of strokes, these are the strokes of the logo itself.
3. The block sinks into the floor and leaves the dot. Any other logo spreads like ink from the spot where the block melts into the floor, both in the same moment: a block that stays longer looks like an accent on a letter. Without a logo the block itself stays as the mark.
4. The camera goes to its last place, and the name slides up next to the mark, exactly on the word.
5. The last sentence, then the address. **All of it stays readable for at least three seconds.** A slow push of 4 % ends 1.4 s before the end; the rest is still.

Name and mark are centred together: measured, not guessed. Both margins differ by less than 7 px.

## 9. Joins between scenes

There are no fades and no effects between scenes. The camera flies into the block until the brand colour fills the whole picture; the next scene begins inside the same colour and comes out of the cursor. This works only if the colour is **exactly** the same on both sides. Light changes the colour of a surface a little, so the block's colour in the hook is multiplied by 1.058 and in the room by 1.104. The frame before and the frame after the join then differ by less than one step in 255. The sound helps: air rushes up during the dive, and a deep soft thud falls on the first frame of the new scene, on the first beat of the music.

From one 3D scene to the next there is no cut either. The camera travels, and the block travels with it on the same curve, a touch ahead, so there is always something in the picture. The things of the scene that is left stand for another quarter of a second before they sink. At the end the last scene stays where it is while the camera rises, and the other scenes come up around it (`tools/plan.ts`).

The camera never waits. Between two moves inside a scene it glides on by about 1.7 degrees a second. A picture that stands still for more than a second looks as if the film were broken.

## 10. Colours and type

| | |
|---|---|
| paper (floor, background) | `#f4f3ef` |
| ink (words) | `#141413` |
| dark floor | `#10100f` |
| words on dark | `#f4f3ef` |
| notes | `#6d6b64` on paper, `#a5a39b` on dark |
| the brand colour | on the block and on one or two marked words, nowhere else |

A brand colour used for words is made a little darker on paper (contrast at least 3) and a little lighter on the dark floor (at least 4.5). Words are Geist; the terminal is Geist Mono. One family, three weights.

## 11. How to see that it is right

Look at the sheets of `npm run look` as if you had never seen the film:

- Can every sentence be read in one second? Does anything busy stand behind it?
- Is it clear at once where to look?
- Is there room around the words?
- Is the brand colour only where it means something?
- Would a single one of these pictures make a good poster? The best films pass this with nearly every picture.

And watch the preview for: words that land after they are spoken, a picture that stands still, two things moving at once in different directions, a cut that is not on the beat.
=====FILE references/scenes.md 2ecba8f6e4463bd5=====
# The scenes: every picture and what it says

Each line of `room` is one scene. The camera travels from scene to scene, the block of colour runs ahead, and in the end all scenes stand together once more as a small world. A scene is not decoration: each picture says something by itself. Choose the picture that says your sentence even without sound.

The examples belong to a film about the bicycle. Take the form, not the words.

**The real things.** `npm run things` finds them. People believe what they see: a film about something real shows it.

| "do" | One sees | It says | Example |
|---|---|---|---|
| `symbol` | the block stands there like a curtain, it opens at the name, and the real symbol stands behind it, cut out of thick board | this is it, and this is its name | `{"do": "symbol", "image": "photos/symbol.svg", "say": "In that year it got its name: Rover.", "show": "It got its *name.*"}` |
| `page` | a real page of the web stands there as a large sheet, the camera goes close, and a marker runs over its words | here it stands, everybody can read it | `{"do": "page", "image": "photos/page-museum.jpg", "say": "The museum has no doubt who was first.", "text": "the first modern bicycle"}` |
| `photos` | 1 to 4 real pictures stand there as large prints, the camera goes from one to the next | this is how it really looked | `{"do": "photos", "say": "This is how they rode.", "show": "How they *rode.*", "items": [{"image": "photos/runner-1.jpg", "name": "1819"}]}` |

**Things seen from the front**

| "do" | One sees | It says | Example |
|---|---|---|---|
| `words` | huge letters of thick paper stand up, word by word. Show the words the sentence begins with: until the first one is spoken nothing is there | this sentence counts | `{"do": "words", "say": "Nobody thought of pedals.", "show": ["Nobody thought", "of *pedals.*"]}` |
| `gate` | a wall of slats turns, and sunlight falls through | something opens, begins, becomes possible | `{"do": "gate", "say": "Then a workshop in Paris opened a door.", "show": "A door *opened.*", "on": "opened"}` |
| `number` | flip cards stop at one number | so large, so small, so many | `{"do": "number", "say": "It took nearly fifty years.", "number": "50", "show": "years without *pedals*"}` |
| `bars` | 2 to 5 bars grow, one of them is the block | much more than before, much more than others | `{"do": "bars", "say": "First thousands were built, then millions.", "show": "Then came *millions.*", "items": [{"name": "1890", "value": 40000, "text": "40K"}, {"name": "1899", "value": 1000000, "text": "1M", "best": true}]}` |
| `timeline` | the block walks along a road, and signs rise; a station can have a real picture: `"image": "photos/runner-1.jpg"` | one thing led to the next | `{"do": "timeline", "say": "First a wooden runner. Then pedals.", "items": [{"date": "1817", "name": "Runner", "text": "Wood, and no pedals"}, {"date": "1863", "name": "Pedals", "text": "On the front wheel"}]}` |
| `cards` | 2 to 6 cards are dealt | these things belong to it | `{"do": "cards", "say": "It needs no fuel, no road and no licence.", "show": "It needs *nothing.*", "items": [{"name": "Fuel", "text": "Breakfast is enough"}, {"name": "Road", "text": "A path will do"}, {"name": "Licence", "text": "Just get on"}]}` |
| `cards` with `back` | the cards turn round at one word, and their other side shines in the colour of the film | it looks like this, but it is that | `{"do": "cards", "say": "What was a toy became a tool.", "show": "It *turned.*", "on": "became", "items": [{"name": "A toy", "back": "A tool"}, {"name": "For men", "back": "For all"}]}` |
| `stairs` | the block climbs step by step | it goes up, one after the other | `{"do": "stairs", "say": "Wheel, pedal, chain, tyre.", "show": "Step by *step.*", "items": [{"name": "Wheel"}, {"name": "Pedal"}, {"name": "Chain"}, {"name": "Tyre"}]}` |
| `chat` | a question is typed, the answer comes | somebody asks, and gets an answer | `{"do": "chat", "say": "So who put the pedals on?", "show": "Who *was* it?", "ask": "Who invented pedals?", "answer": ["Two men in Paris.", "They still argue."]}` |
| `bridge` | planks close the gap between two sides, the block goes over | this brings two sides together | `{"do": "bridge", "say": "It brought the village to the city.", "show": "The way *in.*", "on": "city", "items": [{"name": "Village"}, {"name": "City"}]}` |

**Things seen from above**

| "do" | One sees | It says | Example |
|---|---|---|---|
| `order` | papers in a mess fly into neat rows | chaos becomes order | `{"do": "order", "say": "Many workshops tried, until one form was left.", "show": "One *form* was left.", "on": "one"}` |
| `crowd` | all turn the same way, one does not | one is different | `{"do": "crowd", "say": "Everybody walked. One man rolled.", "show": "One man *rolled.*", "on": "rolled"}` |
| `maze` | a long way through a maze, then the walls fall and the way is straight | it was difficult, and it is simple now | `{"do": "maze", "say": "It was a long way, and then it was simple.", "show": "Then it was *simple.*", "on": "simple"}` |
| `grow` | one becomes two, four, five hundred | it spreads | `{"do": "grow", "say": "One street, then every street.", "show": "Then *every* street."}` |
| `wave` | a sea of pins moves, and one word rises out of it | this is the name to remember | `{"do": "wave", "say": "They called it the safety bicycle.", "word": "Safety"}` |
| `time` | a sundial, and the shadow goes round | time goes by | `{"do": "time", "say": "And for fifty years nothing happened.", "show": "*Fifty* years"}` |

## What makes them work

- **Name the things in the order in which they stand in `items`.** Then every card, bar, step or sign appears exactly when its word is spoken: "Wheel, pedal, chain, tyre." With one sentence for each thing, each comes with its own sentence. A bar rises when its number is spoken.
- **`on` is the word at which it happens**: the wall opens, the mess finds order, the walls fall, the cards turn. It must be one word of `say`, best the last one that counts.
- **Show the real thing early**, best in the second scene. In `symbol` the curtain opens at the name, so let the name be the last word of `say`, or nearly. In `page` say it in your own words, and let the marker show theirs. On a picture say only what one really sees there.
- **Change between front and above.** Two or three scenes from the front, then one from above: that is the rhythm of the camera.
- **Begin with a picture that asks something** (`crowd`, `maze`, `gate`, `order`, `time`, `words`, `chat`), and never with a list. Put the surprise into the middle. End with `words`, `gate` or `grow`.
- **A picture is strong only once** (`cards` with and without `back` are the same picture). Only `words` may come twice, and `timeline` may go on over two or three lines.

## Limits

| Field | At most |
|---|---|
| `say` | 12 words, 16 is the end. Numbers as words: "twenty twenty-three", "two hundred thousand" |
| `show` | 6 words; one or two of them between `*` get the colour. With a full stop at the end, like a sentence |
| `name`, `back` in `items` | 1 to 3 words, 26 letters |
| `text` in `items` | 7 words |
| `number` | 10 signs, with a digit in it: `"200,000"`, `"94%"`, `"3.5x"` |
| `word` of `wave` | 10 letters, one word |
| `text` of `page` | 3 to 12 words, copied letter by letter from this page |
| `ask` | 40 letters; `answer`: 1 to 3 lines of 5 words |
| `value` of `bars` | the true number, without quotation marks: `9000`. What is written on the bar is `text`: `"9K"` |

Useful in every scene: `"hold": 0.5` is half a second of silence after the sentence, for the strongest moment. `"note": "Source: ..."` is a small line below, at most 9 words.
=====FILE references/steps.md faebe3172d77c806=====
# Every step in detail

`npm run next` names the one step that comes next. This page says more about each of them. You do not have to read it from start to end; look up the step you are at.

## Step 2: Learn the product

Look before you ask. Read the README, the website, the help text. **Start the product and use it.** Write down: What does it do, for whom? What is the moment in which one sees that it works? Which command or page shows this moment best?

Then ask the person what you could not find out. Ask everything in one message, at most five questions, and offer a default for each, so that they can answer "yes, go":

1. What does the product do, in one sentence, and for whom? (Say what you think it is.)
2. What goes wrong for people who do not have it?
3. Which one moment must be in the film?
4. How is the name written and spoken? Which address stands at the end? Which brand colour and which logo file? (Say what you found.)
5. Is there anything that must not be shown or said?

## Step 3: Write the story

1. Read `references/story.md` (`npm run next` prints it). It is the most important page of all: the engine makes any story look good, but it cannot make a weak story strong.
2. Answer its nine questions in the file `answers.txt`, one line each. Show the answers to the person if they are there: a wrong idea costs nothing now, and an hour later.
3. Read `film.example.json`, then write `film.json` in the same form, with **every** line about your own product. All fields are explained in `references/film-json.md`.
4. Run `npm run next`. It reads the file and prints every mistake in plain words, with what to write instead. Correct it until the mistakes are gone.

A product without a command line gets no `terminal` scene: leave the whole `"terminal": { ... },` part out.

## Step 4: Record the footage

Read `references/footage.md`. Then, for every recording and every screen that `npm run next` names:

1. Read `terminal.example.json` and `shots.example.json`, then write `terminal.json` and `shots.json` in the same form, with your own commands and pages.
2. Run the command that `npm run next` shows, for example `npm run record -- check` or `npm run shots -- list`.
3. **Check what was recorded.** The recorder prints the screen; copy the `text` of each `mark` from there, letter by letter. Open every picture in `public/web/`.

## Step 5: Look at every moment

`npm run look` draws every moment that matters and puts them on sheets, `out/look/sheet-1.jpg` and so on. It also checks by itself that all words can be read and no picture is empty.

**Open the sheets and look at them.** If you cannot see pictures, say so and ask the person to look. Go through this list for every picture:

- [ ] All words are complete, and nothing stands on top of anything else.
- [ ] The words are the right ones, spelled correctly.
- [ ] Every picture shows what its sentence says.
- [ ] Real pictures are the right ones: this person, this product, this year.
- [ ] In the terminal, the coloured block covers exactly the words that matter.
- [ ] The app's screens show the right page, finished, with text one can read, without cookie banners or errors.
- [ ] After a click one sees what the click did.
- [ ] Nothing private can be seen: no names, addresses or messages of people who do not know about this film.
- [ ] The first picture is not empty.
- [ ] Name, logo, last sentence and address on the last picture are right.

Something is wrong? Correct the line in `film.json`, or take the picture again. Then `npm run next`.

## Step 6: The voice

`npm run voice` lets the narrator read the whole text several times, listens to every take and picks the best one. The first time it fetches the narrator (about 3 GB). From then on the timing of the film follows the real voice, so `npm run next` asks you to look once more.

Listen, or let the person listen. If a name is said wrong or you want another take, see `references/voice-and-sound.md`.

## Step 7: The preview

`npm run preview` mixes the sound and makes the whole film small and a little rough: `out/preview.mp4`. **Now the person watches it, with sound.** Ask: "Is everything true? What disturbs you? Where do you get bored?" Then change what they name.

# How to change a film

| They say | You do |
|---|---|
| "Darker" / "lighter" / "more colour" | `npm run set -- look.floor night` (or `paper`, or `tint`: the floor in a light tone of the colour) |
| "Other letters" | `npm run set -- look.type classic` (or `modern`, `friendly`, `loud`) |
| "Other music" | `npm run music` shows what there is; then `npm run set -- music mountains` |
| "Another voice" / "a woman" / "a man" | `npm run set -- voice.style storyteller` (a warm woman), `friend` (a bright young woman), `documentary` (a calm man), `trailer` (a deep, powerful man) |
| "This scene is boring" / "another picture here" | Choose one in `references/scenes.md` that says the sentence better, and put it in the place of the line, here line 3: `npm run set -- room.3 '{"do": "crowd", "say": "...", "show": "...", "on": "..."}'` |
| "Where is the logo?" / "show the real one" | `npm run things` looks for the real symbol, pages and pictures, `npm run things -- take 3 5` fetches them, and `symbol`, `page` and `photos` in `references/scenes.md` show them. A file of their own: put it into this folder, then `"image": "its-name.png"`. |
| "Another photo here" | `npm run photo -- "what it shows"` lists free pictures, the same command with a number at its end fetches one. |
| "Completely different" | `npm run draft -- B again` (or A, or C) begins again in another direction, with the same facts. Only for films that were made from a wish. |
| "That is not true" | Look it up: `npm run read -- "address" "word"`. Then correct the line, and the entry in `facts`. |
| "Too long" / "boring here" | Take out the weakest line. Most films get better with every line that goes. |
| "I don't understand what it does" | Make the line `wide` simpler: what it does, for whom, in at most 12 words. |
| "Show this feature too" | Add a `screen` line and a screen in `shots.json`. Not more than five screens. |
| "This picture is wrong / old" | `npm run shots -- NAME` takes it again. |
| "The output is not interesting" | Record a better command, or choose another `text` for the `mark`. |
| "The word comes too early / late" | `"sync"` on this line, see `references/film-json.md`. |
| "Give it a moment here" | `"hold": 0.5` on this line. |
| "The name is said wrong" / "another take" | `references/voice-and-sound.md`, part 2. |
| "Music / effects too loud, too soft" | `npm run set -- mix.music -3`, `npm run set -- mix.effects 2`; more in `references/voice-and-sound.md`, part 7. |
| "Another colour" / "another logo" | `accent` / `logo` in `film.json`. |
| "The size of the words, the camera" | These are made to fit together. Say so. If they insist: `references/changing-the-engine.md`. |

One place in `film.json` is changed quickest like this: `npm run set -- terminal.2.show "New words"` changes `show` in the second line of `terminal`, `npm run set -- room.3` takes out the third line of `room`, `npm run set -- mix.music -2` makes the music quieter. For the other two files, name the file first: `npm run set -- terminal.json check.1.until "dead links"`, `npm run set -- shots.json screens.list.width 900`.

After every change: `npm run next`. It makes only what has changed again.

## Step 8: The film

When the person says yes: `npm run film` draws every frame 64 times and joins them. This is the longest step: about 3 to 6 minutes on a new Mac, longer on an older computer, several hours without a graphics chip. Keep a laptop open and plugged in. The work can be interrupted; it goes on where it stopped.

Then `npm run verify` checks the finished file: format, length, loudness, whether every line can be understood through the music, empty or frozen pictures, flicker, the joins, the end card. Every line must say `PASS`. A `FAIL` says what to do; mostly it is `npm run film` again, because the check has thrown away the faulty part and only that part is drawn anew.

## Step 9: Hand it over

Give the person the file that `npm run next` names, and tell them, in a few plain sentences:

- what the film shows, scene by scene, and how long it is;
- **what in it is an example or an illustration** (a page with `"source": "illustration"`, example data, shortened waiting times);
- where each number comes from (`facts`);
- that it can be uploaded as it is to YouTube, X, LinkedIn, Product Hunt and a website. The music is free for the web and for online advertisements, **but not for TV, radio, DVDs or games**; for those, use other music;
- if there is a file `photos/credits.txt`: its lines have to stand below the film wherever it is published, because the photographers ask for it. Symbols and pages of others are shown because the film is about them; they still belong to their owners;
- whom else to credit, if they want to: see `references/credits.md`. One thing they must know: Remotion, which draws the frames, is free for private persons and companies with up to three people; larger companies need a licence.

## What the kit cannot do

Say this early if someone asks for it: upright films for phones (it makes 16:9 only), other languages than English, real people on camera, films much longer than 95 seconds, and drawn characters or cartoons. Every film has the same handwriting: paper, light, one block of colour, words that slide up. Story, pictures, floor, letters, colour, music and voice are different each time.

## When something goes wrong

1. Read the last lines again. `STOP` is followed by what happened, and by what to do.
2. Run `npm run next`. Often it already knows.
3. Run `npm run doctor`. It finds what is missing on the computer.
4. Is it your film or the computer? Set the kit up a second time in another new folder ("Start here" in the instructions), run `npm run example` there, then `npm run next`. It makes a film about an invented product. If this works, the reason is in your own files: compare them with the example.
5. The same step fails three times in the same way: stop. Tell the person what you tried and show them the exact message. Do not try random changes, and do not leave a step out.

| What you see | What it means |
|---|---|
| `NOT DONE YET` | It is working. Run the same command again. |
| `npm: command not found` | Node.js is missing: install the LTS version from nodejs.org. |
| `libatomic.so.1: cannot open shared object file` | A bare Linux lacks a library that Node.js needs: `sudo apt-get update && sudo apt-get install -y libatomic1` |
| `Could not read package.json`, `ENOENT ... package.json`, `Missing script` | You are in the wrong folder, or the set-up was left out. Go to the folder in which `film.example.json` is. If there is none, do "Start here" in the instructions, from its first command. |
| `not valid JSON` | A comma too many or too few, a missing quote, or a comment. Compare with the example. |
| `was not printed`, `command not found` | `references/footage.md`, "If it does not work" under terminal.json |
| `is not on the page`, `did not appear on` | `references/footage.md`, "If it does not work" under shots.json |
| `the computer was asleep` | A closed laptop stops all work. Keep it open and plugged in, and run the same command again. |
| The computer gets slow or warns about memory | Drawing needs about 1.5 GB for each picture that is drawn at the same time. The kit takes only what the open programs leave free. Close programs you do not need, make one film at a time, and do not run an AI model on the same computer meanwhile. |
| The AI stopped in the middle: its limit was reached, or the connection broke | Nothing is lost, everything stands in the film's folder. Go on later, or with another model: `/film` without a wish, or "run `npm run next` in the folder of the film and go on until it says finished". |
| `no space left on device` | Free some space. The narrator is in `~/.cache/launch-film`, older films in their own `out/`. |
=====FILE references/story.md 40e754f3ff752c12=====
# Writing the film

The program does all the drawing, moving and mixing. What it cannot do is think of something worth saying. That is your job, and it is done in one file: `film.json`. Read this page before you write it. The fields themselves are explained in `references/film-json.md`.

## The idea behind the film

Every film made with this kit tells the same short story:

> Something people rely on quietly goes wrong. Nobody tells them. This product does.

One solid block of the brand colour runs through the whole film. It is the only thing that does not fall over, then the cursor in the terminal, then the marker that covers the one word that matters, and in the end the logo. You do not have to do anything for that. But your words have to fit it: the block is the product, and it is what still stands.

## The four scenes

| Scene | What one sees | Lines | Length |
|---|---|---|---|
| `hook` | A page slides up. Hundreds of copies rise behind it like dominoes. Light sweeps by, time passes, the title is struck through. All of them fall, except the block. Then a question. | 5 to 7 | 17 to 22 s |
| `terminal` | The block becomes the cursor of the real program. A command is typed, the answer appears, the block covers the one thing that matters. | 4 to 8 | 15 to 25 s |
| `room` | Pictures of the real app stand in a bright room. The pointer clicks, panels open, pages scroll. | 3 to 5 | 15 to 25 s |
| `end` | The camera flies up. The floor plan is drawn in ink and becomes the logo. Name, last sentence, address. | 2 | 8 s |

`hook` and `terminal` can be left out. A product without a command line has no `terminal`. `room` and `end` are always there.

## Answer these nine questions first

Write the answers into `answers.txt`, one line each, before you write `film.json`. If an answer stays empty, ask the person who knows the product. Do not guess.

1. **The page.** What does the user hold in their hands when the trouble starts? A paper, an e-mail, an invoice, a source file, a guide, a contract.
2. **Many.** How does it spread? It is cited, forwarded, copied, imported, linked, signed.
3. **The turn.** What goes wrong with time, without anyone noticing? It is retracted, moved, out of date, unpaid, broken, unsafe.
4. **The question.** What should the viewer ask themselves now? At most six words. "Would your AI know?" "Who is going to tell you?"
5. **This is ...** The product's name, said once, clearly.
6. **What it does.** One sentence, at most fourteen words, that a neighbour would understand.
7. **The proof.** The one row in the terminal, or the one place on a screen, that shows it really does it. This is the heart of the film: the block will cover exactly these words.
8. **Three screens.** Three things one can do with it, each beginning with a verb. "Review the literature. Run the experiment. Study a paper, line by line."
9. **The promise.** Three to five words that answer the beginning. The film begins with a paper that is retracted and ends with "Research that stands." It begins with dead links and ends with "Links that still work."

The nine answers for another product, an app for invoices called Tally, look like this in `answers.txt`:

```
1. An invoice that a craftsman sends to a customer.
2. Another one every few days, to one customer after the other.
3. Weeks go by, and nobody says that some of them were never paid.
4. Which ones were never paid?
5. Tally, spoken "Tally". tally.example
6. It keeps every invoice in one place, and sees who is late.
7. The page of a customer, with the words "41 days late".
8. See every invoice. Let it write the reminder. Read it, and press send.
9. Work that gets paid.
```

## How the words must sound

The voice is a calm man in a documentary, not an advertisement. Write for him.

- **One thought in a line, at most twelve words.** Short lines make the rhythm. Read them aloud; if you run out of breath, cut.
- **Plain words.** Never: revolutionary, seamless, powerful, unleash, supercharge, game-changing, next-generation, effortless, cutting-edge, AI-powered. They say nothing, and viewers stop listening.
- **No exclamation marks, no "Introducing", no "Say goodbye to".**
- **Write what is said the way it is said.** Numbers as words ("five hundred and forty-two", "twenty twenty"). A name the way it is spoken ("Source Lamp" for SourceLamp). Three dots make a pause: "Two years later..."
- **A short sentence after two longer ones hits hardest.** "It's retracted." "This one doesn't."
- **End lines with a full stop or a question mark**, so that the voice pauses there.

`say` is what one hears, `show` is what stands on the screen. The screen shows the core of the spoken sentence, two to six words, in the same words. The words slide up exactly when they are spoken, so words that are not spoken look late.

| | say | show |
|---|---|---|
| good | An open-source research agent that lives in your terminal. | An open-source research agent that lives in your terminal. |
| good | People love it, and they link to it. | People link to it. |
| bad | People love it, and they link to it. | Trusted by thousands |
| bad | (nothing) | OUR AMAZING FEATURES |

## Only what is true

A launch film is a public claim about a real product. So:

- **Every number needs a source.** Put it in `facts` with the address or the command that prints it. The program refuses numbers without one.
- **Show the real product.** The terminal scene is a recording of the real program and the screens are pictures of the real app. Never draw or fake an output. If the real program does not print something worth showing, choose another command, or leave the scene out.
- **The page in the hook is either real or plainly an example.** For a real page, `source` holds its address, and title, date and event must be correct. Never put a real person, company or paper into a story that is not true. For an example, write `"source": "illustration"` and use names nobody has.
- **Nobody's private data.** No real customer names, addresses, keys or tokens. The tools stop when they find some; use example data.
- **No comparison with a competitor by name**, unless the person asks for it and gives you the proof.

## Three complete stories

**A research agent** (its name is changed here).

| do | say | show |
|---|---|---|
| page | October, twenty twenty. | October 2020. |
| page | The journal Nature publishes a breakthrough. | Nature publishes a breakthrough. |
| page | Superconductivity, at room temperature. | Superconductivity at room temperature. |
| many | Five hundred and forty-two papers cite it. | 542 papers cite it. |
| time | Two years later... | |
| strike | it's retracted. | |
| question | Would your AI know? | Would your AI know? |
| type | This is Source Lamp. | This is \*SourceLamp.\* |
| wide | An open-source research agent that lives in your terminal. | An open-source research agent that lives in your terminal. |
| type | Give it a paper, and it goes to the record. | |
| think | Not just: does this paper exist? | Does this paper exist? |
| think | But: does it still stand? | Does it still \*stand?\* |
| mark `RETRACTED` | This one... doesn't. | This one doesn't. |
| mark `been retracted by Nature Research.` | | |
| type | Want more room? | Want more room? |
| screen | Open the same session in your browser. | Same session. More room. |
| screen | Review the literature. | Review the literature. |
| pictures | Run the experiment. | Run the experiment. |
| screen | Study a paper, line by line. | Study a paper, line by line. |
| screen | Every claim keeps its receipt. | Every claim keeps its receipt. |
| screen | And nothing is final, until you say so. | Nothing is final, until you say so. |
| name | Source Lamp. | |
| tagline | Research that stands. | Research that stands. |

**A link checker with a command line and a small web page.** This is the example that comes with the kit, in `film.example.json`. It is not a real company. Copy its form, not its words.

**A web app without a command line** (an idea for a story, not a real product). It has no `terminal`, so the hook leads straight into the room.

| do | say | show |
|---|---|---|
| page (kind `table`: an invoice) | You finish the work. | You finish the work. |
| page | You send the invoice. | You send the invoice. |
| many | And another. And another. | And another. |
| time | Weeks go by... | |
| question | Which ones were never paid? | Which ones were never paid? |
| screen (click on a customer) | This is Tally. Every invoice you ever sent, in one place. | Every invoice, in one place. |
| screen (click on "Remind") | It sees who is late, and writes the reminder for you. | It writes the reminder. |
| screen | You only read it, and press send. | You press send. |
| name | Tally. | |
| tagline | Work that gets paid. | Work that gets paid. |

## Before you go on

Read all `say` lines aloud, one after the other, as one text. Then answer these questions. If one answer is no, change the line now; later it costs an hour.

1. Would someone who has never heard of the product understand every sentence?
2. Is there one moment, the `mark` or a click, in which one *sees* that it works?
3. Is every sentence true, and can you say where each number comes from?
4. Does the last sentence answer the first scene?
5. Are there at most 25 lines, and at most 130 spoken words in all?
=====FILE references/voice-and-sound.md 43ec3a080279227e=====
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
=====FILE .gitignore 1bece6ebb6a38f6f=====
node_modules/
/data/
/out/
/voice/
/public/audio/
/public/music/
/public/sfx/
=====FILE .npmrc 1fcdedf84a965a31=====
# Only packages published before this day, so that an installation next year is the same as the one that was tested.
before=2026-12-28
save-exact=true
fund=false
audit=false
=====FILE film.example.json fa62b3e04865c515=====
{
  "name": "Stillup",
  "url": "stillup.example",
  "accent": "#2f9e6e",
  "music": "autofahren",
  "voice": { "seeds": [11, 23, 59, 97] },
  "hook": {
    "page": { "kind": "article", "brand": "The Home Baker", "title": ["Sourdough", "at home,", "step by step"], "small": "A guide in eleven steps", "date": "Online", "after": "Not found", "source": "illustration" },
    "copies": 320,
    "lines": [
      { "do": "page", "say": "You write a guide.", "show": ["You write", "a guide."] },
      { "do": "page", "say": "People love it, and they link to it.", "show": ["People", "link to it."] },
      { "do": "many", "say": "Page after page, it spreads across the web.", "show": "Page after page." },
      { "do": "time", "say": "Then one day it moves..." },
      { "do": "strike", "say": "and every link is dead.", "on": "dead" },
      { "do": "question", "say": "Who is going to tell you?", "show": ["Who is going", "to tell you?"] }
    ]
  },
  "terminal": {
    "recording": "check",
    "lines": [
      { "do": "type", "say": "This is Stillup.", "show": "This is *Stillup.*" },
      { "do": "wide", "say": "It opens every page of your site, and follows every link.", "show": ["It follows", "every link", "on your site."], "note": "A real run on an example site." },
      { "do": "mark", "text": "3 dead links", "say": "These three are dead.", "show": "Three are *dead.*" },
      { "do": "mark", "text": "/recipes/sourdough-starter.html", "say": "And it knows where they went.", "show": "Found again." },
      { "do": "type", "say": "Want to see them?", "show": "Want to see them?" }
    ]
  },
  "room": {
    "lines": [
      { "do": "screen", "screen": "list", "say": "Every dead link, in one quiet list.", "show": "Every dead link, in one list." },
      { "do": "screen", "screen": "detail", "say": "Open one, and see where it broke.", "show": "See where it broke." },
      { "do": "screen", "screen": "fix", "say": "Then repair it, with a single click.", "show": "Repair it with one click.", "on": "click" }
    ]
  },
  "end": { "lines": [{ "do": "name", "say": "Stillup." }, { "do": "tagline", "say": "Links that still work.", "show": "Links that still work." }] },
  "facts": [{ "claim": "3 dead links", "source": "printed by: stillup check site (the example site in sample/)" }]
}
=====FILE package.json 3a7b77a42da81ece=====
{
  "name": "launch-film",
  "version": "1.1.0",
  "private": true,
  "type": "module",
  "license": "MIT",
  "description": "The program behind /film: one sentence in, a finished motion graphics film out.",
  "scripts": {
    "next": "node tools/next.mjs",
    "example": "node tools/example.mjs",
    "doctor": "node tools/doctor.mjs",
    "record": "node tools/record.mjs",
    "screen": "node tools/screen.mjs",
    "shots": "node tools/shots.mjs",
    "voice": "node tools/voice.mjs",
    "find": "node tools/find.mjs",
    "read": "node tools/read.mjs",
    "things": "node tools/things.mjs",
    "photo": "node tools/photo.mjs",
    "colour": "node tools/colour.mjs",
    "color": "node tools/colour.mjs",
    "draft": "node tools/draft.mjs",
    "script": "node tools/script.mjs",
    "set": "node tools/set.mjs",
    "plan": "node tools/plan.mjs",
    "look": "node tools/render.mjs look",
    "music": "node tools/music.mjs",
    "sound": "node tools/sound.mjs",
    "preview": "node tools/render.mjs preview",
    "film": "node tools/render.mjs film",
    "verify": "node tools/verify.mjs",
    "studio": "remotion studio src/index.tsx",
    "types": "tsc --noEmit"
  },
  "dependencies": {
    "@fontsource-variable/archivo": "5.3.0",
    "@fontsource-variable/geist": "5.3.0",
    "@fontsource-variable/geist-mono": "5.3.0",
    "@fontsource-variable/literata": "5.3.0",
    "@fontsource-variable/outfit": "5.3.0",
    "@remotion/bundler": "4.0.545",
    "@remotion/cli": "4.0.545",
    "@remotion/paths": "4.0.545",
    "@remotion/renderer": "4.0.545",
    "@xterm/headless": "6.0.0",
    "esbuild": "0.28.1",
    "fontkit": "3.1.1",
    "playwright-core": "1.66.1",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "remotion": "4.0.545",
    "three": "0.186.0"
  },
  "devDependencies": {
    "@types/node": "24.19.5",
    "@types/react": "19.3.0",
    "@types/three": "0.186.0",
    "typescript": "5.9.3"
  },
  "allowScripts": {
    "esbuild@0.28.1": true
  },
  "engines": {
    "node": ">=20"
  }
}
=====FILE sample/demo/stillup 709a94ba3f60d646=====
#!/bin/sh
exec node "$(dirname "$0")/../stillup.mjs" "$@"
=====FILE sample/stillup.mjs 9934b2d03d9556f9=====
#!/usr/bin/env node
// Stillup, the example product of this kit: a small link checker that really works. It is not a real company; it exists so
// that the whole kit can be tried, and copied from, before your own film.
//   stillup new FOLDER     writes an example site with a few dead links into FOLDER
//   stillup check FOLDER   opens every page, follows every link, lists the dead ones
//   stillup web FOLDER     shows the same list as a page at http://localhost:4173 and can repair links
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, join, normalize, relative } from 'node:path';

const [cmd, folder = 'site'] = process.argv.slice(2), sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const PAGES = { 'index.html': 'Home', 'about.html': 'About the bakery', 'guides/index.html': 'All guides', 'guides/sourdough.html': 'Sourdough at home', 'guides/rye.html': 'Dark rye bread', 'guides/baguette.html': 'The baguette', 'guides/focaccia.html': 'Focaccia', 'guides/brioche.html': 'Brioche', 'guides/scoring.html': 'Scoring a loaf', 'guides/steam.html': 'Steam in a home oven', 'recipes/index.html': 'All recipes', 'recipes/sourdough-starter.html': 'A sourdough starter', 'recipes/country-loaf.html': 'Country loaf', 'recipes/pizza-dough.html': 'Pizza dough', 'recipes/burger-buns.html': 'Burger buns', 'tools/dutch-oven.html': 'Which Dutch oven', 'tools/scales.html': 'Kitchen scales', 'tools/bannetons.html': 'Bannetons' };
const DEAD = { 'guides/sourdough.html': ['/recipes/starter.html', 'our starter recipe'], 'guides/steam.html': ['/tools/dutch-ovens.html', 'a good Dutch oven'], 'about.html': ['/shop/pretzels.html', 'our pretzels'] };
const make = (dir) => { const names = Object.keys(PAGES); names.forEach((p, i) => { const links = [1, 4, 7, 9, 12].map((k) => names[(i + k) % names.length]), dead = DEAD[p], f = join(dir, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, `<!doctype html>\n<title>${PAGES[p]}</title>\n<h1>${PAGES[p]}</h1>\n${links.map((l) => `<p>Read next: <a href="/${l}">${PAGES[l]}</a></p>`).join('\n')}\n${dead ? `<p>Start with <a href="${dead[0]}">${dead[1]}</a>.</p>\n` : ''}`); }); };

const walk = (dir) => readdirSync(dir).sort().flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
const near = (a, b) => { const g = (s) => new Set(Array.from({ length: s.length - 1 }, (_, i) => s.slice(i, i + 2))), x = g(a), y = g(b); let n = 0; for (const k of x) if (y.has(k)) n++; return (2 * n) / (x.size + y.size); };
const check = async (dir, tell = () => {}, pause = 0) => {
  const files = walk(dir), all = files.map((f) => '/' + relative(dir, f).replaceAll('\\', '/')), rows = [];
  for (const [i, f] of files.entries()) { const lines = readFileSync(f, 'utf8').split('\n'), mine = []; lines.forEach((l, n) => { for (const m of l.matchAll(/<a href="(\/[^"#]*)[^"]*">([^<]*)</g)) { const ok = existsSync(join(dir, normalize(m[1]))), best = ok ? null : all.map((p) => [near(p, m[1]), p]).sort((a, b) => b[0] - a[0])[0]; mine.push({ page: all[i], line: n + 1, to: m[1], text: m[2], ok, better: best && best[0] > 0.6 ? best[1] : null }); } }); rows.push(...mine); tell(all[i], mine); if (pause) await sleep(pause); }
  return rows;
};
const c = (n, s) => `\x1b[${n}m${s}\x1b[0m`;

if (cmd === 'new') { make(folder); console.log(`  ${Object.keys(PAGES).length} pages written to ${folder}/`); }
else if (cmd === 'check') {
  if (!existsSync(folder)) { console.log(`  There is no folder ${folder}`); process.exit(1); }
  console.log(`\n  ${c('1', 'stillup')} ${c('90', `is reading ${folder}/`)}\n`); const t = Date.now();
  const rows = await check(folder, (p, l) => { const d = l.filter((x) => !x.ok).length; console.log(`  ${d ? c('31', '×') : c('32', '✓')} ${p.slice(1).padEnd(38)} ${c('90', `${l.length} links`)}${d ? `   ${c('31', `${d} dead`)}` : ''}`); }, 70), dead = rows.filter((x) => !x.ok); // one page at a time, so that a small server is not flooded
  console.log(`\n  ${c('1', `${dead.length} dead links`)} ${c('90', `in ${rows.length} links on ${new Set(rows.map((x) => x.page)).size} pages, ${((Date.now() - t) / 1000).toFixed(1)} s`)}\n`);
  for (const d of dead) console.log(`  ${d.page.slice(1)}:${d.line}\n    ${c('31', d.to)}${d.better ? `  ${c('90', 'moved to')} ${c('32', d.better)}` : `  ${c('90', 'nothing like it was found')}`}`); console.log('');
} else if (cmd === 'web') {
  if (!existsSync(folder) || process.argv.includes('--fresh')) make(folder); let rows = await check(folder); const fixed = new Set();
  const html = () => `<!doctype html><meta charset="utf-8"><title>Stillup</title><style>*{box-sizing:border-box;margin:0}body{font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;color:#1c1c1a;background:#fbfaf8}header{display:flex;align-items:center;gap:12px;padding:20px 36px;border-bottom:1px solid #e9e6df}header i{width:14px;height:24px;border-radius:3px;background:#2f9e6e}header b{font-size:19px;letter-spacing:-.02em}header span{margin-left:auto;color:#77736a}main{padding:30px 36px;width:100%}h1{font-size:30px;letter-spacing:-.025em;font-weight:600;margin-bottom:4px}p.s{color:#77736a;margin-bottom:22px}table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #e9e6df;border-radius:12px;overflow:hidden}td,th{padding:13px 18px;text-align:left;border-bottom:1px solid #f0ede6}th{font-weight:500;color:#77736a;font-size:14px}tr.row{cursor:pointer}tr.row:hover td{background:#f6f3ec}code{font:15px ui-monospace,Menlo,monospace}.d{display:inline-block;width:9px;height:9px;border-radius:9px;margin-right:10px;background:#d8553a}.ok .d{background:#2f9e6e}aside{position:fixed;inset:0 0 0 auto;width:46%;background:#fff;border-left:1px solid #e9e6df;padding:32px 34px;display:none}aside.on{display:block}aside h2{font-size:23px;letter-spacing:-.02em;font-weight:600;margin-bottom:18px}aside dt{color:#77736a;font-size:14px;margin-top:16px}aside dd{margin-top:2px;overflow-wrap:anywhere}button{margin-top:28px;font:600 16px system-ui,sans-serif;color:#fff;background:#1c1c1a;border:0;border-radius:10px;padding:13px 20px;cursor:pointer}button:hover{background:#3a3a36}.done{margin-top:28px;color:#1f7f56;font-weight:600}</style>
<header><i></i><b>Stillup</b><span>${rows.length} links checked</span></header><main><h1>${rows.filter((r) => !r.ok).length} dead links</h1><p class="s">Everything else on the site still opens.</p><table><tr><th>Link text</th><th>Points to</th><th>On page</th></tr>${rows.map((r, i) => ({ r, i })).filter(({ r, i }) => !r.ok || fixed.has(i)).map(({ r, i }) => `<tr id="r${i}" class="row ${r.ok ? 'ok' : ''}" onclick="show(${i})"><td><span class="d"></span>${r.text}</td><td><code>${r.to}</code></td><td>${r.page.slice(1)}</td></tr>`).join('')}</table></main><aside></aside>
<script>const rows=${JSON.stringify(rows)};const a=document.querySelector('aside');function show(i){const r=rows[i];a.className='on';a.innerHTML='<h2>'+r.text+'</h2><dl><dt>Points to</dt><dd><code>'+r.to+'</code></dd><dt>Found on</dt><dd>'+r.page.slice(1)+', line '+r.line+'</dd>'+(r.better?'<dt>Moved to</dt><dd><code>'+r.better+'</code></dd>':'')+'</dl>'+(r.ok?'<p class="done">Repaired</p>':r.better?'<button onclick="fix('+i+')">Use the new address</button>':'')}async function fix(i){const r=await(await fetch('/fix?i='+i,{method:'POST'})).json();rows[i]=r;show(i);const q=document.getElementById('r'+i),n=rows.filter(x=>!x.ok).length;q.className='row ok';q.querySelector('code').textContent=r.to;document.querySelector('h1').textContent=n+' dead link'+(n===1?'':'s')}</script>`;
  createServer((q, s) => { const u = new URL(q.url, 'http://x'); if (u.pathname === '/fix' && q.method === 'POST') { const i = +u.searchParams.get('i'), r = rows[i], f = join(folder, r.page); writeFileSync(f, readFileSync(f, 'utf8').replace(`href="${r.to}"`, `href="${r.better}"`)); rows[i] = { ...r, to: r.better, ok: true, better: null }; fixed.add(i); s.setHeader('content-type', 'application/json'); s.end(JSON.stringify(rows[i])); } else { s.setHeader('content-type', 'text/html; charset=utf-8'); s.end(html()); } }).listen(4173, () => console.log(`\n  Stillup is open at ${c('4', 'http://localhost:4173')}\n`));
} else console.log('  stillup check FOLDER | stillup web FOLDER | stillup new FOLDER');
=====FILE shots.example.json b7251282b84b3dc2=====
{
  "base": "http://localhost:4173",
  "start": "node sample/stillup.mjs web sample/demo/site --fresh",
  "width": 900,
  "screens": {
    "list": { "open": "/", "wait": "dead links" },
    "detail": { "open": "/", "wait": "dead links", "steps": [{ "click": "our starter recipe" }] },
    "fix": { "open": "/", "wait": "dead links", "before": [{ "click": "a good Dutch oven" }], "steps": [{ "click": "Use the new address", "wait": "Repaired" }] }
  }
}
=====FILE src/Canvas3D.tsx b950a6087a775e75=====
import React, { useLayoutEffect, useRef, useState } from 'react';
import { continueRender, delayRender } from 'remotion';
import { Renderer3D, type Scene3D, type Shot } from './render3d';

/** Draws one instant of a 3D scene. `load` prepares fonts and pictures and builds the scene once. `steps`: instants the
 *  motion blur is made of. */
export const Canvas3D: React.FC<{ t: number; shot: (t: number) => Shot; load: () => Promise<Scene3D>; passes?: number; shutter?: number; steps?: number }> = ({ t, shot, load, passes = 64, shutter = 0.5 / 60, steps = 8 }) => {
  const ref = useRef<HTMLCanvasElement>(null), rend = useRef<Renderer3D | null>(null);
  const [world, setWorld] = useState<Scene3D | null>(null);
  const [handle] = useState(() => delayRender('3D scene', { timeoutInMilliseconds: 90000 }));
  useLayoutEffect(() => { let on = true; load().then((w) => { if (on) setWorld(w); }); return () => { on = false; rend.current?.r.dispose(); rend.current = null; }; /* once */ }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    if (!world || !ref.current) return;
    if (!rend.current) rend.current = new Renderer3D(ref.current, world);
    const d = window.devicePixelRatio || 1;
    rend.current.draw(t, shot, passes, shutter, steps, Math.round(1920 * d), Math.round(1080 * d));
    continueRender(handle);
  });
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: 1920, height: 1080 }} />;
};
=====FILE src/Film.tsx a16f8d55f77c7e5a=====
// The film: up to three scenes on one clock, one block of colour all the way through, one mixed soundtrack.
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/literata/opsz.css';
import '@fontsource-variable/outfit';
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion';
import { fly, hookShot, walk } from './camera';
import { Canvas3D } from './Canvas3D';
import { span } from './ease';
import { loadHook } from './hook';
import { loadNight } from './night';
import { font, FPS, plan } from './plan';
import { loadRoom } from './room';
import { Say } from './type';

const { hook, terminal, room, t2, t3, blocks } = plan, F = (s: number) => Math.round(s * FPS);
const shot1 = hook && hookShot(hook), shot2 = terminal && fly(terminal), shot3 = walk(room.camera);
const Words: React.FC<{ act: string }> = ({ act }) => <>{blocks.filter((b) => b.act === act).map((b, i) => <Say key={i} {...b} />)}</>;

/** `passes`: how many times each frame is drawn and averaged (shadows, focus, motion blur). Fewer for a quick look.
 *  `sound`: off while the picture is rendered on its own. `words`: off to look at what stands behind them. */
export const Film: React.FC<{ passes?: number; sound?: boolean; words?: boolean }> = ({ passes = 64, sound = true, words = true }) => {
  const f = useCurrentFrame(), t = f / FPS, [ready, setReady] = useState(false), [hold] = useState(() => delayRender('the font'));
  useEffect(() => { document.fonts.load(font(100)).then(() => setReady(true)); }, []);
  useEffect(() => { if (ready) continueRender(hold); }, [ready, hold]);
  if (!ready) return null; // words are measured and drawn as soon as they appear
  const act = hook && f < F(t2) ? 'hook' : terminal && f < F(t3) ? 'terminal' : 'room', push = Math.exp(Math.log(room.push.by) * (span(t, room.push.at, room.push.len, 'push') - 1));
  return (
    <AbsoluteFill>
      {act === 'hook' && hook && shot1 && <Canvas3D key="1" t={t} shot={shot1} load={loadHook(hook)} passes={passes} />}
      {act === 'terminal' && terminal && shot2 && <Canvas3D key="2" t={t} shot={shot2} load={loadNight(terminal, t2 - 0.2, t3 + 0.2)} passes={passes} steps={passes} />}
      {act === 'room' && <Canvas3D key="3" t={t} shot={shot3} load={loadRoom(room)} passes={passes} steps={16} />}
      {words && <Words act={act} />}
      {words && act === 'room' && <AbsoluteFill style={{ transform: `scale(${push})` }}><Words act="end" /></AbsoluteFill>}
      {sound && <Audio src={staticFile('audio/mix.wav')} />}
    </AbsoluteFill>
  );
};
=====FILE src/camera.ts f6d2b265861bb186=====
// The cameras of the three scenes. Every number of a shot runs along its own smooth curve or adds up from moves that may
// overlap, so the speed never jumps and the camera never quite stands still.
import { chain } from './chain';
import { curve, E, span } from './ease';
import type { Body, Hook, Pose, Room, Spot, Terminal, Track, V3, Walk } from './plan';
import type { Shot } from './render3d';

// ---- the hook: one unbroken take through keys -------------------------------------------------------------------------
type Key = { t: number; eye: V3; look: V3; fov: number; sharp: V3; lens: number; /** sun: compass angle and height, degrees */ az: number; el: number; soft: number; area: V3 };
const rig = (keys: Key[]): ((t: number) => Shot) => {
  const c = (f: (k: Key) => number) => curve(keys.map((k) => [k.t, f(k)] as const));
  const v = (f: (k: Key) => V3) => { const a = [0, 1, 2].map((i) => c((k) => f(k)[i])); return (t: number): V3 => [a[0](t), a[1](t), a[2](t)]; };
  const eye = v((k) => k.eye), look = v((k) => k.look), sharp = v((k) => k.sharp), area = v((k) => k.area), fov = c((k) => k.fov), lens = c((k) => k.lens), az = c((k) => k.az), el = c((k) => k.el), soft = c((k) => k.soft);
  return (t) => { const a = (az(t) * Math.PI) / 180, e = (el(t) * Math.PI) / 180; return { eye: eye(t), look: look(t), sharp: sharp(t), area: area(t), fov: fov(t), lens: lens(t), soft: soft(t), sun: [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)] }; };
};
/** Close on the famous page, up and back as the others rise, light sweeps by, back for the strike, along the fall, and
 *  into the slab that stands. */
export const hookShot = (c: Hook) => {
  const { hero, keeper, WAVE, scale: q } = chain(c.copies), hx = hero.x, hz = hero.z, page = (y: number, x = 0): V3 => [hx + x, y, hz + 0.03];
  const n: V3 = [Math.sin(keeper.yaw), 0, Math.cos(keeper.yaw)], side: V3 = [n[2], 0, -n[0]];
  const at = (f: number, s: number, y: number): V3 => [n[0] * f + side[0] * s, y, n[2] * f + side[2] * s]; // in front of the slab
  const z = (x: number, y: number, w: number): V3 => [x * q, y * q, w * q]; // the whole figure, whatever its size
  const land = c.tip + WAVE, s = Math.max(0.5, WAVE / 4.45), back = (c.strike ?? c.tip - 1.225) - 0.35, sweep = c.years !== null, leave = c.years ?? back - 1.725, a = sweep ? 0 : 360;
  const K = (t: number, eye: V3, look: V3, fov: number, sharp: V3, lens: number, az: number, el: number, area: V3, soft = 0.1): Key => ({ t, eye, look, fov, sharp, lens, az, el, soft, area });
  const near: V3 = [hx - 1, hz - 2, 6], all: V3 = [0.6 * q, 1.2 * q, 12.5 * Math.max(0.6, q)], mid: V3 = [0, 0, 6];
  return rig([
    K(0, [hx - 0.1, 0.74, hz + 1.62], [hx - 0.36, 0.67, hz], 30, page(0.75), 0.03, 40, 34, near),
    K(c.rise - 0.3, [hx - 0.62, 0.8, hz + 2.72], [hx - 0.7, 0.55, hz], 30, page(0.6), 0.03, 34, 35, near),
    K(c.rise + 1.0, [hx - 1.5, 3.4, hz + 6.6], [hx - 2.75, 0.8, hz - 3], 32, page(0.6), 0.03, 32, 36, [2 * q, 2 * q, 11]),
    K(c.rise + 2.6, z(4.6, 10.8, 20.0), z(0.9, 1.5, 1.2), 34, z(1, 0, 3), 0.05, 30, 37, all),
    K(leave, z(4.0, 11.8, 20.8), z(0.85, 1.6, 1.0), 34, z(1, 0, 3), 0.05, 28, 38, all),
    K(leave + 0.85, z(5.2, 7.0, 17.0), z(3.4, 0.6, 3.6), 33, z(3, 0, 4), 0.05, sweep ? -150 : 34, 34, all),
    K(back, [hx - 0.12, 0.86, hz + 1.62], [hx - 0.02, 0.7, hz], 31, page(0.72), 0.03, a - 318, 34, near),
    K(c.tip, [hx - 0.06, 0.88, hz + 1.42], [hx - 0.01, 0.69, hz], 31, page(0.72), 0.03, a - 322, 35, near),
    K(c.tip + 0.75 * s, [hx - 0.05, 1.75, hz + 1.5], [hx - 0.3, 0.1, hz - 3.2], 36, [hx, 0.3, hz - 1.6], 0.03, a - 324, 36, [4 * q, 2 * q, 10]),
    K(c.tip + 1.6 * s, z(5.6, 7.4, 9.8), z(0.9, 0, -1.6), 40, z(1, 0, 0), 0.04, a - 326, 38, all),
    K(c.tip + 2.6 * s, z(1.8, 9.6, 7.6), z(0.1, 0, -0.2), 40, [0, 0, 0], 0.04, a - 328, 40, all),
    K(land - 0.75 * s, at(3.6, 0.5, 2.5), [0.05, 0.4, 0], 36, at(0, 0, 0.6), 0.03, a - 330, 40, mid),
    K(land + 0.5, at(3.05, -0.72, 0.86), at(0, -0.62, 0.53), 32, at(0.06, 0, 0.6), 0.03, a - 332, 38, mid),
    K(c.dive, at(2.85, -0.66, 0.8), at(0, -0.6, 0.55), 32, at(0.06, 0, 0.6), 0.03, a - 333, 38, mid),
    K(c.end - 0.12, at(0.5, 0, 0.62), at(0, 0, 0.62), 32, at(0.06, 0, 0.6), 0.0, a - 334, 38, mid),
    K(c.end + 0.1, at(0.42, 0, 0.62), at(0, 0, 0.62), 32, at(0.06, 0, 0.6), 0.0, a - 334, 38, mid),
  ]);
};

// ---- the terminal: it lies on a dark floor like printed type, seen from above -------------------------------------------
// One cell is 0.1 wide. Columns run along +x, rows along +z, the camera looks down from +y.
export const CELL = { w: 19.2, h: 43, fs: 32 }, CW = 0.1, CH = (CW * CELL.h) / CELL.w, TALL = 0.05; // TALL: the slab's thickness
const FOV = 26, WIDE = Math.tan((FOV * Math.PI) / 360) * (16 / 9) * 2; // width in view per unit of distance
/** The row a track is on at second t. */
export const rowAt = (k: Track, t: number) => { let r = k[0][1]; for (const [s, y] of k) { if (s > t + 1e-6) break; r = y; } return r; };
/** Moves add up, so one may start before the last has settled. Width moves by ratio, and between moves the camera keeps
 *  closing in by `push` a second. Locks slide the picture along with text that scrolls. */
export const fly = (T: Terminal) => {
  const K = ['x', 'y', 'w', 'tilt', 'turn'] as const, from = T.view, last = { ...from }; let t0 = T.moves[0].at;
  const steps = T.moves.map((m) => { const d = {} as typeof from; for (const k of K) { const v = m.to[k] ?? last[k]; d[k] = k === 'w' ? Math.log(v / last.w) + T.push * (m.at - t0) : v - last[k]; last[k] = v; } t0 = m.at; return { ...m, d }; });
  const lock = (t: number) => { const l = T.locks.find((q) => t >= q.from - 0.5 / 60 && t < q.to - 0.5 / 60); return l ? rowAt(l.y, t) - l.y[0][1] : 0; };
  return (t: number): Shot => {
    const v = { ...from, y: from.y + lock(t), w: Math.log(from.w) - T.push * (t - T.moves[0].at) };
    for (const s of steps) {
      const p = E[s.ease ?? 'swoop'](Math.min(1, Math.max(0, (t - s.at) / s.len))); if (!p) continue;
      // on a long zoom the pan follows the picture's size, so the target stays in the frame all the way
      const L = s.d.w, big = Math.abs(L) > 2, q = !big ? p : L < 0 ? 1 - ((Math.exp(L * p) - Math.exp(L)) / (1 - Math.exp(L))) * (1 - p) : ((Math.exp(L * p) - 1) / (Math.exp(L) - 1)) * p;
      for (const k of K) v[k] += s.d[k] * (k === 'x' || k === 'y' ? q : p);
    }
    const w = Math.exp(v.w) * CW, d = w / WIDE, a = (Math.max(0.5, v.tilt) * Math.PI) / 180, r = (v.turn * Math.PI) / 180, X = v.x * CW, Z = v.y * CH;
    return { eye: [X + d * Math.sin(a) * Math.sin(r), TALL + d * Math.cos(a), Z + d * Math.sin(a) * Math.cos(r)], look: [X, TALL, Z], fov: FOV, sharp: [X, TALL, Z], lens: 0, sun: [-0.55, 1, -0.5], soft: 0.12, area: [X, Z, Math.max(0.6, Math.min(9, w * 0.8))] };
  };
};

// ---- the room: the camera circles a point, so whatever it looks at stays in the frame through every move -----------------
/** Moves add up here too. Distance moves by ratio; on a long pull back the pan follows the size of the picture. */
export const walk = ({ from, steps }: Room['camera']) => {
  const K = Object.keys(from) as (keyof Pose)[], last = { ...from } as Required<Pose>;
  const add = steps.map((s) => { const d = {} as Required<Pose>; for (const k of K) { const v = s.to[k] ?? last[k]; d[k] = k === 'dist' ? Math.log(v / last[k]) : v - last[k]; last[k] = v; } return { ...s, d }; });
  return (t: number): Shot => {
    const v = { ...from, dist: Math.log(from.dist) } as Required<Pose>; for (const s of add) { const p = span(t, s.at, s.len, s.ease ?? 'swoop'), L = s.d.dist, q = L > 2 ? ((Math.exp(L * p) - 1) / (Math.exp(L) - 1)) * p : p; if (p) for (const k of K) v[k] += s.d[k] * (k === 'x' || k === 'y' || k === 'z' ? q : p); }
    const h = (v.head * Math.PI) / 180, q = (v.down * Math.PI) / 180, D = Math.exp(v.dist), look: V3 = [v.x, v.y, v.z];
    const s = h + (from.sun === undefined ? 0.5 : (v.sun * Math.PI) / 180), e = ((from.high === undefined ? 36 : v.high) * Math.PI) / 180; // the sun stands behind the camera's right shoulder
    return { eye: [v.x + Math.sin(h) * Math.cos(q) * D, v.y + Math.sin(q) * D, v.z + Math.cos(h) * Math.cos(q) * D], look, fov: v.fov, sharp: look, lens: v.lens, sun: [Math.sin(s) * Math.cos(e), Math.sin(e), Math.cos(s) * Math.cos(e)], soft: 0.12, area: [v.x + Math.sin(h) * 1.2, v.z + Math.cos(h) * 1.2, v.area] };
  };
};
/** Looking at something that stands at `p` facing `yaw`: `turn` degrees off its front, aiming `x` along it and `y` up. */
export const facing = (p: { x: number; z: number; yaw: number }, dist: number, turn: number, x: number, y: number, down = 1): Partial<Pose> => ({ x: p.x + Math.cos(p.yaw) * x, y, z: p.z - Math.sin(p.yaw) * x, dist, head: (p.yaw * 180) / Math.PI + turn, down });
/** A place `x` to the right and `z` in front of a spot. */
export const local = (p: Spot, x: number, z = 0) => ({ x: p.x + Math.cos(p.yaw) * x + Math.sin(p.yaw) * z, z: p.z - Math.sin(p.yaw) * x + Math.cos(p.yaw) * z });
/** The way of the block: its moves add up like those of the camera. */
export const way = ({ from, moves }: { from: Body; moves: Walk[] }) => {
  const K = Object.keys(from) as (keyof Body)[], last = { ...from }, add = moves.map((m) => { const d = {} as Body; for (const k of K) { const v = m.to[k] ?? last[k]; d[k] = v - last[k]; last[k] = v; } return { ...m, d }; });
  return (t: number): Body => { const v = { ...from }; for (const m of add) { const p = span(t, m.at, m.len, m.ease ?? 'swoop'); if (p) for (const k of K) v[k] += m.d[k] * p; } return v; };
};
=====FILE src/cast.ts 8998581ced904b5a=====
// Reading a recorded terminal session: every state its screen went through, cell by cell, with real times.
type Run = [number, number, string]; // column, style, text
export type Cast = {
  cols: number; rows: number; /** text colour, ground, bold, dim, italic, underlined */ styles: [string | null, string | null, number, number, number, number][];
  /** every different row that ever appeared */ pool: Run[][]; /** at second t the screen shows rows r (indexes into pool), cursor at c */ frames: { t: number; r: number[]; c?: [number, number] }[];
  marks: [number, string][]; inputs: [number, string][];
};
export const CURSOR = '#edece7';

export const frameAt = (c: Cast, t: number) => { let lo = 0, hi = c.frames.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (c.frames[m].t <= t) lo = m; else hi = m - 1; } return c.frames[lo]; };
/** A row as plain text. */
export const rowText = (c: Cast, r: number) => { const a = new Array<string>(c.cols).fill(' '); for (const [x, , s] of c.pool[r]) [...s].forEach((ch, i) => { a[x + i] = ch; }); return a.join(''); };
/** The row that holds `text` at an instant, or -1. */
export const rowWith = (c: Cast, t: number, text: string) => frameAt(c, t).r.findIndex((r) => rowText(c, r).includes(text));
/** The cell the cursor is in: many apps draw their own (one light cell); else it is the terminal's. */
export const cursorAt = (c: Cast, t: number): readonly [number, number] => {
  const f = frameAt(c, t);
  for (let y = 0; y < c.rows; y++) for (const [x, s, w] of c.pool[f.r[y]]) if (c.styles[s][1] === CURSOR && [...w].length === 1) return [x, y];
  return f.c ?? [0, 0];
};
=====FILE src/chain.ts 3313a6a87f4e9a90=====
// The domino chain as pure maths, for any number of pages: where each one stands, when it rises, when it is struck and
// how far it falls. The path starts straight, then spirals in; the last page leans on the slab in the middle.
import { curve } from './ease';

export const SLAB = { h: 1, w: 0.72, d: 0.05 }; // a page
export const KEEP = { h: 1.12, w: 0.56, d: 0.12 }; // the slab that does not fall
const GAP = 0.36; // distance between neighbours along the path
const R_IN = 2.2; // the clearing in the middle
const RHO = 1.0; // the last curl, tight enough to end at the centre
const FINAL = 0.3; // heading of the last pages, radians away from straight at the camera (+z)
const STEP = 0.004;

type P = { x: number; z: number; hx: number; hz: number };
export type Stand = { x: number; z: number; yaw: number };
/** Fine points along the path from the outer ring to the centre, for a ring spacing and a number of turns. */
const trace = (pitch: number, turns: number, R = R_IN, DS = STEP) => {
  const b = pitch / (2 * Math.PI), rOut = R + pitch * turns, pts: P[] = [];
  for (let u = 0; u < turns * 2 * Math.PI; ) {
    const r = rOut - b * u, dx = -b * Math.cos(u) - r * Math.sin(u), dz = b * Math.sin(u) - r * Math.cos(u), l = Math.hypot(dx, dz);
    pts.push({ x: r * Math.cos(u), z: -r * Math.sin(u), hx: dx / l, hz: dz / l }); u += DS / l;
  }
  // tighten the curve until the heading points at the centre, then go straight there
  let { x, z, hx, hz } = pts[pts.length - 1], was = 0;
  for (let i = 0; i < 4000; i++) {
    const c = hx * -z - hz * -x, facing = hx * -x + hz * -z;
    if (facing > 0 && (Math.abs(c) < DS || c * was < 0)) break; was = c;
    const a = -DS / RHO, nx = hx * Math.cos(a) - hz * Math.sin(a), nz = hx * Math.sin(a) + hz * Math.cos(a);
    hx = nx; hz = nz; x += hx * DS; z += hz * DS; pts.push({ x, z, hx, hz });
  }
  for (let d = Math.hypot(x, z); d > DS; d -= DS) { x += hx * DS; z += hz * DS; pts.push({ x, z, hx, hz }); }
  return { pts, len: pts.length * DS, end: Math.atan2(hx, hz) };
};
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

const build = (N: number) => {
  // The spiral has to end facing the camera, so only turns of m and a fixed fraction fit. Pick the figure whose rings stand about 0.95
  // apart with 22 pages in the straight start; when none does, the clearing gets wider or the start longer.
  let RUN = 22, turns = 0.15, R = 2.2 + N / 60, best = 1e9, pitch = 1;
  const size = (p: number, m: number, r: number) => trace(p, m + (r < 2.5 ? 0.155 : r < 3.5 ? 0.22 : 0.24), r, 0.05).len / GAP; // pages on the curve
  for (let m = 1; m < 9; m++) for (const r of [R_IN, 3, 3.8]) {
    let lo = 0.5, hi = 2; for (let i = 0; i < 9; i++) { const p = (lo + hi) / 2; if (size(p, m, r) < N - 22) lo = p; else hi = p; }
    const run = lo < 0.82 ? Math.round(N - size(0.9, m, r)) : lo > 1.7 ? Math.round(N - size(1.7, m, r)) : 22;
    const cost = (run === 22 ? Math.abs(lo - 0.92) : 0.5 + (run < 22 ? (22 - run) * 0.08 : (run - 22) * 0.06)) + (r - R_IN) * 0.3;
    if (run >= 9 && cost < best) { best = cost; RUN = run; turns = m; R = r; }
  }
  const spiral = best < 2, want = (N - RUN) * GAP; // else few pages: a line that hooks round the slab
  const solve = () => { let lo = 0.4, hi = 1.9; for (let i = 0; i < 28; i++) { pitch = (lo + hi) / 2; if (trace(pitch, turns, R).len < want) lo = pitch; else hi = pitch; } };
  for (let k = 0; k < 6; k++) { if (spiral) solve(); turns = Math.max(0.05, turns + wrap(FINAL - trace(pitch, turns, R).end) / (2 * Math.PI)); }
  if (spiral) solve();
  const path = trace(pitch, turns, R), f = path.pts[0]; if (!spiral) RUN = Math.max(0, N - Math.floor(path.len / GAP));
  const spare = path.len - (N - RUN) * GAP, off = spiral && Math.abs(spare) < 0.05 ? 0 : spare; // measured back from the slab, so the last page always reaches it
  const stands: Stand[] = Array.from({ length: N }, (_, i) => {
    const s = (i - RUN) * GAP + off; // measured from where the curve starts; before it, straight on
    if (s < 0) return { x: f.x + f.hx * s, z: f.z + f.hz * s, yaw: Math.atan2(f.hx, f.hz) };
    const p = path.pts[Math.min(path.pts.length - 1, Math.round(s / STEP))]; return { x: p.x, z: p.z, yaw: Math.atan2(p.hx, p.hz) };
  });
  // resting angles, solved from the slab backwards: each page leans on the next one
  const REACH = (GAP - SLAB.d) / SLAB.h, flat = Math.acos(SLAB.d / GAP) - 0.02, rest = new Array<number>(N);
  let next = Math.asin((GAP - SLAB.d / 2 - KEEP.d / 2) / SLAB.h); rest[N - 1] = next;
  for (let i = N - 2; i >= 0; i--) { rest[i] = Math.min(flat, next + Math.asin(REACH * Math.cos(next))); next = rest[i]; }

  // seconds after the tip at which page i is struck: a slow start, a rush through the spiral, then knocks one can count
  const e = N - 1, a = Math.min(5, e * 0.15), b = Math.min(40, e * 0.4), z = e - Math.min(10, e * 0.12), z1 = z - Math.min(15, e * 0.14), y = b + (z1 - b) * (380 / 476);
  const T = [0.55 * (a / 5), 0.7 * ((b - a) / 35), 1.2 * Math.sqrt((y - b) / 380), 0.55 * Math.sqrt((z1 - y) / 96), 0.6 * ((z - z1) / 15), 0.85 * ((e - z) / 10)];
  let at = 0; const keys: [number, number][] = [[0, 0], ...[a, b, y, z1, z, e].map((v, i): [number, number] => [(at += Math.max(0.12, T[i])), v])], WAVE = at, front = curve(keys);
  const hitAt: number[] = []; { let t = 0; for (let i = 0; i < N; i++) { while (front(t) < i && t < WAVE) t += 0.0005; hitAt.push(t); } }
  /** Fall of one page, 0..1, `s` seconds after it is struck: it accelerates, then settles onto the next. No rebound. */
  const fall = (s: number, i: number) => {
    if (s <= 0) return 0;
    const gap = i < N - 1 ? hitAt[i + 1] - hitAt[i] : 0.1, u = Math.min(1, s / (Math.max(0.3, gap * 3.2) * (i > N - 8 ? 1.15 : 1)));
    return 1 - Math.pow(1 - Math.pow(u, 1.75), 2.1);
  };
  /** Every page's lean, `s` seconds after the tip. Solved from the far end: a page cannot pass through the one ahead. */
  const angles = (s: number): Float64Array => {
    const o = new Float64Array(N); if (s <= 0) return o; let n = 0;
    for (let i = N - 1; i >= 0; i--) { const free = rest[i] * fall(s - hitAt[i], i); o[i] = i === N - 1 ? free : Math.min(free, n + Math.asin(REACH * Math.cos(n))); n = o[i]; }
    return o;
  };
  /** Seconds after the count starts at which page i rises from the floor. */
  const riseAt = (i: number) => 2.3 * Math.pow(i / (N - 1), 1 / 2.7);
  const hero = stands[0], keeper: Stand = { x: 0, z: 0, yaw: path.end };
  return { N, stands, hero, keeper, hitAt, WAVE, angles, riseAt, /** size of the figure next to the one with 542 pages */ scale: Math.hypot(hero.x, hero.z) / 10.88372, RUN, pitch, turns };
};
export type Chain = ReturnType<typeof build>;
const made = new Map<number, Chain>();
export const chain = (N: number) => { let c = made.get(N); if (!c) made.set(N, (c = build(N))); return c; };
=====FILE src/colour.ts 80db3a70259a08e7=====
// How well two colours can be told apart, and the nearest one that can be read.
const part = (c: string, i: number) => parseInt(c.slice(i, i + 2), 16);
export const lum = (c: string) => { const v = [1, 3, 5].map((i) => { const x = part(c, i) / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
/** 1 (the same) to 21 (black on white). */
export const contrast = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
export const mix = (a: string, b: string, p: number) => '#' + [1, 3, 5].map((i) => Math.round(part(a, i) * (1 - p) + part(b, i) * p).toString(16).padStart(2, '0')).join('');
/** The nearest tone of `fg` whose contrast on `bg` is at least `min`. */
export const readable = (fg: string, bg: string, min = 5) => { const to = lum(bg) < 0.2 ? '#ffffff' : '#000000'; for (let p = 0; p < 1; p += 0.02) { const c = mix(fg, to, p); if (contrast(c, bg) >= min) return c; } return to; };
=====FILE src/ease.ts 2108bb19574d7aac=====
// Every curve in the film. Nothing overshoots and nothing bounces: things arrive fast and settle, or leave slowly and go.
import { Easing } from 'remotion';

const b = Easing.bezier;
export const E = {
  arrive: b(0.16, 1, 0.3, 1), leave: b(0.7, 0, 0.84, 0), smooth: b(0.45, 0, 0.35, 1), swoop: b(0.6, 0, 0.1, 1), hand: b(0.5, 0, 0.2, 1), glide: b(0.5, 0, 0.15, 1),
  dive: b(0.72, 0, 0.9, 0.32), emerge: b(0.1, 0.7, 0.12, 1), open: b(0.3, 0.3, 0.12, 1), crane: b(0.55, 0, 0.18, 1), ink: b(0.45, 0, 0.25, 1), push: b(0.33, 0.33, 0.6, 1), even: Easing.linear, fall: b(0.55, 0, 0.9, 0.6),
};
export type Ease = keyof typeof E;
/** 0..1: how far a move that starts at `at` and takes `len` seconds has come at second `t`. */
export const span = (t: number, at: number, len: number, e: Ease = 'smooth') => E[e](Math.min(1, Math.max(0, (t - at) / len)));
/** The same with a plain S-curve. */
export const ramp = (t: number, a: number, z: number) => { const p = Math.min(1, Math.max(0, (t - a) / (z - a))); return p * p * (3 - 2 * p); };

/** A smooth curve through [second, value] keys that never overshoots (Fritsch-Carlson), so speeds join without a corner. */
export const curve = (k: ReadonlyArray<readonly [number, number]>) => {
  const n = k.length;
  const d = k.slice(1).map((p, i) => (p[1] - k[i][1]) / (p[0] - k[i][0]));
  const m = k.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i])));
  return (t: number) => {
    if (t <= k[0][0]) return k[0][1];
    if (t >= k[n - 1][0]) return k[n - 1][1];
    let i = 0;
    while (t > k[i + 1][0]) i++;
    const h = k[i + 1][0] - k[i][0], u = (t - k[i][0]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * k[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * k[i + 1][1] + (u3 - u2) * h * m[i + 1];
  };
};
=====FILE src/faces.ts 29367feecef0a523=====
// The four typefaces a film can have. The typeface changes a film's whole character. `up`, `down`, `cap`: ascent, descent
// and height of the capitals, in em; `track`: added to the spacing of the letters; `stretch` stands in front of the size.
export type Face = { family: string; file: string; axes: Record<string, number>; /** words */ weight: number; /** names */ strong: number; /** notes */ light: number; stretch: string; track: number; up: number; down: number; cap: number };
export const FACES = {
  modern: { family: 'Geist Variable', file: 'geist/files/geist-latin-wght-normal.woff2', axes: {}, weight: 500, strong: 560, light: 440, stretch: '', track: 0, up: 1.005, down: 0.295, cap: 0.71 },
  classic: { family: 'Literata Variable', file: 'literata/files/literata-latin-opsz-normal.woff2', axes: { opsz: 72 }, weight: 460, strong: 500, light: 420, stretch: '', track: 0.006, up: 1.177, down: 0.308, cap: 0.73 },
  friendly: { family: 'Outfit Variable', file: 'outfit/files/outfit-latin-wght-normal.woff2', axes: {}, weight: 500, strong: 540, light: 400, stretch: '', track: 0.014, up: 1, down: 0.26, cap: 0.7 },
  loud: { family: 'Archivo Variable', file: 'archivo/files/archivo-latin-wdth-normal.woff2', axes: { wdth: 125 }, weight: 800, strong: 840, light: 560, stretch: 'expanded ', track: 0.012, up: 0.878, down: 0.21, cap: 0.686 },
} satisfies Record<string, Face>;
export type FaceName = keyof typeof FACES;
/** Where the baseline of a line of words is, in em below the top of the line; the same for every typeface. */
export const BASE = 0.885, lower = (f: Face) => BASE - (1.06 + f.up - f.down) / 2;
=====FILE src/floor.ts 2ef90a8b5b5d26e9=====
// The room's floor plan: screens stand along one arc, pictures along a second one inside it, and the slab where a dot
// could be. When the product's logo is made of two such strokes and a dot, the logo itself is the floor plan, and seen
// from above the room is the mark.
import { parsePath, reduceInstructions } from '@remotion/paths';
import type { Logo } from './plan';

export type Pt = { x: number; z: number };
export type Place = Pt & { yaw: number };
export const S = 0.77; // world units per logo unit; a logo is laid out on a 32 x 32 grid
export const SCREEN = { w: 3.4, h: 2.15, d: 0.05 }, ART = 1.24, KEEP = { w: 0.56, h: 1.12, d: 0.12 };
export const ARCS: [string, string] = ['M6 24C6 13 13 7 22 7', 'M10 26C14 19 19 15 26 14'], SLAB_AT: [number, number] = [24, 10];
export const toWorld = (x: number, y: number): Pt => ({ x: (x - 16) * S, z: (y - 16) * S });
type Piece = { at: (t: number) => readonly [number, number]; n: number };
const pieces = (d: string): Piece[] => {
  let x = 0, y = 0, x0 = 0, y0 = 0; const out: Piece[] = [], line = (a: number, b: number, c: number, e: number) => { if (Math.hypot(c - a, e - b) > 1e-6) out.push({ n: 1, at: (t) => [a + (c - a) * t, b + (e - b) * t] }); };
  for (const i of reduceInstructions(parsePath(d))) {
    if (i.type === 'M') { x = x0 = i.x; y = y0 = i.y; } else if (i.type === 'L') { line(x, y, i.x, i.y); x = i.x; y = i.y; } else if (i.type === 'Z') { line(x, y, x0, y0); x = x0; y = y0; }
    else if (i.type === 'C') { const p = [[x, y], [i.cp1x, i.cp1y], [i.cp2x, i.cp2y], [i.x, i.y]], f = (t: number, k: number) => { const u = 1 - t; return u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]; }; out.push({ n: 600, at: (t) => [f(t, 0), f(t, 1)] }); x = i.x; y = i.y; }
  }
  return out;
};
const known = new Map<string, { steps: { p: Piece; i: number }[]; L: number[] }>();
const measure = (d: string) => {
  let m = known.get(d); if (m) return m; m = { steps: [], L: [0] };
  for (const p of pieces(d)) { let a = p.at(0); for (let i = 1; i <= p.n; i++) { const b = p.at(i / p.n); m.steps.push({ p, i }); m.L.push(m.L[m.L.length - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); a = b; } }
  if (!m.steps.length) throw new Error(`This logo stroke has no length: ${d}`); known.set(d, m); return m;
};
/** Point, direction and the normal to the right of it at a share (0..1) of a path's length. */
export const along = (d: string, share: number) => {
  const { steps, L } = measure(d), n = steps.length, want = Math.min(1, Math.max(0, share)) * L[n]; let k = 1; while (k < n && L[k] < want) k++;
  const { p, i } = steps[k - 1], t = (i - 1 + (want - L[k - 1]) / (L[k] - L[k - 1] || 1)) / p.n, e = 1e-3, q = p.at(t), b = p.at(Math.min(1, t + e)), a = p.at(Math.max(0, t - e)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dir = { x: (b[0] - a[0]) / l, z: (b[1] - a[1]) / l };
  return { ...toWorld(q[0], q[1]), dir, n: { x: -dir.z, z: dir.x }, length: L[n] * S };
};
/** Shares of the main arc where n screens stand, from the slab's end back to the start. */
export const shares = (n: number) => { const wide = n > 2 ? 0.8 : 0.4; // two screens stand closer, or the camera would see nothing on its way from one to the other
  return n === 1 ? [0.5] : Array.from({ length: n }, (_, i) => +(0.5 + wide / 2 - (wide * i) / (n - 1)).toFixed(4));
};
export const floor = (logo: Logo, screens: number, pictures: number) => {
  const put = (d: string, s: number): Place => { const p = along(d, s); return { x: p.x, z: p.z, yaw: Math.atan2(p.n.x, p.n.z) }; }, [main, second] = logo.arcs, len = along(second, 0.5).length;
  return {
    screens: shares(screens).map((s) => put(main, s)),
    pictures: Array.from({ length: pictures }, (_, i) => put(second, 0.5 + ((i - (pictures - 1) / 2) * 1.5) / len)),
    slab: logo.dot ? toWorld(logo.dot[0], logo.dot[1]) : toWorld(...SLAB_AT),
  };
};
/** `n + 1` points along a path in world units, and a unit normal at each, for drawing its stroke. */
export const trail = (d: string, n: number) => Array.from({ length: n + 1 }, (_, i) => along(d, i / n));
=====FILE src/hook.ts b6081ce562d9ad8c=====
// The hook's world: one famous page, hundreds of copies behind it that rise, stand and fall like dominoes, and the one
// slab that does not fall.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { chain, KEEP, SLAB } from './chain';
import { ACCENT, font, GREY, PRINT, type Hook, type Page } from './plan';
import { paperMaterial, slab, stage, texture, type Scene3D } from './render3d';

const T0 = 212, LINE = 66, SIZE = 58; // title: first baseline, line height, size (page units: 720 x 1000)
type G = CanvasRenderingContext2D;

// Printed pages. Body text is greeked (grey rules), the way a layout is sketched: nothing is quoted, nothing is invented.
const body: Record<Page['kind'], (g: G, r: () => number, front: boolean, top: number, seed: number) => void> = {
  article: (g, r, front, top, seed) => {
    const rule = (x: number, y: number, w: number, h: number) => { g.beginPath(); g.roundRect(x, y, w, h, h / 2); g.fill(); };
    const fig = front || r() > 0.45, fy = front ? top + 34 : top + 60 + r() * 260, fh = front ? 210 : 150 + r() * 90, fc = front || r() > 0.5 ? 1 : 0;
    g.fillStyle = front ? '#bab8b0' : '#c9c7bf';
    for (const col of [0, 1]) for (let y = top; y < 930; y += front ? 17 : 21) { if (fig && col === fc && y > fy - 14 && y < fy + fh + 8) continue; if (front) rule(64 + col * 306, y, r() > 0.88 ? 90 + r() * 120 : 266 + r() * 20, 5.5); else g.fillRect(64 + col * 306, y, r() > 0.88 ? 90 + r() * 120 : 268 + r() * 18, 8); }
    if (!fig) return;
    const x0 = 64 + fc * 306; g.strokeStyle = front ? '#8d8b84' : '#a9a79f'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, fy); g.lineTo(x0, fy + fh); g.lineTo(x0 + 284, fy + fh); g.stroke();
    g.strokeStyle = front ? PRINT : '#a9a79f'; g.lineWidth = 3.5; g.lineJoin = 'round'; g.beginPath();
    for (let i = 0; i <= 60; i++) { const u = i / 60, v = front ? (u < 0.42 ? 0.02 : 0.02 + 0.62 * (1 - Math.exp(-(u - 0.42) * 38)) + 0.3 * (u - 0.42)) : Math.pow(u, 0.6 + seed * 0.15); const X = x0 + 6 + u * 270, Y = fy + fh - 8 - v * (fh - 24); if (i) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke();
  },
  mail: (g, r, front, top) => {
    const h = front ? 6.5 : 9, step = front ? 24 : 30; g.fillStyle = front ? '#bab8b0' : '#c9c7bf'; g.fillRect(64, top, 120 + r() * 60, h);
    for (let y = top + step * 1.7; y < 850; ) { const n = 2 + Math.floor(r() * 4); for (let i = 0; i < n && y < 850; i++, y += step) g.fillRect(64, y, i === n - 1 ? 150 + r() * 260 : 556 + r() * 36, h); y += step * 0.9; }
    g.fillRect(64, 896, 150, h); g.fillRect(64, 896 + step * 0.8, 96, h);
  },
  table: (g, r, front, top) => {
    const h = front ? 7 : 10, step = front ? 38 : 52; g.fillStyle = front ? '#8d8b84' : '#a9a79f'; for (const [x, w] of [[64, 110], [360, 70], [480, 60], [598, 58]]) g.fillRect(x, top, w, h);
    for (let y = top + step * 0.8; y < 930; y += step) { g.fillStyle = '#e4e2da'; g.fillRect(64, y - step * 0.36, 592, 2); g.fillStyle = front ? '#bab8b0' : '#c9c7bf'; g.fillRect(64, y, 130 + r() * 130, h); for (const right of [430, 540, 656]) { const w = 34 + r() * 40; g.fillRect(right - w, y, w, h); } }
  },
  code: (g, r, front, top) => {
    const h = front ? 7 : 10, step = front ? 23 : 30; let deep = 0;
    for (let y = top; y < 930; y += step) { if (r() < 0.12) continue; let x = 112 + deep * 34; g.fillStyle = '#dcdad2'; g.fillRect(64, y, 18, h); const n = 1 + Math.floor(r() * 4); for (let i = 0; i < n && x < 600; i++) { const w = Math.min(40 + r() * 130, 656 - x); g.fillStyle = r() > 0.72 ? '#8d8b84' : front ? '#bab8b0' : '#c9c7bf'; g.fillRect(x, y, w, h); x += w + 12; } deep = Math.max(0, Math.min(4, deep + (r() < 0.32 ? 1 : r() < 0.4 ? -1 : 0))); }
  },
};
/** The room the date in the corner needs, in pixels of the page. */
const dateWidth = (g: G, p: Page) => { const old = g.font, w = Math.max(...([[400, p.date], [600, p.after]] as const).map(([b, x]) => { g.font = font(25, b); return x ? g.measureText(x).width : 0; })); g.font = old; return w; };
export const sheet = (p: Page, seed: number, front = false) => {
  const k = front ? 3 : 1, c = document.createElement('canvas'); c.width = 720 * k; c.height = 1000 * k;
  const g = c.getContext('2d') as G; g.scale(k, k);
  let s = seed * 9301 + 49297; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 720, 1000);
  let fit = 1, lines = [] as { w: number; y: number }[], top = 0;
  if (front) {
    g.fillStyle = PRINT; g.font = font(25, 600); g.font = font(25 * Math.min(1, (592 - dateWidth(g, p) - 24) / g.measureText(p.brand).width), 600); g.fillText(p.brand, 64, 88); g.fillRect(64, 112, 592, 2.5);
    g.letterSpacing = '-1.6px'; g.font = font(SIZE, 600); fit = Math.min(1, 590 / Math.max(...p.title.map((l) => g.measureText(l).width)));
    g.font = font(SIZE * fit, 600); g.letterSpacing = `${-1.6 * fit}px`; lines = p.title.map((l, i) => { const y = T0 + i * LINE; g.fillText(l, 62, y); return { w: g.measureText(l).width, y: y - 17 * fit }; }); g.letterSpacing = '0px';
    const end = T0 + (p.title.length - 1) * LINE; if (p.small) { g.fillStyle = GREY; g.font = font(23, 400); g.fillText(p.small, 64, end + 45); }
    top = end + (p.small ? 76 : 46);
  } else { g.fillStyle = '#3a3a37'; const n = 1 + Math.floor(r() * 2); for (let i = 0; i <= n; i++) g.fillRect(64, 84 + i * 46, i === n ? 220 + r() * 260 : 520 + r() * 70, 24); top = 270 + r() * 40; }
  body[p.kind](g, r, front, top, seed);
  return { tex: texture(c), lines };
};

const out = (p: number) => (p <= 0 ? 0 : p >= 1 ? 1 : (1 - Math.exp(-7 * p)) / (1 - Math.exp(-7)));
const M = new THREE.Matrix4(), A = new THREE.Matrix4(), B = new THREE.Matrix4();

// The date in the famous page's corner is its own small sheet: at the strike the old one slides up and away and the new
// one slides in.
const dateline = (parent: THREE.Object3D, p: Page, at: number) => {
  const c = document.createElement('canvas'), W = Math.max(8, Math.ceil(dateWidth(c.getContext('2d') as G, p)) + 6), H = 40, k = 4; c.width = W * k; c.height = H * k; const g = c.getContext('2d') as G, tex = texture(c); let last = -1; // as wide as the date: it must not cover the heading beside it
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W / 1000, H / 1000), paperMaterial(tex)); m.rotation.y = Math.PI; m.position.set(0.36 - (656 - W / 2) / 1000, 0.5 - 0.08, -SLAB.d / 2 - 0.0004); m.receiveShadow = true; parent.add(m);
  const line = (w: string, weight: number, color: string, dy: number) => { g.font = font(25, weight); g.fillStyle = color; g.fillText(w, W - g.measureText(w).width, 28 + dy); };
  return (t: number) => { const q = p.after ? out((t - at) / 0.62) : 0; if (q === last) return; last = q; g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); line(p.date ?? '', 400, GREY, -q * 44); if (p.after) line(p.after, 600, PRINT, (1 - q) * 44); tex.needsUpdate = true; };
};

export const loadHook = (c: Hook) => async (): Promise<Scene3D> => {
  await Promise.all([document.fonts.load(font(58, 600)), document.fonts.load(font(25, 400))]);
  const { N, stands, keeper, angles, riseAt } = chain(c.copies), scene = stage(), edge = paperMaterial(), geo = new RoundedBoxGeometry(SLAB.w, SLAB.h, SLAB.d, 3, 0.011);
  let lean = angles(-1);
  const place = (i: number, t: number) => {
    const p = stands[i], up = i === 0 ? out((t + 0.12) / 1.25) : out((t - c.rise - riseAt(i)) / 0.6);
    M.makeRotationY(p.yaw); M.setPosition(p.x, -(1 - up) * (SLAB.h + 0.02), p.z);
    A.makeTranslation(0, 0, SLAB.d / 2); B.makeRotationX(lean[i]); M.multiply(A).multiply(B); A.makeTranslation(0, SLAB.h / 2, -SLAB.d / 2); return M.multiply(A);
  };
  const KINDS = 5, kinds = Array.from({ length: KINDS }, (_, k) => {
    const ids = Array.from({ length: N }, (_, i) => i).filter((i) => i > 0 && (i * 7 + Math.floor(i / 3)) % KINDS === k), f = paperMaterial(sheet(c.page, k + 3).tex);
    const mesh = new THREE.InstancedMesh(geo, [edge, edge, edge, edge, f, f], ids.length); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; scene.add(mesh); return { mesh, ids };
  });
  const p0 = sheet(c.page, 1, true), hero = slab(SLAB.w, SLAB.h, SLAB.d, paperMaterial(p0.tex), edge); hero.matrixAutoUpdate = false; scene.add(hero);
  const strike = c.strike ?? 1e9, date = c.page.date ? dateline(hero, c.page, strike + 0.1) : null;
  const strokes = p0.lines.map((l, i) => { const m = new THREE.Mesh(new RoundedBoxGeometry(1, 0.0115, 0.007, 2, 0.003), new THREE.MeshLambertMaterial({ color: ACCENT })); m.castShadow = true; hero.add(m); return { m, x: 0.36 - 0.05, y: 0.5 - l.y / 1000, w: l.w / 1000 + 0.024, at: strike + i * 0.085 }; });
  // lifted so that its face, lit as it is when the camera dives into it, is exactly the accent colour of the next shot
  const keep = new THREE.Mesh(new RoundedBoxGeometry(KEEP.w, KEEP.h, KEEP.d, 4, 0.012), new THREE.MeshLambertMaterial({ color: new THREE.Color(ACCENT).multiplyScalar(1.058) })); keep.castShadow = keep.receiveShadow = true; keep.position.set(keeper.x, KEEP.h / 2, keeper.z); keep.rotation.y = keeper.yaw; scene.add(keep);
  return { scene, pose: (t) => {
    lean = angles(t - c.tip);
    for (const g of kinds) { g.ids.forEach((id, j) => g.mesh.setMatrixAt(j, place(id, t))); g.mesh.instanceMatrix.needsUpdate = true; }
    hero.matrix.copy(place(0, t)); hero.matrixWorldNeedsUpdate = true; date?.(t);
    for (const s of strokes) { const p = Math.min(1, Math.max(0, (t - s.at) / 0.22)), e = 1 - Math.pow(1 - p, 3); s.m.visible = e > 0; s.m.scale.x = Math.max(0.001, s.w * e); s.m.position.set(s.x - (s.w * e) / 2, s.y, -SLAB.d / 2 - 0.0025); }
    const up = out((t - c.rise - 1.2) / 0.8); keep.position.y = KEEP.h / 2 - (1 - up) * (KEEP.h + 0.02); keep.visible = up > 0;
  } };
};
=====FILE src/index.tsx d8155965454acad7=====
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { Film } from './Film';
import { FPS, plan } from './plan';

registerRoot(() => <Composition id="film" component={Film} durationInFrames={plan.frames} fps={FPS} width={1920} height={1080} defaultProps={{ passes: 64, sound: true, words: true }} />);
=====FILE src/night.ts 1362737fc2f661cc=====
// The terminal's world: the recorded screen lies on a dark floor like printed type, and the slab is its cursor. The slab
// follows the real cursor key by key, and leaves it to cover what matters, like a highlighter.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { staticFile } from 'remotion';
import { CELL, CH, CW, fly, rowAt, TALL } from './camera';
import { cursorAt, type Cast } from './cast';
import { mix } from './colour';
import { E, ramp } from './ease';
import { monoFonts, paint } from './paint';
import { ACCENT, FPS, LABEL, NIGHT, type Terminal } from './plan';
import { stage, type Scene3D, type Shot } from './render3d';

const FREE = 0.35; // seconds the slab takes back to the cursor
export const loadNight = (T: Terminal, from: number, to: number) => async (): Promise<Scene3D> => {
  const names = [...new Set(T.reels.map((r) => r.cast))], files = await Promise.all(names.map((n) => fetch(staticFile(`casts/${n}.json`)).then((r) => r.json() as Promise<Cast>))); await monoFonts();
  const casts = Object.fromEntries(names.map((n, i) => [n, files[i]])), shot = fly(T);
  const reelAt = (t: number) => { let r = T.reels[0]; for (const x of T.reels) if (x.at <= t + 1e-6) r = x; return { cast: casts[r.cast], t: r.t0 + Math.max(0, t - r.at) * r.speed }; };
  const blur = (t: number) => { let b = 0; for (const [a, z, c, d] of T.blur) b = Math.max(b, 0.34 * ramp(t, a, z) * (1 - ramp(t, c, d))); return b; };
  const focus = (t: number) => { const f = T.focus.find((q) => t >= q.from && t < q.to); return f ? ([f.row.reduce((y, [s, q]) => (s <= t ? q : y), f.row[0][1]), (f.amount ?? 0.91) * ramp(t, f.from, f.from + 0.4)] as const) : ([0, 0] as const); };
  const scene = stage(NIGHT), ink = document.createElement('canvas'), soft = document.createElement('canvas'), W = 2880;
  const picture = (c: HTMLCanvasElement) => { const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.generateMipmaps = false; x.minFilter = THREE.LinearFilter; x.anisotropy = 16; return x; };
  const tex = picture(soft), sheet = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: tex })); sheet.receiveShadow = true; sheet.position.y = 0.0004; scene.add(sheet);
  const body = new THREE.Mesh(undefined, new THREE.MeshLambertMaterial({ color: ACCENT })); body.castShadow = body.receiveShadow = true; scene.add(body);
  const label = document.createElement('canvas'), ltex = picture(label), top = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: ltex })); scene.add(top);

  // The slab's path: it follows the recorded cursor with a very short lag, so every keystroke is a small push.
  const DT = 1 / 240, count = Math.ceil((to - from) / DT) + 1, path = new Float32Array(count * 3);
  { let x = -1, y = 0; for (let i = 0; i < count; i++) {
    const t = from + i * DT, r = reelAt(t), [cx, cy] = cursorAt(r.cast, r.t), k = 1 - Math.exp(-DT / 0.022);
    if (x < 0 || T.cuts.some((c) => t >= c && t - DT < c)) { x = cx; y = cy; } x += (cx - x) * k; y += (cy - y) * k; let a = x, b = y, w = 1;
    for (const m of T.marks) { const cut = T.cuts.some((c) => Math.abs(c - m.until) < 0.02), free = cut ? (t < m.until ? 1 : 0) : 1 - E.glide(Math.min(1, Math.max(0, (t - m.until) / FREE))), p = E.glide(Math.min(1, Math.max(0, (t - m.at) / m.len))) * free, q = Math.min(1, Math.max(0, (t - m.at - m.len * 0.45) / (m.len * 0.55))); a += (m.x - a) * p; b += (rowAt(m.y, t) - b) * p; w += (m.n - w) * p * q * q * (3 - 2 * q); }
    path.set([a, b, w], i * 3);
  } }
  const slabAt = (t: number) => { const f = Math.min(count - 1.001, Math.max(0, (t - from) / DT)), i = Math.floor(f), u = f - i; return [0, 1, 2].map((k) => path[i * 3 + k] * (1 - u) + path[i * 3 + 3 + k] * u); };

  /** The cells the camera can see at an instant, a little generous. */
  const seen = (s: Shot, cast: Cast) => {
    const cam = new THREE.PerspectiveCamera(s.fov * 1.06, 16 / 9, 0.01, 400); cam.position.set(...s.eye); cam.lookAt(...s.look); cam.updateMatrixWorld(true);
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const d = new THREE.Vector3(u, v, 0.5).unproject(cam).sub(cam.position).normalize(), k = d.y < -0.02 ? -cam.position.y / d.y : 400, p = cam.position.clone().addScaledVector(d, k); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }
    return [Math.max(-1, x0 / CW), Math.min(cast.cols + 1, x1 / CW), Math.max(-0.5, z0 / CH), Math.min(cast.rows + 0.5, z1 / CH)] as const;
  };
  const marked = (t: number) => T.marks.find((q) => t >= q.at && t < q.until + 0.4);
  // when the way out leads into marked words, the letters melt into the block, so that the cut falls inside plain colour
  const last = to - 0.2, melt = (t: number) => (marked(last) ? ramp(t, last - 0.6, last - 0.1) : 0);
  let drawn = -1;
  const repaint = (f: number) => {
    const t = f / FPS, r = reelAt(t), [x0, x1, y0, y1] = seen(shot(t), r.cast); sheet.visible = x1 > x0 && y1 > y0;
    if (sheet.visible) {
      const uw = (x1 - x0) * CELL.w, uh = (y1 - y0) * CELL.h, k = Math.min(W / uw, 2600 / uh, 40), w = Math.max(2, Math.round(uw * k)), h = Math.max(2, Math.round(uh * k)), [row, amount] = focus(t), B = blur(t);
      for (const c of [ink, soft]) if (c.width !== w || c.height !== h) { c.width = w; c.height = h; if (c === soft) tex.dispose(); }
      const g = ink.getContext('2d') as CanvasRenderingContext2D; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = NIGHT; g.fillRect(0, 0, w, h); g.setTransform(k, 0, 0, k, -x0 * CELL.w * k, -y0 * CELL.h * k);
      paint(g, r.cast, T, r.t, Math.floor(y0), Math.ceil(y1), { alpha: (y) => (Math.abs(y - row) < 0.5 ? 1 : 1 - amount) });
      const s = soft.getContext('2d') as CanvasRenderingContext2D; s.filter = B > 0.01 ? `blur(${(B * CELL.h * k).toFixed(2)}px)` : 'none'; s.fillStyle = NIGHT; s.fillRect(0, 0, w, h); s.drawImage(ink, 0, 0); s.filter = 'none';
      sheet.scale.set((x1 - x0) * CW, 1, (y1 - y0) * CH); sheet.position.set(((x0 + x1) / 2) * CW, 0.0004, ((y0 + y1) / 2) * CH); tex.needsUpdate = true;
    }
    // the text the slab lies on, for the longest stretch it will cover
    const [x, y, wide] = slabAt(t), m = wide > 1.2 ? marked(t) : undefined; top.visible = !!m;
    if (m) {
      const k = 4, w = Math.round(m.n * CELL.w * k), h = Math.round(CELL.h * k); if (label.width !== w || label.height !== h) { label.width = w; label.height = h; ltex.dispose(); }
      const g = label.getContext('2d') as CanvasRenderingContext2D; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = ACCENT; g.fillRect(0, 0, w, h);
      const my = rowAt(m.y, t); if (Math.abs(y - my) < 0.6) { g.setTransform(k, 0, 0, k, -x * CELL.w * k, -my * CELL.h * k); paint(g, r.cast, T, r.t, my, my, { ink: mix(LABEL, ACCENT, melt(t)) }); } ltex.needsUpdate = true;
    }
  };
  return { scene, pose: (t) => {
    const f = Math.round(t * FPS); if (f !== drawn) { drawn = f; repaint(f); }
    const [x, y, w] = slabAt(t); body.geometry.dispose(); body.geometry = new RoundedBoxGeometry(w * CW, TALL, CH * 0.94, 3, 0.009);
    body.position.set((x + w / 2) * CW, TALL / 2 + 0.0006, (y + 0.5) * CH); const m = marked(t);
    if (top.visible && m) { const inset = 0.006, W2 = w * CW - inset * 2, u0 = inset / (m.n * CW), u1 = (w * CW - inset) / (m.n * CW), v = inset / CH + 0.03; top.scale.set(W2, 1, CH * (1 - 2 * v)); top.position.set((x + w / 2) * CW, TALL + 0.0008, (y + 0.5) * CH); ltex.repeat.set(u1 - u0, 1 - 2 * v); ltex.offset.set(u0, v); }
  } };
};
=====FILE src/paint.ts 2349432874d379b9=====
// The recorded terminal, painted as live text, so it stays sharp at any camera distance. Colours too faint for film are
// lifted; the text is untouched.
import { CELL } from './camera';
import { CURSOR, frameAt, type Cast } from './cast';
import { readable } from './colour';
import { NIGHT, type Terminal } from './plan';

const { w: W, h: H, fs: FS } = CELL, FG = '#edece7', MONO = '"Geist Mono Variable", Menlo, monospace';
export const monoFonts = () => Promise.all([`420 ${FS}px "Geist Mono Variable"`, `640 ${FS}px "Geist Mono Variable"`, `italic 420 ${FS}px "Geist Mono Variable"`].map((f) => document.fonts.load(f)));

const lifted = new Map<string, string>(), lift = (fg: string, bg: string) => { let c = lifted.get(fg + bg); if (!c) lifted.set(fg + bg, (c = readable(fg, bg))); return c; };

// Box drawing as shapes: fonts leave gaps between rows. l r u d: arms of the character; R: round corner.
const ARMS: Record<string, string> = { '─': 'lr', '│': 'ud', '├': 'udr', '┤': 'udl', '┬': 'lrd', '┴': 'lru', '┼': 'lrud', '╭': 'Rrd', '╮': 'Rld', '╰': 'Rru', '╯': 'Rlu', '┌': 'rd', '┐': 'ld', '└': 'ru', '┘': 'lu', '━': 'lr', '┃': 'ud' };
const DOUBLE: Record<string, string> = { '═': 'lr', '║': 'ud', '╔': 'rd', '╗': 'ld', '╚': 'ru', '╝': 'lu' };
const box = (ch: string, n: number) => {
  const w = W * n, mx = W / 2, my = H / 2, a = ARMS[ch], d = DOUBLE[ch], R = 11, o = 4, X = (k: number) => mx + k * o, Y = (k: number) => my + k * o;
  if (a === 'lr') return `M0 ${my}H${w}`;
  if (ch === '═') return `M0 ${my - o}H${w}M0 ${my + o}H${w}`;
  if (a) return a[0] === 'R' ? (a === 'Rrd' ? `M${W} ${my}H${mx + R}Q${mx} ${my} ${mx} ${my + R}V${H}` : a === 'Rld' ? `M0 ${my}H${mx - R}Q${mx} ${my} ${mx} ${my + R}V${H}` : a === 'Rru' ? `M${W} ${my}H${mx + R}Q${mx} ${my} ${mx} ${my - R}V0` : `M0 ${my}H${mx - R}Q${mx} ${my} ${mx} ${my - R}V0`) : [...a].map((k) => `M${mx} ${my}${k === 'l' ? 'H0' : k === 'r' ? `H${W}` : k === 'u' ? 'V0' : `V${H}`}`).join('');
  return d === 'ud' ? `M${X(-1)} 0V${H}M${X(1)} 0V${H}` : d === 'rd' ? `M${W} ${Y(-1)}H${X(-1)}V${H}M${W} ${Y(1)}H${X(1)}V${H}` : d === 'ld' ? `M0 ${Y(-1)}H${X(1)}V${H}M0 ${Y(1)}H${X(-1)}V${H}` : d === 'ru' ? `M${W} ${Y(1)}H${X(-1)}V0M${W} ${Y(-1)}H${X(1)}V0` : `M0 ${Y(1)}H${X(1)}V0M0 ${Y(-1)}H${X(-1)}V0`;
};

/** Paints rows `y0`..`y1` at an instant, in units of 19.2 x 43 per cell. `ink`: one colour for all text, no grounds. */
export const paint = (g: CanvasRenderingContext2D, cast: Cast, T: Terminal, t: number, y0: number, y1: number, o: { ink?: string; alpha?: (row: number) => number } = {}) => {
  const f = frameAt(cast, t); g.textBaseline = 'alphabetic';
  for (let y = Math.max(0, y0); y <= Math.min(cast.rows - 1, y1); y++) {
    const A = o.alpha?.(y) ?? 1; if (A <= 0) continue;
    let ground: string | null = null;
    for (const [x, si, s] of cast.pool[f.r[y]]) {
      const [fg, own, bold, dim, italic, under] = cast.styles[si], chars = [...s], bg: string | null = own === CURSOR && chars.length === 1 ? ground : own; ground = bg; // the slab is the cursor, so the app's own is left out
      const color = o.ink ?? ((own && T.on[own]) || T.colors[fg ?? FG] || (Object.keys(T.colors).length ? fg ?? FG : lift(fg ?? FG, bg ?? NIGHT)));
      if (bg && !o.ink) { g.globalAlpha = A; g.fillStyle = bg; g.fillRect(x * W - 0.3, y * H - 0.3, chars.length * W + 0.6, H + 0.6); }
      g.globalAlpha = A * (dim ? 0.62 : 1); g.fillStyle = g.strokeStyle = color; g.font = `${italic ? 'italic ' : ''}${bold ? 640 : 420} ${FS}px ${MONO}`;
      for (let i = 0; i < chars.length; ) {
        const ch = chars[i], X = (x + i) * W; let j = i + 1;
        if (ch === ' ') { i++; continue; }
        if (ch === '█') { while (chars[j] === ch) j++; g.fillRect(X, y * H, (j - i) * W + 0.4, H + 0.4); }
        else if (ch in ARMS || ch in DOUBLE) { while ((ARMS[ch] === 'lr' || ch === '═') && chars[j] === ch) j++; g.save(); g.translate(X, y * H); g.lineWidth = ch === '━' || ch === '┃' ? 3.4 : 1.8; g.stroke(new Path2D(box(ch, j - i))); g.restore(); }
        else { const ascii = ch.charCodeAt(0) < 127; if (ascii) while (j < chars.length && chars[j].charCodeAt(0) < 127) j++; const str = chars.slice(i, j).join(''); g.fillText(str, X, y * H + H / 2 + FS * 0.355); if (under) g.fillRect(X, y * H + H / 2 + FS * 0.52, str.trimEnd().length * W, 1.6); }
        i = j;
      }
    }
  }
  g.globalAlpha = 1;
};
=====FILE src/plan.ts f7980133ec8b2ee5=====
// The film as numbers. `npm run plan` reads film.json, the voice and the footage, works out when and where everything
// happens and writes data/plan.json. Picture and sound both read it, so they cannot drift apart. Do not edit plan.json.
import data from '../data/plan.json';
import type { Ease } from './ease';
import { FACES, type FaceName } from './faces';

export type V3 = readonly [number, number, number];
/** A word on screen and the film second at which it is spoken. */
export type Word = { w: string; at: number; color?: string };
/** Lines of words in the flat layer in front of the picture. Sizes and places in pixels, `out`: second they leave. */
export type Block = { act: 'hook' | 'terminal' | 'room' | 'end'; lines: Word[][]; size: number; x: number; y: number; color: string; out?: number; width?: number; align?: 'left' | 'center'; weight?: number; tracking?: number };
export type Page = { kind: 'article' | 'mail' | 'table' | 'code'; brand: string; title: string[]; small?: string; date?: string; after?: string };
export type Hook = { page: Page; copies: number; rise: number; years: number | null; strike: number | null; tip: number; dive: number; end: number };

/** What the terminal's camera frames: the cell in the middle, how many columns fit across, how far it leans and turns. */
export type View = { x: number; y: number; w: number; tilt: number; turn: number };
export type Move = { at: number; len: number; to: Partial<View>; ease?: Ease };
/** From second `at` the screen shows recording `cast` from its own second `t0`, at `speed`. */
export type Reel = { at: number; cast: string; t0: number; speed: number };
/** A row that moves while text scrolls: [second, row] steps. */
export type Track = [number, number][];
export type Mark = { at: number; until: number; x: number; y: Track; n: number; len: number };
export type Terminal = {
  view: View; moves: Move[]; push: number; reels: Reel[]; cuts: number[]; marks: Mark[]; locks: { from: number; to: number; y: Track }[];
  blur: [number, number, number, number][]; /** all rows but this one are dimmed by `amount` */ focus: { row: Track; from: number; to: number; amount?: number }[]; colors: Record<string, string>; on: Record<string, string>;
};

/** Where the room's camera is: it circles a point at `dist`, from side `head`, looking `down` (degrees). `sun`: how far to the
 *  right of the camera the sun stands, `high`: how high (degrees). */
export type Pose = { x: number; y: number; z: number; dist: number; head: number; down: number; fov: number; lens: number; area: number; sun?: number; high?: number };
export type Step = { at: number; len: number; to: Partial<Pose>; ease?: Ease };
/** The pointer's stops on a screen, 0..1 across and down. `down`: it presses; `held`: it arrived dragging. */
export type Tap = { t: number; x: number; y: number; down?: boolean; held?: boolean };
/** A change on a screen. `cut`: the next picture; `panel`: its right part slides in from `x`; `drag`: it is uncovered along a stroke. */
export type Change = { t: number; how: 'cut' | 'panel' | 'drag'; image: string; x: number; x1: number; y: number; h: number; len: number };
export type Screen = { image: string; up: number; out: number; line: Word[]; size: number; changes: Change[]; pointer: Tap[]; scroll: { at: number; len: number; to: number } | null };
export type Pictures = { before: string[]; after: string[]; up: number; down: number; again: number; turn: number; out: number; line: Word[]; size: number };
export type Logo = {
  /** strokes: drawn like a pen; image: spreads like ink; block: the slab itself is the mark */
  kind: 'strokes' | 'image' | 'block'; file?: string; aspect: number; unit: number; strokes: { d: string; color: string; width: number }[]; dot: [number, number, number] | null; arcs: [string, string];
};
/** A place on the floor, and where its front looks (radians). */
export type Spot = { x: number; z: number; yaw: number };
/** The block: where it stands, how far it is turned, how large it is. */
export type Body = { x: number; y: number; z: number; yaw: number; w: number; h: number; d: number };
export type Walk = { at: number; len: number; to: Partial<Body>; ease?: Ease };
/** What is printed on a card. */
export type Print = { name?: string; text?: string; date?: string; image?: string };
/** A scene of its own on the floor of the room. It comes up at second `up` and goes at `out`; `x`, `z` are measured from its spot. */
export type Brick = { spot: Spot; up: number; out: number } & (
  | { do: 'words'; words: { d: string; x: number; y: number; z: number; at: number; accent: boolean }[]; tiers: { y: number; z: number; w: number }[] }
  | { do: 'number'; cards: { c: string; x: number; w: number; /** how often it flips */ n: number; at: number; len: number }[] }
  | { do: 'timeline'; items: (Print & { x: number; at: number })[]; w: number; h: number; line: [number, number] }
  | { do: 'bars'; items: { name: string; text: string; x: number; h: number; at: number; accent: boolean }[]; w: number }
  | { do: 'cards'; items: (Print & { back?: string; x: number; z: number; yaw: number; at: number })[]; w: number; h: number; flip: number | null }
  | { do: 'chat'; h: number; ask: string; keys: number[]; enter: number; answer: Word[][]; size: number; /** the symbol of the one who answers */ image?: string }
  | { do: 'symbol'; image: string; w: number; h: number; deep: number; /** the curtain opens */ at: number }
  | { do: 'page'; image: string; w: number; h: number; host: string; /** what the marker runs over, as shares of the page */ marks: { x: number; y: number; w: number; h: number; at: number; len: number }[] }
  | { do: 'photos'; items: { image: string; name?: string; x: number; z: number; yaw: number; w: number; h: number; at: number }[] }
  | { do: 'gate'; n: number; open: number }
  | { do: 'order'; at: number }
  | { do: 'crowd'; turns: number[]; at: number }
  | { do: 'maze'; line: [number, number]; fall: number }
  | { do: 'grow'; splits: number[] }
  | { do: 'wave'; word: string; at: number }
  | { do: 'bridge'; names: [string, string]; planks: number[] }
  | { do: 'stairs'; items: { name: string; at: number }[]; w: number; rise: number }
  | { do: 'time'; marks: string[]; line: [number, number] }
);
export type Room = { /** scenes, in the order in which they come; where the screens and pictures stand among them; the way of the block */ stage?: { bricks: Brick[]; screens: Spot[]; pictures: Spot[]; block: { from: Body; moves: Walk[] }; /** all scenes stand once more, seen from above */ again: { at: number; back: number; /** the block leaves the last scene */ leave: number } | null }; logo: Logo; camera: { from: Pose; steps: Step[] }; screens: Screen[]; pictures: Pictures | null; sink: number; ink: { at: number[]; len: number; dot: number }; mark: { x: number; z: number; size: number }; push: { at: number; len: number; by: number } };
export type Phrase = { id: string; say: string; t: number; from: number; to: number; on: number; gain: number; words: [string, number][] };
export type Plan = {
  name: string; fps: number; frames: number; beat: number; t2: number; t3: number; card: number; end: number; music: string;
  look: { /** the floor */ paper: string; /** words on it */ ink: string; night: string; accent: string; grey: string; dim: string; label: string; type: FaceName };
  blocks: Block[]; hook: Hook | null; terminal: Terminal | null; room: Room; voice: Phrase[]; estimated: boolean;
};

export const plan = data as unknown as Plan;
export const { paper: PAPER, ink: INK, accent: ACCENT, night: NIGHT, grey: GREY, dim: DIM, label: LABEL } = plan.look;
export const FPS = 60, /** what is printed on white things */ PRINT = '#141413', TYPE = FACES[plan.look.type ?? 'modern'];
/** A font for the browser: a size in pixels and a weight. */
export const font = (size: number, weight: number = TYPE.weight) => `${TYPE.stretch}${weight} ${size}px "${TYPE.family}"`;
=====FILE src/render3d.ts bcb4c860897aa3f0=====
// The film's 3D look: matte paper objects on a paper floor, drawn by accumulation. Every film frame is the average of
// many passes, each with its own light direction (soft shadows and real contact shading), lens position (focus) and
// instant (motion blur). The sampling pattern is fixed, so frames never flicker. Nothing here is random.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PAPER, type V3 } from './plan';

export type { V3 };
export type Shot = {
  eye: V3; look: V3; /** vertical field of view, degrees */ fov: number;
  /** a point that is sharp, and the lens radius (0: everything sharp) */ sharp: V3; lens: number;
  /** direction towards the sun and the size of its disc (softness) */ sun: V3; soft: number;
  /** middle (x, z) and half-size of the area that casts and catches shadows */ area: V3;
};
export type Scene3D = { scene: THREE.Scene; /** pose everything for the instant t (seconds) */ pose: (t: number) => void };

const halton = (i: number, b: number) => { let f = 1, r = 0; for (let k = i; k > 0; k = Math.floor(k / b)) { f /= b; r += f * (k % b); } return r; };
const quad = (frag: string, uniforms: Record<string, THREE.IUniform>) => {
  const scene = new THREE.Scene();
  const m = new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: frag });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m));
  return { scene, u: m.uniforms };
};

export const paperMaterial = (map?: THREE.Texture, color = '#fbfaf7') => new THREE.MeshLambertMaterial({ color, map: map ?? null });
/** A thin slab whose two large faces carry a picture. */
export const slab = (w: number, h: number, d: number, face: THREE.Material, edge: THREE.Material, r = 0.011) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), [edge, edge, edge, edge, face, face]); m.castShadow = m.receiveShadow = true; return m; };
export const texture = (c: HTMLCanvasElement | HTMLImageElement) => { const x = new THREE.Texture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 16; x.generateMipmaps = true; x.minFilter = THREE.LinearMipmapLinearFilter; x.needsUpdate = true; return x; };
export const stage = (color = PAPER) => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(color);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshLambertMaterial({ color })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; scene.add(g);
  return scene;
};

// Shares of the open floor's light; they add up to 1, so open floor is exactly the paper colour and has no horizon.
const KEY = 0.5, SKY = 0.3, AIR = 0.2;

export class Renderer3D {
  r: THREE.WebGLRenderer; w = 0; h = 0; rt: THREE.WebGLRenderTarget[] = [];
  cam = new THREE.PerspectiveCamera(30, 16 / 9, 0.05, 200); flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  sun = new THREE.DirectionalLight('#ffffff', 1); air = new THREE.AmbientLight('#ffffff', AIR * Math.PI);
  add = quad('uniform sampler2D a, b; uniform float w; varying vec2 v; void main(){ gl_FragColor = vec4(texture2D(a, v).rgb + texture2D(b, v).rgb * w, 1.); }', { a: { value: null }, b: { value: null }, w: { value: 1 } });
  show = quad('uniform sampler2D a; varying vec2 v; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } void main(){ vec3 c = texture2D(a, v).rgb; c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); c += (h(gl_FragCoord.xy) - .5) / 255.; gl_FragColor = vec4(c, 1.); }', { a: { value: null } });
  back: THREE.Color;
  constructor(canvas: HTMLCanvasElement, public world: Scene3D) {
    this.back = (world.scene.background as THREE.Color).clone(); world.scene.background = this.back.clone();
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    this.r.toneMapping = THREE.NoToneMapping; this.r.localClippingEnabled = true; this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.setPixelRatio(1);
    const s = this.sun; s.castShadow = true; s.shadow.mapSize.set(2048, 2048); s.shadow.bias = -0.0005; s.shadow.normalBias = 0.012;
    world.scene.add(s, s.target, this.air);
  }
  size(W: number, H: number) {
    if (this.w === W && this.h === H) return;
    this.rt.forEach((x) => x.dispose());
    const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false } as const;
    this.rt = [new THREE.WebGLRenderTarget(W, H, { ...o, type: THREE.HalfFloatType, depthBuffer: true }), new THREE.WebGLRenderTarget(W, H, { ...o, type: THREE.FloatType }), new THREE.WebGLRenderTarget(W, H, { ...o, type: THREE.FloatType })];
    this.w = W; this.h = H; this.r.setSize(W, H, false);
  }
  draw(t: number, shot: (t: number) => Shot, S: number, shutter: number, steps: number, W: number, H: number) {
    this.size(W, H);
    const { r, sun, cam, rt, world } = this, [one, ...acc] = rt;
    let from = 0, last = -1;
    r.setRenderTarget(acc[0]); r.setClearColor(0x000000, 1); r.clear();
    const keyN = Math.round(S * 0.4), skyN = S - keyN;
    for (let k = 0; k < S; k++) {
      const q = k % steps, ti = t + ((q + 0.5) / steps - 0.5) * shutter;
      if (q !== last) { last = q; world.pose(ti); }
      const s = shot(ti), eye = new THREE.Vector3(...s.eye), look = new THREE.Vector3(...s.look);
      cam.position.copy(eye); cam.up.set(0, 1, 0); cam.lookAt(look); cam.updateMatrix();
      const X = new THREE.Vector3().setFromMatrixColumn(cam.matrix, 0), Y = new THREE.Vector3().setFromMatrixColumn(cam.matrix, 1), Z = new THREE.Vector3().setFromMatrixColumn(cam.matrix, 2);
      const focus = Math.max(0.05, -new THREE.Vector3(...s.sharp).sub(eye).dot(Z));
      // lens and sub-pixel jitter through a sheared frustum: the plane in focus stays put
      const la = halton(k + 1, 2) * 2 * Math.PI, lr = Math.sqrt(halton(k + 1, 3)) * s.lens, ox = Math.cos(la) * lr, oy = Math.sin(la) * lr;
      const jx = (halton(k + 1, 5) - 0.5) / W, jy = (halton(k + 1, 7) - 0.5) / H;
      cam.position.addScaledVector(X, ox).addScaledVector(Y, oy); cam.updateMatrixWorld(true);
      const near = Math.max(0.05, s.eye[1] * 0.1), far = 200, th = near * Math.tan((s.fov * Math.PI) / 360), tw = th * (W / H), sx = (-ox * near) / focus + jx * 2 * tw, sy = (-oy * near) / focus + jy * 2 * th;
      cam.projectionMatrix.makePerspective(-tw + sx, tw + sx, th + sy, -th + sy, near, far, THREE.WebGLCoordinateSystem); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      // this pass's light: a point on the sun's disc, or a direction from the sky
      const dir = new THREE.Vector3(); let I: number;
      if (k < keyN) {
        dir.set(...s.sun).normalize();
        const a = halton(k + 1, 2) * 2 * Math.PI, rr = Math.sqrt(halton(k + 1, 3)) * s.soft, n = new THREE.Vector3(0, 1, 0).cross(dir).normalize(), b = dir.clone().cross(n);
        dir.addScaledVector(n, Math.cos(a) * rr).addScaledVector(b, Math.sin(a) * rr).normalize(); I = (KEY * Math.PI) / keyN / dir.y; // every sample lights the open floor equally
      } else {
        const m = k - keyN, c = Math.sqrt(1 - ((m + 0.5) / skyN) * 0.94), a = m * 2.399963, si = Math.sqrt(1 - c * c); dir.set(Math.cos(a) * si, c, Math.sin(a) * si); I = (SKY * Math.PI) / skyN / c;
      }
      (world.scene.background as THREE.Color).copy(this.back).multiplyScalar((k < keyN ? (KEY * S) / keyN : (SKY * S) / skyN) + AIR); // as bright as the open floor in this very pass, or the horizon would show
      const [ax, az, ah] = s.area; sun.target.position.set(ax, 0, az); sun.target.updateMatrixWorld(); sun.position.set(ax, 0, az).addScaledVector(dir, 60); sun.intensity = I * S;
      sun.shadow.radius = k < keyN ? 2 : 4.5;
      const sc = sun.shadow.camera; sc.left = sc.bottom = -ah; sc.right = sc.top = ah; sc.near = 1; sc.far = 130; sc.updateProjectionMatrix();
      r.setRenderTarget(one); r.clear(); r.render(world.scene, cam);
      this.add.u.a.value = acc[from].texture; this.add.u.b.value = one.texture; this.add.u.w.value = 1 / S; from = 1 - from; r.setRenderTarget(acc[from]); r.render(this.add.scene, this.flat);
    }
    this.show.u.a.value = acc[from].texture; r.setRenderTarget(null); r.render(this.show.scene, this.flat);
    const g = r.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); // the screenshot must see this frame
  }
}
=====FILE src/room.ts 9ceec69bca408404=====
// The app's world: real screens stand on the floor plan of the logo. Screens rise from the floor, words rise from behind
// each screen's top edge, pictures turn from before to after, and in the end the plan is inked in and becomes the mark.
import * as THREE from 'three';
import { staticFile } from 'remotion';
import { E, span } from './ease';
import { way } from './camera';
import { ART, floor, KEEP, S, SCREEN, shares, toWorld, trail } from './floor';
import { ACCENT, font, FPS, INK, PRINT, TYPE, type Change, type Room, type Screen, type Word } from './plan';
import { paperMaterial, slab, stage, texture, type Scene3D } from './render3d';
import { loadStage } from './stage';

type Img = HTMLImageElement;
type G = CanvasRenderingContext2D;
const W = 2040, H = 1290; // a screen's picture
const load = (src: string) => new Promise<Img>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(`cannot load public/${src}`)); i.src = staticFile(src); });

// ---- what a screen shows at an instant: pictures of the real app, and the changes between them ----------------------------
const whole = (g: G, i: Img) => { const h = (i.height * W) / i.width; if (h < H * 0.99) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); } g.drawImage(i, 0, 0, W, Math.abs(h / H - 1) < 0.01 ? H : h); };
const change: Record<Change['how'], (g: G, t: number, c: Change, i: Img) => void> = {
  cut: (g, t, c, i) => { if (t > c.t) whole(g, i); },
  panel: (g, t, c, i) => {
    const p = span(t, c.t, c.len, 'arrive'), w = (1 - c.x) * W, x = W - w * p; if (!p || w * p < 1) return;
    g.save(); g.shadowColor = 'rgba(20,20,19,0.16)'; g.shadowBlur = 60; g.fillStyle = '#f4f3ef'; g.fillRect(x, 0, W, H); g.restore();
    g.drawImage(i, c.x * i.width, 0, ((w * p) / W) * i.width, i.height, x, 0, w * p, H);
  },
  drag: (g, t, c, i) => {
    const p = span(t, c.t, c.len, 'hand'), x = c.x + (c.x1 - c.x) * p; if (!p) return;
    g.save(); g.beginPath(); g.roundRect((c.x - 0.0171) * W, (c.y - c.h / 2) * H, (x - c.x + 0.0171 + (p === 1 ? 0.0244 : 0)) * W, c.h * H, 0.4 * c.h * H); g.clip(); whole(g, i); g.restore();
  },
};
const paintScreen = (g: G, t: number, s: Screen, img: Record<string, Img>) => {
  const i = img[s.image]; if (s.scroll) { const h = Math.min(i.height, (i.width * H) / W); g.drawImage(i, 0, span(t, s.scroll.at, s.scroll.len) * Math.min(s.scroll.to * i.height, i.height - h), i.width, h, 0, 0, W, (h * W) / i.width); } else whole(g, i);
  for (const c of s.changes) change[c.how](g, t, c, img[c.image]);
};

/** Second at which a stroke that starts at `at` has run `share` of its way. */
const reached = (at: number, len: number, share: number) => { let p = 0; while (p < 1 && E.ink(p) < share) p += 0.002; return at + p * len; };

export const loadRoom = (R: Room) => async (): Promise<Scene3D> => {
  const pics = R.pictures, names = [...new Set([...R.screens.flatMap((s) => [s.image, ...s.changes.map((c) => c.image)]), ...(R.stage?.bricks ?? []).flatMap((b) => ('image' in b && b.image ? [b.image] : 'items' in b ? b.items.flatMap((x) => ('image' in x && x.image ? [x.image] : [])) : []))])];
  const [imgs, before, after, art] = await Promise.all([Promise.all(names.map(load)), Promise.all((pics?.before ?? []).map(load)), Promise.all((pics?.after ?? []).map(load)), R.logo.kind === 'image' ? load(R.logo.file as string) : null, document.fonts.load(font(200))]);
  const img = Object.fromEntries(names.map((n, i) => [n, imgs[i]])), ground = floor(R.logo, R.screens.length, before.length), plan = R.stage ? { ...ground, screens: R.stage.screens, pictures: R.stage.pictures } : ground, scene = stage(), edge = paperMaterial(), drawn = R.logo.kind === 'strokes';

  // Words: ink on nothing, cut off below the line they rise from. Same motion as the film's other type.
  const FS = 220;
  const wordline = (line: Word[], parent: THREE.Object3D, x0: number, base0: number, z: number, size: number) => {
    const clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), -base0), k = size / FS, base = base0 + size * 0.27; let x = x0;
    return line.map((w) => {
      const c = document.createElement('canvas'), g = c.getContext('2d') as G, face = font(FS), pad = 24, space = `${(-0.035 + TYPE.track) * FS}px`;
      g.font = face; g.letterSpacing = space; const adv = g.measureText(w.w).width; c.width = Math.ceil(adv + pad * 2); c.height = Math.round(FS * 1.3);
      g.font = face; g.letterSpacing = space; g.fillStyle = w.color ?? INK; g.fillText(w.w, pad, FS * 0.98);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(c.width * k, c.height * k), new THREE.MeshBasicMaterial({ map: texture(c), transparent: true, depthWrite: false, clippingPlanes: [clip] }));
      const X = x + (c.width / 2 - pad) * k, Y = base + (FS * 0.98 - c.height / 2) * k; x += (adv + 0.2 * FS) * k; m.position.set(X, Y, z); parent.add(m);
      return (t: number, out: number, i: number) => { const p = span(t, w.at - 0.17, 0.62, 'arrive'), q = span(t, out + i * 0.025, 0.34, 'leave'); m.visible = p > 0 && q < 1; m.position.y = Y - (1 - p + q) * size * 1.32; };
    });
  };
  const arrow = () => {
    const s = new THREE.Shape(); [[0, 0], [0, -1], [0.225, -0.79], [0.375, -1.13], [0.53, -1.062], [0.385, -0.73], [0.69, -0.73]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath();
    const o = new THREE.Group(), mk = (color: string, bevel: number, z: number) => { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: bevel, bevelSegments: 3 }), new THREE.MeshLambertMaterial({ color })); m.position.z = z; m.castShadow = true; o.add(m); };
    mk('#ffffff', 0.075, 0); mk(PRINT, 0.004, 0.05); o.scale.setScalar(0.2); return o;
  };

  const at = shares(R.screens.length), screens = plan.screens.map((p, i) => {
    const d = R.screens[i], c = document.createElement('canvas'); c.width = W; c.height = H; const tex = texture(c), g = c.getContext('2d') as G;
    const o = new THREE.Group(); o.position.set(p.x, 0, p.z); o.rotation.y = p.yaw; scene.add(o);
    const panel = slab(SCREEN.w, SCREEN.h, SCREEN.d, new THREE.MeshLambertMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.14 }), edge, 0.014); (panel.material as THREE.Material[])[5] = edge; o.add(panel);
    const words = wordline(d.line, o, -SCREEN.w / 2, SCREEN.h + 0.045, 0, d.size), hand = d.pointer.length ? arrow() : null; if (hand) o.add(hand);
    return { d, tex, g, panel, words, hand, last: -1, down: R.stage ? d.out + 0.1 : drawn ? reached(R.ink.at[0], R.ink.len, at[i]) - 0.42 : R.ink.at[0] - 0.35 + i * 0.09 };
  });
  const n = before.length, face = (c: Img) => new THREE.MeshLambertMaterial({ map: texture(c) });
  const cards = plan.pictures.map((p, i) => { const m = slab(ART, ART, 0.045, edge, edge, 0.012), f = m.material as THREE.Material[]; f[4] = face(before[i]); f[5] = face(after[i]); m.position.set(p.x, 0, p.z); scene.add(m); return { m, p, gone: R.stage ? (R.stage.again?.back ?? 1e9) : drawn && R.ink.at.length > 1 ? reached(R.ink.at[1], R.ink.len * 0.86, 0.5 + ((i - (n - 1) / 2) * 1.5) / 16) - 0.4 : R.ink.at[0] - 0.3 + i * 0.05 }; });
  let artWords: ReturnType<typeof wordline> = [];
  if (pics && n) { const a = plan.pictures[Math.ceil(n / 2) - 1], b = plan.pictures[Math.min(n - 1, Math.ceil(n / 2))], sign = new THREE.Group(); sign.position.set((a.x + b.x) / 2, 0, (a.z + b.z) / 2); sign.rotation.y = (a.yaw + b.yaw) / 2; scene.add(sign); artWords = wordline(pics.line, sign, -2.08, ART + 0.07, -0.05, pics.size); }

  const clay = new THREE.MeshLambertMaterial({ color: new THREE.Color(ACCENT).multiplyScalar(1.104) }), keep = slab(KEEP.w, KEEP.h, KEEP.d, clay, clay, 0.012); // lifted: its lit face is exactly the accent
  keep.position.set(plan.slab.x, KEEP.h / 2, plan.slab.z); keep.rotation.y = 0.35; scene.add(keep);
  const body = R.stage ? way(R.stage.block) : null, bricks = R.stage && body ? loadStage(scene, R.stage, img, edge, body, keep) : null, again = R.stage?.again; // the block goes from scene to scene

  // ---- the mark, on the floor ----
  const flat = (color: string) => new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }), hue = (c: string) => (c === 'ink' ? INK : c === 'grey' ? '#787772' : c === 'accent' ? ACCENT : c);
  // a stroke runs along its curve with a round head, like a pen
  const stroke = (d: string, color: string, width: number, y: number) => {
    const N = 240, R0 = (width / 2) * S, pts = trail(d, N), v = new Float32Array((N + 1) * 6), idx: number[] = [], m = flat(color);
    pts.forEach((p, i) => { v.set([p.x + p.n.x * R0, y, p.z + p.n.z * R0, p.x - p.n.x * R0, y, p.z - p.n.z * R0], i * 6); if (i) idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1); });
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(v, 3)); geo.setIndex(idx); const line = new THREE.Mesh(geo, m); line.frustumCulled = false; scene.add(line);
    const disc = () => { const c = new THREE.Mesh(new THREE.CircleGeometry(R0, 96).rotateX(-Math.PI / 2), m); c.position.y = y; scene.add(c); return c; }, tail = disc(), head = disc(); tail.position.set(pts[0].x, y, pts[0].z);
    return (p: number) => { line.visible = tail.visible = head.visible = p > 0; const f = p * N, i = Math.min(N - 1, Math.floor(f)), u = f - i; geo.setDrawRange(0, 6 * i); head.position.set(pts[i].x + (pts[i + 1].x - pts[i].x) * u, y, pts[i].z + (pts[i + 1].z - pts[i].z) * u); };
  };
  const pens = drawn ? R.logo.strokes.map((s, i) => stroke(s.d, hue(s.color), s.width, 0.006 - i * 0.001)) : [];
  let dot: THREE.Mesh | null = null, spread: ((p: number) => void) | null = null;
  if (drawn && R.logo.dot) { const c = toWorld(R.logo.dot[0], R.logo.dot[1]); dot = new THREE.Mesh(new THREE.CircleGeometry(R.logo.dot[2] * S, 128).rotateX(-Math.PI / 2), flat(ACCENT)); dot.position.set(c.x, 0.007, c.z); }
  if (R.logo.kind === 'block') { const h = R.mark.size, w = h * R.logo.aspect, r = w * 0.09, s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); dot = new THREE.Mesh(new THREE.ShapeGeometry(s, 24).rotateX(-Math.PI / 2), flat(ACCENT)); dot.position.set(R.mark.x, 0.007, R.mark.z); }
  if (dot) scene.add(dot);
  if (art) { // any other logo: ink spreads out from where the slab stood until the whole mark is there
    const h = R.mark.size, w = h * R.logo.aspect, k = 2048 / Math.max(w, h), c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); const g = c.getContext('2d') as G, tex = texture(c); let was = -1;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); m.position.set(R.mark.x, 0.006, R.mark.z); scene.add(m);
    const cx = Math.min(c.width, Math.max(0, (plan.slab.x - R.mark.x + w / 2) * k)), cy = Math.min(c.height, Math.max(0, (plan.slab.z - R.mark.z + h / 2) * k)), far = Math.hypot(Math.max(cx, c.width - cx), Math.max(cy, c.height - cy)) * 1.12;
    spread = (p) => { m.visible = p > 0; if (p === was || !p) return; was = p; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, c.width, c.height); g.drawImage(art, 0, 0, c.width, c.height); if (p < 1) { const r = far * p, f = g.createRadialGradient(cx, cy, r * 0.9, cx, cy, r); f.addColorStop(0, '#000'); f.addColorStop(1, 'rgba(0,0,0,0)'); g.globalCompositeOperation = 'destination-in'; g.fillStyle = f; g.fillRect(0, 0, c.width, c.height); } tex.needsUpdate = true; };
  }

  return { scene, pose: (t) => {
    const frame = Math.round(t * FPS);
    for (const s of screens) {
      const y = span(t, s.d.up, 0.85, 'arrive') - span(t, s.down, 0.42, 'smooth') + (again ? span(t, again.at, 1, 'arrive') - span(t, again.back, 0.6, 'smooth') : 0); s.panel.position.y = SCREEN.h / 2 - (1 - y) * (SCREEN.h + 0.03); s.panel.visible = y > 0;
      s.words.forEach((w, i) => w(t, s.d.out, i));
      if (s.panel.visible && s.last !== frame) { s.last = frame; paintScreen(s.g, frame / FPS, s.d, img); s.tex.needsUpdate = true; }
      if (s.hand) {
        const k = s.d.pointer; let i = 0; while (i < k.length - 2 && t > k[i + 1].t) i++; const a = k[i], z = k[i + 1], p = span(t, a.t, z.t - a.t, 'hand'), X = a.x + (z.x - a.x) * p, Y = a.y + (z.y - a.y) * p;
        let lift = 0.07; k.forEach((q, j) => { if (q.down) lift -= 0.055 * span(t, q.t - 0.08, 0.08) * (1 - span(t, k[j + 1]?.held ? k[j + 1].t : q.t + 0.06, 0.12)); });
        s.hand.visible = t > k[0].t && t < k[k.length - 1].t && s.panel.visible; s.hand.position.set((X - 0.5) * SCREEN.w, s.panel.position.y + (0.5 - Y) * SCREEN.h, SCREEN.d / 2 + lift);
      }
    }
    if (pics) {
      cards.forEach((a, i) => { const y = span(t, pics.up + i * 0.055, 0.7, 'arrive') - span(t, pics.down + i * 0.03, 0.42) + span(t, pics.again + i * 0.05, 0.7, 'arrive') - span(t, a.gone, 0.4); a.m.position.y = ART / 2 - (1 - y) * (ART + 0.03); a.m.visible = y > 0; a.m.rotation.y = a.p.yaw - Math.PI * span(t, pics.turn + i * 0.1282, 0.62, 'swoop'); });
      artWords.forEach((w, i) => w(t, pics.out, i));
    }
    const s = span(t, R.sink, 0.5); if (body) { const b = body(t); keep.position.set(b.x, 0, b.z); keep.rotation.y = b.yaw; keep.scale.set(b.w / KEEP.w, b.h / KEEP.h, b.d / KEEP.d); keep.position.y = b.y + b.h / 2 - s * (b.h + 0.03); } else keep.position.y = KEEP.h / 2 - s * (KEEP.h + 0.03); keep.visible = s < 1; bricks?.(t);
    pens.forEach((pen, i) => pen(span(t, R.ink.at[i], R.ink.len * (i ? 0.86 : 1), 'ink'))); spread?.(span(frame / FPS, R.ink.at[0], R.ink.len, 'ink')); // painted once for each frame
    if (dot) { const o = span(t, R.ink.dot, 0.7, 'arrive'); dot.visible = o > 0; dot.scale.setScalar(Math.max(0.001, o)); }
  } };
};
=====FILE src/stage/index.ts 9c373d0b79b3d399=====
// The scenes that can stand on the stage in any order. Each one is built once and then posed for an instant t. The block of
// the brand's colour is not drawn here: it goes from scene to scene and plays a part in each of them.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { E, span } from '../ease';
import { sheet } from '../hook';
import { KEEP } from '../floor';
import { ACCENT, INK, PRINT, TYPE, type Body, type Brick, type Page, type Room } from '../plan';
import { texture } from '../render3d';
import { lum, mix, readable } from '../colour';
import { backs, board, DARK, drawn, label, letters, many, ON_WHITE, painted, sign, stay, wide, white, wrap, write, type G, type Kit } from './kit';
import { relief } from './outline';
import { crowd, me, MAZE, maze, PINS, PRINTS, rnd, SHEET, sheets, splitAt } from './layout';

type Of<D> = Extract<Brick, { do: D }>;
const box = (w: number, h: number, d: number, r = 0.012) => new RoundedBoxGeometry(w, h, d, 3, r), lambert = (color: string) => new THREE.MeshLambertMaterial({ color });
const solid = (k: Kit, geo: THREE.BufferGeometry, mat: THREE.Material | THREE.Material[]) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; k.o.add(m); return m; };
const mixed = (a: number, b: number, p: number) => a + (b - a) * p;
/** A name plate that leans back in front of a thing, like a price in a shop window. */
const plate = (k: Kit, s: string, w: number, x: number, z: number, y = 0) => {
  const h = 0.32, size = Math.min(210, (w * 900) / (wide(document.createElement('canvas').getContext('2d') as G, s, 210, TYPE.weight) / 210)), m = board(w, h, 0.03, painted(w, h, (g) => { g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, w * 1000, h * 1000); write(g, s, (w * 1000 - wide(g, s, size, TYPE.weight)) / 2, h * 500 + size * 0.34, size, TYPE.weight, PRINT); }, 0.7), k); m.rotation.x = -0.55; m.position.set(x, 0, z);
  return (p: number) => { m.visible = p > 0; m.position.y = y + 0.15 - (1 - p) * 0.42; };
};

const MAKE: { [D in Brick['do']]: (b: Of<D>, k: Kit) => (t: number) => void } = {
  // ---- letters of thick paper stand up, word by word, while the block runs along like a cursor
  words: (b, k) => {
    const front = lambert(INK), hot = lambert(ACCENT), side = lambert(DARK ? '#8d8b84' : '#d6d4cb'), step = () => (DARK ? lambert('#29292c') : white()), all = b.words.map((w) => { const m = letters(w.d, w.accent ? hot : front, side); m.position.set(w.x, -9, w.z); k.o.add(m); return m; }), tiers = b.tiers.map((q) => solid(k, box(q.w, q.y, 0.62), step()));
    return (t) => { tiers.forEach((m, i) => { const q = b.tiers[i], p = stay(t, b.up + 0.1 * i, b.out + 0.12); m.visible = p > 0; m.position.set(0, q.y / 2 - (1 - p) * (q.y + 0.03), q.z); }); all.forEach((m, i) => { const w = b.words[i], p = span(t, w.at - 0.17, 0.72, 'arrive') - span(t, b.out + i * 0.03, 0.36, 'leave'); m.visible = p > 0; m.position.y = w.y - (1 - p) * 1.32; }); };
  },
  // ---- a number on flip cards, like the board of an old railway station
  number: (b, k) => {
    const W = 0.84, H = 0.62, ink = DARK ? PRINT : '#f8f7f3', ground = DARK ? '#fdfcfa' : '#1c1c1a', face = (g: G, c: string, x: number, w: number, color: string) => { const z = Math.min(1180, (w * 860) / (wide(g, c, 1000, TYPE.weight) / 1000)); write(g, c, x + (w * 1000 - wide(g, c, z, TYPE.weight)) / 2, 630 + (z * TYPE.cap) / 2, z, TYPE.weight, color); };
    const atlas = painted(W * 10, H * 2 + 0.02, (g) => { g.fillStyle = ground; g.fillRect(0, 0, 8400, 1260); for (let d = 0; d < 10; d++) face(g, `${d}`, d * 840, W, ink); }, 0.45), half = () => { const x = atlas.clone(); x.needsUpdate = true; return x; }, rim = lambert(DARK ? '#d9d7cf' : '#2a2a27'), PIN = 0.055;
    const at = (x: THREE.Texture, d: number, top: boolean, back = false) => { x.repeat.set(back ? -0.1 : 0.1, back ? -0.5 : 0.5); x.offset.set(d / 10 + (back ? 0.1 : 0), back ? (top ? 1 : 0.5) : top ? 0.5 : 0); };
    const cards = b.cards.map((c) => {
      const o = new THREE.Group(); o.position.x = c.x; k.o.add(o); const post = new THREE.Mesh(box(c.w, 1.4, 0.1), k.edge); post.castShadow = post.receiveShadow = true; o.add(post);
      if (!/\d/.test(c.c)) { const w = c.w - 0.08, m = new THREE.Mesh(box(w, 1.27, 0.03, 0.01), [rim, rim, rim, rim, new THREE.MeshLambertMaterial({ map: painted(w, 1.26, (g) => { g.fillStyle = ground; g.fillRect(0, 0, w * 1000, 1260); face(g, c.c, 0, w, ACCENT); }, 0.45) }), rim]); m.position.z = PIN + 0.012; m.castShadow = m.receiveShadow = true; o.add(m); return { o, c, pose: () => {} }; }
      const tops = [half(), half(), half(), half()], plate = (front: THREE.Texture, back?: THREE.Texture) => { const m = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.014).translate(0, H / 2 + 0.006, 0), [rim, rim, rim, rim, new THREE.MeshLambertMaterial({ map: front }), back ? new THREE.MeshLambertMaterial({ map: back }) : rim]); m.castShadow = m.receiveShadow = true; o.add(m); return m; };
      const up = plate(tops[0]), low = plate(tops[1]), flap = plate(tops[2], tops[3]); up.position.z = PIN; low.position.set(0, -H - 0.012, PIN); flap.position.z = PIN + 0.012;
      return { o, c, pose: (t: number) => {
        const u = Math.min(1, Math.max(0, (t - c.at) / c.len)), p = c.n * (1 - (1 - u) ** 2.2), j = Math.min(c.n, Math.floor(p + 1e-6)), f = j === c.n ? 0 : p - j, d = (((+c.c - c.n + j) % 10) + 10) % 10, e = (d + 1) % 10;
        at(tops[0], f ? e : d, true); at(tops[1], d, false); flap.visible = f > 0; if (f) { at(tops[2], d, true); at(tops[3], e, false, true); flap.rotation.x = Math.PI * f ** 1.45; }
      } };
    });
    return (t) => cards.forEach(({ o, c, pose }, i) => { const p = stay(t, b.up + i * 0.06, b.out + i * 0.03); o.visible = p > 0; o.position.y = 0.7 - (1 - p) * 1.45; if (o.visible) pose(t); void c; });
  },
  // ---- the block walks along a line and at every station a sign comes up
  timeline: (b, k) => {
    const all = b.items.map((q) => { const m = board(b.w, b.h, 0.05, label(q, b.w, b.h, q.image ? k.img[q.image] : undefined, 0.5), k); m.position.set(q.x, -9, -0.72); m.rotation.y = -0.1; const tick = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.42).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: INK })); tick.position.set(q.x, 0.0045, 0.36); k.o.add(tick); return { q, m, tick }; }); let far = -1.9; const line = drawn(k, b.line, INK, 0.05, 0.004, (t) => ({ x: (far = Math.max(far, k.body(t).x)), z: 0.36 })); // straight, also when the block still comes from the scene before
    return (t) => { const o = span(t, b.out + 0.1, 0.4); line(o < 1 ? t : -1e9); const x = k.body(t).x; all.forEach(({ q, m, tick }, i) => { const p = stay(t, q.at, b.out + 0.02 * i, 0.85); m.visible = p > 0; m.position.y = b.h / 2 - (1 - p) * (b.h + 0.04); const s = Math.min(1, Math.max(0, (x - q.x + 0.25) / 0.3)) * (1 - o); tick.visible = s > 0; tick.scale.z = Math.max(0.001, s); }); };
  },
  // ---- bars of paper, and the block grows to be the one that matters
  bars: (b, k) => {
    const all = b.items.map((q) => ({ q, m: q.accent ? null : solid(k, box(b.w, 1, 0.42), white()), top: sign(q.text, 0.36, q.accent ? (DARK ? ACCENT : ON_WHITE) : INK, TYPE.strong), name: plate(k, q.name, b.w + 0.26, q.x, 0.62) })); all.forEach((x) => k.o.add(x.top));
    return (t) => all.forEach(({ q, m, top, name }, i) => { const p = span(t, q.at, 0.95, 'arrive') - span(t, b.out + i * 0.03, 0.42), h = m ? q.h * p : k.body(t).h; if (m) { m.visible = p > 0; m.scale.y = Math.max(0.001, h); m.position.set(q.x, h / 2, 0); } const o = span(t, b.out - 0.15, 0.4); top.visible = p > 0.02 && o < 1; top.position.set(q.x, Math.max(m ? h : Math.min(h, q.h), 0.24 * p) * (1 - o) + 0.1 - 0.7 * o, 0.1); name(stay(t, b.up + 0.15 + i * 0.07, b.out + i * 0.03, 0.7)); });
  },
  // ---- cards are dealt from a stack
  cards: (b, k) => {
    const rear = backs(b.items.map((q) => q.back), b.w, b.h, 0.5), all = b.items.map((q, i) => ({ q, m: board(b.w, b.h, 0.05, label(q, b.w, b.h, q.image ? k.img[q.image] : undefined, 0.5, i), k, rear[i]) }));
    return (t) => all.forEach(({ q, m }, i) => { const y = stay(t, b.up + i * 0.03, b.out + i * 0.04), p = span(t, q.at, 0.85, 'swoop'); m.visible = y > 0; m.position.set(q.x * p, b.h / 2 - (1 - y) * (b.h + 0.04), mixed(-0.07 * i, q.z, p) + 0.5 * 4 * p * (1 - p)); m.rotation.y = q.yaw * p + (b.flip === null ? 0 : Math.PI * span(t, b.flip + i * 0.11, 0.7, 'swoop')); });
  },
  // ---- a question is typed, and the answer comes word by word
  chat: (b, k) => {
    const W = 3.4, H = b.h, c = document.createElement('canvas'), S = 0.6; c.width = W * 1000 * S; c.height = H * 1000 * S; const g = c.getContext('2d') as G, tex = texture(c), sheetOf = board(W, H, 0.05, tex, k), m = 190; let last = -1;
    const ask = Math.min(170, (170 * (W * 1000 - 2 * m - 340)) / Math.max(1, wide(g, b.ask, 170, TYPE.weight))), bubble = (y: number, typed: string, p: number) => { const w = wide(g, typed, ask, TYPE.weight), bw = mixed(W * 1000 - 2 * m, wide(g, b.ask, ask, TYPE.weight) + 200, p), x = W * 1000 - m - bw; g.fillStyle = `rgba(239,237,230,${p})`; g.strokeStyle = `rgba(196,194,186,${1 - p})`; g.lineWidth = 7; g.beginPath(); g.roundRect(x, y, bw, 280, 90); g.fill(); g.stroke(); write(g, typed, x + 100, y + 140 + ask * 0.35, ask, TYPE.weight, PRINT); return x + 100 + w; };
    const icon = b.image ? k.img[b.image] : null, in_ = icon ? 330 : 0, side = 235;
    const paint = (t: number) => {
      g.setTransform(S, 0, 0, S, 0, 0); g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, W * 1000, H * 1000); const n = b.keys.filter((x) => x <= t).length, p = span(t, b.enter, 0.6, 'swoop'), y = mixed(H * 1000 - m - 280, m, p), x = bubble(y, b.ask.slice(0, n), p);
      if (p === 0) { g.fillStyle = ACCENT; g.fillRect(x + 22, y + 140 - ask * 0.52, ask * 0.42, ask * 1.04); }
      if (icon) { const a = E.arrive(Math.min(1, Math.max(0, (t - b.enter - 0.35) / 0.62))), z = side / Math.max(icon.width, icon.height), y0 = 330 + m + b.size * 0.75 - side / 2; if (a > 0) { g.save(); g.beginPath(); g.rect(m - 20, y0 - 12, side + 40, side + 24); g.clip(); g.drawImage(icon, m + (side - icon.width * z) / 2, y0 + (side - icon.height * z) / 2 + (1 - a) * (side + 30), icon.width * z, icon.height * z); g.restore(); } }
      b.answer.forEach((l, i) => { const base = 330 + m + b.size * (1.1 + i * 1.18); let q = m + in_; for (const w of l) { const a = E.arrive(Math.min(1, Math.max(0, (t - w.at + 0.17) / 0.62))), wd = wide(g, w.w, b.size, TYPE.strong); if (a > 0) { g.save(); g.beginPath(); g.rect(q - 20, base - b.size * 0.98, wd + 40, b.size * 1.24); g.clip(); write(g, w.w, q, base + (1 - a) * b.size * 1.28, b.size, TYPE.strong, w.color ?? PRINT); g.restore(); } q += wd + b.size * 0.24; } }); tex.needsUpdate = true;
    };
    return (t) => { const p = stay(t, b.up, b.out); sheetOf.visible = p > 0; sheetOf.position.y = H / 2 - (1 - p) * (H + 0.04); const f = Math.round(t * 60); if (sheetOf.visible && f !== last) { last = f; paint(f / 60); } };
  },
  // ---- the real symbol, cut out of thick board: the block stands before it like a curtain and goes aside
  symbol: (b, k) => {
    const m = relief(k.img[b.image], b.w, b.h, b.deep); k.o.add(m);
    return (t) => { const p = span(t, b.at - 0.3, 0.05, 'even') - span(t, b.out, 0.5, 'smooth'); m.visible = p > 0; m.position.y = -(1 - p) * (b.h + 0.05); };
  },
  // ---- a real page of the web stands there as a sheet, and a marker runs over the words that count
  page: (b, k) => {
    const i = k.img[b.image], c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d', { willReadFrequently: true }) as G; g.drawImage(i, 0, 0); const W = c.width, H = c.height, tex = texture(c), m = board(b.w, b.h, 0.04, null, k); (m.material as THREE.Material[])[4] = new THREE.MeshLambertMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.12 });
    const inks = b.marks.map((q) => { const d = g.getImageData(Math.round(q.x * W), Math.round(q.y * H), Math.max(1, Math.round(q.w * W)), Math.max(1, Math.round(q.h * H))).data; let s = 0; for (let j = 0; j < d.length; j += 16) s += 0.2126 * d[j] + 0.7152 * d[j + 1] + 0.0722 * d[j + 2]; const light = s / (d.length / 16) > 128; return { light, color: light ? readable(mix(ACCENT, '#ffffff', 0.3), '#141413', 9) : lum(ACCENT) > 0.18 ? mix(ACCENT, '#000000', 0.5) : ACCENT }; }), name = plate(k, b.host, Math.min(1.9, 0.3 + b.host.length * 0.1), -b.w / 2 + 1.05, 0.42); let was = -1;
    const paint = (t: number) => { g.globalCompositeOperation = 'source-over'; g.drawImage(i, 0, 0); b.marks.forEach((q, j) => { const p = span(t, q.at, q.len, 'glide'); if (!p) return; const x = (q.x - 0.004) * W, y = (q.y + q.h * 0.04) * H, h = q.h * H * 0.92; g.globalCompositeOperation = inks[j].light ? 'multiply' : 'screen'; g.fillStyle = inks[j].color; g.beginPath(); g.roundRect(x, y, Math.max(1, (q.w + 0.008) * W * p), h, h * 0.1); g.fill(); }); tex.needsUpdate = true; };
    return (t) => { const f = Math.round(t * 60) / 60, p = stay(t, b.up, b.out, 0.9), s = b.marks.reduce((a, q) => a + span(f, q.at, q.len, 'glide'), 0); m.visible = p > 0; m.position.y = b.h / 2 - (1 - p) * (b.h + 0.04); if (m.visible && s !== was) { was = s; paint(f); } /* once for each frame, not for each of its 64 passes: the page is large, and sending it to the graphics chip is slow */ name(stay(t, b.up + 0.4, b.out, 0.7)); };
  },
  // ---- real pictures as prints with a white margin, what they show stands below them
  photos: (b, k) => {
    const all = b.items.map((q) => { const i = k.img[q.image], M = PRINTS.margin * 1000, W = q.w * 1000, H = q.h * 1000, pw = W - 2 * M, ph = H - M - (q.name ? PRINTS.foot * 1000 : M), s = Math.min(2.2, Math.max(0.5, i.width / pw)), x = painted(q.w, q.h, (g) => {
      g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, W, H); g.imageSmoothingQuality = 'high'; g.drawImage(i, M, M, pw, ph); g.strokeStyle = 'rgba(20,20,19,0.16)'; g.lineWidth = 3; g.strokeRect(M, M, pw, ph); if (q.name) { const z = Math.min(158, (pw * 158) / wide(g, q.name, 158, TYPE.weight)); write(g, q.name, M, H - PRINTS.foot * 500 + z * TYPE.cap * 0.5, z, TYPE.weight, PRINT); }
    }, s), m = board(q.w, q.h, 0.05, null, k); (m.material as THREE.Material[])[4] = new THREE.MeshLambertMaterial({ map: x, emissive: '#ffffff', emissiveMap: x, emissiveIntensity: 0.1 }); m.position.set(q.x, -9, q.z); m.rotation.y = q.yaw; return { q, m }; });
    return (t) => all.forEach(({ q, m }, i) => { const p = stay(t, q.at, b.out + i * 0.05, 0.9); m.visible = p > 0; m.position.y = q.h / 2 - (1 - p) * (q.h + 0.04); });
  },
  // ---- a wall of tall slats with the light behind it; they turn, from the middle outwards, and the light comes in
  gate: (b, k) => {
    const w = 0.5, H = 2.35, f = many(k.o, box(w + 0.012, H + 0.06, 0.055, 0.008), white(), b.n), mid = (b.n - 1) / 2;
    return (t) => { for (let i = 0; i < b.n; i++) { const d = Math.abs(i - mid), p = stay(t, b.up + d * 0.018, b.out + d * 0.012), a = span(t, b.open + d * 0.075, 1.25, 'swoop') * 1.5; f.put(i, (i - mid) * w, H / 2 - (1 - p) * (H + 0.04), 0, i < mid ? -a : a); } f.m.visible = t > b.up; f.done(); };
  },
  // ---- papers lie about in a mess, then every one flies to its place
  order: (b, k) => {
    const kinds = (['article', 'table', 'mail', 'code', 'article'] as Page['kind'][]).map((kind, i) => { const ids = sheets.map((_, j) => j).filter((j) => sheets[j].kind === i), top = new THREE.MeshLambertMaterial({ map: sheet({ kind, brand: '', title: [''] }, i + 3).tex }); return { ids, f: many(k.o, new THREE.BoxGeometry(SHEET.w, 0.006, SHEET.h), [k.edge, k.edge, top, k.edge, k.edge, k.edge], ids.length) }; });
    return (t) => { for (const { ids, f } of kinds) { f.m.visible = t > b.up; ids.forEach((i, j) => { const s = sheets[i], q = span(t, b.up + rnd(i, 8) * 0.7, 1.1, 'arrive'), p = span(t, b.at + s.late, 1, 'swoop'), z = 1 - span(t, b.out + rnd(i, 9) * 0.2, 0.3, 'leave'), far = 1 + 1.9 * (1 - q); f.put(j, mixed(s.x0 * far, s.x, p), mixed(s.y, 0.006, p) + 1.5 * p * (1 - p), mixed(s.z0 * far, s.z, p), s.turn * (1 - p) + (1 - q) * 1.4, s.tilt * (1 - p) * 0 + Math.sin(p * Math.PI) * 0.35, 0, z || 0.0001, 1, z || 0.0001); }); f.done(); } };
  },
  // ---- all turn together, on the beat; one does not. Then all look at it
  crowd: (b, k) => {
    const f = many(k.o, box(0.34, 0.7, 0.07, 0.01), white(), crowd.length - 1), all = crowd.filter((c) => c !== me);
    return (t) => { f.m.visible = t > b.up; all.forEach((c, i) => { const wave = (c.c + c.r) * 0.012, p = stay(t, b.up + wave * 1.6, b.out + wave * 0.6), q = span(t, b.at + Math.hypot(c.x - me.x, c.z - me.z) * 0.07, 0.8, 'swoop'); let a = b.turns.reduce((s, x) => s + (Math.PI / 2) * span(t, x + wave, 0.42, 'swoop'), 0); const to = Math.atan2(me.x - c.x, me.z - c.z), d = Math.atan2(Math.sin(to - a), Math.cos(to - a)); a += d * q; f.put(i, c.x, 0.35 - (1 - p) * 0.74, c.z, a); }); f.done(); };
  },
  // ---- the long way through a maze; then its walls go and the way is straight
  maze: (b, k) => {
    const W = maze.walls, f = many(k.o, box(MAZE.cell + 0.055, MAZE.h, 0.055, 0.008), white(), W.length), long = drawn(k, [b.line[0], b.fall], DARK ? '#6d6b64' : '#b3b1a8', 0.05, 0.004), straight = drawn(k, [b.fall, b.line[1]], ACCENT, 0.085, 0.006), here = k.body(b.fall);
    return (t) => { const o = t > b.out + 0.25; f.m.visible = t > b.up; W.forEach((w, i) => { const p = span(t, b.up + (w.x + 6) * 0.035, 0.7, 'arrive') - span(t, b.fall + Math.hypot(w.x - here.x, w.z - here.z) * 0.055, 0.5, 'smooth'); f.put(i, w.x, MAZE.h / 2 - (1 - p) * (MAZE.h + 0.03), w.z, w.along ? 0 : Math.PI / 2); }); f.done(); long(o ? -1e9 : t); straight(o ? -1e9 : t); };
  },
  // ---- one becomes two, two become four
  grow: (b, k) => {
    const n = b.splits.length, N = 2 ** n, f = many(k.o, box(0.34, 0.68, 0.07, 0.01), white(), N - 1), at = b.splits.map((_, j) => splitAt(j));
    return (t) => { const p = b.splits.map((s, j) => span(t, s, Math.max(0.34, 0.62 - j * 0.035), 'swoop')); f.m.visible = t > b.splits[0]; for (let i = 1; i < N; i++) { let x = 0, z = 0, top = 0; for (let j = 0; j < n; j++) if (i & (1 << j)) { x += at[j].x * p[j]; z += at[j].z * p[j]; top = j; } const o = span(t, b.out + Math.hypot(x, z) * 0.02, 0.4), y = 0.34 - o * 0.72; f.put(i - 1, x, t < b.splits[top] ? -5 : y, z); } f.done(); };
  },
  // ---- a field of pins moves like water, then a word rises out of it
  wave: (b, k) => {
    const { cols, rows, gap } = PINS, c = document.createElement('canvas'), q = 6; c.width = cols * q; c.height = rows * q; const g = c.getContext('2d', { willReadFrequently: true }) as G, fat = Math.max(700, TYPE.strong), z = Math.min(rows * q * 0.98, (cols * q * 0.94) / (wide(g, b.word, 100, fat) / 100)); write(g, b.word, (cols * q - wide(g, b.word, z, fat)) / 2, (rows * q) / 2 + z * TYPE.cap * 0.5, z, fat, '#000');
    const px = g.getImageData(0, 0, c.width, c.height).data, on = (i: number, j: number) => { let s = 0; for (let y = 0; y < q; y++) for (let x = 0; x < q; x++) s += px[((j * q + y) * c.width + i * q + x) * 4 + 3]; return s / (q * q * 255); }, all = Array.from({ length: cols * rows }, (_, n) => { const i = n % cols, j = Math.floor(n / cols), a = on(i, j); return { x: (i - (cols - 1) / 2) * gap, z: (j - (rows - 1) / 2) * gap, a }; }), hot = lambert('#ffffff'), pin = () => new THREE.BoxGeometry(gap * 0.88, 1, gap * 0.88).translate(0, -0.5, 0), field = all.filter((x) => x.a < 0.42), word = all.filter((x) => x.a >= 0.42), F = many(k.o, pin(), white(), field.length), O = many(k.o, pin(), hot, word.length), pale = new THREE.Color('#fbfaf7'), strong = new THREE.Color(DARK ? ACCENT : ACCENT);
    const sea = (x: number, y: number, t: number) => 0.21 + 0.1 * Math.sin(x * 1.15 - t * 2.3 + 0.7 * Math.sin(y * 1.3 + t * 0.9)) + 0.055 * Math.sin(x * 0.55 + y * 1.9 + t * 1.7) + 0.03 * Math.sin(x * 2.9 - y * 1.1 - t * 3.1);
    return (t) => { const c1 = span(t, b.at + 0.35, 0.9); hot.color.copy(pale).lerp(strong, c1); for (const [set, f, h] of [[field, F, 0.05], [word, O, 0.44]] as const) { f.m.visible = t > b.up; set.forEach((s, i) => { const y = stay(t, b.up + Math.hypot(s.x, s.z) * 0.05, b.out + Math.abs(s.x) * 0.02, 0.8, 0.4), p = span(t, b.at + (s.x + 6) * 0.045, 0.9, 'swoop'); f.put(i, s.x, mixed(sea(s.x, s.z, t), h, p) * y + (y - 1) * 0.02, s.z); }); f.done(); } };
  },
  // ---- two sides and a gap; planks close it and the block goes over
  bridge: (b, k) => {
    const W = 3.5, H = 0.86, side = (s: string, x: number) => { const m = solid(k, box(W, H, 1.9), [k.edge, k.edge, k.edge, k.edge, new THREE.MeshLambertMaterial({ map: painted(W, H, (g) => { g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, W * 1000, H * 1000); const z = Math.min(430, (W * 780) / (wide(g, s, 100, TYPE.strong) / 100)); write(g, s, (W * 1000 - wide(g, s, z, TYPE.strong)) / 2, H * 500 + z * TYPE.cap * 0.5, z, TYPE.strong, PRINT); }, 0.5) }), k.edge]); m.position.x = x; return m; }, two = [side(b.names[0], -3.6), side(b.names[1], 3.6)], n = b.planks.length, gap = 3.7 / n, f = many(k.o, box(gap - 0.03, 0.09, 1.35, 0.01), white(), n);
    return (t) => { two.forEach((m, i) => { const p = stay(t, b.up + i * 0.12, b.out + i * 0.05); m.visible = p > 0; m.position.y = H / 2 - (1 - p) * (H + 0.04); }); f.m.visible = t > b.up; b.planks.forEach((s, i) => { const p = span(t, s, 0.7, 'arrive') - span(t, b.out, 0.4); f.put(i, -1.85 + (i + 0.5) * gap, H - 0.05 - (1 - p) * (H + 0.1), 0, 0, (1 - p) * -0.5); }); f.done(); };
  },
  // ---- steps rise one after the other and the block climbs them
  stairs: (b, k) => {
    const all = b.items.map((q, i) => { const H = b.rise * (i + 1), m = solid(k, box(b.w, H, 1.15), [k.edge, k.edge, k.edge, k.edge, new THREE.MeshLambertMaterial({ map: painted(b.w, H, (g) => { g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, b.w * 1000, H * 1000); const z = Math.min(215, (b.w * 840) / (Math.max(...q.name.split(/\s+/).map((w) => wide(g, w, 100, TYPE.weight))) / 100)); wrap(g, q.name, b.w * 860, z, TYPE.weight).slice(0, 2).forEach((l, j) => write(g, l, b.w * 70, 95 + z * (0.72 + j * 1.05), z, TYPE.weight, PRINT)); }, 0.5) }), k.edge]); return { q, m, H, x: (i - (b.items.length - 1) / 2) * b.w }; });
    return (t) => all.forEach(({ q, m, H, x }, i) => { const p = span(t, q.at, 0.85, 'arrive') - span(t, b.out + i * 0.04, 0.45); m.visible = p > 0; m.position.set(x, H / 2 - (1 - p) * (H + 0.04), 0); });
  },
  // ---- a sundial: the shadow of the block goes round while the light moves
  time: (b, k) => {
    const n = b.marks.length, R = 2.75, flat = (geo: THREE.BufferGeometry, color: string, tex?: THREE.Texture) => { const m = new THREE.Mesh(geo.rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color, map: tex ?? null, transparent: true })); m.receiveShadow = true; m.position.y = 0.005; k.o.add(m); return m; }, ring = flat(new THREE.RingGeometry(R - 0.02, R + 0.02, 160), INK), ticks = Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2, big = i % Math.round(60 / Math.max(1, n)) === 0, m = flat(new THREE.PlaneGeometry(big ? 0.05 : 0.022, big ? 0.3 : 0.14), INK); m.position.set(Math.sin(a) * (R - (big ? 0.17 : 0.09)), 0.005, -Math.cos(a) * (R - (big ? 0.17 : 0.09))); m.rotation.y = -a; return m; });
    const names = b.marks.map((s, i) => { const a = (i / n) * Math.PI * 2, size = 0.42, g = document.createElement('canvas').getContext('2d') as G, w = wide(g, s, 420, TYPE.strong) / 1000 + 0.1, m = flat(new THREE.PlaneGeometry(w, size * 1.3), '#ffffff', painted(w, size * 1.3, (q) => write(q, s, 50, 420, 420, TYPE.strong, INK), 0.5)); m.position.set(Math.sin(a) * (R + 0.42 + (Math.abs(Math.sin(a)) * w) / 2), 0.005, -Math.cos(a) * (R + 0.42)); return m; });
    return (t) => { const p = stay(t, b.up, b.out), s = Math.max(0.001, p); for (const m of [ring, ...ticks, ...names]) m.visible = p > 0; ring.geometry.setDrawRange(0, 6 * Math.round(160 * s)); ticks.forEach((m, i) => { const q = Math.max(0.001, stay(t, b.up + 0.2 + i * 0.012, b.out)); m.scale.z = q; }); names.forEach((m, i) => { const q = Math.max(0.001, stay(t, b.up + 0.35 + i * 0.05, b.out)); m.scale.set(1, 1, q); }); };
  },
};

/** Builds the scenes of the stage. The answer poses them all. */
export const loadStage = (scene: THREE.Scene, { bricks, again }: NonNullable<Room['stage']>, img: Kit['img'], edge: THREE.Material, body: (t: number) => Body, block: THREE.Mesh) => {
  const all = bricks.map((b) => {
    const o = new THREE.Group(); o.position.set(b.spot.x, 0, b.spot.z); o.rotation.y = b.spot.yaw; scene.add(o); const c = Math.cos(b.spot.yaw), s = Math.sin(b.spot.yaw);
    const seen = (t: number): Body => { const w = body(t), x = w.x - b.spot.x, z = w.z - b.spot.z; return { ...w, x: c * x - s * z, z: s * x + c * z, yaw: w.yaw - b.spot.yaw }; };
    const pose = (MAKE[b.do] as (b: Brick, k: Kit) => (t: number) => void)(b, { o, img, body: seen, edge }), last = again && b.out >= again.back ? again : null, full = last ? last.leave : b.do === 'maze' ? b.fall - 0.05 : b.out - 0.45, w = seen(full), twin = again ? block.clone() : null; if (twin) { twin.position.set(w.x, w.y + w.h / 2, w.z); twin.rotation.y = w.yaw; twin.scale.set(w.w / KEEP.w, w.h / KEEP.h, w.d / KEEP.d); twin.visible = false; o.add(twin); }
    return { b, o, pose, full, twin, last };
  });
  return (t: number) => all.forEach(({ b, o, pose, full, twin, last }, i) => {
    const p = again && t >= again.at ? span(t, again.at + 0.07 * (all.length - 1 - i), 1, 'arrive') - span(t, again.back + 0.04 * i, 0.7, 'smooth') : 0; if (twin) twin.visible = p > 0;
    if (last && twin) { const down = span(t, last.back, 0.7, 'smooth'); twin.visible = t >= full; o.visible = t >= b.up - 0.2 && down < 1; o.position.y = -3.2 * down; if (o.visible) pose(Math.min(t, full)); } // the last scene never goes down: the block leaves it, and a copy stays
    else if (p > 0) { o.visible = true; o.position.y = -3.2 * (1 - p); pose(full); } else { o.visible = t >= b.up - 0.2 && t <= b.out + 1.6; o.position.y = 0; if (o.visible) pose(t); }
  });
};
=====FILE src/stage/kit.ts 81397b2f05cce8f3=====
// What the scenes of the stage are made of: printed cards, letters that stand, fields of many equal things, drawn lines.
import * as THREE from 'three';
import { PRINTS } from './layout';
import { lum, readable } from '../colour';
import { span } from '../ease';
import { ACCENT, font, INK, LABEL, PAPER, PRINT, TYPE, type Body, type Print } from '../plan';
import { paperMaterial, slab, texture } from '../render3d';

export type G = CanvasRenderingContext2D;
export type Kit = { o: THREE.Group; img: Record<string, HTMLImageElement>; /** the block, seen from this scene's own spot */ body: (t: number) => Body; edge: THREE.Material };
export const DARK = lum(PAPER) < 0.2, ON_WHITE = readable(ACCENT, '#ffffff', 3), SOFT = '#77756d';
/** Comes up at `up`, goes at `out`. */
export const stay = (t: number, up: number, out: number, len = 0.8, off = 0.45) => span(t, up, len, 'arrive') - span(t, out, off, 'smooth');

// ---- print: one unit of the world is 1000 points on a picture ------------------------------------------------------------------------
export const painted = (w: number, h: number, draw: (g: G) => void, k = 0.42) => { const c = document.createElement('canvas'); c.width = Math.round(w * 1000 * k); c.height = Math.round(h * 1000 * k); const g = c.getContext('2d') as G; g.scale(k, k); draw(g); return texture(c); };
const track = (size: number, k = -0.03) => `${(k + TYPE.track) * size}px`;
export const wide = (g: G, s: string, size: number, weight: number) => { g.font = font(size, weight); g.letterSpacing = track(size); return g.measureText(s).width; };
export const write = (g: G, s: string, x: number, y: number, size: number, weight: number, color: string) => { const w = wide(g, s, size, weight); g.fillStyle = color; g.fillText(s, x, y); return w; };
/** Breaks a text into lines of at most `w` points. */
export const wrap = (g: G, s: string, w: number, size: number, weight: number) => { const out: string[] = []; for (const x of s.split(/\s+/)) { const l = out[out.length - 1]; if (l !== undefined && wide(g, `${l} ${x}`, size, weight) <= w) out[out.length - 1] = `${l} ${x}`; else out.push(x); } return out; };
/** The largest size at which a text fits into a box, in at most `lines` lines. */
export const fitted = (g: G, s: string, w: number, max: number, lines: number, weight: number) => { let size = max; for (;;) { const l = wrap(g, s, w, size, weight); if ((l.length <= lines && l.every((x) => wide(g, x, size, weight) <= w)) || size < max * 0.3) return { l, size }; size *= 0.94; } };
const cover = (g: G, i: HTMLImageElement, x: number, y: number, w: number, h: number) => { const k = Math.max(w / i.width, h / i.height), a = w / k, b = h / k; g.drawImage(i, (i.width - a) / 2, (i.height - b) * 0.32 /* faces are in the upper half */, a, b, x, y, w, h); };
/** Small drawings of the block's colour for cards without a picture: plain shapes, one for each card. */
const EMBLEM: ((g: G, s: number) => void)[] = [
  (g, s) => { g.beginPath(); g.arc(s / 2, s / 2, s / 2, 0, 7); g.fill(); g.fillStyle = PRINT; g.beginPath(); g.arc(s * 1.18, s / 2, s * 0.18, 0, 7); g.fill(); },
  (g, s) => { for (let i = 0; i < 4; i++) { g.fillStyle = i === 2 ? PRINT : ON_WHITE; g.fillRect(0, s * i * 0.27, s * [1.3, 0.8, 1.05, 0.5][i], s * 0.17); } },
  (g, s) => { g.lineWidth = s * 0.17; g.strokeStyle = ON_WHITE; g.beginPath(); g.arc(s / 2, s / 2, s * 0.415, 0, 7); g.stroke(); g.fillStyle = PRINT; g.beginPath(); g.arc(s / 2, s / 2, s * 0.15, 0, 7); g.fill(); },
  (g, s) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { g.fillStyle = i === 2 && j === 0 ? PRINT : ON_WHITE; g.beginPath(); g.arc(s * (0.14 + 0.36 * i), s * (0.14 + 0.36 * j), s * 0.13, 0, 7); g.fill(); } },
  (g, s) => { g.beginPath(); g.moveTo(0, s); g.arc(s / 2, s / 2, s / 2, Math.PI, 0); g.lineTo(s, s); g.closePath(); g.fill(); g.fillStyle = '#fdfcfa'; g.beginPath(); g.moveTo(s * 0.3, s); g.arc(s / 2, s * 0.62, s * 0.2, Math.PI, 0); g.lineTo(s * 0.7, s); g.closePath(); g.fill(); g.fillStyle = PRINT; g.fillRect(s * 1.12, s * 0.62, s * 0.17, s * 0.38); },
  (g, s) => { for (let i = 0; i < 4; i++) { g.fillStyle = i === 3 ? PRINT : ON_WHITE; g.fillRect(s * 0.3 * i, s * (0.75 - 0.25 * i), s * 0.21, s * (0.25 + 0.25 * i)); } },
];
/** The other sides of cards that turn: the colour of the film, and one large word on each, all of one size. */
export const backs = (all: (string | undefined)[], w: number, h: number, k?: number) => {
  const W = w * 1000, H = h * 1000, m = Math.min(W, H) * 0.105, u = Math.min(W / 2.5, H / 1.3), g0 = document.createElement('canvas').getContext('2d') as G, size = Math.min(...all.map((s) => (s ? fitted(g0, s, W - 2 * m, u * 0.52, 3, TYPE.strong).size : 1e9)));
  return all.map((s) => (s ? painted(w, h, (g) => { g.fillStyle = ACCENT; g.fillRect(0, 0, W, H); let y = H - m; for (const l of wrap(g, s, W - 2 * m, size, TYPE.strong).reverse()) { write(g, l, m - size * 0.03, y - size * 0.18, size, TYPE.strong, LABEL); y -= size * 1.04; } }, k) : undefined));
};
/** A sign with a picture on it, whole and uncovered; the date stands beside it, or at the end of the line with the name. */
const shown = (p: Print, w: number, h: number, img: HTMLImageElement) => painted(w, h, (g) => {
  const W = w * 1000, H = h * 1000, M = PRINTS.margin * 1000, u = Math.min(W / 2.5, H / 1.3), bare = !p.name && !p.text, z = Math.min((W - 2 * M) / img.width, (bare ? H - 2 * M : H * 0.62) / img.height), iw = img.width * z, ih = img.height * z, x = bare ? (W - iw) / 2 : M, side = W - iw - 3 * M; let room = W - 2 * M;
  g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, W, H); g.imageSmoothingQuality = 'high'; g.drawImage(img, x, M, iw, ih); g.strokeStyle = 'rgba(20,20,19,0.16)'; g.lineWidth = 3; g.strokeRect(x, M, iw, ih);
  const text = p.text ? fitted(g, p.text, W - 2 * M, u * 0.15, 2, TYPE.light) : null, foot = H - M * 0.95 - (text ? text.l.length * text.size * 1.24 + u * 0.03 : 0); if (text) text.l.forEach((l, i) => write(g, l, M, H - M * 0.95 - (text.l.length - 1 - i) * text.size * 1.24 - text.size * 0.16, text.size, TYPE.light, SOFT));
  if (p.date && side > W * 0.24) { const d = fitted(g, p.date, side, u * 0.24, 2, TYPE.weight); d.l.forEach((l, i) => write(g, l, M * 2 + iw, M + d.size * (0.74 + i * 1.06), d.size, TYPE.weight, ON_WHITE)); } else if (p.date) { const q = u * 0.16, d = wide(g, p.date, q, TYPE.weight); write(g, p.date, W - M - d, foot - q * 0.3, q, TYPE.weight, ON_WHITE); room -= d + M; }
  if (p.name) { const n = fitted(g, p.name, room, u * 0.27, foot - M - ih > u * 0.62 ? 2 : 1, TYPE.strong); n.l.forEach((l, i) => write(g, l, M - n.size * 0.03, foot - (n.l.length - 1 - i) * n.size * 1.02 - n.size * 0.18, n.size, TYPE.strong, PRINT)); }
}, 0.9);
/** A card: a picture on top if there is one, then date, name and a few words, like the label of an exhibit. */
export const label = (p: Print, w: number, h: number, img?: HTMLImageElement, k?: number, emblem?: number) => img && w > h ? shown(p, w, h, img) : painted(w, h, (g) => {
  const W = w * 1000, H = h * 1000, m = Math.min(W, H) * 0.105, u = Math.min(W / 2.5, H / 1.3); g.fillStyle = '#fdfcfa'; g.fillRect(0, 0, W, H); if (img) cover(g, img, 0, 0, W, H * (p.name || p.text ? 0.64 : 1));
  const text = p.text ? fitted(g, p.text, W - 2 * m, u * 0.15, 3, TYPE.light) : null, named = (size: number) => fitted(g, p.name!, W - 2 * m, size, text ? 2 : 3, TYPE.strong), room = H - 2 * m - (text ? text.l.length * text.size * 1.28 + u * 0.05 : 0) - (p.date ? u * 0.27 : 0); let y = H - m, name = p.name ? named(u * (img ? 0.27 : 0.4)) : null;
  if (name && !img) for (let size = name.size; name.l.length * name.size * 1.04 > room && size > u * 0.2; name = named(size)) size *= 0.94; // a long name leaves the date its place
  if (text) for (const l of [...text.l].reverse()) { write(g, l, m, y - text.size * 0.2, text.size, TYPE.light, SOFT); y -= text.size * 1.28; } if (text && name) y -= u * 0.05;
  if (name) for (const l of [...name.l].reverse()) { write(g, l, m - name.size * 0.03, y - name.size * 0.18, name.size, TYPE.strong, PRINT); y -= name.size * 1.04; }
  if (emblem !== undefined && !img && !p.date) { g.save(); g.translate(m, m * 1.05); g.fillStyle = ON_WHITE; EMBLEM[emblem % EMBLEM.length](g, Math.min(W * 0.36, y - m * 2)); g.restore(); }
  if (p.date) { if (img) { const s = u * 0.15, x = wide(g, p.date, s, TYPE.weight); g.fillStyle = '#fdfcfa'; g.fillRect(m * 0.6, m * 0.6, x + m * 0.8, s * 1.7); write(g, p.date, m, m * 0.6 + s * 1.2, s, TYPE.weight, ON_WHITE); } else write(g, p.date, m, m + u * 0.13, u * 0.17, TYPE.weight, ON_WHITE); }
}, k);
/** Words that stand in the air, one plane, their lower edge at y = 0. They turn to nobody: the scene places them. */
export const sign = (s: string, size: number, color = INK, weight = TYPE.weight, align: 'left' | 'center' = 'center') => {
  const g0 = document.createElement('canvas').getContext('2d') as G, z = size * 1000, w = wide(g0, s, z, weight) / 1000 + size * 0.2, h = size * 1.3, tex = painted(w, h, (g) => write(g, s, z * 0.1, z * 0.98, z, weight, color), Math.min(1, 260 / z) * 0.9);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(align === 'left' ? w / 2 - size * 0.1 : 0, h / 2 - size * 0.32, 0), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); return m;
};
/** A standing card with a printed front, and a back if one is given. */
export const board = (w: number, h: number, d: number, front: THREE.Texture | null, k: Kit, back?: THREE.Texture) => { const m = slab(w, h, d, k.edge, k.edge, 0.012), f = m.material as THREE.Material[]; if (front) f[4] = new THREE.MeshLambertMaterial({ map: front }); if (back) f[5] = new THREE.MeshLambertMaterial({ map: back }); k.o.add(m); return m; };

// ---- letters that stand: outlines of the typeface, cut out of thick paper --------------------------------------------------------------
/** Shapes from an outline "M x y L x y Q cx cy x y C ...", in em, y upwards. */
const shapes = (d: string) => { const p = new THREE.ShapePath(), n = d.split(' '); for (let i = 0; i < n.length; ) { const c = n[i++], a = n.slice(i, (i += { M: 2, L: 2, Q: 4, C: 6 }[c] ?? 0)).map(Number); if (c === 'M') p.moveTo(a[0], a[1]); else if (c === 'L') p.lineTo(a[0], a[1]); else if (c === 'Q') p.quadraticCurveTo(a[0], a[1], a[2], a[3]); else if (c === 'C') p.bezierCurveTo(a[0], a[1], a[2], a[3], a[4], a[5]); } return p.toShapes(); };
export const letters = (d: string, front: THREE.Material, side: THREE.Material, depth = 0.17) => { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(shapes(d), { depth, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.004, bevelSegments: 2, curveSegments: 10 }).translate(0, 0, -depth / 2), [front, side]); m.castShadow = m.receiveShadow = true; return m; };

// ---- fields of many equal things ---------------------------------------------------------------------------------------------------------
export const many = (o: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material | THREE.Material[], n: number) => {
  const m = new THREE.InstancedMesh(geo, mat, Math.max(1, n)), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.count = n; o.add(m);
  return { m, put: (i: number, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1) => m.setMatrixAt(i, M.compose(p.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), s.set(sx, sy, sz))), done: () => { m.instanceMatrix.needsUpdate = true; } };
};

// ---- a line on the floor that the block draws while it moves -------------------------------------------------------------------------------
export const drawn = (k: Kit, [a, z]: [number, number], color: string, width = 0.05, y = 0.004, path: (t: number) => { x: number; z: number } = k.body) => {
  const N = Math.max(2, Math.ceil((z - a) * 120)), pts: [number, number][] = []; for (let i = 0; i <= N; i++) { const b = path(a + (i / N) * (z - a)); pts.push([b.x, b.z]); }
  const v = new Float32Array((N + 1) * 6), idx: number[] = []; let nx = 0, nz = 1; pts.forEach(([x, q], i) => { const [u, w] = pts[Math.min(N, i + 1)], [c, d] = pts[Math.max(0, i - 1)], l = Math.hypot(u - c, w - d); if (l > 1e-6) { nx = -(w - d) / l; nz = (u - c) / l; } v.set([x + (nx * width) / 2, y, q + (nz * width) / 2, x - (nx * width) / 2, y, q - (nz * width) / 2], i * 6); if (i) idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1); });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(v, 3)); geo.setIndex(idx); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })); m.frustumCulled = false; k.o.add(m);
  return (t: number) => { const f = Math.min(1, Math.max(0, (t - a) / (z - a))); m.visible = f > 0; geo.setDrawRange(0, 6 * Math.floor(f * N)); };
};
export const white = () => paperMaterial();
=====FILE src/stage/layout.ts 33aaaa96e05dbcd8=====
// Where things stand in the scenes of the stage, as pure maths: the planner needs it for camera, block and sound, the
// picture for drawing. Nothing is random: the same numbers come out every time.
export type P2 = [number, number];
/** A number from 0 to 1 that looks random and is always the same for the same i. */
export const rnd = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7 + 74.7) * 43758.5453; return x - Math.floor(x); };

// ---- maze: a labyrinth and the way through it ---------------------------------------------------------------------------------
export const MAZE = { cols: 13, rows: 6, cell: 0.86, h: 0.4 };
const { cols: C, rows: Rw, cell } = MAZE;
/** The middle of a cell, measured from the middle of the maze. */
export const cellAt = (i: number, j: number): P2 => [(i - (C - 1) / 2) * cell, (j - (Rw - 1) / 2) * cell];
export const maze = (() => {
  const open = new Set<string>(), seen = new Set<number>([0]), key = (a: number, b: number) => `${Math.min(a, b)}-${Math.max(a, b)}`, from = new Map<number, number>(), start = 2 * C, stack = [start]; seen.clear(); seen.add(start); let n = 0;
  while (stack.length) { const a = stack[stack.length - 1], i = a % C, j = Math.floor(a / C), next = ([[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]] as P2[]).filter(([x, y]) => x >= 0 && y >= 0 && x < C && y < Rw && !seen.has(y * C + x)); if (!next.length) { stack.pop(); continue; } const [x, y] = next[Math.floor(rnd(++n, 3) * next.length)], b = y * C + x; open.add(key(a, b)); seen.add(b); from.set(b, a); stack.push(b); }
  const way: number[] = [], exit = 3 * C + C - 1; for (let a: number | undefined = exit; a !== undefined; a = from.get(a)) way.unshift(a);
  /** walls: middle, and whether they run along x */
  const walls: { x: number; z: number; along: boolean }[] = [], x0 = (-C / 2) * cell, z0 = (-Rw / 2) * cell;
  for (let j = 0; j <= Rw; j++) for (let i = 0; i < C; i++) if (j === 0 || j === Rw || !open.has(key((j - 1) * C + i, j * C + i))) walls.push({ x: x0 + (i + 0.5) * cell, z: z0 + j * cell, along: true });
  for (let i = 0; i <= C; i++) for (let j = 0; j < Rw; j++) if (i === 0 ? j !== 2 : i === C ? j !== 3 : !open.has(key(j * C + i - 1, j * C + i))) walls.push({ x: x0 + i * cell, z: z0 + (j + 0.5) * cell, along: false });
  return { walls, way: way.map((a) => cellAt(a % C, Math.floor(a / C))) };
})();

// ---- order: sheets lie about, then in rows ------------------------------------------------------------------------------------------
export const SHEET = { w: 0.66, h: 0.9, cols: 11, rows: 5, /** the block's way: from -way to way, this long */ way: 5.1, len: 1.9 };
/** When the block, which speeds up and slows down again, passes a place on its way. */
const passes = (x: number) => { const y = Math.min(1, Math.max(0, (x + SHEET.way) / (2 * SHEET.way))); return SHEET.len * (0.5 - Math.sin(Math.asin(1 - 2 * y) / 3)); };
export const sheets = Array.from({ length: SHEET.cols * SHEET.rows }, (_, i) => {
  const c = i % SHEET.cols, r = Math.floor(i / SHEET.cols), x = (c - (SHEET.cols - 1) / 2) * 0.8, z = (r - (SHEET.rows - 1) / 2) * 1.06, a = rnd(i, 1) * Math.PI * 2, q = Math.sqrt(rnd(i, 2));
  return { x, z, /** where it lies before */ x0: Math.cos(a) * q * 4.5, z0: Math.sin(a) * q * 2.5 + 0.15, turn: (rnd(i, 4) - 0.5) * 5, y: 0.004 + 0.0045 * i, tilt: (rnd(i, 5) - 0.5) * 0.16, late: passes(x) - 0.12 + Math.abs(z - 0.53) * 0.05 + rnd(i, 6) * 0.1, kind: Math.floor(rnd(i, 7) * 5) };
});

// ---- crowd: all do the same, one does not -------------------------------------------------------------------------------------------
export const CROWD = { cols: 17, rows: 8, gap: 0.86, me: [9, 4] as P2 };
export const crowd = Array.from({ length: CROWD.cols * CROWD.rows }, (_, i) => { const c = i % CROWD.cols, r = Math.floor(i / CROWD.cols); return { c, r, x: (c - (CROWD.cols - 1) / 2) * CROWD.gap, z: (r - (CROWD.rows - 1) / 2) * CROWD.gap }; });
export const me = crowd[CROWD.me[1] * CROWD.cols + CROWD.me[0]];

// ---- grow: one becomes two, two become four ------------------------------------------------------------------------------------------
export const GROW = { x: 0.62, z: 0.8 };
/** After n splits there are 2^n. Every split moves the new half along x or z; the whole stays round the first one. */
export const splitAt = (k: number): { x: number; z: number } => { const along = k % 2 === 0, n = Math.floor(k / 2), s = 2 ** n * (n % 2 ? -1 : 1); return along ? { x: s * GROW.x, z: 0 } : { x: 0, z: -s * GROW.z }; };

// ---- wave: a field of pins that becomes a word -----------------------------------------------------------------------------------------
export const PINS = { cols: 104, rows: 34, gap: 0.112 };

// ---- photos: the white margin of a print, and the strip below the picture for its caption ------------------------------------------
export const PRINTS = { margin: 0.09, foot: 0.34 };
=====FILE src/stage/outline.ts 4716483d84f3c465=====
// A picture with a clear ground becomes a thing one could touch: its outline is followed all round, and it is cut out of
// thick board, with its own colours on the front.
import * as THREE from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { texture } from '../render3d';

type P = [number, number];
type Ring = { p: P[]; area: number };
const area = (p: P[]) => p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + (x * b - a * y) / 2; }, 0);
const inside = ([x, y]: P, p: P[]) => { let on = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) on = !on; } return on; };

/** Every edge of the picture as a closed ring in pixels, y downwards; round solid parts with the clock, round holes against it. */
const rings = (v: (x: number, y: number) => number, W: number, H: number): Ring[] => {
  const next = new Map<number, number>(), at = new Map<number, P>(), T = 0, R = 1, B = 2, L = 3; // the four sides of a cell
  const way: number[][] = [[], [L, B], [B, R], [L, R], [R, T], [], [B, T], [L, T], [T, L], [T, B], [], [T, R], [R, L], [R, B], [B, L], []]; // the solid part always lies on the right
  for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) {
    const c = [v(x, y), v(x + 1, y), v(x + 1, y + 1), v(x, y + 1)], k = (c[0] >= 0.5 ? 8 : 0) + (c[1] >= 0.5 ? 4 : 0) + (c[2] >= 0.5 ? 2 : 0) + (c[3] >= 0.5 ? 1 : 0); if (!k || k === 15) continue;
    const id = (s: number) => (s === T ? (y * W + x) * 2 : s === B ? ((y + 1) * W + x) * 2 : s === L ? (y * W + x) * 2 + 1 : (y * W + x + 1) * 2 + 1), cut = (a: number, b: number) => (0.5 - a) / (b - a);
    const spot = (s: number): P => (s === T ? [x + cut(c[0], c[1]), y] : s === B ? [x + cut(c[3], c[2]), y + 1] : s === L ? [x, y + cut(c[0], c[3])] : [x + 1, y + cut(c[1], c[2])]), full = (c[0] + c[1] + c[2] + c[3]) / 4 >= 0.5;
    const go = k === 5 ? (full ? [L, T, R, B] : [L, B, R, T]) : k === 10 ? (full ? [T, R, B, L] : [T, L, B, R]) : way[k]; for (let i = 0; i < go.length; i += 2) { const a = id(go[i]); at.set(a, spot(go[i])); next.set(a, id(go[i + 1])); }
  }
  const out: Ring[] = []; for (const start of [...next.keys()]) { if (!next.has(start)) continue; const p: P[] = []; let e: number | undefined = start; while (e !== undefined && next.has(e)) { p.push(at.get(e) as P); const n: number = next.get(e) as number; next.delete(e); e = n; } if (p.length > 5) out.push({ p, area: area(p) }); }
  return out;
};
/** The same ring with fewer points: none is further than `e` from the old line. */
const plain = (p: P[], e: number): P[] => {
  const line = (a: number, z: number): P[] => { const [x, y] = p[a], [u, w] = p[z % p.length], l = Math.hypot(u - x, w - y) || 1e-9; let far = 0, k = -1; for (let i = a + 1; i < z; i++) { const d = Math.abs((p[i][0] - x) * (w - y) - (p[i][1] - y) * (u - x)) / l; if (d > far) { far = d; k = i; } } return far > e ? [...line(a, k), ...line(k, z)] : [p[a]]; };
  let m = 0, far = 0; p.forEach(([x, y], i) => { const d = Math.hypot(x - p[0][0], y - p[0][1]); if (d > far) { far = d; m = i; } }); return [...line(0, m), ...line(m, p.length)];
};

/** The mark, `w` wide and `h` high, standing on y = 0 and `deep` thick. */
export const relief = (img: HTMLImageElement, w: number, h: number, deep: number) => {
  const N = 1000, k = N / Math.max(img.width, img.height), W = Math.round(img.width * k), H = Math.round(img.height * k), M = 3, c = document.createElement('canvas'); c.width = W + 2 * M; c.height = H + 2 * M; const g = c.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D; g.imageSmoothingQuality = 'high'; g.drawImage(img, M, M, W, H);
  const d = g.getImageData(0, 0, c.width, c.height).data, all = rings((x, y) => d[(y * c.width + x) * 4 + 3] / 255, c.width, c.height).filter((r) => Math.abs(r.area) > 14).map((r) => ({ ...r, p: plain(r.p, 0.22) })).filter((r) => r.p.length > 2);
  const to = (p: P[]) => p.map(([x, y]) => new THREE.Vector2(((x + 0.5 - M) / W - 0.5) * w, (1 - (y + 0.5 - M) / H) * h)), solid = all.filter((r) => r.area > 0).sort((a, b) => a.area - b.area), shapes = solid.map((r) => ({ r, s: new THREE.Shape(to(r.p)) }));
  for (const hole of all.filter((r) => r.area < 0)) shapes.find(({ r }) => r.area > -hole.area && inside(hole.p[0], r.p))?.s.holes.push(new THREE.Path(to(hole.p)));
  const edge = 0.009, geo = toCreasedNormals(new THREE.ExtrudeGeometry(shapes.map((x) => x.s), { depth: deep - 2 * edge, bevelEnabled: true, bevelThickness: edge, bevelSize: edge, bevelOffset: -edge, bevelSegments: 2, curveSegments: 1 }).translate(0, 0, -deep / 2 + edge), 0.7), at = geo.getAttribute('position'), to_ = geo.getAttribute('normal'), uv = new Float32Array(at.count * 2); for (let i = 0; i < at.count; i += 3) if (at.getZ(i) === at.getZ(i + 1) && at.getZ(i) === at.getZ(i + 2)) for (let j = i; j < i + 3; j++) to_.setXYZ(j, 0, 0, Math.sign(at.getZ(i))); // its flat front stays flat for the light
  for (let i = 0; i < at.count; i++) uv.set([at.getX(i) / w + 0.5, at.getY(i) / h], i * 2); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  // its colours run on a little beyond its edge, so that no edge is torn
  const q = document.createElement('canvas'); q.width = img.width; q.height = img.height; const f = q.getContext('2d') as CanvasRenderingContext2D; for (const o of [14, 9, 5, 2]) for (let i = 0; i < 12; i++) f.drawImage(img, Math.cos((i * Math.PI) / 6) * o, Math.sin((i * Math.PI) / 6) * o); f.drawImage(img, 0, 0); const x = texture(q);
  const m = new THREE.Mesh(geo, [new THREE.MeshLambertMaterial({ map: x, emissive: '#ffffff', emissiveMap: x, emissiveIntensity: 0.1 }), new THREE.MeshLambertMaterial({ map: x, color: '#c4c2bc', emissive: '#ffffff', emissiveIntensity: 0.012 })]); m.castShadow = m.receiveShadow = true; return m;
};
=====FILE src/type.tsx da66e35eaf634ef0=====
// The film's one text move: every word slides straight up into place behind a mask, one after another. No fade, no
// bounce, no letter-by-letter. Words land with the voice and leave upwards.
import React, { useLayoutEffect, useRef } from 'react';
import { useCurrentFrame } from 'remotion';
import { E } from './ease';
import { lower } from './faces';
import { font, FPS, TYPE, type Block } from './plan';

export const LEAD = 0.17; // the slide starts this much before the word is spoken, so it is read as it is heard
const RISE = 0.62, GO = 0.34, STAGGER = 0.025, LINE = 1.06;
const clamp = (x: number) => Math.min(1, Math.max(0, x));

/** A word as a picture, drawn once at twice its size. A picture slides by fractions of a pixel; live text is snapped to
 *  whole ones by the browser, and every slide would end in little ticks. The hidden text keeps the word's place. */
const Ink: React.FC<{ text: string; size: number; weight: number; tracking: number; color: string; y: number }> = ({ text, size, weight, tracking, color, y }) => {
  const word = useRef<HTMLSpanElement>(null), pic = useRef<HTMLCanvasElement>(null), pad = Math.ceil(size * 0.1);
  useLayoutEffect(() => {
    const c = pic.current as HTMLCanvasElement, g = c.getContext('2d') as CanvasRenderingContext2D, w = (word.current as HTMLSpanElement).offsetWidth + pad * 2, h = Math.ceil(size * LINE) + pad * 2;
    c.width = w * 2; c.height = h * 2; c.style.width = `${w}px`; c.style.height = `${h}px`;
    g.scale(2, 2); g.font = font(size, weight); g.letterSpacing = `${size * tracking}px`; g.fillStyle = color;
    const m = g.measureText(text); g.fillText(text, pad, pad + (size * LINE + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + lower(TYPE) * size);
  }, [text, size, weight, tracking, color, pad]);
  return <span ref={word} style={{ position: 'relative', display: 'inline-block', transform: `translateY(${y}px)` }}><span style={{ visibility: 'hidden' }}>{text}</span><canvas ref={pic} style={{ position: 'absolute', left: -pad, top: -pad }} /></span>;
};

export const Say: React.FC<Block> = ({ lines, size, color, x, y, width, align = 'left', weight = TYPE.weight, tracking = -0.035 + TYPE.track, out }) => {
  const t = useCurrentFrame() / FPS; let n = 0;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width, textAlign: align, fontFamily: `"${TYPE.family}", sans-serif`, fontSize: size, fontWeight: weight, fontStretch: TYPE.stretch.trim() || undefined, letterSpacing: `${tracking}em`, whiteSpace: 'nowrap' }}>
      {lines.map((l, i) => (
        <div key={i} style={{ height: size * LINE, lineHeight: `${size * LINE}px` }}>
          {l.map((w, k) => {
            const i0 = n++, a = E.arrive(clamp((t - w.at + LEAD) / RISE)), b = out === undefined ? 0 : E.leave(clamp((t - out - i0 * STAGGER) / GO));
            return (
              <span key={k} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', height: size * (LINE + 0.22), padding: `${size * 0.11}px ${size * 0.05}px`, margin: `${-size * 0.11}px ${-size * 0.05}px`, marginRight: k < l.length - 1 ? size * 0.175 : -size * 0.05, boxSizing: 'border-box' }}>
                <Ink text={w.w} size={size} weight={weight} tracking={tracking} color={w.color ?? color} y={(1 - a - b) * size * (LINE + 0.24)} />
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
=====FILE terminal.example.json b4c5cd86b65f8742=====
{
  "check": {
    "folder": "sample/demo",
    "prompt": "~/my-website $",
    "setup": ["export PATH=\"$PWD:$PATH\"", "rm -rf site && stillup new site"],
    "steps": [
      { "type": "stillup check site", "until": "nothing like it was found", "timeout": 20 },
      { "type": "stillup web site", "until": "is open at", "timeout": 20 }
    ]
  }
}
=====FILE tools/assets.mjs 69d3d0f67ae448ed=====
// Puts the sound effects and the music into public/. Seven effects are free for everything (CC0, by Kenney) and are part of
// the kit, in effects.json. Mixkit's licence allows its sounds inside a film but not to be passed on as files, so they are
// fetched on every computer, once, and each file is checked.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { CACHE } from './lib/say.mjs';

const MIXKIT = {
  1125: '04837e10d65b23aede5626d833e4e46001e90e908817200da1dcf21a51d36205', 1530: '2e945267f56208884153867d062838888e6bddc92b512e130aa9566255ad36bb',
  2070: '4a2a7efe6d0cca482220016d1cf2a7a06ec3dcbb08d11fd3ed3691df7c58c9e9', 2182: '3076e618e5402652e2d978ec6285d990f8529fda52f59e451464104fe7f96dd4',
  2384: '12cbaf57684bd8657b66a6174d642af4eb19d410e022ac1fb51604faeee491ed', 2533: '516d9aa5b41e0e260a41170230c815dbc02fe3284f4cac0e5e178c539d6f1756',
  2542: '1658f41d4a3eb696daeaf4c73c50df3f9fa1a262f3b1371604dbd86b9beabe25', 2857: 'c05e7e46c1d5b9d18e9fe64161d1cc567ebfcfc2674959b6e3dd4947904cc2af',
  2997: 'b3fd0b913f549f13b2fae8c200cb947738f04cc39de7df070359e66d06ee9edb',
};
const right = (f, want) => existsSync(f) && (!want || createHash('sha256').update(readFileSync(f)).digest('hex') === want);
const download = async (url) => { for (let i = 1; ; i++) try { const r = await fetch(url, { signal: AbortSignal.timeout(90000) }); if (!r.ok) throw new Error(`the server answered ${r.status}`); return Buffer.from(await r.arrayBuffer()); } catch (e) { if (i === 3) throw e; await new Promise((ok) => setTimeout(ok, 1500 * i)); } };
/** Returns what could not be fetched. */
export const fetchSounds = async (music) => {
  const lost = [], m = JSON.parse(readFileSync('tools/tracks.json', 'utf8'))[music], kept = join(CACHE, 'sounds'); for (const d of ['public/sfx', 'public/music', kept]) mkdirSync(d, { recursive: true });
  for (const [n, b] of Object.entries(JSON.parse(readFileSync('tools/effects.json', 'utf8')))) if (!existsSync(`public/sfx/${n}`)) writeFileSync(`public/sfx/${n}`, Buffer.from(b, 'base64'));
  const take = async (what, file, url, want) => { const keep = join(kept, basename(file)); if (right(file, want)) return; try { if (!right(keep, want)) { writeFileSync(keep, await download(url)); if (!right(keep, want)) throw new Error('the file at this address has changed'); } copyFileSync(keep, file); } catch (e) { lost.push({ what, file, url, why: e.message }); } };
  await Promise.all([...Object.entries(MIXKIT).map(([id, want]) => take('effect', `public/sfx/mixkit-${id}.wav`, `https://assets.mixkit.co/active_storage/sfx/${id}/${id}.wav`, want)), ...(m?.url ? [take('music', `public/music/${music}.mp3`, m.url, m.sha256)] : [])]);
  return lost;
};
=====FILE tools/colour.mjs ae51d31bcd6fbfb6=====
// npm run colour -- "https://www.example.com": the strong colours that a website uses most, so that a film has the brand's own.
import { say } from './lib/say.mjs';
import { get } from './lib/web.mjs';

const url = process.argv[2]; if (!/^https?:\/\/\S+$/.test(url ?? '')) say.stop(url ? `"${url}" is no address of a page` : 'The address of the website is missing', 'npm run colour -- "https://www.example.com"');
const load = async (u) => { try { const r = await get(u); return r.ok ? await r.text() : ''; } catch { return ''; } }, html = await load(url); if (!html) say.stop(`${url} cannot be read`, 'try the page of the press or brand material, or take the colour that everybody knows from its logo');
const sheets = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]).filter((l) => /stylesheet|as="?style/i.test(l)).flatMap((l) => { const h = /href="?([^"\s>]+)/i.exec(l)?.[1]; try { return h ? [new URL(h.replace(/&amp;/g, '&'), url).href] : []; } catch { return []; } }), css = (await Promise.all([...new Set(sheets)].slice(0, 12).map(load))).join('\n'), all = `${html}\n${css}`, count = new Map();
const hex = (r, g, b) => `#${[r, g, b].map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('')}`, add = (h, n) => count.set(h, (count.get(h) ?? 0) + n), hsl = (h, s, l) => { const f = (n) => { const k = (n + h / 30) % 12; return 255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }; return hex(f(0), f(8), f(4)); };
for (const m of all.matchAll(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi)) add(`#${(m[1].length === 3 ? [...m[1]].map((x) => x + x).join('') : m[1]).toLowerCase()}`, 1); for (const m of all.matchAll(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/gi)) add(hex(+m[1], +m[2], +m[3]), 1); for (const m of all.matchAll(/hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/gi)) add(hsl(+m[1], m[2] / 100, m[3] / 100), 1);
const theme = /<meta[^>]+name="theme-color"[^>]+content="(#[0-9a-f]{6})"/i.exec(html)?.[1]?.toLowerCase(); if (theme) add(theme, 5); for (const m of all.matchAll(/--[\w-]*(brand|accent|primary)[\w-]*\s*:\s*(#[0-9a-f]{6})\b/gi)) add(m[2].toLowerCase(), 4);
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), strong = (h) => { const [r, g, b] = rgb(h), hi = Math.max(r, g, b), lo = Math.min(r, g, b); return hi - lo > 70 && hi > 110 && (hi + lo) / 2 < 200; }, found = [...count].filter(([h]) => strong(h)).sort((a, b) => b[1] - a[1]), list = []; for (const [h, n] of found) { const near = list.find(([x]) => rgb(x).reduce((d, v, i) => d + Math.abs(v - rgb(h)[i]), 0) < 40); if (near) near[1] += n; else list.push([h, n]); }
if (!list.length) say.stop(`${url} uses no strong colour`, 'the brand is black and white: take the colour of what the film is about, or of the brand\'s best known picture'); list.sort((a, b) => b[1] - a[1]); for (const [h, n] of list.slice(0, 6)) console.log(`${h}   used ${n} times`);
say.done('the first ones are most likely the colours of the brand. Take the one that everybody connects with it: usually the colour of its logo or its buttons');
=====FILE tools/doctor.mjs 0075b719ef07a048=====
// npm run doctor: is everything here that the film needs? Installs what it can by itself and says how to get the rest.
import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, statfsSync } from 'node:fs';
import os from 'node:os';
import { join } from 'node:path';
import { job } from './lib/job.mjs';
import { kit, REPAIR } from './lib/kit.mjs';
import { CACHE } from './lib/say.mjs';

if (process.argv[2] !== 'now') { await job('doctor', 'tools/doctor.mjs', ['now']); process.exit(0); } // it may have to fetch a lot
const mac = process.platform === 'darwin', rows = [], add = (ok, what, fix) => { rows.push(ok); console.log(`${ok ? 'OK   ' : ok === null ? 'note ' : 'MISS '} ${what}${fix && !ok ? `\n      FIX: ${fix}` : ''}`); return ok; };
const out = (...a) => { const r = spawnSync(...a, { encoding: 'utf8' }); return r.error || r.status !== 0 ? null : `${r.stdout}${r.stderr}`; };
if (process.platform === 'win32') { add(false, 'This is Windows; the terminal cannot be recorded here', 'open PowerShell and run: wsl --install. Then work in the Ubuntu window, from the start'); process.exit(1); }
const v = process.versions.node.split('.').map(Number); add(v[0] >= 20, `Node ${process.versions.node}`, 'version 20 or newer is needed: https://nodejs.org');
const k = kit(); add(!k.gone.length, k.gone.length ? `files of the kit are missing: ${k.gone.join(', ')}` : `the kit is complete, ${k.count} files`, REPAIR); if (k.changed.length) add(null, `files of the kit were changed: ${k.changed.join(', ')}. If the film does not work, ${REPAIR}`);
const want = JSON.parse(readFileSync('package.json', 'utf8')).dependencies, gone = Object.entries(want).filter(([n, x]) => { try { return JSON.parse(readFileSync(`node_modules/${n}/package.json`, 'utf8')).version !== x; } catch { return true; } }).map((x) => x[0]); if (!add(!gone.length, gone.length ? `${gone.length} packages are missing: ${gone.join(', ')}` : 'all packages are installed', 'run: npm install')) process.exit(1);
// ffmpeg: from the system, or a ready-made build of our own
const good = () => { const e = out('ffmpeg', ['-hide_banner', '-encoders']), f = out('ffmpeg', ['-hide_banner', '-filters']); return !!e?.includes('libx264') && !!f?.includes('ebur128') && !!out('ffprobe', ['-version']); };
if (!good()) { console.log('      ffmpeg is missing; fetching a ready-made one'); const d = join(CACHE, 'ffmpeg'), bin = join(CACHE, 'bin'); mkdirSync(d, { recursive: true }); mkdirSync(bin, { recursive: true }); spawnSync('npm', ['install', '--prefix', d, '--no-audit', '--no-fund', '--loglevel=error', 'ffmpeg-static@5.3.0', '@ffprobe-installer/ffprobe@2.1.2'], { stdio: 'inherit' });
  try { const p = JSON.parse(execFileSync(process.execPath, ['-e', 'const r=require("module").createRequire(process.argv[1]);console.log(JSON.stringify([r("ffmpeg-static"),r("@ffprobe-installer/ffprobe").path]))', join(d, 'x.js')]).toString()); ['ffmpeg', 'ffprobe'].forEach((n, i) => { copyFileSync(p[i], join(bin, n)); chmodSync(join(bin, n), 0o755); }); } catch (e) { console.log(`      ${e.message.split('\n')[0]}`); } }
add(good(), 'ffmpeg with ffprobe', mac ? 'run: brew install ffmpeg' : 'run: sudo apt-get update && sudo apt-get install -y ffmpeg');
if (!out('uv', ['--version'])) { console.log('      uv, which runs the voice and the sound, is missing; fetching it'); spawnSync('sh', ['-c', 'curl -LsSf https://astral.sh/uv/0.10.8/install.sh | sh'], { stdio: 'ignore', env: { ...process.env, UV_UNMANAGED_INSTALL: join(CACHE, 'bin') } }); } // into our own folder; nothing else on the computer changes
const uv = out('uv', ['--version']); if (add(!!uv, uv ? uv.trim() : 'the program uv, which runs the voice and the sound', 'run: curl -LsSf https://astral.sh/uv/install.sh | sh')) { const with4 = ['--no-project', '-q', '--python', '3.12', '--with', 'numpy==2.5.5', '--with', 'scipy==1.18.1', '--with', 'soundfile==0.14.0', '--with', 'pyloudnorm==0.2.0', 'python', '-c', 'import numpy, scipy.signal, soundfile, pyloudnorm; print(312)'], python = (...a) => spawnSync('uv', ['run', ...a, ...with4], { encoding: 'utf8' }); let r = python('--offline'); if (!r.stdout?.includes('312')) { console.log('      fetching Python with the sound tools (about 100 MB, only the first time)'); r = python(); } add(!!r.stdout?.includes('312'), 'Python 3.12 with the sound tools (uv brings its own)', `check the internet and run this again. The reason was: ${(r.stderr ?? '').trim().split('\n').slice(-2).join(' ').slice(0, 300)}`); }
const { machine } = await import('./lib/machine.mjs'), m = await machine(true); add(true, `the browser draws 3D with ${m.gpu.replace(/^ANGLE \((.*)\)$/, '$1').slice(0, 80)}, ${m.tabs} picture${m.tabs > 1 ? 's' : ''} at a time`); if (m.soft) add(null, 'There is no graphics chip the browser can use. Everything works, but the full film takes many hours. A Mac with an Apple chip, or a computer with a graphics card, needs minutes');
const s = statfsSync('.'), free = (s.bavail * s.bsize) / 1e9; add(free > 8, `${free.toFixed(0)} GB of the disk is free`, '8 GB are needed, for the voice model and the parts of the film'); const ram = os.totalmem() / 2 ** 30; if (ram < 7.5) add(null, `Only ${ram.toFixed(0)} GB of memory: close other programs while the film is drawn`);
const net = await Promise.all([['https://huggingface.co', 'the voice'], ['https://assets.mixkit.co/music/770/770.mp3', 'the music'], ['https://pypi.org/simple/numpy/', 'the sound tools']].map(async ([u, n]) => { try { const r = await fetch(u, { method: 'HEAD', signal: AbortSignal.timeout(12000) }); return r.status < 500 ? null : n; } catch { return n; } })), lost = net.filter(Boolean); if (lost.length) add(null, `The place that ${lost.join(' and ')} come${lost.length > 1 ? '' : 's'} from cannot be reached. Everything that was fetched before still works`);
const bad = rows.filter((x) => x === false).length; console.log(bad ? `\n${bad} thing${bad > 1 ? 's' : ''} missing. Do what stands after FIX, then run npm run doctor again.` : `\nOK    this computer is ready${process.env.LAUNCH_INSTALL ? '' : '. Now run: npm run next'}`); process.exit(bad ? 1 : 0);
=====FILE tools/draft.mjs 945cfbe9862a0d41=====
// npm run draft: the three directions for this kind of film. npm run draft -- A writes film.json from one of them, with the
// form right and a note in every place that says what belongs there. npm run draft -- own night classic crowd photos maze words
// does the same with a floor, letters and scenes of one's own choice.
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { facts, idea } from './lib/idea.mjs';
import { json } from './lib/key.mjs';
import { before, board, DIRECTIONS, fits, own as mine, sound } from './lib/kinds.mjs';
import { pretty } from './lib/place.mjs';
import { need, page, say } from './lib/say.mjs';
import { VOICES } from './lib/voices.mjs';

need('idea.txt', 'npm run next'); const { v } = idea(readFileSync('idea.txt', 'utf8')), args = process.argv.slice(2).map((x) => x.toUpperCase()), free = args[0] === 'OWN', pick = free ? 'own' : args.find((x) => /^[ABC]$/.test(x)), set = DIRECTIONS[v.kind]; if (!set) say.stop(`There is no direction for "${v.kind}"`, 'npm run next');
const found = json('data/things.json'), real = { ...found?.taken, pictures: [...(found?.taken?.pictures ?? []), ...(found?.more ?? [])] }, most = fits(existsSync('wish.txt') ? readFileSync('wish.txt', 'utf8') : ''), tracks = JSON.parse(readFileSync('tools/tracks.json', 'utf8')), turn = [...`${v.name}${v.thought}`].reduce((a, c) => a + c.charCodeAt(0), 0) % 3, last = before(), like = (d) => (last[0]?.look.floor === d.look.floor) + (last[0]?.look.type === d.look.type), kept = !pick || !existsSync('data/directions.json') ? null : JSON.parse(readFileSync('data/directions.json', 'utf8'));
const list = (kept?.map((n) => set.find((d) => d.name === n)).filter(Boolean).length === 3 ? kept.map((n) => set.find((d) => d.name === n)) : set.map((_, i) => set[(i + turn) % 3]).sort((a, b) => like(a) - like(b))).map((d, i) => ['ABC'[i], d]); // not every film begins with the same one, and what looks least like the last film comes first
const SAYS = Object.fromEntries([...page('references/scenes.md').matchAll(/^\| `(\w+)` \| [^|]+ \| ([^|]+) \|/gm)].map((m) => [m[1], m[2].trim()]));
const FLOOR = { paper: 'white paper', night: 'a dark floor', tint: 'a floor in a light tone of the colour' }, TYPE = { modern: 'clear modern letters', classic: 'elegant letters with serifs', friendly: 'round friendly letters', loud: 'wide heavy letters' };
if (!pick) { mkdirSync('data', { recursive: true }); writeFileSync('data/directions.json', JSON.stringify(list.map(([, d]) => d.name)));
  for (const [x, d] of list) console.log(`${x}  "${d.name}": ${d.picture}\n   ${FLOOR[d.look.floor]}, ${TYPE[d.look.type]}; the voice: ${VOICES[sound(d.look)[1]].about}; the music: ${tracks[sound(d.look)[0]].mood}\n   scenes: ${board(d, real, most).map((l) => l.do).join(', ')}\n`);
  if (last.length) console.log(`The last films here. The new one should not look like them:\n${last.map((f) => `   ${f.name}: ${FLOOR[f.look.floor]}, ${TYPE[f.look.type]}; scenes: ${f.scenes.join(', ')}`).join('\n')}\n`);
  console.log('Your own: npm run draft -- own night classic crowd photos maze gate words\n   first the floor (paper, night, tint), then the letters (modern, classic, friendly, loud), then 5 to 7 scenes in your order. What each scene says:\n   ' + Object.entries(SAYS).map(([k, x]) => `${k}: ${x}`).join('; ') + '\n');
  say.done('choose the one whose picture fits the surprise of this film best: npm run draft -- A (or B, or C, or own ...)'); process.exit(0); }
if (existsSync('film.json') && !args.includes('AGAIN')) say.stop('film.json is there already', `go on with it: npm run next. To begin again with this direction: npm run draft -- ${pick} again (the old file is kept as film.old.json)`);
if (existsSync('film.json')) renameSync('film.json', 'film.old.json'); rmSync('data/reviewed.json', { force: true });
const d = free ? mine(args.slice(1).filter((x) => x !== 'AGAIN').map((x) => x.toLowerCase()), SAYS) : list.find(([x]) => x === pick)[1]; if (typeof d === 'string') say.stop(d, 'for example: npm run draft -- own night classic crowd photos maze gate words'); const own = !/^(the person|nobody|none|no one|no-?body|own|mine|me)\b/i.test(v.owner), told = existsSync('facts.txt') ? facts(readFileSync('facts.txt', 'utf8')) : [];
writeFileSync('film.json', `${pretty({ name: v.name, url: v.last_line, ...(real?.logo ? { logo: real.logo.file } : {}), accent: v.colour, look: d.look, music: sound(d.look)[0], voice: { style: sound(d.look)[1] }, ...(own ? { not_by: v.owner.replace(/["“”.]/g, '').trim() } : {}), room: { lines: board(d, real, most) }, end: { lines: [{ do: 'name', say: `TODO say: the name as it is spoken, or a short sentence with it` }, { do: 'tagline', say: 'TODO say: the last sentence, at most 7 words. It answers the first scene and leaves the thought of the film behind, in other words than before', show: 'TODO show: the same words, one of them *marked*' }] }, facts: told.map((f) => ({ claim: f.claim, source: f.source })) })}\n`);
say.done(`film.json is written in the direction "${d.name}". Next: npm run next`);
=====FILE tools/effects.json 0863581500dcca6c=====
{
 "kenney-interface-click_001.ogg": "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",
 "kenney-interface-tick_001.ogg": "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",
 "kenney-interface-tick_002.ogg": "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",
 "kenney-rpg-bookflip2.ogg": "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",
 "kenney-rpg-bookflip3.ogg": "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",
 "kenney-rpg-bookopen.ogg": "T2dnUwACAAAAAAAAAAA5YgAAAAAAAOrb0EgBHgF2b3JiaXMAAAAAAoC7AAAAAAAAAHECAAAAAAC4AU9nZ1MAAAAAAAAAAAAAOWIAAAEAAABltv2LEVD/////////////////////A3ZvcmJpcx0AAABYaXBoLk9yZyBsaWJWb3JiaXMgSSAyMDA3MDYyMgIAAAANAAAAVFJBQ0tOVU1CRVI9MQ4AAABUSVRMRT1ib29rT3BlbgEFdm9yYmlzKUJDVgEACAAAADFMIMWA0JBVAAAQAABgJCkOk2ZJKaWUoSh5mJRISSmllMUwiZiUicUYY4wxxhhjjDHGGGOMIDRkFQAABACAKAmOo+ZJas45ZxgnjnKgOWlOOKcgB4pR4DkJwvUmY26mtKZrbs4pJQgNWQUAAAIAQEghhRRSSCGFFGKIIYYYYoghhxxyyCGnnHIKKqigggoyyCCDTDLppJNOOumoo4466ii00EILLbTSSkwx1VZjrr0GXXxzzjnnnHPOOeecc84JQkNWAQAgAAAEQgYZZBBCCCGFFFKIKaaYcgoyyIDQkFUAACAAgAAAAABHkRRJsRTLsRzN0SRP8ixREzXRM0VTVE1VVVVVdV1XdmXXdnXXdn1ZmIVbuH1ZuIVb2IVd94VhGIZhGIZhGIZh+H3f933f930gNGQVACABAKAjOZbjKaIiGqLiOaIDhIasAgBkAAAEACAJkiIpkqNJpmZqrmmbtmirtm3LsizLsgyEhqwCAAABAAQAAAAAAKBpmqZpmqZpmqZpmqZpmqZpmqZpmmZZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZlmVZQGjIKgBAAgBAx3Ecx3EkRVIkx3IsBwgNWQUAyAAACABAUizFcjRHczTHczzHczxHdETJlEzN9EwPCA1ZBQAAAgAIAAAAAABAMRzFcRzJ0SRPUi3TcjVXcz3Xc03XdV1XVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVYHQkFUAAAQAACGdZpZqgAgzkGEgNGQVAIAAAAAYoQhDDAgNWQUAAAQAAIih5CCa0JrzzTkOmuWgqRSb08GJVJsnuamYm3POOeecbM4Z45xzzinKmcWgmdCac85JDJqloJnQmnPOeRKbB62p0ppzzhnnnA7GGWGcc85p0poHqdlYm3POWdCa5qi5FJtzzomUmye1uVSbc84555xzzjnnnHPOqV6czsE54Zxzzonam2u5CV2cc875ZJzuzQnhnHPOOeecc84555xzzglCQ1YBAEAAAARh2BjGnYIgfY4GYhQhpiGTHnSPDpOgMcgppB6NjkZKqYNQUhknpXSC0JBVAAAgAACEEFJIIYUUUkghhRRSSCGGGGKIIaeccgoqqKSSiirKKLPMMssss8wyy6zDzjrrsMMQQwwxtNJKLDXVVmONteaec645SGultdZaK6WUUkoppSA0ZBUAAAIAQCBkkEEGGYUUUkghhphyyimnoIIKCA1ZBQAAAgAIAAAA8CTPER3RER3RER3RER3RER3P8RxREiVREiXRMi1TMz1VVFVXdm1Zl3Xbt4Vd2HXf133f141fF4ZlWZZlWZZlWZZlWZZlWZZlCUJDVgEAIAAAAEIIIYQUUkghhZRijDHHnINOQgmB0JBVAAAgAIAAAAAAR3EUx5EcyZEkS7IkTdIszfI0T/M00RNFUTRNUxVd0RV10xZlUzZd0zVl01Vl1XZl2bZlW7d9WbZ93/d93/d93/d93/d939d1IDRkFQAgAQCgIzmSIimSIjmO40iSBISGrAIAZAAABACgKI7iOI4jSZIkWZImeZZniZqpmZ7pqaIKhIasAgAAAQAEAAAAAACgaIqnmIqniIrniI4oiZZpiZqquaJsyq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7rukBoyCoAQAIAQEdyJEdyJEVSJEVyJAcIDVkFAMgAAAgAwDEcQ1Ikx7IsTfM0T/M00RM90TM9VXRFFwgNWQUAAAIACAAAAAAAwJAMS7EczdEkUVIt1VI11VItVVQ9VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV1TRN0zSB0JCVAAAZAADkpKbUeg4SYpA5iUFoCEnEHMVcOumco1yMh5AjRkntIVPMEAS1mNBJhRTU4lpqHXNUi42tZEhBLbbGUiHlqAdCQ1YIAKEZAA7HARxNAxxLAwAAAAAAAABJ0wBNFAHNEwEAAAAAAADA0TRAEz1AE0UAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABxNAzRRBDRRBAAAAAAAAABNFAHRVAHRNAEAAAAAAABAE0XAM0VANFUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABxNAzRRBDRRBAAAAAAAAABNFAFRNQFPNAEAAAAAAABAE0VANE1AVE0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAABDgAAARZCoSErAoA4AQCH40CSIEnwNIBjWfA8eBpME+BYFjwPmgfTBAAAAAAAAAAAAEDyNHgePA+mCZA0D54Hz4NpAgAAAAAAAAAAACB5HjwPngfTBEieB8+D58E0AQAAAAAAAAAAAPBME6YJ0YRqAjzThGnCNGGqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAIABBwCAABPKQKEhKwKAOAEAh6NIEgAAOJJkWQAAoEiSZQEAgGVZngcAAJJleR4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAgAEHAIAAE8pAoSErAYAoAACHolgWcBzLAo5jWUCSLAtgWQBNA3gaQBQBgAAAgAIHAIAAGzQlFgcoNGQlABAFAOBwFMvSNFHkOJalaaLIcSxL00SRZWmapokiNEvTRBGe53mmCc/zPNOEKIqiaQJRNE0BAAAFDgAAATZoSiwOUGjISgAgJADA4TiW5XmiKIqmaZqqynEsy/NEURRNU1Vdl+NYlueJoiiapqq6LsvSNM8TRVE0TVV1XWia54miKJqmqrouNE0UTdM0VVVVXRea5ommaZqqqqquC88TRdM0TVV1XdcFomiapqmqruu6QBRN0zRV1XVdF4iiaJqmqrqu6wLTNE1VVV3XlWWAaaqqqrquLANUVVVd15VlGaCqquq6rivLANd1XdmVZVkG4LquK8uyLAAA4MABACDACDrJqLIIG0248AAUGrIiAIgCAACMYUoxpQxjEkIKoWFMQkghZFJSKimlCkIqJZVSQUilpFIySi2lllIFIZWSSqkgpFJSKQUAgB04AIAdWAiFhqwEAPIAAAhjlGLMOeckQkox5pxzEiGlGHPOOakUY84555yUkjHnnHNOSsmYc845J6VkzDnnnJNSOueccw5KKaV0zjnnpJRSQuicc1JKKZ1zzjkBAEAFDgAAATaKbE4wElRoyEoAIBUAwOA4lqVpnieKpmlJkqZ5nieapmlqkqRpnieKpmmaPM/zRFEUTVNVeZ7niaIomqaqcl1RFE3TNE1VJcuiKIqmqaqqCtM0TdNUVVWFaZqmaaqq68K2VVVVXdd1Yduqqqqu67rAdV3XdWUZuK7ruq4sCwAAT3AAACqwYXWEk6KxwEJDVgIAGQAAhDEIKYQQUgYhpBBCSCmFkAAAgAEHAIAAE8pAoSErAYBwAACAEIwxxhhjjDE2jGGMMcYYY4wxcQpjjDHGGGOMMcYYY4wxxhhjjDHGGGOMMcYYY4wxxhhjjDHGGGOMMcYYY4wxxhhjjDHGGGOMMcYYY4wxxhhjjDHGGGOMMcYYY4wxxhhjjDHGGGOMMcYYY4wxxhhjjDHGGGOMMcYYY4wxxhhjjDHGGGOMMcbYWmuttVYAGM6FA0BZhI0zrCSdFY4GFxqyEgAICQAAjEGIMegklJJKShVCjDkoJZWWWoqtQogxCKWk1FpsMRbPOQehpJRaiim24jnnpKTUWowxxlpcCyGllFqLLbYYm2whpJRSazHGWmMzSrWUWosxxhhrLEq5lFJrscUYa41FKJtbazHGWmutNSnlc0ux1VpjrLUmo4ySMcZaa6y11iKUUjLGFFOstdaahDDG9xhjrDHnWpMSwvgeUy2x1VprUkopI2SNqcZac05KCWWMjS3VlHPOBQBAPTgAQCUYQScZVRZhowkXHoBCQ1YCALkBAAhCSjHGmHPOOeeccw5SpBhzzDnnIIQQQgghpAgxxphzzkEIIYQQQkgZY8w55yCEEEIIoYSSUsqYc85BCCGEUkopJaXUOecghBBCKKWUUkpKqXPOQQghhFJKKaWUlFIIIYQQQgillFJKKSmllEIIIYQSSimllFJSSimFEEIIpZRSSimlpJRSCiGEEEoppZRSSkkppRRCCaWUUkoppZSSUkoppRBKKaWUUkopJaWUUkqllFJKKaWUUkpKKaWUSimllFJKKaWUlFJKKZVSSimllFJKKSmllFJKqZRSSimllFJSSimllFIppZRSSimlpJRSSimlUkoppZRSSkkppZRSSqWUUkoppZSSUkoppZRSKqWUUkoppQAAoAMHAIAAIyotxE4zrjwCRxQyTECFhqwEAMgAABAHsbTWWquMcspJSa1DRhrmoKTYSQchtVhLZSBByklKnYIIKQaphYwqpZiTlkLLmFIMYisxdIwxRznlVELHGAAAAIIAAAMRMhMIFECBgQwAOEBIkAIACgsMHcNFQEAuIaPAoHBMOCedNgAAQYhPZ2dTAAEAAAAAAAAAADliAAACAAAAQcHO6QGRzBCJiMUgMaEaKCqmA4DFBYZ8AMjQ2Ei7uIAuA1zQxV0HQghCEIJYHEABCTg44YYn3vCEG5ygU1TqQAAAAAAAHADgAQAg2QAiIqKZ4+jw+AAJERkhKTE5QREAAAAAADYA+AAASFKAiIho5jg6PD5AQkRGSEpMTlACAAABBAAAAABAAAEICAgAAAAAAAQAAAAICE9nZ1MABNMcAAAAAAAAOWIAAAMAAABzeOWFJkNDREhDRVRYWUFFQkJaVlVDQ0FFQ0RbW/9u/2P/Y0BRUlD/S/8ZbBnLTUZ7XPtOtVPI0m4sNzFWxL76ALbCGNwCvrykZBmCBlrqVKrCERFXsICS2NOLMFHQNRSphQGuoD3jqC3G1PP/oUwhdyyelcl3FcMdm5JFk6ehEk+ByHSc/lw1AweTFNzXedfMxHYGTRKcNSkWZ1vxm2p1Lga9AfY+NNDPDzcGQQNERx5kIQu68lx5CZwxK+lZtGeOpIjt4fwDOBSmoFUInD7x+9hdDyprE8p9CA2edaKuiVnn0yOcNVUSd1NHN4zbu9OsbCk4J6whxUyOqtug7xnjS4lGaSetZ4H/WB+AK0UhUD8E/HHJzuazE8hVDLN1zK8p6PO9wjeqjtuUw7kmYWqTi+T63Np4L7DEddB2AIQZy63KsLgJ8KqO5bo0LJ46+B8gimEFyhYg3nDt8WHMac60KrRlUMUTI+q3TIuAXo2RehYiirfUPtGiZ78HYOY2XgGkIQVnhwsxOdcJk5CF0bNWIWtQ6lQI9AGqGMbgcweUXrp2XigVNCtwnRl10pWhHOI10mzkpRS52hD1SBvpU9P1d5LP1gmMJXUx4XikIeN+VJXSGxIbL2NbOBW8RdmBXu3Xz8WG9VdYVWGV77/t6/JX7C9flU99/VhWZKVbEb1nVociCsgch467l+4gEsRGeLUNx7ENOsFBMBy0Ma/MwdulDwth92w77pg87S+6TZx7foBFRKE7AgQHo51pjcsUjWLtYtSV1IfYrueZzyqFd+DFGTh1IqOoaD3IwbllhURHhSKSjRG4v+BwPL9T+qnDUjMJ3BV3LD8fqFEh3fUdvd1+t8hyBvgfIKZXoHsJtrzm2Y2FOZZVVEG3spIMmEDVpRxX1af6KSSl1ko9VbwoOUF0Rd8teVvblN8GbsXe8C8+UXdd51betobLvwAEFkuash3YgOzlFQszu3+1FjUuvP/x6tE8AhfDGAXqqxMEXUIUQ9VS8ZATxMYeCfQ1igktEw/p8mLJy7n0X2W7GNwRr30Y7UsHxGIMWytePe3KX2kB7vGXN1ZEJpeSEuhVdcWYCRXKbTqGCL/EFY48tHamdBIZ05iVLjO/e2BfCOuiS4KKBBQSvdnYgkmKILeOWJDtxsyMgs479sqhSISuJEXLtDtYb6RQUYPlMI0nt2tKGmwlqXT8dpemEUHt4WIwNhvTCKErJKwNdyTDoGJU8POMHsfsYLagTffr5x8eDdiKSuTkpKOUX9NBl4ZVC8bR0n1u48kABSaUhCphAU+g8PpkSxiIwPIQAOQZvZYcsoLCostYpMogodgpF/wPsKoZ+tccoPt5Vy+1SKPVzGqNqgUtawuhywXlyV5h6z6rq4gqiwN1xqVlo7u8Z9QLM5/wTvexNNKXNxXzLRTdYmkJ/yt4APwdSykNlYcOBJ0Zd6H2qPmoATIp5NZ9UWaQm230BrdVaN7Z5Wr1/nZS7NKFZgelenlZrw0RvIRe6bRqWbrjMAN1WUs3/ujchp3dutd/ojv2jvQcD2oH5Bl3SHucQRFx44pl2I5qZIHyAcLhglbAGOstSh/ab/VUVlWlbjXDNQO/QY6s2b8ql9A1ztgWXteeNVojVKnKUl3qaYBSGHsc8UAbeDvYsuDx1j1OACQGizlQAoRMiAvu4iBoU0GT9ACUMqP4ZgpY8FbgbC6Nn8REKiuFev1QNLXKEUFBV2hljEiHGAstTQ0Q1VRVHBjQBAEUCstzkMUIPdE54W4GFrOrgAcgbErx97XB5jrsLREpGEkiR+WBiFnsBQtRV0BLrevQRu0JBNFSCNQdMnIToBIWDwID5A3LU0oU00JPcJywVDBQxJABxzqqsTIigmEozkvaqpS0d0rhilTIK+GDflcnRcsZGGyq6NvtmUvLOdgxRSpwthA8Fks4pzMEQhgeiz7ipMWMDmk93tCeLBNlrjD96b5nJnnN0OozUZ9d4JHokPIqlToMIxyI3pZApuJUz4C5LVEExkHitAA8Kou4ao9GRZhWOCzmjp1aAbHeAxBWEoMaCfRPnjxP69OSIMaRBBkFGcnSpTmuZjISDp1VsSDBuVDrpj7PbczKVIoBFC4LEICGgl8nLAMKwoBEJPEOBPCUhNL2ARh/EVWCxSmnvSc4ng4FFXo15SXOZVBmWRmYkVMp4uJif0sZYAnoMImF1RxcSj0IMTqjl3if02ZKaUreKR9esXrND9BVaYMuS2CuC1PLbEFUoygVRRFtYI6StZYtLfnTXyUi1965LNShbK8O7VRVnYvHhnhqzPpx6T8vQA8HOUvLpfTYPfoQrHY50GGFGO4q84oRUCz7g0aYD5DHdS5UesBMc11KO0pptadljXHVqJrK6x5LMt9/2BqmXUVZ2uJa1VcUK2o9W1xny9rPurzP58evow29MZvqTa3u5A8CIE5jADrJnDWOgfALYPTonCptkxp+GSDMu7xovf7k+Ots/f9pyidPr2Tv7J6VnA3Q+mzM6WsaqnXCkmpQCkSpa6x0Kjbn+GE5eLL8pP/qcqr2mKdqdg2WhXOoi6HFGRE1DjT2PuvHk4dyLkqxjLiIgzBwg7ysi2VVZNFkTY/CYFUtBqU1vXaPu1J1LWF7yMbkMpYVWwH3oJSrqZmcmoTIkaiqUgLRztuoii1LiuXqph05FJmA1nZ51ctEGSWZSa7WIeUil8pE0ZNMCEEhb3OQ2KenzyySYjJAQMr1jrAQZReXpqfjMgmCgIhl0YtSOo5mWQMFTGllBKtWCGI5a5TsaSU1AXIWAIPgPaCJXwHZ2aD2MgD0aJ6NzbzlFoeDBo56DYFMzoFbPxM6Xw0IAINwDHDb2ERakGwDGYBjixZfS8PwStFghzJSsVAOwCgmMzoYgzBgw8IDI8PQ4DGxbQTigHkCXUXPvwCKFKTbNNC0ylIAXpicFxgpEA8CZehkft+JxuJKXgG46/PO69YLz8Pj7dlzr9eWGHO0mUiHmpl6t8Gumgu8NTRM1TlaX20TZ49GufsYuv+YP28m7P9ufFyNe+nMeOLGzZ+DbO5LzsZkLhq6Wbe+qIRZxLi+KyK2QDMkLpArGBY5gYNLqARBZtFtyYKyeDfLaZ3KSOSiyZCpTba7UiSBWIMauWwV4whGKS9jMEVbs1iU7kmyDKZpKmVlXaVwcQZqvejdSEfm9BI68UZc0YmsmZg5hUVOu2yxUoZYbxmVLVxZpsmYbhRrlnpQjBXAIRYABtAKD0CQKvlEAHjsGiSGgQmH0GQS24VapLFBXjQgHlBEZkEUA9Asx3PwEHFOaWQjL4hgATgL4aKUpbDFEitaImITBUCE9/UnRyS4SIFtbDMCOSKRjAFTggiAOQAkh4pUgQAECFiLJfjuBLqkHXHndqEBA3YugABiAAAAAOUN9sVMHexjqIkaLmALGQv6pEoQ6stIqOEbAODL+/ajpXBmwLSIETOsrVLiS7G5tAKwb/dzdo7NCN/R27XYwN/UyjJf0+avuT5lNth8FuX6uBJN4pbm727eZO+p3pAWbmugaFmv/ztWYS5DebhF3i1uueN8vyHS2nAVSVptkWSpWkhJlh1y725qFBcR621HQSgUygJWOmF6vtP7XuKToIgn2xGT2Prg9ojI2eeuGgtuMyyE7VI8tbjijsIM1mXSTML7k1y+9+puxx4EgWRACNrogqiUVZG1IMqUYRQEJgJMOWGhXh39RFIjAhwuhLhBBgAEQBLbalK2RwGQgA3ucAIIvaRDICIcBTSIXhtsodAWklUzC3hFKFgaszxFaFuKAICzGTXiL9OIQCCZUDJGih0ABlkIvCIpjoHMJOM1oShYwAMSkNLqxYAAEK/NI2BFAAaOvp/zHYAAeLCZsJV4lW+Oip2gHBVpkcxCFhK3j3EHiWpStoSC09V5ALgVGQavCVxnuTX5RZGEUppozW9FCIkVsyIWR4Xp1QhikFdM8toBcsZsBBQZoc6GmyZBC8VQUuqNBInEdngfIBYr1E+g+uam4mUohdYs3pfQ3NlhwVK4rkT4Vq5v7laXulZBdCOHVscIo9cAlOpJAUWPAWAEXFwdq+ORFDQNoQ8oxIZ/eGTEfhAMAzJtX4BaCZtwBfRKN0CHDD7Z5mIpJWmmQcRFrlJxGC21Fvqzqi/SIlqDdupWQ2ktYmVh1RI7kC3lBSsLq4J11WOnLABEHa0IpIzDdJQkCJAygek+zrfMIxaRW7mAj92ZSdNHNTzJU9OjUTpFcvt8PlM2Hvr02xmhLLUKqiC12iha0chLWZ6IcECYCHtE/I0U4asFANrFnLb0d1nCEuleYmPoQq47+GflNmL3Mjw3eXP+8fLs5YTxydHYLz+vvhQetcE260fNh3UEpS4zxZSUJBDlMpNrNGdw/MVYv9HJ7DQblhB7Hfq5ujTG9jQrmXv8VsuDwy5Y4sxc1yoo2hCyR18pEqQUy9Z2n0rCtPVLDw3iCLebxAWqJQQ0lTWyiFPIoTqhBpBM5pQJFHBkOAFqBEj2AqigTC5rGzLbCYC8GIOEK84oVWsRuFahzBSVCRQFqIZel1JND3SCjUSR2p5CEbRluyq8ok6ALBiLI400iTWmtUohAq0NaAUEAwhCodYKAECTgExioaqyICkkTgnjzFYICMCaUfP2r3wmrNOMJtaveRnZxQEAjlIKywAKFUve8snsxSdE07fhQ2ff2btAqjcRnZHeiI66uuCEEyCKbFmS9OEhKmkzlQZcZ1gWAJ6F/HMwbvQHRJZ2E7OQfw/GjfiBDi7sFjazdpgmmeoMFWRakEkAAMBiFtMAAAD00NO5Ptvy3u3qdyqPvVg6knt39flxPI9lJj0feRZnr2KaLOTsMKo18ARhK1RaWFNNCcsO7GBFa6d7qneRd2Z8EUeuk0qhSpT1pCwdyzIsa/e6jCMjT8d4PrjyWlvhQhi4grAVSqQlEZtMselifDdoaAsvJghFLA0srZhqJVOSj7JYPp4sc13ou6EHzqQlrmVGLTEYgGfiT678x/G1jFoiLbEAgWWyMIoqRaWQioKq2IpKoUrEomSyoHLIvZYYyqONtkSvTC33JzVz9QAAeLLgwwb2G7JPOkZGFutiLyulSwBswZMN3zRdCAU=",
 "kenney-rpg-cloth1.ogg": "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"
}
=====FILE tools/example.mjs e5a2fb794f99a217=====
// npm run example: puts the example film in place. It is about "Stillup", an invented link checker that really runs (sample/).
import { copyFileSync, existsSync } from 'node:fs';
import { say } from './lib/say.mjs';
const files = ['film', 'terminal', 'shots'], own = files.filter((f) => existsSync(`${f}.json`));
if (own.length) say.stop(`this folder already has its own ${own.map((f) => `${f}.json`).join(', ')}`, 'try the example in a fresh copy of this folder, so that nothing of yours is overwritten');
for (const f of files) copyFileSync(`${f}.example.json`, `${f}.json`);
say.done('the example is in place: film.json, terminal.json, shots.json. Now run: npm run next');
=====FILE tools/find.mjs daca6297816d0bf3=====
// npm run find -- "words": looks for pages about something in the English Wikipedia, whose pages every program may read.
import { say } from './lib/say.mjs';
import { get, plain } from './lib/web.mjs';

const q = process.argv.slice(2).join(' ').trim(); if (!q) say.stop('There are no words to look for', 'for example: npm run find -- "history of the bicycle"');
let r; try { r = await (await get(`https://en.wikipedia.org/w/api.php?${new URLSearchParams({ action: 'query', list: 'search', srsearch: q, srlimit: '7', format: 'json' })}`)).json(); } catch (e) { say.stop(`Wikipedia cannot be reached (${e.cause?.code ?? e.message})`, 'check the internet and run it again, or look with your own web search'); }
const hits = r.query?.search ?? []; if (!hits.length) say.stop(`Nothing was found for "${q}"`, 'use fewer words, for example only the name');
for (const h of hits) console.log(`${h.title}\n   https://en.wikipedia.org/wiki/${encodeURIComponent(h.title.replace(/ /g, '_')).replace(/%2C/g, ',').replace(/%3A/g, ':')}\n   ${plain(h.snippet).replace(/\n/g, ' ')}`);
say.done('read one of them: npm run read -- "address". Only the text of the page counts, not these few words. Pages of your own web search are as good, best of all the official page');
=====FILE tools/install.mjs 9d9196043e8222ab=====
// node tools/install.mjs: puts the kit into ~/.film, and the skill "film" into the folders in which the AI tools of this computer
// look for skills. ~/.agents/skills is the folder that most of them share, so it is always filled: a tool that comes later finds
// it there. node tools/install.mjs opencode: only for this one, found or not (several are possible).
// Run it again after a change in the kit: it brings both up to date. Films that were made before stay as they are.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FROM = dirname(dirname(fileURLToPath(import.meta.url))), TO = process.env.FILM_HOME ?? join(homedir(), '.film'), stop = (what, fix) => { console.log(`\nSTOP  ${what}\n      FIX: ${fix}\n`); process.exit(1); };
const KNOWN = ['opencode', 'claude-code', 'cline', 'antigravity', 'codex', 'cursor', 'gemini', 'copilot', 'shared'], only = process.argv.slice(2).map((x) => x.toLowerCase()), odd = only.filter((x) => !KNOWN.includes(x)); if (odd.length) stop(`There is no tool "${odd.join('", "')}" here`, `use one or more of: ${KNOWN.join(', ')}; or nothing, for all of them`);
const from = (f) => [join(FROM, f), join(FROM, '..', f)].find(existsSync), names = [...Object.keys(JSON.parse(readFileSync(join(FROM, 'tools/manifest.json'), 'utf8'))), 'tools/manifest.json'], gone = names.filter((f) => !from(f)); if (gone.length) stop(`Files of the kit are missing: ${gone.join(', ')}`, 'get the kit again and run this in its folder');
if (FROM !== TO) for (const f of [...names, ...(existsSync(join(FROM, 'package-lock.json')) ? ['package-lock.json'] : [])]) { mkdirSync(dirname(join(TO, f)), { recursive: true }); copyFileSync(from(f), join(TO, f)); }
console.log(`OK    the kit is in ${TO}`);
const run = (cmd, ...args) => spawnSync(cmd, args, { cwd: TO, stdio: 'inherit', shell: process.platform === 'win32', env: { ...process.env, LAUNCH_WAIT: '1800', LAUNCH_INSTALL: '1' } }).status === 0;
if (!run('npm', 'install', '--no-fund', '--no-audit', '--loglevel=error')) stop('npm install did not finish; its message is above', 'check the internet and run this again'); if (!run(process.execPath, 'tools/doctor.mjs')) stop('Something is missing on this computer; it stands above after MISS', 'do what stands after FIX, then run this again');

/** By this text a tool knows when to take the skill: at most 1024 letters, and no colon in it. */
const WHEN = 'Makes a finished, premium motion graphics film (MP4, 1920x1080, 60 fps, 35 to 80 seconds) out of one sentence, about anything, be it a story or a tale, true or made up, the history of something, a launch, an explainer, a comparison, a year in numbers, an invitation, a portrait, a poem, a greeting, an advertisement, or an app of the person with its real screens. With real 3D scenes, words that slide up one after another, real pictures, a narrator, music and sound effects. No key, no account, no animation code to write, because a program on this computer leads through every step. Use it whenever somebody wants a video, film, clip, trailer, teaser, promo, explainer or motion graphics, for example "make a video about ...", "tell the story of ... as a film", "a launch film for ...", and also when they want such a film changed.';
const command = readFileSync(join(TO, 'references/command.md'), 'utf8').split('\n---\n').slice(1).join('\n---\n').trim().replaceAll('FILM_HOME', TO), H = homedir(), at = (...p) => join(H, ...p), ours = (f) => readFileSync(f, 'utf8').includes('tools/start.mjs');
const skill = `---\nname: film\ndescription: ${WHEN}\n---\n\n${command.replace('$ARGUMENTS', '(What the person wrote together with this command. If there was no command: what they asked for in this conversation, in their own words.)')}\n`;
const PLACES = [ // name, the folder that shows that the tool is here, the file, its text, what is printed
  ['shared', at(), '.agents/skills/film/SKILL.md', skill, 'every tool that reads the shared folder (Codex, Cursor, Gemini CLI, Copilot and many more)'], ['claude-code', at('.claude'), 'skills/film/SKILL.md', skill, 'Claude Code: /film'], ['cline', at('.cline'), 'skills/film/SKILL.md', skill, 'Cline: /film'],
  ['antigravity', at('.gemini/config'), 'skills/film/SKILL.md', skill, 'Antigravity: /film'], ['opencode', at('.config/opencode'), 'commands/film.md', `---\ndescription: Makes a premium motion graphics film with voice, music and sound out of one sentence\nagent: build\n---\n\n${command}\n`, 'OpenCode: /film'],
], OWN = ['claude-code', 'cline', 'antigravity', 'opencode'], wanted = new Set(only.map((x) => (OWN.includes(x) ? x : 'shared')));
for (const [name, folder, file, text, what] of PLACES) { if (only.length ? !wanted.has(name) : !existsSync(folder)) continue; const f = join(folder, file); if (existsSync(f) && !ours(f)) { console.log(`note  there is another "film" already, so it stays as it is: ${f}`); continue; } mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, text); console.log(`OK    ${what}\n      ${f}`); }
if (!only.length) for (const f of [at('.claude/commands/film.md'), at('.cursor/commands/film.md'), at('Documents/Cline/Workflows/film.md')]) if (existsSync(f) && ours(f)) rmSync(f); // version 1.0 put it there, and it would stand in the list twice
console.log('\nOK    Write for example: /film the history of the bicycle\n      Or just say it: "make a film about the history of the bicycle". (In Codex: $film the history of the bicycle)\n      If a tool does not know it yet, start it again.\n');
=====FILE tools/lib/answers.mjs accd9077630fecd3=====
// answers.txt: the nine answers a story needs before it can become a film. Returns what is wrong with them, in plain words.
const LABEL = /^\W*(the |a )?(page|many|turn|question|name|this is|what it does|proof|three screens|promise)\b[^:.?]{0,24}:\W*/i, count = (s) => (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu) ?? []).length;
const LIMIT = { 4: [8, 'at most six words, so that it hits: "Who is going to tell you?"'], 6: [17, 'at most fourteen words, one sentence a neighbour understands'], 9: [6, 'three to five words: "Links that still work."'] };
export const NINE = `1. The page: what do people hold in their hands when the trouble starts?
2. Many: how does it spread, how do hundreds of them come about?
3. The turn: what goes wrong with time, without anyone noticing?
4. The question: what should the viewer ask now? At most six words, with a question mark.
5. The name: how is it written, how is it spoken, and where do people find it?
6. What it does: one sentence a neighbour understands, at most fourteen words.
7. The proof: which command or page shows that it really works, and which words there?
8. Three screens: three things one can do with it, each beginning with a verb.
9. The promise: three to five words that answer number 3.`.split('\n');
export const answers = (text) => NINE.flatMap((ask, i) => {
  const n = i + 1, a = (new RegExp(`^\\W*${n}[.):]\\s*(.*)$`, 'm').exec(text)?.[1] ?? '').replace(LABEL, '').trim(), w = count(a), [most, how] = LIMIT[n] ?? [60, 'shorter; one or two sentences'];
  return w < (n === 5 ? 1 : 2) ? [`Answer ${n} is missing. ${ask.slice(3)}`] : w > most ? [`Answer ${n} has ${w} words. It must be shorter: ${how}`] : n === 4 && !/\?\W*$/.test(a) ? ['Answer 4 must be a question and end with a question mark'] : [];
});
=====FILE tools/lib/browser.mjs 00813cea98b8a598=====
// The browser that draws the film and takes pictures of the app. It is fetched once (140 MB) and shared by all films.
import { existsSync, lstatSync, mkdirSync, readdirSync, renameSync, rmSync, symlinkSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { ensureBrowser } from '@remotion/renderer';
import { chromium } from 'playwright-core';
import { CACHE, say } from './say.mjs';

const own = resolve('node_modules/.remotion'), shared = join(CACHE, 'browser'), link = existsSync(own) && lstatSync(own).isSymbolicLink(); // where Remotion looks, and where it is kept
if (!link && existsSync('node_modules')) { mkdirSync(dirname(shared), { recursive: true }); if (existsSync(own)) { if (existsSync(shared) && readdirSync(shared).length) rmSync(own, { recursive: true }); else { rmSync(shared, { recursive: true, force: true }); renameSync(own, shared); } } mkdirSync(shared, { recursive: true }); rmSync(own, { force: true }); symlinkSync(shared, own, 'dir'); }
/** The path of the browser; fetches it if it is not there yet. */
export const browser = async () => { let seen = 0; const b = await ensureBrowser({ logLevel: 'error', onBrowserDownload: () => { console.log('      fetching the browser that draws the film (140 MB, only once)'); return { version: null, onProgress: ({ percent }) => { if (percent >= seen + 0.25) { seen = percent; console.log(`      ${Math.round(percent * 100)} %`); } } }; } }).catch((e) => ({ why: e.message })); if (!b.path) say.stop(`The browser that draws the film could not be fetched${b.why ? `: ${b.why}` : ''}`, 'check the internet connection and run: npm run doctor'); return b.path; };
export const headless = async () => chromium.launch({ executablePath: await browser(), args: ['--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none'] });
=====FILE tools/lib/commons.mjs e15a2a08ccf21184=====
// Wikipedia, Wikidata and Wikimedia Commons: what a thing really looks like, and who has to be thanked for the picture.
// They need no key. When they are busy they say so, and "busy" must never be mistaken for "there is nothing".
import { get, plain } from './web.mjs';

const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
export class Busy extends Error {}

/** One question. It is patient: several tries, with longer and longer pauses. */
export const ask = async (url, tries = 6) => {
  let told = 0; // the seconds they ask us to wait
  for (let i = 0; i < tries; i++) {
    if (i) await wait(told ? told * 1000 + 300 : Math.min(9000, 1200 * 2 ** (i - 1)));
    told = 0;
    let r;
    try {
      r = await get(url);
    } catch (e) {
      if (i < 2) continue;
      throw new Error(`Wikimedia cannot be reached (${e.cause?.code ?? e.message})`);
    }
    if (r.status === 404) return null;
    if (r.status === 429 || r.status >= 500) { told = Math.min(20, +(r.headers.get('retry-after') ?? 0) || 0); continue; }
    const j = await r.json().catch(() => null);
    if (!j || /busy|ratelimit|maxlag|readonly/i.test(j.error?.code ?? '')) continue;
    if (j.error) throw new Error(`Wikimedia did not understand the question: ${j.error.info ?? j.error.code}`);
    return j;
  }
  throw new Busy('Wikimedia is busy at this moment');
};
const api = (host, params) => ask(`https://${host}/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params })}`);
const WIKI = 'en.wikipedia.org', COMMONS = 'commons.wikimedia.org';

/** The Wikipedia article about something: by its address, by its exact name, or by looking for it. */
export const article = async (name) => {
  const link = /^https?:\/\/en\.(?:m\.)?wikipedia\.org\/wiki\/([^#?]+)/.exec(name)?.[1];
  const open = async (titles) => {
    const p = (await api(WIKI, { titles, redirects: '1', prop: 'pageprops' }))?.query?.pages?.[0];
    return p && !p.missing && !p.invalid && !('disambiguation' in (p.pageprops ?? {})) ? { title: p.title, id: p.pageprops?.wikibase_item } : null;
  };
  const found = await open(link ? decodeURIComponent(link).replace(/_/g, ' ') : name);
  if (found || link) return found;
  const hits = (await api(WIKI, { list: 'search', srsearch: name, srlimit: '3' }))?.query?.search ?? [];
  for (const h of hits) {
    const p = await open(h.title);
    if (p) return p;
  }
  return null;
};

/** What Wikidata knows about it: the files of its symbol, its picture, its website, and whether it is a person. */
export const known = async (id) => {
  if (!id) return {};
  const e = (await ask(`https://www.wikidata.org/w/api.php?${new URLSearchParams({ action: 'wbgetentities', ids: id, props: 'claims|descriptions', languages: 'en', format: 'json' })}`))?.entities?.[id];
  const best = (k) => {
    const all = (e?.claims?.[k] ?? []).filter((c) => c.rank !== 'deprecated' && c.mainsnak?.datavalue), first = all.filter((c) => c.rank === 'preferred');
    return (first.length ? first : all).map((c) => c.mainsnak.datavalue.value.id ?? c.mainsnak.datavalue.value);
  };
  const logos = best('P154');
  return { what: e?.descriptions?.en?.value, logos, signs: [...best('P8972'), ...(logos.length ? best('P2910') : [])], image: best('P18')[0], site: best('P856')[0], category: best('P373')[0], person: best('P31').includes('Q5'), /** who makes it */ maker: [best('P178'), best('P176'), best('P127'), best('P749')].find((x) => x.length)?.[0] };
};

/** The pictures of an article in the order in which they stand there, with what is written below them. */
export const pictures = async (title) => {
  const items = (await ask(`https://${WIKI}/api/rest_v1/page/media-list/${encodeURIComponent(title.replace(/ /g, '_'))}`))?.items ?? [];
  return items.filter((x) => x.type === 'image' && x.showInGallery !== false && x.title).map((x) => ({ title: x.title.replace(/_/g, ' '), below: plain((x.caption?.text ?? '').replace(/\.mw-parser-output[^}]*}/g, '')).replace(/\s+/g, ' ').slice(0, 200) }));
};

const OPEN = /^(public domain|pd\b|cc0|cc[ -]by[ -]\d|cc[ -]by$|no restrictions|attribution\b|kogl type 1|ogl\b)/i, ALIKE = /^cc[ -]by[ -]sa/i;
/** One file in our own words. `free`: 2 everything is allowed or only a name is asked for, 1 the same licence is asked for in return, 0 not free. */
const file = (p) => {
  const i = p.imageinfo?.[0];
  if (!i) return null;
  const m = i.extmetadata ?? {}, text = (k, n = 160) => plain(plain(m[k]?.value ?? '')).replace(/\s+/g, ' ').trim().slice(0, n), /* twice: some descriptions hold their links as written text */ licence = text('LicenseShortName', 60), limits = text('Restrictions', 90), when = text('DateTimeOriginal', 60) || text('DateTime', 60);
  return {
    title: p.title.replace(/^File:/, ''), mime: i.mime, w: i.width, h: i.height, url: i.url, small: i.thumburl ?? i.url, page: i.descriptionurl, licence, licenceUrl: m.LicenseUrl?.value ?? '',
    free: OPEN.test(licence) ? 2 : ALIKE.test(licence) ? 1 : 0, common: i.descriptionurl?.includes(COMMONS) ?? false, by: text('Artist', 70).replace(/^(unknown author)+$/i, 'unknown') || 'unknown', what: text('ImageDescription', 200).replace(/^\P{L}+$/u, ''),
    year: +(/\b(1[5-9]\d\d|20\d\d)\b/.exec(when)?.[1] ?? 0) || null, living: limits.includes('personality'), invented: /\bai\b/.test(limits), trademark: limits.includes('trademark'),
  };
};
const INFO = { prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '2200' };
/** Everything about up to 50 files, in the order asked for. `width`: of the smaller copy that is offered with each of them. */
export const files = async (titles, width = 2200) => {
  const names = [...new Set(titles.map((t) => `File:${t.replace(/^File:/, '').replace(/_/g, ' ')}`))].slice(0, 50);
  if (!names.length) return [];
  const j = await api(WIKI, { ...INFO, iiurlwidth: `${width}`, titles: names.join('|') }), renamed = new Map((j?.query?.normalized ?? []).map((x) => [x.from, x.to])), by = new Map((j?.query?.pages ?? []).map((p) => [p.title, p]));
  return names.flatMap((n) => {
    const p = by.get(renamed.get(n) ?? n), f = p && file(p);
    return f ? [f] : [];
  });
};
/** The files of a category of Commons: what belongs to the thing itself, and not only to its name. */
export const category = async (name) => {
  const j = await api(COMMONS, { ...INFO, generator: 'categorymembers', gcmtitle: `Category:${name}`, gcmtype: 'file', gcmlimit: '50' });
  return (j?.query?.pages ?? []).flatMap((p) => file(p) ?? []);
};
/** Free pictures for some words, from the whole of Commons. */
export const search = async (words) => {
  const j = await api(COMMONS, { ...INFO, generator: 'search', gsrsearch: `${words} filetype:bitmap`, gsrnamespace: '6', gsrlimit: '40' });
  return (j?.query?.pages ?? []).sort((a, b) => a.index - b.index).flatMap((p) => file(p) ?? []);
};

const JUNK = /\b(icon|commons-logo|wiki(pedia|data|quote|source|news|versity|voyage|media|books|species|tionary)?[- ](logo|letter)|wiktionary|ooj|ambox|question[_ ]?book|edit-|padlock|protection|loudspeaker|speaker|portal|disambig|folder|nuvola|crystal|gnome|symbol[_ ]|increase|decrease|steady|red pog|blank|signature|autograph|location map|locator|relief map|coat of arms|barnstar|stub|qr[_ ]code)/i;
/** Do its name and its description say what one sees? "1.21 python.png" does not. */
const telling = (f) => new Set(`${f.title.replace(/^File:|\.\w{3,4}$/g, '')} ${f.what ?? ''}`.toLowerCase().match(/[a-zà-ÿ]{3,}/g)).size > 1;
/** Can this picture stand in a film: a real picture, free, large enough, and not too long or too narrow? */
export const usable = (f) => f.free > 0 && telling(f) && (!f.invented || /screenshot/i.test(`${f.title} ${f.what}`)) && /^image\/(jpeg|png|webp|tiff)$/.test(f.mime) && Math.max(f.w, f.h) >= 800 && Math.min(f.w, f.h) >= 480 && f.w / f.h > 0.45 && f.w / f.h < 2.9 && !JUNK.test(f.title);
/** Loads a file from Wikimedia, patiently. */
export const load = async (url) => {
  for (let i = 0; i < 6; i++) {
    if (i) await wait(Math.min(12000, 1500 * 2 ** (i - 1)));
    try {
      const r = await get(url);
      if (r.ok) return Buffer.from(await r.arrayBuffer());
      if (r.status !== 429 && r.status < 500) return null;
    } catch {
      /* once more */
    }
  }
  throw new Busy('Wikimedia is busy at this moment');
};
/** The line that thanks somebody for a picture. */
export const thanks = (f) => `"${f.title.replace(/\.\w+$/, '')}" by ${f.by}, ${f.licence}${/^cc by/i.test(f.licence) && f.licenceUrl ? ` (${f.licenceUrl})` : ''}, ${f.page}`;
=====FILE tools/lib/cues.ts cb81f29b114f744f=====
// Everything that can be heard, and where in the picture it happens, read from the finished plan and its own cameras. So a
// sound can never drift from what makes it.
import { fly, hookShot, local, walk } from '../../src/camera';
import { chain } from '../../src/chain';
import type { Cast } from '../../src/cast';
import { ART, floor, toWorld, trail } from '../../src/floor';
import type * as P from '../../src/plan';
import type { Shot } from '../../src/render3d';
import type { Fx } from './stage';

type V = readonly [number, number, number];
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a: V) => Math.sqrt(dot(a, a)), r = (x: number) => +x.toFixed(4);
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a: V): V => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
/** Where a point is heard: x -1..1 across the picture (beyond that: outside it), and how far away it is. */
const heard = (s: Shot, p: V) => { const f = unit(sub(s.look, s.eye)), side = unit(cross(f, [0, 1, 0])), d = sub(p, s.eye), z = Math.max(0.2, dot(d, f)); return { x: +(dot(d, side) / (z * Math.tan((s.fov * Math.PI) / 360) * (16 / 9))).toFixed(3), d: +len(d).toFixed(2) }; };

export const cues = (p: P.Plan, casts: Record<string, Cast>, sweeps: [number, number][], checks: [number, number][], fx: (Fx & { spot: P.Spot })[] = []) => {
  const { hook: h, terminal: T, room: R } = p, cam3 = walk(R.camera), place = (t: number, q: { x: number; z: number }, y: number) => heard(cam3(t), [q.x, y, q.z]);
  const one = h && (() => {
    const { N, stands, hitAt, riseAt, WAVE } = chain(h.copies), cam = hookShot(h), all = Array.from({ length: N - 1 }, (_, i) => i + 1);
    return { ...h, page: undefined, wave: WAVE, slab: r(h.rise + 1.2), knock: r(h.tip + WAVE + 0.3), strokes: h.strike === null ? [] : h.page.title.map((_, i) => r((h.strike as number) + i * 0.085)),
      rises: all.map((i) => { const t = h.rise + riseAt(i) + 0.03; return { t: r(t), ...heard(cam(t), [stands[i].x, 0.5, stands[i].z]) }; }), hits: all.map((i) => { const t = h.tip + hitAt[i]; return { t: r(t), ...heard(cam(t), [stands[i].x, 0.8, stands[i].z]) }; }) };
  })();
  const during = <X,>(f: (c: Cast) => { t: number; v: X }[]) => (T?.reels ?? []).flatMap((q, i, all) => { const end = all[i + 1]?.at ?? p.t3; return q.speed ? f(casts[q.cast]).map((x) => ({ ...x, t: r(q.at + (x.t - q.t0) / q.speed) })).filter((x) => x.t >= q.at - 0.001 && x.t < end && x.t >= p.t2) : []; });
  const kind = (k: string) => (k.length > 1 && !k.startsWith('\x1b[') ? 'paste' : k.startsWith('\x1b[200~') ? 'paste' : k === '\r' ? 'enter' : k === ' ' ? 'space' : 'key');
  const two = T && { keys: during((c) => c.inputs.map(([t, v]) => ({ t, v }))).map((x) => ({ t: x.t, k: kind(x.v) })), prints: during((c) => c.frames.map((f) => ({ t: f.t, v: 0 }))).map((x) => x.t).filter((t) => checks.some(([a, b]) => t > a && t < b - 0.25)), marks: T.marks.map((m) => ({ t: m.at, len: m.len, cut: T.cuts.some((c) => Math.abs(c - (m.at - 0.12)) < 0.02) })), sweeps: sweeps.map(([t, g]) => [r(t), g]), dive: r(T.moves[T.moves.length - 1].at) };
  const F = { ...floor(R.logo, R.screens.length, R.pictures?.before.length ?? 0), ...(R.stage ? { screens: R.stage.screens, pictures: R.stage.pictures } : {}) }, A = R.pictures, slab = F.slab, moves = R.camera.steps.filter((s, i) => i > 0 && s.at > p.t3 + 0.1 && s.at < p.card - 6.4 * p.beat && (s.ease ?? 'swoop') === 'swoop').map((s) => r(s.at)), crane = R.camera.steps[R.camera.steps.length - 3];
  const taps = R.screens.flatMap((s) => s.pointer.flatMap((q, j) => (q.down ? [{ t: r(q.t), len: s.pointer[j + 1]?.held ? r(s.pointer[j + 1].t - q.t) : 0, how: s.changes.find((c) => Math.abs(c.t - q.t) < 0.1)?.how ?? 'cut' }] : [])));
  const heardAt = fx.filter((x) => x.t < p.end).sort((a, b) => a.t - b.t).map(({ spot, at, ...x }) => { const q = local(spot, at[0], at[2]); return { ...x, t: r(x.t), ...place(x.t, q, at[1]) }; });
  const xOf = (d: string, at: number) => trail(d, 8).map((q, i) => place(at + (i / 8) * R.ink.len, q, 0).x);
  const three = {
    fx: heardAt,
    screens: R.screens.map((s, i) => ({ t: s.up, ...place(s.up + 0.35, F.screens[i], 0.2) })), scrolls: R.screens.flatMap((s) => (s.scroll ? [{ t: s.scroll.at, len: s.scroll.len }] : [])), drags: taps.filter((q) => q.len), clicks: taps.filter((q) => !q.len), moves, crane: { t: crane.at, len: crane.len },
    art: A && { ups: F.pictures.map((q, i) => ({ t: r(A.up + i * 0.055), ...place(A.up + i * 0.055 + 0.3, q, ART * 0.4) })), turns: F.pictures.map((q, i) => ({ t: r(A.turn + i * 0.1282), ...place(A.turn + i * 0.1282 + 0.3, q, ART * 0.48) })), down: A.down },
    ink: { at: R.ink.at, len: R.ink.len, paths: R.logo.kind === 'strokes' ? R.logo.strokes.map((s, i) => xOf(s.d, R.ink.at[i])) : [[-0.4, -0.2, 0, 0.2, 0.4]], dot: R.ink.dot, dotX: place(R.ink.dot, R.logo.dot ? toWorld(R.logo.dot[0], R.logo.dot[1]) : slab, 0).x },
  };
  return { END: p.end, T2: p.t2, T3: p.t3, BEAT: p.beat, card: p.card, music: p.music, voice: p.voice, one, two, three };
};
=====FILE tools/lib/fetch.mjs fde9d039bd6ad803=====
// Downloads big files in pieces, several at once, and goes on after an interruption. Every file is checked at the end.
import { createHash } from 'node:crypto';
import { closeSync, createReadStream, existsSync, mkdirSync, openSync, readFileSync, renameSync, rmSync, statfsSync, statSync, writeFileSync, writeSync } from 'node:fs';
import { dirname } from 'node:path';
import { say } from './say.mjs';

const PIECE = 4 << 20, AT_ONCE = 8, QUIET = 30000, MB = 1e6, sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const sum = (f) => new Promise((ok, no) => { const h = createHash('sha256'); createReadStream(f, { highWaterMark: 1 << 22 }).on('data', (d) => h.update(d)).on('end', () => ok(h.digest('hex'))).on('error', no); });
const have = (f) => existsSync(f.to) && statSync(f.to).size === f.size;

/** files: [{ url, to, size, sha256? }]. Prints how far it is every 15 seconds. */
export const fetchAll = async (title, files) => {
  const todo = files.filter((f) => !have(f)); if (!todo.length) return; for (const f of todo) mkdirSync(dirname(f.to), { recursive: true });
  const total = todo.reduce((n, f) => n + f.size, 0), disk = statfsSync(dirname(todo[0].to)), free = disk.bavail * disk.bsize; if (free < total * 1.15 + 5e8) say.stop(`${title} needs ${(total / 1e9).toFixed(1)} GB, but only ${(free / 1e9).toFixed(1)} GB of the disk is free`, 'free some space on the disk, then run the same command again');
  const jobs = [], open = new Map(); let got = 0, trouble = '';
  for (const f of todo) { const n = Math.max(1, Math.ceil(f.size / PIECE)), note = `${f.to}.part.json`; let done = []; if (existsSync(note) && existsSync(`${f.to}.part`)) try { done = JSON.parse(readFileSync(note, 'utf8')); } catch {} f.done = new Set(done); f.left = n - f.done.size; open.set(f, openSync(`${f.to}.part`, existsSync(`${f.to}.part`) ? 'r+' : 'w+')); for (let i = 0; i < n; i++) { const len = Math.min(PIECE, f.size - i * PIECE); if (f.done.has(i)) got += len; else jobs.push({ f, i, len }); } }
  const start = Date.now(), before = got; let told = start - 9000; const tell = () => { const s = (Date.now() - start) / 1000, v = (got - before) / Math.max(1, s), left = (total - got) / Math.max(1, v); console.log(`  ${title}: ${Math.round(got / MB)} of ${Math.round(total / MB)} MB, ${(v / MB).toFixed(1)} MB a second${left > 5 ? `, about ${left > 90 ? `${Math.round(left / 60)} minutes` : `${Math.round(left)} seconds`} left` : ''}`); };
  const piece = async ({ f, i, len }) => {
    let at = 0; for (let tries = 0; at < len; ) {
      const stop = new AbortController(); let t = setTimeout(() => stop.abort(), QUIET);
      try {
        const from = i * PIECE + at, r = await fetch(f.url, { signal: stop.signal, headers: f.size > PIECE ? { range: `bytes=${from}-${i * PIECE + len - 1}` } : {} }); if (!r.ok || (f.size > PIECE && r.status !== 206)) throw new Error(`the server answers ${r.status}`);
        if (f.size <= PIECE) at = 0; for await (const b of r.body) { clearTimeout(t); t = setTimeout(() => stop.abort(), QUIET); const n = Math.min(b.length, len - at); writeSync(open.get(f), b, 0, n, i * PIECE + at); at += n; got += n; tries = 0; if (Date.now() - told > 15000) { told = Date.now(); tell(); } if (at >= len) break; }
        if (at < len && f.size <= PIECE) throw new Error('the file is shorter than expected');
      } catch (e) { trouble = e.message; if (++tries > 7) throw new Error(`${f.url} (${e.message})`); if (f.size <= PIECE) { got -= at; at = 0; } await sleep(700 * 2 ** Math.min(5, tries)); } finally { clearTimeout(t); }
    }
    f.done.add(i); f.left--; writeFileSync(`${f.to}.part.json`, JSON.stringify([...f.done]));
  };
  try { await Promise.all(Array.from({ length: AT_ONCE }, async () => { while (jobs.length) await piece(jobs.shift()); })); } catch (e) { for (const h of open.values()) closeSync(h); say.stop(`${title} could not be downloaded: ${e.message}${trouble && !e.message.includes(trouble) ? ` (${trouble})` : ''}`, 'check the internet connection, then run the same command again; it goes on where it stopped'); }
  for (const [f, h] of open) { closeSync(h); const ok = statSync(`${f.to}.part`).size === f.size && (!f.sha256 || (await sum(`${f.to}.part`)) === f.sha256); rmSync(`${f.to}.part.json`, { force: true }); if (!ok) { rmSync(`${f.to}.part`, { force: true }); say.stop(`${f.url} arrived damaged or has been changed`, 'run the same command again. If it happens twice, the file on the server is no longer the one this kit was tested with'); } renameSync(`${f.to}.part`, f.to); }
  if (total > 2e7) tell();
};
=====FILE tools/lib/film.ts 60e4dcd31b845016=====
// film.json: what it may contain, and every mistake that can be found before a frame is drawn. A message always says
// where the mistake is and what to do about it.
import { existsSync, readFileSync } from 'node:fs';
// @ts-ignore
import { form, group } from './form.mjs';
// @ts-ignore
import { readJson } from './json.mjs';
// @ts-ignore
import { command, get } from './place.mjs';
// @ts-ignore
import { idea } from './idea.mjs';
// @ts-ignore
import { fits, long } from './kinds.mjs';
// @ts-ignore
import { numbers, spoken } from './web.mjs';
// @ts-ignore
import { VOICES } from './voices.mjs';
import { aloud, lines as wrap, short } from './words';

export type Item = { name?: string; text?: string; date?: string; image?: string; back?: string; value?: number; best?: boolean };
export type Line = {
  do: string; say?: string; show?: string | string[]; note?: string; size?: number; gain?: number; wait?: number; hold?: number; sync?: Record<string, string>;
  text?: string; recording?: string; step?: number; screen?: string; on?: string;
  items?: Item[]; number?: string; ask?: string; answer?: string | string[]; word?: string; image?: string;
};
export type FilmFile = {
  name: string; url: string; accent: string; look?: { floor?: 'paper' | 'night' | 'tint'; type?: 'modern' | 'classic' | 'friendly' | 'loud' }; /** whose product this film is about, when it is not theirs who make it */ not_by?: string; logo?: string; music?: string; /** louder or quieter, in dB */ mix?: { voice?: number; music?: number; effects?: number }; voice?: { style?: string; seeds?: number[]; engine?: string; file?: string };
  hook?: { page: { kind: 'article' | 'mail' | 'table' | 'code'; brand: string; title: string[]; small?: string; date?: string; after?: string; source: string }; copies?: number; lines: Line[] };
  terminal?: { recording: string; colors?: Record<string, string>; on?: Record<string, string>; lines: Line[] };
  room: { lines: Line[] }; end: { lines: Line[] }; facts?: { claim: string; source: string }[];
};
/** A place in film.json and what to put there; without a value the field is taken out. */
type Change = [path: string, to?: unknown];
/** Words that sound great and mean nothing. */
const EMPTY = /\b(revolutionary|revolutioni[sz]\w+|cutting[- ]edge|state[- ]of[- ]the[- ]art|seamless(ly)?|game[- ]?chang\w+|next[- ]level|innovative|unleash\w*|empower\w*|elevat(e|es|ing) your|delv\w+|in this video|welcome to|let'?s (dive|explore)|imagine a world|ever[- ]evolving|fast[- ]paced world|the future is (here|now)|limitless|endless possibilities|a testament to|tapestry|(change[sd]?|changing) everything|everything (changes|changed)|like never before|(a|the) new era|redefin\w+|reimagin\w+|supercharg\w+|(best|world)[- ](in[- ])?class|at your fingertips|harness(es|ing)? the|unlock(s|ing)? (the|your|new))\b/i;
export const problems: { where: string; what: string; fix: string; run?: Change }[] = [], hints: string[] = [];
export const bad = (where: string, what: string, fix: string, run?: Change) => { problems.push({ where, what, fix, run }); };
let film: unknown = {};
/** What stands in film.json at the place of a mistake now: whoever sees both sees what to change. */
const now = ({ where, what }: { where: string; what: string }) => { const at = where.replace(/^facts entry (\d+)/, 'facts.$1').replace(/ line (\d+)/, '.$1').replace(/, item (\d+)/, '.items.$1').replace(/, "(\w+)"$/, '.$1'), field = /^"(\w+)"/.exec(what)?.[1], v = (field && get(film, `${at}.${field}`)) ?? get(film, at), s = v === undefined ? '' : JSON.stringify(v); return s && s.length < 260 ? `\n    NOW: ${field && get(film, `${at}.${field}`) !== undefined ? `"${field}": ` : ''}${s}` : ''; };
export const hint = (where: string, what: string) => { hints.push(`${where}: ${what}`); };
/** Prints what was found. Mistakes end the run. */
export const report = (last = false) => {
  if (last || problems.length) for (const h of hints.splice(0)) console.log(`  note  ${h}`);
  if (!problems.length) return;
  console.log(`\n${problems.length} thing${problems.length > 1 ? 's' : ''} to fix in film.json before this can go on:\n`); problems.forEach((p, i) => console.log(`${i + 1}. ${p.where}: ${p.what}${now(p)}\n    FIX: ${p.fix}${p.run ? `\n    or run: ${command(...p.run)}` : ''}`)); process.exit(1);
};

const DO: Record<string, Record<string, string>> = {
  hook: { page: 'the first page fills the picture (1 to 4 lines)', many: 'hundreds of pages rise behind it (1 line)', time: 'light sweeps by, time passes (0 or 1 line)', strike: 'the title is struck through (0 or 1 line)', question: 'after the fall: the question your product answers (1 line, the last)' },
  terminal: { type: 'a command from the recording is typed', wide: 'the whole screen, seen from the side', think: 'big words over the blurred screen', mark: 'the accent block highlights `text` on the screen' },
  room: {
    words: 'a few huge letters of paper stand up, word by word', number: 'one number on flip cards', bars: '2 to 5 bars that grow, one of them is the block', timeline: 'the block walks from station to station', cards: '2 to 6 cards are dealt', stairs: '3 to 6 steps, the block climbs them', chat: 'a question is typed, the answer comes', photos: '1 to 4 real pictures on boards', symbol: 'the real symbol as a thing, unveiled', page: 'a real page of the web, a marker runs over its words',
    gate: 'a wall of slats turns and lets the light in', order: 'papers in a mess fly into rows', crowd: 'all move alike, one does not', maze: 'the long way through a maze, then the straight one', grow: 'one becomes two, four, five hundred', wave: 'a sea of pins becomes a word', bridge: 'planks close the gap between two sides', time: 'a sundial, the shadow goes round',
    screen: 'a picture of the app taken by `npm run shots`', pictures: 'before-and-after pictures that turn round (once)',
  },
  end: { name: 'the logo and the name', tagline: 'the last sentence' },
};
const TODO = 'WRITE HERE WHERE THIS CAN BE SEEN';
type Taken = { file: string; title: string; what?: string; year?: number; whole?: boolean; own?: boolean; /** one of the two symbols of a comparison */ sign?: boolean; /** who asks to be named, and the licence */ thanks?: string };
/** The real things that were fetched for this film (npm run things). */
export const taken = (): { symbol?: Taken; logo?: Taken; pages: Taken[]; pictures: Taken[]; /** fetched with npm run photo */ more: Taken[] } => { const t = existsSync('data/things.json') ? JSON.parse(readFileSync('data/things.json', 'utf8')) : {}; return { pages: [], pictures: [], ...t.taken, more: t.more ?? [] }; };
const wish = existsSync('wish.txt') ? readFileSync('wish.txt', 'utf8') : '';
/** A story may make up its numbers: its people are made up as well. */
const tale = existsSync('idea.txt') && idea(readFileSync('idea.txt', 'utf8')).v.kind === 'story';
/** The length the wish asks for, in seconds, or 0. */
export const asked = (): number => long(wish);
/** What they prove by themselves: the year and the words that stand with a picture, the headline of a page. */
const proof = () => { const t = taken(); return [t.symbol, t.logo, ...t.pages, ...t.pictures, ...t.more].flatMap((x) => (x ? [`${x.title} ${x.what ?? ''} ${x.year ?? ''}`] : [])).join(' ; '); };
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean);
const TENS = /\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|(?:thir|four|fif|six|seven|eigh|nine)teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|thousand|million|billion)\b/i;
const SMALL = /^(an?|the|to|of|in|on|at|by|for|with|from|into|and|or|but|so|than|then|as|if|that|which|who|how|what|where|when|why|is|are|was|were|be|been|has|have|had|do|does|can|could|will|would|it|its|it's|you|your|we|our|they|their|this|these|those|no|not|every|each|all|one)$/;
/** Numbers written in digits, without their commas. */
export const digits = (s: string) => (s.match(/\d[\d,.]*/g) ?? []).map((x) => x.replace(/[,.]+$/, '').replace(/,/g, ''));
export const shown = (l: Line) => (Array.isArray(l.show) ? l.show.join(' ') : l.show ?? '').replace(/\*/g, '');

export const readFilm = (): FilmFile => {
  if (!existsSync('film.json')) { console.log('There is no film.json yet. Run: npm run next'); process.exit(1); }
  const { value, wrong } = readJson('film.json'); if (wrong) { console.log(`${wrong}\n    FIX: correct this line`); process.exit(1); }
  film = value; const f = (group(value) ? value : {}) as FilmFile, acts = ['hook', 'terminal', 'room', 'end'] as const, main = ['name', 'url', 'accent', 'room', 'end'].filter((k) => !(k in f));
  for (const k of main) bad(k, 'is missing', k === 'room' || k === 'end' ? `add "${k}": { "lines": [ ... ] }, as in the example` : `add "${k}", as in the example`);
  let faults = main.length; const look = (o: unknown, where: string, kind: string) => { for (const x of form(o, where, kind)) { const at = where.replace(/^facts entry (\d+)/, 'facts.$1').replace(/ line (\d+)/, '.$1').replace(/, item (\d+)/, '.items.$1'), to = (k: string) => (at ? `${at}.${k}` : k); bad(x.where, x.what, x.fix, x.hard ? undefined : x.meant ? [to(x.meant), get(film, to(x.key))] : [to(x.key)]); if (x.hard) faults++; } };
  look(f, '', 'film'); look(f.voice, 'voice', 'voice'); look(f.look, 'look', 'look'); look(f.hook, 'hook', 'hook'); look(f.hook?.page, 'hook.page', 'page'); look(f.terminal, 'terminal', 'terminal'); look(f.room, 'room', 'scene'); look(f.end, 'end', 'scene'); if (Array.isArray(f.facts)) f.facts.forEach((x, i) => look(x, `facts entry ${i + 1}`, 'fact'));
  for (const act of acts) { const a = f[act]; if (!group(a)) continue; if (!('lines' in a!)) { faults++; bad(act, 'has no "lines"', `"${act}": { "lines": [ { "do": "${Object.keys(DO[act])[0]}", "say": "..." } ] }, as in the example`); } else if (Array.isArray(a!.lines)) a!.lines.forEach((l, i) => { look(l, `${act} line ${i + 1}`, 'line'); if (Array.isArray(l?.items)) l.items.forEach((x, k) => look(x, `${act} line ${i + 1}, item ${k + 1}`, 'item')); }); }
  // places of the draft that nobody has written yet come before everything else
  const open = (o: unknown, at: string): [string, string][] => (typeof o === 'string' ? (/\bTODO\b/.test(o) ? [[at, o.replace(/^.*?TODO\s*(say:|show:)?\s*/, '')]] : []) : o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => open(v, k === 'lines' ? at : `${at}${at ? '.' : ''}${Array.isArray(o) ? +k + 1 : k}`)) : []), blank = open(f, '');
  if (blank.length) { for (const [at, what] of blank) bad(at, 'is not written yet', `write here: ${what}`); report(true); }
  if (faults) { console.log(`film.json does not have the right form yet. This is the right form; it is the film of another product (film.example.json):\n\n${readFileSync('film.example.json', 'utf8')}`); report(true); } // with a wrong form nothing else can be checked
  const need = (v: unknown, where: string, fix: string) => { if (typeof v !== 'string' || !v.trim()) bad(where, 'is missing', fix); };
  need(f.name, 'name', 'the product\'s name, e.g. "name": "Stillup"'); need(f.url, 'url', 'where people find it, without https://, e.g. "url": "example.com"');
  if (!/^#[0-9a-f]{6}$/i.test(f.accent ?? '')) bad('accent', `"${f.accent}" is not a colour`, 'write the brand colour as # and six digits, e.g. "accent": "#e8895a"');
  if (f.logo && !existsSync(f.logo)) bad('logo', `the file ${f.logo} does not exist`, 'put the logo (SVG or PNG) into this folder and write its path, or leave "logo" out: then the accent block is the mark');
  if (f.voice?.style && !(f.voice.style in VOICES) && f.voice.style.length < 40) bad('voice.style', `there is no narrator "${f.voice.style}"`, `use one of: ${Object.entries(VOICES as Record<string, { about: string }>).map(([k, x]) => `"${k}" (${x.about})`).join(', ')}; or describe a person in one or two whole English sentences`, ['voice.style', 'documentary']);
  for (const [k, v] of Object.entries(f.mix ?? {})) if (!['voice', 'music', 'effects'].includes(k) || typeof v !== 'number' || v < -12 || v > 6) bad(`mix.${k}`, `${JSON.stringify(v)} is not possible`, '"mix": {"music": -2} makes the music 2 dB quieter. It knows voice, music and effects, each from -12 to 6');
  const scenes = f.room?.lines?.some((l) => !['screen', 'pictures'].includes(l.do)); if (!f.room?.lines?.length) bad('room', 'has no lines', 'every film needs lines here: the scenes in the order in which they come');
  for (const [k, list] of [['floor', ['paper', 'night', 'tint']], ['type', ['modern', 'classic', 'friendly', 'loud']]] as const) { const v = f.look?.[k]; if (v !== undefined && !(list as readonly string[]).includes(v)) bad(`look.${k}`, `"${v}" does not exist`, `use one of: ${list.map((x) => `"${x}"`).join(', ')}`, [`look.${k}`, list[0]]); }
  if (!f.end?.lines?.length) bad('end', 'has no lines', 'add two lines: {"do": "name", "say": ...} and {"do": "tagline", "say": ..., "show": ...}');
  for (const act of acts) {
    const lines = f[act]?.lines ?? [];
    lines.forEach((l, i) => {
      const at = `${act} line ${i + 1}`, kinds = DO[act];
      if (!(l.do in kinds)) bad(at, `"do": "${l.do}" does not exist here`, `use one of: ${Object.entries(kinds).map(([k, v]) => `"${k}" (${v})`).join(', ')}`);
      const unseen = l.do === 'type' ? i > 0 && i < lines.length - 1 && 'the typed command' : l.do === 'name' ? 'the name' : act === 'hook' && (l.do === 'time' || l.do === 'strike') && 'the page';
      if (l.show && unseen) hint(at, `the words in "show" are not seen here, because ${unseen} is the picture at this moment. Leave "show" out`); if (l.note && act !== 'room' && !['many', 'wide'].includes(l.do)) hint(at, '"note" is not seen here; it works with "many", "wide" and in the room');
      if (l.say && /\d/.test(l.say)) bad(at, `"say" holds the digits ${digits(l.say).join(', ')}`, 'write numbers the way they are spoken: "Five hundred and forty-two papers", "twenty twenty", "ninety percent"', [`${act}.${i + 1}.say`, aloud(l.say)]);
      for (const k of ['screen', 'recording'] as const) if (l[k] && !/^[\w-]+$/.test(l[k]!)) bad(at, `"${k}": "${l[k]}" cannot be a name`, 'only letters, digits and - are possible; use the same name in the other file', [`${act}.${i + 1}.${k}`, l[k]!.replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'one']);
      const plain = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''); if (l.on && l.say && !words(l.say).some((w) => plain(w) === plain(l.on!))) bad(at, `"on": "${l.on}" is not a word of "say"`, `use one of its words: ${words(l.say).map(plain).join(', ')}; or leave "on" out`, [`${act}.${i + 1}.on`]);
      if (l.say && /[*_#<>\[\]{}|]/.test(l.say)) bad(at, '"say" holds signs that cannot be spoken', 'plain words, commas, full stops, question marks and ... only');
      if (l.say && words(l.say).length > 16) bad(at, `"say" has ${words(l.say).length} words, which takes more than 6 seconds`, 'at most 12 words is best, 16 is the limit; cut it, or make two lines of it');
      if (l.gain !== undefined && Math.abs(l.gain) > 6) bad(at, `"gain": ${l.gain} is too much`, 'it makes one line a little louder or quieter: between -6 and 6', [`${act}.${i + 1}.gain`, l.gain < 0 ? -6 : 6]);
      if (l.show && words(shown(l)).length > 11) bad(at, `"show" has ${words(shown(l)).length} words; nobody reads that much while listening`, 'choose the 2 to 6 words of the sentence that matter most', [`${act}.${i + 1}.show`, short(shown(l))]);
      if (((Array.isArray(l.show) ? l.show.join(' ') : l.show ?? '').match(/\*/g) ?? []).length % 2) bad(at, '"show" has a * without a partner', 'put one * before and one * after the words in the accent colour: "Does it still *stand?*"');
      if (l.show && /["“”]|\b[A-Z]{4,}\b.*\b[A-Z]{4,}\b/.test(shown(l))) hint(at, 'the words on screen work best in normal sentence case, without quotation marks');
      if (l.note && words(l.note).length > 9) bad(at, '"note" is too long', 'a source or a few words of context, at most 9 words');
    });
  }
  // nothing of the example may stay in somebody's own film
  const sample = JSON.parse(readFileSync('film.example.json', 'utf8')) as FilmFile, every = (x: FilmFile) => acts.flatMap((act) => (x[act]?.lines ?? []).map((l, i) => ({ at: `${act} line ${i + 1}`, l })));
  if (f.name !== sample.name) { const old = new Set(every(sample).map((x) => x.l.say)), seen = new Set(every(sample).map((x) => shown(x.l))); for (const { at, l } of every(f)) if (l.say && old.has(l.say)) bad(at, `"${l.say}" is still the text of the example`, 'write your own sentence about your product'); else if (l.show && seen.has(shown(l))) bad(at, `"show" is still the text of the example`, 'show the 2 to 6 most important words of your own sentence', l.say ? [`${at.replace(' line ', '.')}.show`, short(l.say, 6, at.startsWith('room') ? 26 : 60)] : undefined); const notes = new Set(every(sample).map((x) => x.l.note).filter(Boolean)); for (const { at, l } of every(f)) if (l.note && notes.has(l.note)) bad(at, `"note" is still the text of the example: "${l.note}"`, 'say in a few words what is real here and what is an example, or leave "note" out if everything is real', [`${at.replace(' line ', '.')}.note`, 'A real run on example data.']); if (f.url === sample.url) bad('url', 'is still the address of the example', 'write where people find your product'); if (JSON.stringify(f.hook?.page?.title ?? 0) === JSON.stringify(sample.hook?.page.title)) bad('hook.page.title', 'is still the title of the example', 'write the title of your own page'); }
  const count = (a: { lines: Line[] } | undefined, d: string) => a?.lines.filter((l) => l.do === d).length ?? 0, h = f.hook, t = f.terminal;
  const told = every(f).filter((x) => x.l.say), same = (x: string) => x.toLowerCase().replace(/[^a-z]+/g, ' ').trim(); // every line has a thought of its own
  told.forEach(({ at, l }, i) => { const j = told.findIndex((x) => same(x.l.say!) === same(l.say!)); if (j < i && l.do !== 'name') bad(at, `"say" is the same sentence as in ${told[j].at}`, 'say something new here, or take this line out', ['wide', 'think', 'time'].includes(l.do) || (['page', 'mark', 'screen'].includes(l.do) && count(f[at.split(' ')[0] as 'hook'], l.do) > 1) ? [at.replace(' line ', '.')] : undefined); });
  // the words on the screen belong to the voice: a short caption of its own is fine ("Found again."), a sentence that is not spoken here is not
  const core = (x: string) => x.toLowerCase().split(/[^\p{L}']+/u).filter((w) => w && !SMALL.test(w)).map((w) => w.replace(/(ing|ed|es|s|ly)$/, '').slice(0, 5)), part = (a: string, b: string) => { const w = core(a), v = new Set(core(b)); return w.length ? w.filter((x) => v.has(x)).length / w.length : 1; };
  told.forEach(({ at, l }) => { const s = shown(l), own = part(s, l.say!); if (words(s).length < 4 || own === 1) return; const other = core(s).length > 1 ? told.find((x) => x.l !== l && part(s, x.l.say!) === 1) : undefined;
    if (other || (own < 0.34 && words(s).length > 4)) bad(at, `the voice says "${l.say}", but the screen shows "${s}"${other ? `, and that is said in ${other.at}` : ''}`, 'show the 2 to 6 most important words of the sentence that is spoken here', [`${at.replace(' line ', '.')}.show`, short(l.say!, 6, at.startsWith('room') ? 26 : 60)]); });
  every(f).forEach(({ at, l }) => { const list = [l.show ?? []].flat(), last = list[list.length - 1]?.trim() ?? '', path = `${at.replace(' line ', '.')}.show`; // sentences end like sentences; "npm install x" is none
    if (!/^[*"“]?[\p{Lu}\p{N}]/u.test(list[0] ?? '') || words(shown(l)).length < 3 || !/[\p{L}\p{N}]\*?$/u.test(last) || !/[.!?…]["”]?$/.test(l.say?.trim() ?? '') || problems.some((x) => x.run?.[0] === path)) return;
    const end = l.say!.trim().endsWith('?') ? '?' : '.', whole = last.endsWith('*') ? `${last.slice(0, -1)}${end}*` : last + end; bad(at, `"${shown(l)}" ends without a full stop, unlike the other sentences on the screen`, `put "${end}" at its end`, [path, Array.isArray(l.show) ? [...l.show.slice(0, -1), whole] : whole]); });
  every(f).forEach(({ at, l }, i, all) => { // and they begin like sentences, also when they are cut out of the middle of a spoken one
    const list = [l.show ?? []].flat(), w = list[0]?.match(/^\*?(\p{Ll}[\p{Ll}'’-]*)(?=[\s*.,!?…]|$)/u)?.[1], before = i ? shown(all[i - 1].l) : '', path = `${at.replace(' line ', '.')}.show`; if (!w || !l.say || !/[.!?…]\*?$/.test(list[list.length - 1].trim()) || /[,:;…–-]$/.test(before) || f.name.startsWith(w) || /^(npm|npx|pnpm|yarn|git|pip|uv|curl|ssh|docker|node|deno|bun|cargo|brew|python|go)$/.test(w) || problems.some((x) => x.run?.[0] === path)) return;
    const said = words(l.say), k = said.findIndex((x) => x.replace(/[^\p{L}\p{N}'’-]/gu, '') === w); if (k < 1 || /[.!?]$/.test(said[k - 1])) return; // spelled like this at the beginning of a spoken sentence too: a name
    const big = list[0].replace(w, w[0].toUpperCase() + w.slice(1)); bad(at, `"${shown(l)}" begins with a small letter`, 'begin it with a capital letter, as a sentence', [path, Array.isArray(l.show) ? [big, ...l.show.slice(1)] : big]); });
  if (h) {
    const order = h.lines.map((l) => ['page', 'many', 'time', 'strike', 'question'].indexOf(l.do)); if (order.some((x, i) => i && x < order[i - 1])) bad('hook', 'its lines are in the wrong order', 'the order is: page (1 to 4 lines), many, time, strike, question. "time" and "strike" can be left out');
    for (const d of ['page', 'many', 'question']) if (!count(h, d)) bad('hook', `has no line with "do": "${d}"`, `add one: ${DO.hook[d]}`);
    for (const d of ['many', 'time', 'strike', 'question']) if (count(h, d) > 1) bad('hook', `has ${count(h, d)} lines with "do": "${d}"`, 'keep the best one and drop the others'); if (count(h, 'page') > 4) bad('hook', 'has more than 4 "page" lines', 'keep it under 4: the hook must not take longer than 22 seconds');
    h.lines.forEach((l, i) => { if (!l.say && l.do !== 'time') bad(`hook line ${i + 1}`, 'says nothing', 'every line of the hook needs "say"'); });
    const p = h.page; if (!p) bad('hook.page', 'is missing', 'describe the page the film opens on: {"kind": "article", "brand": ..., "title": [...], "source": ...}'); else {
      if (!['article', 'mail', 'table', 'code'].includes(p.kind)) bad('hook.page.kind', `"${p.kind}" does not exist`, 'use "article" (text and a chart), "mail" (a letter), "table" (an invoice or a list) or "code" (a source file)');
      if (!Array.isArray(p.title) || !p.title.length || p.title.length > 4) bad('hook.page.title', 'must be a list of 1 to 4 short lines', 'break the title yourself, at most 24 letters a line: ["Room-temperature", "superconductivity in", "a carbonaceous", "sulfur hydride"]');
      else p.title.forEach((l, i) => { if (l.length > 26) bad(`hook.page.title line ${i + 1}`, `has ${l.length} letters and would be printed too small`, 'at most 24 letters a line, up to 4 lines', ['hook.page.title', wrap(p.title)]); });
      if (!p.brand) bad('hook.page.brand', 'is missing', 'the small heading at the top of the page, e.g. the journal, the sender or the file name');
      else { const room = 54 - Math.max(p.date?.length ?? 0, p.after?.length ?? 0); if (p.brand.length > room) bad('hook.page.brand', `has ${p.brand.length} letters and would be printed too small beside the date`, `at most ${room} letters`, ['hook.page.brand', short(p.brand, 6, room).replace(/\.$/, '')]); }
      if (p.after && !p.date) bad('hook.page.after', 'needs a "date" that it replaces', 'add "date", or leave "after" out');
      if (!p.source || !(p.source === 'illustration' || /^https?:\/\/\S+\.\S+/.test(p.source))) bad('hook.page.source', p.source ? `"${p.source}" is not a web address` : 'is missing', 'write "illustration" when the page is an example that claims nothing about a real person, company or paper. For a real page, write the address where it can be read, with https://', ['hook.page.source', 'illustration']);
    }
    if (h.copies !== undefined && (h.copies < 20 || h.copies > 700)) bad('hook.copies', `${h.copies} pages cannot be shown`, 'between 20 and 700', ['hook.copies', h.copies < 20 ? 20 : 700]);
  }
  if (t) {
    if (t.lines[0]?.do !== 'type') bad('terminal line 1', 'must be the command that starts the product', 'make the first line {"do": "type", "say": "This is ...", "show": "This is *...*"}');
    if (!t.recording) bad('terminal.recording', 'is missing', 'the name of a recording from terminal.json, e.g. "recording": "session"');
    t.lines.forEach((l, i) => { if (l.do === 'mark' && !l.text) bad(`terminal line ${i + 1}`, '"mark" needs "text"', 'write the exact words on the recorded screen that the accent block should cover, e.g. "text": "3 broken links"'); if ((l.do === 'wide' || l.do === 'think') && !l.show) bad(`terminal line ${i + 1}`, `"${l.do}" needs "show"`, 'the words that stand big in the picture', l.say ? [`terminal.${i + 1}.show`, short(l.say)] : undefined); });
    if (!count(t, 'mark')) bad('terminal', 'has no "mark"', 'the one thing the viewer must see in the terminal needs a line {"do": "mark", "text": ...}');
    if (t.lines.length > 9) bad('terminal', `has ${t.lines.length} lines`, 'at most 9');
  }
  f.room?.lines?.forEach((l, i) => { const at = `room line ${i + 1}`; if (l.do === 'screen' && !l.screen) bad(at, '"screen" needs the name of a picture from shots.json', 'e.g. {"do": "screen", "screen": "dashboard", "say": ..., "show": ...}'); if (!l.show && ['screen', 'pictures'].includes(l.do)) bad(at, 'shows no words', 'add "show": 2 to 6 words that stand on top of the picture', l.say ? [`room.${i + 1}.show`, short(l.say, 6, 26)] : undefined); if (!l.say) bad(at, 'says nothing', 'add "say"'); if (l.do === 'page' && l.show) bad(at, '"show" does nothing here: the page itself is what one reads', 'take it out. The words over which the marker runs stand in "text"', [`room.${i + 1}.show`]); if (l.note && l.do === 'screen') bad(at, '"note" would lie on the screen', 'notes work with "pictures", "many" and "wide"', [`room.${i + 1}.note`]); });
  if (count(f.room, 'screen') > 5) bad('room', `has ${count(f.room, 'screen')} screens`, 'at most 5, and 3 or 4 are better: show the ones that matter'); if (f.room?.lines?.length && !scenes && !count(f.room, 'screen')) bad('room', 'has no "screen" line', 'at least one screen of the real product'); if (count(f.room, 'pictures') > 1) bad('room', 'has more than one "pictures" line', 'keep one'); if (f.room?.lines?.[0]?.do === 'pictures') bad('room line 1', 'cannot be "pictures"', 'start with a screen, put the pictures second or third');
  if (f.end && (f.end.lines.length !== 2 || f.end.lines[0]?.do !== 'name' || f.end.lines[1]?.do !== 'tagline')) bad('end', 'needs exactly two lines', 'first {"do": "name", "say": ...}, then {"do": "tagline", "say": ..., "show": ...}');
  if (scenes) { // the scenes of the stage: each picture once, nothing empty, bars that do not lie
    const R = f.room.lines, seen = new Map<string, number>(), most: Record<string, number> = { timeline: 3, words: 2, screen: 5, page: 2 }; R.forEach((l, i) => { const at = `room line ${i + 1}`, n = (seen.get(l.do) ?? 0) + 1; seen.set(l.do, n); if (n > (most[l.do] ?? 1)) bad(at, `is the picture "${l.do}" once more`, `every picture is strong only once. Take another one here: ${Object.keys(DO.room).filter((k) => !R.some((x) => x.do === k) && !['screen', 'pictures', 'photos', 'symbol', 'page'].includes(k)).join(', ')}`); if (l.do === 'words' && R[i - 1]?.do === 'words') bad(at, 'stands directly after another "words"', 'put a picture between them');
      const path = `room.${i + 1}`; (Array.isArray(l.items) ? l.items : []).forEach((x, k) => { for (const [key, len] of [['name', 26], ['date', 20], ['back', 26], ['text', 64]] as const) if ((x[key]?.length ?? 0) > len) bad(`${at}, item ${k + 1}`, `"${key}" has ${x[key]!.length} letters and would be printed too small`, `at most ${len} letters`, [`${path}.items.${k + 1}.${key}`, short(x[key]!, 9, len).replace(/\.$/, '')]); if (l.do === 'bars' && (x.text?.length ?? 0) > 14) bad(`${at}, item ${k + 1}`, `"text" has ${x.text!.length} letters, and it stands on a narrow bar`, 'only the number, as one reads it: "9K", "2.5 million"'); else if (words(x.text ?? '').length > 9) bad(`${at}, item ${k + 1}`, `"text" has ${words(x.text!).length} words; nobody reads that much while listening`, 'at most 7 words', [`${path}.items.${k + 1}.text`, short(x.text!, 7, 64).replace(/\.$/, '')]); if (l.do === 'timeline' && !x.name) bad(`${at}, item ${k + 1}`, 'has no "name"', 'what is new at this station, 1 to 3 words');
        const read = numbers(x.text ?? '') as { v: number }[]; if (l.do === 'bars' && typeof x.value === 'number' && read.length && !read.some((n) => Math.abs(n.v - x.value!) <= Math.abs(x.value!) * 0.02)) bad(`${at}, item ${k + 1}`, `the bar is ${x.value} high, but "${x.text}" is written on it`, 'both must be the same number, or the picture lies: "value": 9000, "text": "9K"'); }); });
    if (R.length < Math.min(4, fits(wish))) bad('room', `has only ${R.length} line${R.length > 1 ? 's' : ''}`, 'a film needs 5 to 7 scenes'); if (R.length > 9) bad('room', `has ${R.length} lines, and the film becomes too long`, 'at most 9, and 5 to 7 are better: take the weakest out'); if (['cards', 'bars', 'stairs', 'timeline', 'bridge', 'number'].includes(R[0]?.do) && f.look) hint('room line 1', `"${R[0].do}" is a list or a number. A film grips more when it begins with a picture: gate, crowd, maze, order, wave, time or words`);
  }
  if (scenes) { // the real things that were fetched have to be seen
    const t = taken(), R = f.room.lines, all = JSON.stringify(f), used = (x?: Taken) => !!x && all.includes(`"${x.file}"`), real = [...t.pages, ...t.pictures], cards = R.flatMap((l, i) => (l.do === 'cards' ? (l.items ?? []).map((x, k) => ({ at: `room line ${i + 1}, item ${k + 1}`, file: x.image })) : [])), n = R.length + 1;
    if (t.symbol && !used(t.symbol) && !used(t.logo)) bad('room', `the real symbol (${t.symbol.file}) is nowhere to be seen`, `give it its own scene, best the second one: {"do": "symbol", "image": "${t.symbol.file}", "say": "a sentence with the name in it", "show": "2 to 4 of its words"}`);
    if (real.length && !real.some(used)) bad('room', `nothing real is shown, although it lies in photos/: ${real.map((x) => x.file).join(', ')}`, `put it into the film: ${t.pictures.length ? `{"do": "photos", "say": "...", "items": [{"image": "${t.pictures[0].file}", "name": "what one sees"}]}` : `{"do": "page", "image": "${t.pages[0].file}", "say": "...", "text": "words that stand on this page"}`}${n > 9 ? ', in the place of the weakest scene' : ''}. If the film is better without: npm run things -- none "why"`);
    else { const left = real.filter((x) => !used(x)); if (left.length) hint('room', `not used: ${left.map((x) => x.file).join(', ')}`); }
    for (const c of cards) if ([...t.pictures, ...t.more].some((x) => x.whole && x.file === c.file)) bad(c.at, `"${c.file}" has to be shown whole and unchanged, and a card cuts it`, 'show it in "photos" or on a "timeline", or take "image" out here');
    R.forEach((l, i) => { if (l.do === 'symbol' && [...t.pages, ...t.pictures, ...t.more].some((x) => !x.sign && x.file === l.image)) bad(`room line ${i + 1}`, `"${l.image}" is a photograph and no symbol`, t.symbol ? `the symbol is "image": "${t.symbol.file}". A photograph belongs into "do": "photos"` : 'show it with "do": "photos"', t.symbol && [`room.${i + 1}.image`, t.symbol.file]); });
    if (t.symbol && !t.symbol.own && !f.not_by && !/^\W*8[.):].*\bthe person\b/im.test(existsSync('idea.txt') ? readFileSync('idea.txt', 'utf8') : '') && used(t.symbol)) bad('not_by', 'is missing: the film shows the symbol of somebody else', 'write whose it is, and the last picture says that the film is not by them: "not_by": "Google". If the person works for them: answer 8 in idea.txt is then "the person"');
  }
  if (scenes && !tale) { // what the voice says must be a number of the facts; rounding and the years between two dates are fine
    const all = [...(f.facts ?? []).map((x) => x.claim ?? ''), f.name, proof()].join(' ; '), known = [...([...numbers(all), ...spoken(all)] as { v: number }[]).map((x) => x.v), ...(/%|\bpercent\b/i.test(all) ? [100] : [])] /* percent means: of a hundred */, years = [...known.filter((v) => v > 1000 && v < 2101), new Date().getFullYear()], apart = years.flatMap((a) => years.map((b) => Math.abs(a - b)));
    every(f).forEach(({ at, l }) => { for (const n of spoken(l.say ?? '') as { v: number; year: boolean; text: string }[]) if (n.v > 12 && !known.some((k) => (n.year ? k === n.v : Math.abs(k - n.v) <= Math.abs(k) * 0.06)) && !(n.v < 1000 && apart.some((y) => Math.abs(y - n.v) <= Math.max(1, y * 0.06)))) bad(at, `the voice says "${n.text}", and no fact has this number`, 'say the number as it stands in "facts", or take it out of the sentence. A true number that is missing there needs an entry with its page: {"claim": ..., "source": "https://..."}'); });
  }
  every(f).forEach(({ at, l }) => { const all = [l.say, shown(l), ...(l.items ?? []).flatMap((x) => [x.name, x.text, x.back]), l.answer].flat().join(' '), m = EMPTY.exec(all); if (m) bad(at, `"${m[0]}" says nothing; it could stand in any film`, 'say instead what one can see, count or feel: "It reads a whole book in a minute"'); });
  // numbers must come from somewhere
  const seen = proof();
  if (!tale) for (const act of acts) f[act]?.lines.forEach((l, i) => {
    const claims = [...(f.facts ?? []).map((x) => x.claim ?? ''), seen].join(' '), said = (l.say ?? '').toLowerCase();
    const known = (n: string) => digits(claims).includes(n) || f.name.includes(n) || (numbers(claims) as { v: number }[]).some((x) => x.v === +n.replace(/,/g, '')), more = act === 'room' && scenes ? [l.number, l.ask, l.answer, l.word, ...(l.items ?? []).flatMap((x) => [x.date, x.name, x.text, x.back])].flat().filter(Boolean).join(' | ') : '';
    for (const [n, whole] of [...digits(shown(l)).map((n) => [n, shown(l)]), ...[...more.matchAll(/\d[\d,]*(?:\.\d+)?/g)].map((m) => [m[0].replace(/,$/, ''), more.slice(0, m.index).split(' | ').pop()! + more.slice(m.index).split(' | ')[0]])]) if (!known(n) && !(numbers(claims) as { v: number }[]).some((x) => (numbers(whole) as { v: number }[]).some((y) => y.v === x.v && `${y.v}`.length >= n.replace(/\D/g, '').length)) && !problems.some((x) => x.what.startsWith(`the number ${n} has`))) bad(`${act} line ${i + 1}`, `the number ${n} has no source`, `add it to "facts", with the address or the command where everybody can see it. If you cannot say where it comes from, take the number out: never invent one`, [`facts.${(f.facts ?? []).length + 1 + problems.filter((x) => x.run?.[0].startsWith('facts.')).length}`, { claim: whole, source: TODO }]);
    if (TENS.test(said) && /\b(hundred|thousand|million|billion|percent|times)\b/.test(said) && !digits(shown(l)).length && !(f.facts ?? []).length) bad(`${act} line ${i + 1}`, 'a spoken number has no source', 'add it to "facts" with its source, or take it out');
  });
  for (const [i, x] of (f.facts ?? []).entries()) if (x.source?.includes(TODO)) bad(`facts entry ${i + 1}`, `"source" does not say yet where the number comes from`, 'write the address or the command that prints it, for example: "printed by: stillup check site"'); else if (!x.claim || !x.source || x.source.length < 8) bad(`facts entry ${i + 1}`, 'needs "claim" and "source"', '{"claim": "542 papers cite it", "source": "https://api.crossref.org/works/..."}');
  return f;
};
=====FILE tools/lib/form.mjs 7dd46f20c5dae1e0=====
// The form of the files that a person or an AI writes: what may stand where, and how it must look. Whatever is different
// is named in plain words, and the right form is shown with it, so that no tool ever stumbles over a wrong form.
import { page } from './say.mjs';

export const group = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const text = (v) => typeof v === 'string', number = (v) => typeof v === 'number', all = (v, ok, n) => Array.isArray(v) && v.every(ok) && (!n || v.length === n);
const KIND = {
  text: [text, 'a text in quotation marks: "..."'], texts: [(v) => all(v, text), 'a list of texts: ["...", "..."]'], lines: [(v) => text(v) || all(v, text), 'a text, or a list of texts: ["...", "..."]'], pair: [(v) => all(v, text, 2), 'two texts: ["Search", "bread"]'], pairs: [(v) => all(v, (x) => all(x, text, 2)), 'a list of pairs: [["before.png", "after.png"], ...]'],
  number: [number, 'a number, without quotation marks'], numbers: [(v) => all(v, number), 'a list of numbers: [11, 23]'], place: [(v) => all(v, number, 2), 'two numbers from 0 to 1: [0.72, 0.31]'], yes: [(v) => typeof v === 'boolean', 'true or false, without quotation marks'], wait: [(v) => text(v) || number(v), 'a text that appears, or a number of seconds'],
  group: [group, 'a group with fields: { ... }'], groups: [(v) => all(v, group), 'a list of groups: [ { ... }, { ... } ]'],
};
const table = (s) => Object.fromEntries(s.split(' ').map((x) => x.split(':')));
const FORM = {
  film: table('name:text url:text accent:text look:group not_by:text logo:text music:text mix:group voice:group hook:group terminal:group room:group end:group facts:groups'), voice: table('engine:text style:text seeds:numbers file:text'), fact: table('claim:text source:text'), look: table('floor:text type:text'), item: table('name:text text:text date:text image:text back:text value:number best:yes'),
  hook: table('page:group copies:number lines:groups'), page: table('kind:text brand:text title:lines small:text date:text after:text source:text'), terminal: table('recording:text colors:group on:group lines:groups'), scene: table('lines:groups'),
  line: table('do:text say:text show:lines note:text size:number gain:number wait:number hold:number sync:group text:text recording:text step:number screen:text on:text items:groups number:text ask:text answer:lines word:text image:text'),
  recording: table('folder:text prompt:text setup:texts env:group allow:texts steps:groups'), typed: table('type:text paste:text key:text wait:number until:text timeout:number quiet:number clear:yes enter:yes'),
  shots: table('base:text start:text folder:text width:number dark:yes hide:texts allow:texts screens:group pictures:pairs'), screen: table('open:text wait:wait before:groups steps:groups width:number dark:yes hide:texts'), image: table('image:text click:place then:text phone:yes top:number scroll:number'),
  step: table('click:text drag:text scroll:number wait:wait'), before: table('click:text fill:pair press:text open:text scroll:number wait:wait'),
};
/** Names that people like to invent, and what they are called here. */
const MEANT = Object.fromEntries(['type: command cmd run input exec execute', 'open: url path page href address link route', 'url: website address link domain homepage', 'accent: color colour brandcolor primarycolor', 'name: title product productname', 'say: narration voice voiceover speech spoken audio script text', 'show: caption text display words headline onscreen title', 'do: action type kind shot', 'text: highlight match mark word words', 'screen: image picture shot name', 'until: expect waitfor output ready wait_for', 'wait: waitfor until expect delay wait_for', 'folder: cwd dir directory workdir', 'lines: scenes steps shots items', 'steps: actions events interactions commands', 'claim: fact text statement', 'source: url link proof', 'click: selector button tap', 'start: command server run', 'base: url address host', 'wait: pause', 'items: list points entries events stations cards bars', 'ask: question prompt', 'answer: reply response', 'number: figure value amount', 'word: name title', 'back: after behind', 'value: amount number height', 'date: year when time', 'not_by: owner unofficial', 'look: style theme design'].flatMap((x) => { const [to, from] = x.split(': '); return from.split(' ').map((f) => [f, to]); }).reduce((m, [f, to]) => m.set(f, [...(m.get(f) ?? []), to]), new Map()));
const meant = (k, kind, o) => (MEANT[k.toLowerCase().replace(/[^a-z_]/g, '')] ?? []).find((x) => FORM[kind][x] && !(x in o));
const called = (v) => (Array.isArray(v) ? 'a list' : v === null ? 'null' : group(v) ? 'a group' : `a ${text(v) ? 'text' : typeof v === 'boolean' ? 'true or false' : typeof v}`);
/** What is wrong with one group: a list of { where, what, fix, hard }. "hard" is a wrong form; a field nobody reads is only a misunderstanding, but it must not pass in silence. Names that begin with _ are free for comments. */
export const form = (o, where, kind) => (group(o) ? Object.entries(o) : []).flatMap(([k, v]) => {
  const want = KIND[FORM[kind][k]]; if (!want) return k.startsWith('_') ? [] : [{ where: where || 'at the top level', what: `"${k}" does not exist here and does nothing`, fix: `${meant(k, kind, o) ? `it is called "${meant(k, kind, o)}"` : 'leave it out'}. What can stand here: ${Object.keys(FORM[kind]).join(', ')}`, key: k, meant: meant(k, kind, o) }];
  return want[0](v) ? [] : [{ where: where ? `${where}, "${k}"` : `"${k}"`, what: `is ${called(v)}, but it must be ${want[1]}`, fix: 'write it as in the example', hard: true }];
});
const each = (v, f) => (Array.isArray(v) ? v.flatMap((x, i) => (group(x) ? f(x, i + 1) : [])) : []);
const names = (o, what, f) => Object.entries(o).filter(([n]) => !n.startsWith('_')).flatMap(([n, v]) => (group(v) ? f(n, v) : [{ where: `"${n}"`, what: `is ${called(v)}, but it must be ${what}: "NAME": { ... }`, fix: 'write it as in the example', hard: true }]));
const FILES = {
  'terminal.json': (T) => names(T, 'a recording', (n, r) => [...form(r, `"${n}"`, 'recording'), ...(r.steps ? [] : [{ where: `"${n}"`, what: 'has no "steps"', fix: 'add "steps": [ { "type": "your command", "until": "a text from the last thing it prints" } ]', hard: true }]), ...each(r.steps, (s, i) => form(s, `"${n}", step ${i}`, 'typed'))]),
  'shots.json': (S) => [...form(S, '', 'shots'), ...(S.screens || S.pictures ? [] : [{ where: 'the file', what: 'has no "screens"', fix: 'add "screens": { "NAME": { "open": "/", "wait": "a text on the finished page" } }', hard: true }]),
    ...(group(S.screens) ? names(S.screens, 'a screen', (n, d) => [...form(d, `"${n}"`, d.image ? 'image' : 'screen'), ...(d.image ? [] : [...each(d.steps, (a, i) => form(a, `"${n}", step ${i}`, 'step')), ...each(d.before, (a, i) => form(a, `"${n}", before ${i}`, 'before'))])]) : [])],
};
/** Everything that is wrong with the form of terminal.json or shots.json, as one text with the right form, or null. */
export const misformed = (file, value) => {
  const bad = group(value) ? FILES[file](value) : [{ where: 'the file', what: `is ${called(value)}, but it must be a group: { ... }`, fix: 'write it as in the example', hard: true }]; if (!bad.length) return null; const example = file.replace('.json', '.example.json');
  return `${bad.some((b) => b.hard) ? `${file} does not have the right form yet. This is the right form, for another product (${example}):\n\n${page(example)}\n\n` : ''}${bad.length} thing${bad.length > 1 ? 's' : ''} to fix in ${file}:\n\n${bad.map((b, i) => `${i + 1}. ${b.where}: ${b.what}\n    FIX: ${b.fix}`).join('\n')}`;
};
=====FILE tools/lib/idea.mjs b1ecf87724088e3a=====
// idea.txt: what the film is, in eight short answers, and facts.txt: what is true about it, each with the page that says so.
import { KINDS } from './kinds.mjs';
import { numbers, prove, read, spoken } from './web.mjs';

export const EIGHT = [
  ['Kind', `one word: ${Object.keys(KINDS).join(', ')}`], ['Viewer', 'who watches it, and what do they know about it already?'], ['Thought', 'the one sentence that stays in their head afterwards, at most 14 words'], ['Surprise', 'what do they not expect? A contrast works best: everybody thinks ..., but ...'],
  ['Colour', 'the one colour of the film as #rrggbb, and why. A brand has its own colour: npm run colour -- "https://its-website.com" finds it'], ['Name', 'what stands large on the last picture, 1 to 3 words'], ['Last line', 'the small line below the name: a web address, a place and a date, or a few words like "A story about going"'], ['Owner', 'whom does the subject belong to? "the person" when it is their own, "nobody" for a general subject, or the name of the company, for example "Google"'],
];
const count = (s) => (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu) ?? []).length;
/** The answers by name, and what is wrong with them in plain words. */
export const idea = (text) => {
  const v = {}, wrong = []; EIGHT.forEach(([name, ask], i) => {
    const a = (new RegExp(`^\\W*${i + 1}[.):]\\s*(.*)$`, 'm').exec(text)?.[1] ?? '').replace(new RegExp(`^\\W*${name}\\W*?:\\**\\s*`, 'i'), '').replace(/^["“](.*)["”]$/, '$1').trim(), n = count(a), k = name.toLowerCase().replace(' ', '_'); v[k] = a; const no = (s) => wrong.push(`Answer ${i + 1} (${name}) ${s}`);
    if (!a) no(`is missing: ${ask}`); else if (k === 'kind') { const w = Object.keys(KINDS).find((x) => new RegExp(`\\b${x}\\b`, 'i').test(a)); if (w) v.kind = w; else no(`is "${a}". It must be ${ask}`); } else if (k === 'thought' && (n < 3 || n > 16)) no(`has ${n} words. It must be ${ask}`); else if ((k === 'viewer' || k === 'surprise') && n < 4) no(`is too short: ${ask}`);
    else if (k === 'colour') { const h = /#[0-9a-f]{6}\b/i.exec(a)?.[0]; if (h) v.colour = h.toLowerCase(); else no('has no colour in the form #rrggbb, for example #d97757'); } else if (k === 'name' && (n > 4 || a.length > 24)) no(`"${a}" is too long for the last picture: 1 to 3 words`); else if (k === 'last_line' && a.length > 60) no('is too long: at most 60 letters');
  }); return { v, wrong };
};

/** So many facts a film of this kind needs before it can be written. */
export const LEAST = { story: 0, launch: 3, history: 6, explain: 3, compare: 3, numbers: 3, invite: 1, portrait: 5, idea: 0 };
const TOLD = /^(told by the person|the person)\b/i;
export const facts = (text) => text.split('\n').flatMap((l) => { const m = /^\W*(\d+)[.):]\s*(.+?)\s*\|\s*(\S.*)$/.exec(l); return m ? [{ n: +m[1], claim: m[2].trim(), source: m[3].trim().replace(/^<|>$/g, '') }] : []; });
/** Every fact is looked up on its page. Prints the passage that proves it, so that anybody can compare. */
export const proven = async (text, kind, wish = '') => {
  const all = facts(text), wrong = [], shown = [], lost = text.split('\n').filter((l) => /^\W*\d+[.):]/.test(l) && !l.includes('|')); for (const l of lost) wrong.push(`"${l.trim().slice(0, 90)}" has no source. Write it as: number. fact | address of the page`);
  if (all.length < LEAST[kind]) wrong.push(`There ${all.length === 1 ? 'is 1 fact' : `are ${all.length} facts`}, and a film of this kind (${kind}) needs at least ${LEAST[kind]}`);
  for (const f of all) {
    if (count(f.claim) < 3) { wrong.push(`Fact ${f.n} "${f.claim}" is no sentence`); continue; } if (TOLD.test(f.source)) { const told = [...numbers(wish), ...spoken(wish)].map((x) => x.v), new_ = numbers(f.claim).filter((x) => /\d/.test(f.claim[x.at]) && !told.includes(x.v)).map((x) => f.claim.slice(x.at).match(/^[\d,.]*\d/)[0]); if (new_.length) { wrong.push(`Fact ${f.n} "${f.claim}"\n     The person did not say ${new_.join(', ')}: it does not stand in wish.txt.\n     FIX: if they told you, write their words into wish.txt, below the wish. If not, take the page where it stands, or leave the number out. Never invent one`); continue; } shown.push(`${f.n}. ${f.claim}\n     told by the person`); continue; } if (!/^https?:\/\/\S+$/.test(f.source)) { wrong.push(`Fact ${f.n}: "${f.source}" is no address of a page. It begins with https://`); continue; }
    const { text: page, wrong: why } = await read(f.source); if (why) { wrong.push(`Fact ${f.n}: ${why}: ${f.source}\n     FIX: take another page that says the same, for example one from npm run find -- "words"`); continue; }
    const { missing, proof } = prove(f.claim, page); if (missing) wrong.push(`Fact ${f.n} "${f.claim}"\n     This page does not say so. Not found on it: ${missing.join(', ')}   (${f.source})\n     FIX: npm run read -- "${f.source}" "${(f.claim.match(/\p{Lu}[\p{L}\p{N}]+/u)?.[0] ?? f.claim.split(' ')[0])}" shows what it says about it. Correct the fact, or take the page that says it`); else shown.push(`${f.n}. ${f.claim}\n     the page: "... ${proof} ..."`);
  } return { all, wrong, shown };
};
=====FILE tools/lib/job.mjs 6bd67dc4fe362126=====
// Slow work runs by itself in the background, so no time limit of a terminal or an AI can cut it off. The command that
// started it shows its progress for a while; run the same command again to go on watching, or to pick up after a stop.
import { spawn } from 'node:child_process';
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, rmSync, statSync, utimesSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CACHE } from './say.mjs';

const SELF = fileURLToPath(import.meta.url), WAIT = +(process.env.LAUNCH_WAIT ?? 95), sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
let tick = Date.now(), lost = 0; const beat = () => { const d = Date.now() - tick; if (d > 15000) lost += d; tick = Date.now(); }; setInterval(beat, 1000).unref();
/** How many minutes the computer has slept since this program began: a closed laptop stops everything, but not the clock. */
export const asleep = () => { beat(); return Math.ceil(lost / 60000); };
/** Runs `node script args` as job `name`. Returns true when it is finished; ends the program when it needs more time or failed. */
export const job = async (name, script, args = []) => {
  mkdirSync('data/jobs', { recursive: true }); const f = (x) => `data/jobs/${name}.${x}`, key = JSON.stringify([script, args]);
  const last = existsSync(f('json')) ? JSON.parse(readFileSync(f('json'), 'utf8')) : null, running = last && !existsSync(f('exit')) && alive(last.pid);
  if (running && last.key !== key) { console.log(`Another "${name}" is still working; this command waits for it.`); }
  if (!running) { for (const x of ['exit', 'log']) rmSync(f(x), { force: true }); const log = openSync(f('log'), 'a'), p = spawn(process.execPath, [SELF, name, script, ...args], { detached: true, stdio: ['ignore', log, log], windowsHide: true }); closeSync(log); writeFileSync(f('json'), JSON.stringify({ pid: p.pid, key })); p.unref(); }
  let seen = running ? Math.max(0, statSync(f('log')).size - 400) : 0; const end = Date.now() + WAIT * 1000;
  const show = () => { if (!existsSync(f('log'))) return; const b = readFileSync(f('log')); if (b.length > seen) { process.stdout.write(b.subarray(seen)); seen = b.length; } };
  const { pid } = JSON.parse(readFileSync(f('json'), 'utf8'));
  while (Date.now() < end) { await sleep(300); show(); if (existsSync(f('exit'))) { show(); const code = +readFileSync(f('exit'), 'utf8'); rmSync(f('json'), { force: true }); if (code) process.exit(code); rmSync('data/stop.json', { force: true }); return true; } if (!alive(pid)) { await sleep(500); if (!existsSync(f('exit'))) { console.log(`\nSTOP  The work on "${name}" was interrupted\n      FIX: run the same command again; it goes on where it stopped\n`); process.exit(1); } } }
  console.log(`\nNOT DONE YET  "${name}" keeps working by itself. Run the same command again to see how far it is. Do not start anything else with it.`); process.exit(0);
};
/** Two films at work at once would need more memory than most computers have, so the second one waits until the first is done. */
const turn = async () => { const busy = join(CACHE, 'at-work'); let seen = 0, still = 0, told = false; mkdirSync(CACHE, { recursive: true });
  for (;;) { try { writeFileSync(busy, process.cwd(), { flag: 'wx' }); break; } catch (e) { if (e.code !== 'EEXIST') return; }
    const at = statSync(busy, { throwIfNoEntry: false })?.mtimeMs ?? 0; still = at === seen ? still + 1 : 0; seen = at; if (still > 15) rmSync(busy, { force: true }); // nobody has touched it for half a minute: its owner was cut off
    if (!told) console.log('Another film is at work on this computer right now. This one waits until it is its turn'); told = true; await sleep(2000); }
  setInterval(() => { try { utimesSync(busy, new Date(), new Date()); } catch { /* somebody has deleted it */ } }, 5000).unref(); process.on('exit', () => rmSync(busy, { force: true })); };
if (process.argv[1] === SELF) { const [, , name, script, ...args] = process.argv; if (name !== 'doctor') await turn(); const p = spawn(process.execPath, [script, ...args], { stdio: 'inherit' }); p.on('exit', (c) => { const m = asleep(); if (m && c) console.log(`note  the computer was asleep for ${m} minute${m > 1 ? 's' : ''} in between, and that can be the only reason. Keep it open and plugged in, then run the same command again\n`); writeFileSync(`data/jobs/${name}.exit`, `${c ?? 1}`); });
  if (process.platform === 'darwin') spawn('caffeinate', ['-i', '-w', `${p.pid}`], { stdio: 'ignore' }).on('error', () => {}); } // a Mac on battery would fall asleep in the middle of the work
=====FILE tools/lib/json.mjs 740091f620bf9423=====
// Reads the JSON files that a person or an AI has written, and says in plain words what is wrong with them, and in which line.
import { readFileSync } from 'node:fs';

/** The first mistake in a JSON text, or null: { at, what }. */
const mistake = (s) => {
  let i = 0, text = false; // text: did a text end just now?
  const stop = (what, at = i) => { throw { what, at }; };
  const skip = () => { while (' \t\r\n'.includes(s[i] ?? '-')) { i++; text = false; } if (/^(\/\/|\/\*|#)/.test(s.slice(i, i + 2))) stop('JSON has no comments; take this one out'); if (s.startsWith('```', i)) stop('only the JSON itself belongs into the file, without ``` marks'); if (s.startsWith('...', i)) stop('write everything out; ... is not allowed'); };
  const string = () => { const a = i++; for (; s[i] !== '"'; i++) { if (i >= s.length || s[i] === '\n') stop('the quotation mark at the end of a text is missing in this line', a); if (s[i] === '\\') i++; } i++; text = true; };
  const value = () => {
    skip(); const c = s[i]; if (c === '"') return string(); if (c === '{') return list('}'); if (c === '[') return list(']');
    const m = /^(-?\d+(\.\d+)?([eE][+-]?\d+)?|true|false|null)/.exec(s.slice(i, i + 40)); if (m) { i += m[0].length; return; }
    stop(i >= s.length ? 'the file ends too early' : c === "'" || c === '“' ? 'only straight double quotation marks (") are allowed' : '}],:'.includes(c) ? 'a value is missing before this' : 'a text must stand in quotation marks');
  };
  const list = (end) => {
    const open = i++; skip();
    for (let n = 0; s[i] !== end; n++) {
      if (i >= s.length) stop(`this ${s[open]} is never closed; a ${end} is missing`, open);
      if (n) { const inside = text && /\w/.test(s[i]); if (s[i] !== ',') stop(inside ? 'a quotation mark inside a text must be written \\" (with a backslash)' : '}]'.includes(s[i]) ? `here should be a ${end}, not a ${s[i]}` : 'a comma is missing before this'); const comma = i++; skip(); if (s[i] === end) stop('this comma is too many: nothing follows it', comma); }
      if (end === '}') { if (s[i] !== '"') stop('the name of a field must stand here, in straight double quotation marks (")'); string(); skip(); if (s[i] !== ':') stop('a colon is missing after the name of the field'); i++; }
      value(); skip();
    }
    i++; text = false;
  };
  try { value(); skip(); return i < s.length ? { at: i, what: 'the file should have ended before this' } : null; } catch (e) { if (e.what) return e; throw e; }
};

/** Returns { value } or { wrong }: what is wrong, with the lines around it. */
export const readJson = (file) => {
  const s = readFileSync(file, 'utf8').replace(/^\uFEFF/, ''); try { return { value: JSON.parse(s) }; } catch (e) {
    const m = mistake(s) ?? { at: 0, what: e.message }, L = s.split('\n'), n = s.slice(0, m.at).split('\n').length, near = [n - 1, n, n + 1].filter((k) => L[k - 1] !== undefined).map((k) => `  ${k === n ? '>' : ' '} ${String(k).padStart(3)} | ${L[k - 1].slice(0, 150)}`);
    return { wrong: `${file} is not valid JSON. Line ${n}: ${m.what}\n${near.join('\n')}` };
  }
};
=====FILE tools/lib/key.mjs 67fc4f4719b0f053=====
// The fingerprint of everything that can be seen in the film. Same fingerprint, same picture.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
export const filesIn = (d) => (existsSync(d) ? readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? filesIn(join(d, e.name)) : [join(d, e.name)])) : []).sort();
/** The plan without everything that can only be heard: a louder line or other settings of the mix need no new pictures. */
const drawn = () => { const { voice, music, estimated, ...plan } = JSON.parse(readFileSync('data/plan.json', 'utf8')); return JSON.stringify(plan); };
export const pictureKey = () => { const h = createHash('sha256'); for (const f of [...filesIn('src'), 'data/plan.json', ...filesIn('public').filter((x) => !/^public.(audio|sfx|music)/.test(x))]) h.update(f).update(f === 'data/plan.json' ? drawn() : readFileSync(f)); return h.digest('hex').slice(0, 12); };
export const soundKey = () => { const h = createHash('sha256'); for (const f of ['tools/sound.py', 'data/cues.json', 'data/voice.json', 'voice/take.wav']) if (existsSync(f)) h.update(f).update(readFileSync(f)); return h.digest('hex').slice(0, 12); };
export const json = (f) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
/** Which description a recording or picture was made from: when the description changes, it has to be made again. */
const MADE = 'data/made.json', of = (d) => createHash('sha256').update(JSON.stringify(d)).digest('hex').slice(0, 12), about = (S, n) => (n === 'pictures' ? S.pictures : S.screens ? [{ ...S, screens: 0, pictures: 0 }, S.screens[n]] : S[n]);
export const remember = (file, S, n) => { mkdirSync('data', { recursive: true }); writeFileSync(MADE, JSON.stringify({ ...json(MADE), [`${file} ${n}`]: of(about(S, n)) })); };
export const outdated = (file, S, n) => { const was = json(MADE)?.[`${file} ${n}`]; return !!was && was !== of(about(S, n) ?? null); };
=====FILE tools/lib/kinds.mjs 9f0a9d49971e8a30=====
// What a wish can become: nine kinds of films, three directions for each. A direction is a storyboard: the look, the typeface
// and the scenes in their order, each with what its line has to say. npm run draft turns one into film.json, to be filled in.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';

export const KINDS = {
  story: 'a tale, made up or handed down, or something the person has lived through: somebody wants something, and something stands in the way',
  launch: 'something new is shown to the world, or advertised, and it cannot be run on this computer',
  history: 'how something came to be: versions, years, a company, a place, an invention',
  explain: 'how something works or is done, what it means, or the best of something',
  compare: 'two or more things next to each other, or before and after',
  numbers: 'a result, a report, a year in figures',
  invite: 'an event, an opening, a course, a job: people should come',
  portrait: 'one person, one team, one company or one place',
  idea: 'a feeling, an opinion, a poem, a greeting, a thank you, a motivation; it needs no facts',
  product: "the person's own app, website or command line tool, which can be run or photographed right here",
};
const HEAR = [
  ['story', /\btales?\b|\bfable|\bfairy|\blegend\b|\bmyth\b|\bbedtime|\bonce upon|\bghost|\bhorror|\b(stor(y|ies)) (about|of) (an?|two|three|how|my|our|the (little|last|old|first|lost))\b|\b(love|sad|short|funny|scary|made-up|little|true) story\b/],
  ['history', /\bhistor|\bwar of\b|\bbattle|\brevolution\b|\bworld cup|\bevolution|\btimeline|\bthrough the years|\bover the years|\bversions?\b|\bgenerations?\b|\bstory of\b|\bhow .* began|\borigins?\b|\bpast\b/], ['compare', /\bversus\b|\bvs\b|\bcompar|\bbetter than|\bdifference between|\bbefore and after/], ['invite', /\binvit|\b(restaurant|caf[eé]|bakery|shop|store|hotel|salon)\b|\bconference|\bmeet-?up|\bwedding|\bparty|\bfestival|\bworkshop|\bgrand opening|\bhiring|\bjoin us|\bevent\b|\bbirthday/],
  ['explain', /\bexplain|\bhow (do|does|to|is|are)\b|\bwhat (is|are)\b|\bwhy\b|\bguide\b|\bintroduction to|\blearn/], ['numbers', /\breport|\bresults?\b|\bstatistic|\bnumbers\b|\brevenue|\bgrowth\b|\byear in review|\brecap/], ['product', /\bmy (app|site|website|product|tool|project|repo|cli|startup)\b|\bour (app|site|website|product|tool|project)\b|\bthis (repo|project|app|tool)\b/],
  ['portrait', /\bportrait|\bbiograph|\blife of|\babout (me|him|her|my|our)\b|\btribute|\bwho (is|was)\b/], ['launch', /\blaunch|\bad(vert\w*)? (for|of)\b|\bcommercial|\bannounc|\breleas|\bintroduc|\btrailer|\bteaser|\bpromo|\bunveil|\bcoming soon/], ['idea', /\bpoem|\bquote|\bgreeting|\bhappy new year|\bthank|\bcongrat|\bfeeling|\bmood|\bmotivat|\binspir|\bidea\b|\bdream/],
];
/** The kind that a wish sounds like. */
export const sounds = (wish) => HEAR.find(([, r]) => r.test(wish.toLowerCase()))?.[0] ?? 'explain';

/** The films that stand beside this one, the last one first: a new film should not be the twin of an old one. */
export const before = () => {
  const read = (d) => { try { const p = join('..', d, 'film.json'), f = JSON.parse(readFileSync(p, 'utf8')); return f.look && f.room?.lines ? [{ name: d, look: { floor: 'paper', type: 'modern', ...f.look }, scenes: [...new Set(f.room.lines.map((l) => l.do))], at: statSync(p).mtimeMs }] : []; } catch { return []; } };
  try { return readdirSync('..').filter((d) => d !== basename(process.cwd()) && existsSync(join('..', d, 'wish.txt'))).flatMap(read).sort((a, b) => b.at - a.at).slice(0, 3); } catch { return []; }
};

/** What goes with a look: the music and the narrator. */
export const sound = ({ floor, type }) => ({ modern: [floor === 'night' ? 'mountains' : 'autofahren', 'documentary'], classic: ['dreaming', 'storyteller'], friendly: ['hollidays', 'friend'], loud: ['masters', 'trailer'] })[type];

const s = (what) => `TODO say: ${what}`, w = (what) => `TODO show: ${what}`;
const L = { // what a line of each kind looks like before it is written
  gate: (a) => ({ do: 'gate', say: s(a), show: w('2 to 5 of these words, one of them *marked*') }), words: (a) => ({ do: 'words', say: s(a), show: w('the 2 to 5 words of it that count, one of them *marked*') }), number: (a) => ({ do: 'number', say: s(a), number: 'TODO the number, at most 10 signs, for example 1,240 or 94%', show: w('what the number counts, 2 to 5 words, no full stop') }),
  bars: (a) => ({ do: 'bars', say: s(a), show: w('2 to 5 words'), items: ['first', 'second', 'third, the one that counts'].map((x, i) => ({ name: `TODO ${x}`, value: 'TODO its number', text: 'TODO the number as one reads it, like 9K', ...(i === 2 ? { best: true } : {}) })) }), timeline: (a, n = 2, date = 'month and year, or the year') => ({ do: 'timeline', say: s(a), items: Array.from({ length: n }, () => ({ date: `TODO ${date}`, name: 'TODO 1 to 3 words', text: 'TODO what was new, at most 7 words' })) }),
  cards: (a, n = 3) => ({ do: 'cards', say: s(a), show: w('2 to 5 words'), items: Array.from({ length: n }, () => ({ name: 'TODO 1 or 2 words', text: 'TODO at most 6 words' })) }), turned: (a, n = 3) => ({ do: 'cards', say: s(a), show: w('2 to 5 words'), items: Array.from({ length: n }, () => ({ name: 'TODO before, 1 or 2 words', back: 'TODO after, 1 or 2 words' })), on: 'TODO the word of "say" at which the cards turn' }),
  stairs: (a, n = 4) => ({ do: 'stairs', say: s(a), show: w('2 to 4 words'), items: Array.from({ length: n }, (_, i) => ({ name: `TODO step ${i + 1}, 1 or 2 words` })) }), chat: (a) => ({ do: 'chat', say: s(a), show: w('2 to 4 words'), ask: 'TODO the question somebody types, at most 40 letters', answer: ['TODO the answer, at most 5 words', 'TODO its second line, at most 5 words'] }), bridge: (a) => ({ do: 'bridge', say: s(a), show: w('2 to 4 words'), items: [{ name: 'TODO the one side, 1 or 2 words' }, { name: 'TODO the other side, 1 or 2 words' }], on: 'TODO the word of "say" at which the block goes over' }),
  photos: (a) => ({ do: 'photos', say: s(a), show: w('2 to 4 words') }), symbol: (a) => ({ do: 'symbol', say: s(`${a}. It is unveiled at the word with which you say the name`), show: w('2 to 4 of these words, one of them *marked*') }), page: (a) => ({ do: 'page', say: s(a), text: 'TODO the 3 to 10 words of this page over which the marker runs, letter by letter as they stand there' }),
  wave: (a) => ({ do: 'wave', say: s(a), word: 'TODO the name, at most 10 letters' }), order: (a) => ({ do: 'order', say: s(a), show: w('2 to 4 words'), on: 'TODO the word of "say" at which order comes' }),
  crowd: (a) => ({ do: 'crowd', say: s(a), show: w('2 to 4 words'), on: 'TODO the word of "say" at which all turn to the one' }), maze: (a) => ({ do: 'maze', say: s(a), show: w('2 to 4 words'), on: 'TODO the word of "say" at which the walls fall' }), grow: (a) => ({ do: 'grow', say: s(a), show: w('2 to 4 words') }), time: (a) => ({ do: 'time', say: s(a), show: w('2 to 4 words') }),
};
/** A direction. Each line is one scene; where several stand in a line, the first one that is possible is taken: a symbol, a page
 *  or photos need the real thing (npm run things), and without it the scene behind them takes the place, or none. */
const d = (name, picture, floor, type, ...lines) => ({ name, picture, look: { floor, type }, lines: lines.map((x) => (Array.isArray(x[0]) ? x : [x])) });
const NAMED = ['symbol', 'a sentence with the name in it'], WAVE = ['wave', 'a sentence with the name in it'], CORE = ['words', 'the thought of the film in at most 6 words'];
export const DIRECTIONS = {
  story: [
    d('The one who went', 'all stay where they are, one sets off', 'night', 'classic', ['crowd', 'who it is about: what all the others did, and that this one did not'], [['photos', 'what one sees in these pictures: the one it is about, and where it begins']], ['timeline', 'how it went on, station by station', 3, 'the time, like First night'], ['maze', 'what stood in the way, and that it gave way in the end'], ['gate', 'what it found behind it: the moment in which everything turns'], ['words', 'what was different from then on, in at most 6 words']),
    d('The long night', 'the shadow goes round, and somebody waits', 'tint', 'loud', ['time', 'how long it has lasted already, and who waits there'], [['photos', 'what one sees in these pictures: the one it is about, and what it waits for']], ['chat', 'what is asked in the worst moment, and what comes back'], ['stairs', 'what it tries, each one harder than the one before', 3], ['turned', 'three things that are not what they seemed to be'], ['words', 'the turn, in at most 6 words'], ['gate', 'what opens in the end']),
    d('Lost and found', 'a mess, and one thing in it that somebody looks for', 'paper', 'friendly', ['order', 'what is lost in this mess, and when it shows itself'], ['wave', 'a sentence with the name of the one it is about'], [['photos', 'what one sees in these pictures: the one it is about, and what it looks for']], ['cards', 'whom it meets on the way, and what each of them says'], ['bridge', 'the step that takes courage: from where to where'], ['grow', 'what became of it'], ['words', 'the last picture of the story, in at most 6 words']),
  ],
  launch: [
    d('The door', 'a wall opens and the light comes in', 'night', 'loud', ['gate', 'what was shut until today, and now opens'], [NAMED, CORE], [['page', 'what its makers wrote on that day, told in your words']], ['cards', 'three things it can do, named one after the other'], [['photos', 'what one sees in these pictures, and what it means for the viewer'], ['chat', 'what somebody will ask it first']], ['grow', 'who will have it soon']),
    d('The knot', 'the long way through a maze, until the walls fall', 'paper', 'modern', ['maze', 'how tiresome it was until now, and that it is simple now'], [NAMED, CORE], ['stairs', 'how it goes, step by step, each step named'], [['photos', 'what one sees in these pictures, and what it means for the viewer']], [['page', 'the sentence that proves it, told in your words'], ['number', 'the one number that proves it']], ['crowd', 'what makes it different from all the others']),
    d('Out of the noise', 'a mess finds its order, and a name rises', 'tint', 'friendly', ['order', 'what lay about in a mess, and that it finds its place now'], [NAMED, WAVE], [['page', 'what its makers wrote on that day, told in your words']], ['cards', 'three things it can do, named one after the other'], [['photos', 'what one sees in these pictures, and what it means for the viewer'], ['bridge', 'which two sides it brings together']], ['bars', 'how much more it can do than what was there before']),
  ],
  history: [
    d('The road', 'the block walks along a road, and every year puts up a sign', 'paper', 'classic', ['time', 'how long ago it began, and how the world was then'], ['timeline', 'the first stations, named one after the other'], ['timeline', 'the next stations'], [['symbol', 'a sentence with the name in it: what it had become by then']], [['page', 'the greatest step, as it was announced, told in your words'], ['bars', 'how much it has grown from the first to the last']], ['words', 'what has stayed the same all the time, in at most 6 words']),
    d('The climb', 'a door opens, then it goes up step by step', 'night', 'modern', ['gate', 'the day on which it began'], [NAMED, ['number', 'a number from the beginning that surprises']], ['timeline', 'the stations in the middle', 3], [['photos', 'how it looked then, and how it looks now'], ['stairs', 'what it learned, step by step, each step named']], [['page', 'the greatest step, as it was announced, told in your words'], ['grow', 'how far it has spread by now; a number only if it stands in facts.txt']], CORE),
    d('The one', 'all do the same, one goes its own way', 'tint', 'loud', ['crowd', 'what all the others did at that time, and that one did not'], [NAMED, WAVE], ['timeline', 'the first stations, named one after the other'], ['timeline', 'the next stations'], [['photos', 'what one sees in these pictures, and what it changed'], ['page', 'the greatest step, as it was announced, told in your words'], ['number', 'the largest number of this story']], ['words', 'what comes next, in at most 6 words']),
  ],
  explain: [
    d('The question', 'somebody types the question that everybody has', 'paper', 'friendly', ['chat', 'why everybody asks this question'], [NAMED, ['maze', 'why it looks difficult, and that it is not']], [['photos', 'what it looks like in reality']], ['stairs', 'how it goes, step by step, each step named'], [['page', 'the sentence that says it best, told in your words'], ['number', 'a number that shows how large, fast or small it is']], ['words', 'the whole answer in at most 6 words']),
    d('Taken apart', 'the parts lie about, then each one finds its place', 'night', 'modern', ['words', 'the claim that surprises, in at most 6 words'], [NAMED, ['order', 'that it is made of many small parts which work together']], [['photos', 'what it looks like in reality']], ['cards', 'the three parts by name, and what each one does'], [['page', 'the sentence that says it best, told in your words'], ['bridge', 'how it gets from the one side to the other']], ['grow', 'what becomes of it in the end']),
    d('One day', 'a sundial, and the shadow goes round', 'tint', 'classic', ['time', 'that it happens all day long and nobody sees it'], [NAMED, ['crowd', 'what everybody believes, and what is true instead']], [['photos', 'what one sees when one looks closely']], ['number', 'the number that proves it'], ['turned', 'three things that look one way and are another'], [['page', 'the sentence that says it best, told in your words'], ['wave', 'a sentence with the word one should remember']]),
  ],
  compare: [
    d('Two sides', 'two sides, a gap, and a bridge', 'paper', 'modern', ['bridge', 'what stands on the one side and what on the other'], [['photos', 'who stands against whom, both named']], ['cards', 'what counts when one chooses, named one after the other'], ['bars', 'the difference in numbers'], [['page', 'what the one of them says about itself, told in your words'], ['crowd', 'what only the one of them can do']], ['words', 'the verdict in at most 6 words']),
    d('The race', 'huge letters, then bars that shoot up', 'night', 'loud', ['words', 'who runs against whom, in at most 6 words'], [['photos', 'who stands against whom, both named']], ['bars', 'who is ahead, and by how much'], ['number', 'the difference in one number'], [['page', 'what the one of them says about itself, told in your words'], ['turned', 'three things that look equal and are not']], ['gate', 'for whom the one is the right choice, and for whom the other']),
    d('Before and after', 'a mess, then rows', 'tint', 'friendly', ['order', 'how it was before, and how it is now'], [['photos', 'who stands against whom, or before and after, each named'], ['turned', 'three things that changed: what each was, and what it is now']], ['bars', 'the change in numbers'], [['page', 'the sentence that proves it, told in your words']], ['stairs', 'how one gets there, step by step'], CORE),
  ],
  numbers: [
    d('The big one', 'one number on flip cards, before anything else', 'night', 'loud', ['number', 'the largest number, and that it is real'], [['symbol', 'whose number this is, with the name in it']], ['bars', 'how it got there'], [['page', 'the report in which it stands, told in your words'], ['grow', 'what stands behind the number: people, places, things']], [['photos', 'what stands behind the number: people, places, things'], ['cards', 'three reasons, named one after the other']], ['words', 'what it means, in at most 6 words']),
    d('The year', 'the shadow of a sundial goes round once', 'paper', 'classic', ['time', 'that a year has gone by'], [['symbol', 'whose year this was, with the name in it']], ['number', 'the number of the year'], ['timeline', 'the months that counted', 3], [['page', 'the report in which it stands, told in your words'], ['bars', 'this year next to the years before']], ['words', 'what comes next, in at most 6 words']),
    d('One of many', 'a crowd, and one of them is different', 'tint', 'modern', ['crowd', 'who one of these many people is'], [['symbol', 'whose people they are, with the name in it']], ['number', 'how many there are'], [['photos', 'where this happens, and what one sees there'], ['bars', 'how the number changed']], [['page', 'the report in which it stands, told in your words'], ['stairs', 'what has to happen now, step by step']], CORE),
  ],
  invite: [
    d('Doors open', 'a wall opens and the light comes in', 'night', 'loud', ['gate', 'that something opens, and when'], [NAMED, ['words', 'what it is, in at most 6 words']], [['photos', 'what one sees there'], ['page', 'what its own page promises, told in your words']], ['cards', 'three things that happen there, named one after the other'], ['number', 'the date or the time, as a number'], ['crowd', 'that one is missing: the person who watches']),
    d('The day', 'a sundial goes round, and the day has its stations', 'paper', 'friendly', ['time', 'that one day will be different'], [['symbol', 'a sentence with the name of the event'], ['wave', 'a sentence with the name of the event']], [['photos', 'what one sees there'], ['page', 'what its own page promises, told in your words']], ['timeline', 'the hours of the day and what happens', 3, 'the hour, like 7 am'], ['cards', 'who will be there, or what one takes home'], ['words', 'the invitation in at most 6 words']),
    d('One of us', 'all look at the one who comes', 'tint', 'classic', ['crowd', 'for whom this is made'], [NAMED, ['bridge', 'where one stands today, and where one will stand after it']], [['photos', 'what one sees there'], ['page', 'what its own page promises, told in your words']], ['cards', 'three things that happen there, named one after the other'], ['number', 'the date or the time, as a number'], ['words', 'the invitation in at most 6 words']),
  ],
  portrait: [
    d('The name', 'a name rises out of a sea of pins', 'paper', 'classic', [NAMED, WAVE], [['photos', 'who that is, and what one sees in this face or this place']], ['timeline', 'the first stations of this life'], ['timeline', 'the next stations'], [['page', 'what was written about it, told in your words'], ['number', 'the number for which everybody knows this name']], ['words', 'what remains, in at most 6 words']),
    d('The one', 'all do the same, one does not', 'night', 'modern', ['crowd', 'what all the others did, and what this one did instead'], [NAMED, ['photos', 'who that is, and what one sees in this face or this place'], CORE], ['timeline', 'the stations, named one after the other', 3], [['photos', 'what one sees in these pictures'], ['bars', 'what grew out of it']], [['page', 'what was written about it, told in your words'], CORE], ['gate', 'what this one opened for all the others']),
    d('The way', 'the long way through a maze', 'tint', 'friendly', ['maze', 'how long the way was, and that it went straight one day'], [NAMED, ['photos', 'who that is, and what one sees in this face or this place'], ['stairs', 'the steps, each one named']], [['photos', 'what one sees in these pictures']], ['cards', 'three things that nobody expects'], [['page', 'what was written about it, told in your words'], ['number', 'the number that surprises']], ['words', 'what remains, in at most 6 words']),
  ],
  idea: [
    d('Still', 'huge letters, then the shadow of a sundial', 'paper', 'classic', ['words', 'the first sentence, at most 6 words'], [['photos', 'what one sees in these pictures, and what it has to do with the thought']], ['time', 'what goes by while nobody looks'], ['maze', 'what one looks for, and that it was near all the time'], ['words', 'the turn, in at most 6 words'], ['gate', 'what opens in the end']),
    d('Against the stream', 'all turn the same way, one does not', 'night', 'loud', ['crowd', 'what everybody does, and that one does not'], ['words', 'what this one thinks, in at most 6 words'], [['photos', 'what one sees in these pictures, and what it has to do with the thought']], ['stairs', 'how it goes on, step by step', 3], ['grow', 'how one becomes many'], ['words', 'the last sentence, at most 6 words']),
    d('Out of the noise', 'a mess finds its order, and one word remains', 'tint', 'friendly', ['order', 'how loud everything is, and what happens when it becomes quiet'], ['wave', 'a sentence with the one word that remains'], [['photos', 'what one sees in these pictures, and what it has to do with the word']], ['bridge', 'from where to where this word leads'], ['cards', 'three small things that belong to it'], ['words', 'the last sentence, at most 6 words']),
  ],
};

/** A direction of one's own: a floor, letters and scenes in any order. `says`: what each scene is good for. Or what is wrong, as a text. */
export const own = (words, says) => {
  const FLOORS = ['paper', 'night', 'tint'], TYPES = ['modern', 'classic', 'friendly', 'loud'], odd = words.filter((x) => ![...FLOORS, ...TYPES].includes(x) && !(x in L && x in says)), scenes = words.filter((x) => x in says);
  if (odd.length) return `"${odd.join('", "')}" is unknown here. Scenes: ${Object.keys(says).join(', ')}`; if (scenes.length < 3) return `There ${scenes.length === 1 ? 'is 1 scene' : `are ${scenes.length} scenes`}, and a film needs 5 to 7`;
  return d('Your own', '', words.find((x) => FLOORS.includes(x)) ?? 'paper', words.find((x) => TYPES.includes(x)) ?? 'modern', ...scenes.map((k) => [k, `your sentence for: ${says[k]}`, ...(k === 'timeline' ? [3, 'the time: a year, an hour, or like First night'] : [])]));
};

const told = (p) => `${p.title} ${p.what ?? ''}`, YEAR = /\b(1[5-9]\d\d|20\d\d)\b/;
/** The year that a picture tells of: the one that stands with it, or the one in which it was taken. */
export const year = (p) => +(YEAR.exec(told(p))?.[0] ?? p.year ?? 9999);
/** The scenes of a direction with the real things of this film in their places. `most`: so many scenes at the most. */
export const board = (dir, taken, most = 9) => {
  const t = { pages: [], pictures: [], ...taken }, seen = new Set(), left = { symbol: t.symbol ? 1 : 0, page: t.pages.length, photos: t.pictures.length ? 1 : 0 }, twice = { timeline: 3, words: 2 };
  let lines = dir.lines.flatMap((any, i) => { const x = any.find(([k]) => (k in left ? left[k] > 0 : [...seen].filter((y) => y.startsWith(`${k} `)).length < (twice[k] ?? 1))); if (!x) return []; const [k, ...a] = x; seen.add(`${k} ${i}`); if (k in left) left[k]--; return [{ ...L[k](...a), real: k in left }]; });
  // a short film keeps its beginning, its end and what is real; the symbol can go first, it is the last picture anyway
  for (let i = lines.length - 2; i > 0 && lines.length > most; i--) if (!lines[i].real) lines.splice(i, 1);
  for (const k of [...(t.logo ? ['symbol'] : []), 'page']) { const i = lines.findIndex((l) => l.do === k); if (i > 0 && lines.length > most) lines.splice(i, 1); } while (lines.length > most) lines.splice(lines.length - 2, 1);
  const roads = lines.filter((l) => l.do === 'timeline').flatMap((l) => l.items), wall = lines.find((l) => l.do === 'photos'), hung = wall ? t.pictures.slice(0, roads.length && t.pictures.length > 2 ? 2 : 3) : [], rest = t.pictures.filter((p) => !hung.includes(p)).sort((a, b) => year(a) - year(b)).slice(0, roads.length), pages = [...t.pages];
  rest.forEach((p, i) => { const q = roads[Math.floor((i * roads.length) / rest.length)]; q.image = p.file; });
  return lines.map(({ real, ...l }) => (l.do === 'symbol' ? { do: l.do, image: t.symbol.file, ...l } : l.do === 'page' ? { do: l.do, image: pages.shift().file, ...l } : l.do === 'photos' ? { ...l, items: hung.map((p) => ({ image: p.file, name: p.sign ? p.title.replace(/\s*\(.*\)/, '') : 'TODO what one sees, 1 to 3 words' })) } : l));
};
/** The length that a wish asks for, in seconds, or 0. */
export const long = (wish) => {
  const n = '(\\d+|half a|a|one|two|three)', u = '(seconds?|secs?|s|minutes?|mins?)\\b', film = '(video|film|clip|reel|trailer|teaser|spot|ad|short|long|story)\\b', about = '(?:(?:about|around|only|just|max\\.?|maximum|at most|not more than)\\s+)?', most = '(?:\\s+(?:max|maximum|at most|long))?';
  const m = [`\\b${n}[ -]?${u}[^.!?\\n]{0,24}\\b${film}`, `\\b${film}[^.!?\\n]{0,40}?\\b(?<!the )${n}[ -]?${u}(?=\\s*($|[.,;!?)\\n]|(long|about|of|for|and|with|on)\\b))`, `(?:^|[.,;!?\\n])\\s*${about}${n}[ -]?${u}${most}[.! ]*$`, `^\\s*${about}${n}[ -]?${u}${most}(?=\\s*[.,:;])`].map((r) => new RegExp(r, 'i').exec(wish.trim())).find(Boolean); if (!m) return 0; // the last two: a length that stands alone, at the end or at the beginning of a wish
  const at = m.findIndex((x, i) => i && /^(\d+|half a|a|one|two|three)$/i.test(x ?? '') && /^(s|secs?|seconds?|mins?|minutes?)$/i.test(m[i + 1] ?? '')), x = m[at], v = { 'half a': 0.5, a: 1, one: 1, two: 2, three: 3 }[x.toLowerCase()] ?? +x; return Math.round(v * (/^m/i.test(m[at + 1]) ? 60 : 1));
};
/** So many scenes fit into it: the last picture takes about 10 seconds, a scene between 6 and 7. */
export const fits = (wish) => { const s = long(wish); return s ? Math.min(9, Math.max(3, Math.round((s - 10) / 6.6))) : 9; };
=====FILE tools/lib/kit.mjs 419eaed59f19ccf3=====
// Is the kit still as it was made? tools/manifest.json holds a fingerprint of each of its files.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
export const print = (f) => createHash('sha256').update(readFileSync(f, 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 16);
export const kit = () => { const all = JSON.parse(readFileSync('tools/manifest.json', 'utf8')), names = Object.keys(all), gone = names.filter((f) => !existsSync(f)); return { count: names.length, gone, changed: names.filter((f) => !gone.includes(f) && print(f) !== all[f]) }; };
export const REPAIR = existsSync('MEGAPROMPT.md') && existsSync('unpack.mjs') ? 'node unpack.mjs MEGAPROMPT.md' : 'copy the content of the skill\'s folder "engine", and its folder "references", into this folder again'; // both leave your own files as they are
=====FILE tools/lib/machine.mjs 9dd4a7ab76dcd806=====
// What this computer can do: which way of drawing 3D works in the browser and is fastest, and how many pictures can be drawn
// at the same time. Measured once, kept in ~/.cache/launch-film/machine.json.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { browser } from './browser.mjs';
import { CACHE, say } from './say.mjs';

const FLAGS = { angle: ['--use-gl=angle'], 'angle-egl': ['--use-gl=angle', '--use-angle=gl-egl'], swangle: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] };
const test = () => { // draws the kind of picture the film is made of: float targets, a heavy shader, read back to be sure
  const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const g = c.getContext('webgl2'); if (!g) return null; const info = g.getExtension('WEBGL_debug_renderer_info'), name = info ? g.getParameter(info.UNMASKED_RENDERER_WEBGL) : 'unknown'; if (!g.getExtension('EXT_color_buffer_float') || g.getParameter(g.MAX_TEXTURE_SIZE) < 4096) return { name, ms: null };
  const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); return x; }, p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(q,0,1);}')); g.attachShader(p, sh(g.FRAGMENT_SHADER, '#version 300 es\nprecision highp float;out vec4 o;uniform float k;void main(){vec2 q=gl_FragCoord.xy/1080.;float s=0.;for(int i=0;i<24;i++){q=vec2(q.x*q.x-q.y*q.y,2.*q.x*q.y)*.7+k;s+=sin(q.x)+cos(q.y);}o=vec4(s);}')); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return { name, ms: null }; g.useProgram(p);
  const t = g.createTexture(), f = g.createFramebuffer(); g.bindTexture(g.TEXTURE_2D, t); g.texStorage2D(g.TEXTURE_2D, 1, g.RGBA16F, 1920, 1080); g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) return { name, ms: null };
  g.viewport(0, 0, 1920, 1080); const px = new Float32Array(4), draw = (n) => { const a = performance.now(); for (let i = 0; i < n; i++) { g.uniform1f(g.getUniformLocation(p, 'k'), i / n); g.drawArrays(g.TRIANGLES, 0, 3); } g.readPixels(9, 9, 1, 1, g.RGBA, g.FLOAT, px); return (performance.now() - a) / n; }; draw(1); const one = draw(2); return { name, ms: one > 40 ? one : draw(30) };
};
/** How many GB can be used right now without squeezing the other programs. */
export const free = () => {
  if (process.platform !== 'darwin') return (process.availableMemory?.() ?? os.freemem()) / 2 ** 30;
  const t = spawnSync('vm_stat', { encoding: 'utf8' }).stdout ?? '', size = +(/page size of (\d+)/.exec(t)?.[1] ?? 0), pages = ['Pages free', 'Pages speculative', 'Pages purgeable', 'File-backed pages'].reduce((n, k) => n + +(t.split(`${k}:`)[1]?.trim().split('.')[0] ?? 0), 0);
  return size && pages ? (pages * size) / 2 ** 30 : os.totalmem() / 2 ** 31;
};
/** The same, but never so much at once that other programs run out of memory: one picture needs about 1.5 GB (measured), and 4 GB stay free. */
export const gentle = async () => { const m = await machine(), n = Math.max(1, Math.min(m.tabs, Math.floor((free() - 4) / 1.5))); if (n < m.tabs) say.note(`other programs use most of the memory, so ${n} picture${n > 1 ? 's are' : ' is'} drawn at a time instead of ${m.tabs}. Closing some of them makes it faster`); return { ...m, tabs: n, most: m.tabs }; };
export const machine = async (again = false) => {
  const f = join(CACHE, 'machine.json'); if (!again && existsSync(f)) return JSON.parse(readFileSync(f, 'utf8'));
  const path = await browser(); let best = null, why = '';
  for (const gl of process.platform === 'darwin' ? ['angle', 'swangle'] : ['angle-egl', 'angle', 'swangle']) {
    try { const w = await chromium.launch({ executablePath: path, args: [...FLAGS[gl], '--ignore-gpu-blocklist'], timeout: 40000 }), p = await w.newPage(), r = await p.evaluate(test); await w.close(); if (r?.ms && (!best || r.ms < best.ms * 0.8)) best = { gl: /swiftshader/i.test(r.name) ? 'swangle' : gl, ms: +r.ms.toFixed(2), gpu: r.name }; /* this browser falls back to software by itself, the one that draws the film has to be told */ } catch (e) { why = e.message; }
    if (best && best.ms < 8) break;
  }
  if (!best) say.stop(`The browser cannot draw 3D on this computer${why ? `: ${why.split('\n').slice(0, 4).join(' ')}` : ''}`, process.platform === 'linux' ? 'install what the browser needs: npx playwright-core install-deps chromium-headless-shell (or: sudo apt-get install -y libnss3 libatk-bridge2.0-0 libdrm2 libxkbcommon0 libgbm1 libasound2), then run: npm run doctor' : 'update the graphics driver and the system, then run: npm run doctor');
  const soft = /swiftshader|llvmpipe|software/i.test(best.gpu) || best.ms > 60, ram = os.totalmem() / 2 ** 30, cores = os.cpus().length, tabs = soft ? Math.max(1, Math.min(2, Math.floor(cores / 4))) : Math.max(1, Math.min(6, Math.floor(cores / 2), Math.floor(ram / 3.8)));
  const m = { ...best, soft, tabs, cores, ram: Math.round(ram) }; mkdirSync(CACHE, { recursive: true }); writeFileSync(f, JSON.stringify(m, null, 1)); return m;
};
=====FILE tools/lib/models.mjs ea918f0724c6daeb=====
// The voice models: which files, from where, and their checksums, so that every computer gets exactly the ones this kit was
// tested with. They are kept in ~/.cache/launch-film; delete that folder to free the space.
import { join } from 'node:path';
import { fetchAll } from './fetch.mjs';
import { CACHE } from './say.mjs';

const hf = (repo, rev, list) => list.map(([path, size, sha256]) => ({ url: `https://huggingface.co/${repo}/resolve/${rev}/${path}`, path, size, sha256 })), TOKENIZER = [['merges.txt', 1671839], ['preprocessor_config.json', 127], ['tokenizer_config.json', 7344], ['vocab.json', 2776833], ['generation_config.json', 245], ['speech_tokenizer/config.json', 2336], ['speech_tokenizer/configuration.json', 76], ['speech_tokenizer/preprocessor_config.json', 234], ['speech_tokenizer/model.safetensors', 682293092, '836b7b357f5ea43e889936a3709af68dfe3751881acefe4ecf0dbd30ba571258']];
const KOKORO = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/';
export const MODELS = {
  'qwen-mlx': ['the narrator', hf('mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit', 'f90d617701d9f7f4ca499291e0b57f2b3c2fd2ee', [['config.json', 5437], ['model.safetensors.index.json', 71786], ['model.safetensors', 2393308931, '1a84179d87c972353ccdd9b48f3c4422509b3d1b11030d32358312fb0f3800d7'], ...TOKENIZER])],
  'qwen-torch': ['the narrator', hf('Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign', '5ecdb67327fd37bb2e042aab12ff7391903235d3', [['config.json', 4421], ['model.safetensors', 3833402552, '391e8db219f292c515297cdceeb43e4eae67cdde35fa57e79a6a8a532fca0522'], ...TOKENIZER])],
  kokoro: ['the small narrator', [['kokoro-v1.0.fp16.onnx', 177464787, 'c1610a859f3bdea01107e73e50100685af38fff88f5cd8e5c56df109ec880204'], ['voices-v1.0.bin', 28214398, 'bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d']].map(([path, size, sha256]) => ({ url: KOKORO + path, path, size, sha256 }))],
  whisper: ['the listener', hf('Systran/faster-whisper-small.en', 'd1d751a5f8271d482d14ca55d9e2deeebbae577f', [['config.json', 2657], ['model.bin', 483545366, '62b2a45b05ee59acb4a5341b33ee35e041395d378d418a18acfe4c9e768ee37a'], ['tokenizer.json', 2128466], ['vocabulary.txt', 422309]])],
  dnsmos: ['the sound judge', [{ url: 'https://github.com/microsoft/DNS-Challenge/raw/master/DNSMOS/DNSMOS/sig_bak_ovr.onnx', path: 'sig_bak_ovr.onnx', size: 1157965, sha256: '269fbebdb513aa23cddfbb593542ecc540284a91849ac50516870e1ac78f6edd' }]],
};
export const getModels = async (...names) => { for (const n of names) await fetchAll(MODELS[n][0], MODELS[n][1].map((f) => ({ ...f, to: join(CACHE, n, f.path) }))); };
if (process.argv[1]?.endsWith('models.mjs')) await getModels(...process.argv.slice(2));
=====FILE tools/lib/place.mjs d3f4a58c8fde06ee=====
// One place in film.json, terminal.json or shots.json, written as a path: terminal.2.show is "show" in the second line of the
// terminal scene. A number means one of the lines of a scene, or one of the steps of a recording or a screen, counted from 1.
const inner = (o) => (!o || Array.isArray(o) ? o : [o.lines, o.steps].find(Array.isArray) ?? o);
const counts = (o, k) => /^\d+$/.test(k) && Array.isArray(inner(o)), down = (o, k) => (counts(o, k) ? inner(o)[k - 1] : o?.[k]);
export const get = (o, path) => path.split('.').reduce(down, o);
/** Puts a value there; without a value the field or the line is taken out. False when there is no such place. */
export const put = (o, path, v) => {
  const way = path.split('.'), k = way.pop(); let p = way.reduce(down, o); if (!p || typeof p !== 'object') return false;
  if (counts(p, k)) { p = inner(p); if (+k < 1 || (v === undefined && +k > p.length)) return false; if (v === undefined) p.splice(k - 1, 1); else p[Math.min(k - 1, p.length)] = v; } else if (v === undefined) delete p[k]; else p[k] = v; return true;
};
const one = (x) => (Array.isArray(x) ? `[${x.map(one).join(', ')}]` : x && typeof x === 'object' ? `{ ${Object.entries(x).map(([k, y]) => `${JSON.stringify(k)}: ${one(y)}`).join(', ')} }` : JSON.stringify(x));
const deep = (x) => (x && typeof x === 'object' ? 1 + Math.max(0, ...Object.values(x).map(deep)) : 0);
/** JSON as one likes to read it: every line of the film in one row. */
export const pretty = (v, pad = '') => { if (deep(v) <= 2 && !(Array.isArray(v) && deep(v) === 2 && !Array.isArray(v[0]))) return one(v); const in_ = `${pad}  `, list = Array.isArray(v), rows = list ? v.map((x) => in_ + pretty(x, in_)) : Object.entries(v).map(([k, x]) => `${in_}${JSON.stringify(k)}: ${pretty(x, in_)}`); return `${list ? '[' : '{'}\n${rows.join(',\n')}\n${pad}${list ? ']' : '}'}`; };
/** Of several texts the one that is most like another, or null when none is like it: a proposal for a text that was not found. */
export const closest = (text, list) => { const g = (s) => new Set(Array.from({ length: Math.max(1, s.length - 1) }, (_, i) => s.toLowerCase().slice(i, i + 2))), a = g(text); let top = null, most = 0.34; for (const s of list) { const b = g(s), k = (2 * [...a].filter((x) => b.has(x)).length) / (a.size + b.size); if (k > most) [top, most] = [s, k]; } return top; };
/** The command that changes this place, ready to be run as it is. */
export const command = (path, v, file = 'film.json') => { const s = v === undefined ? null : typeof v === 'string' ? v : one(v); return `npm run set -- ${file === 'film.json' ? '' : `${file} `}${path}${s === null ? '' : /["$`\\!]/.test(s) ? ` '${s.replace(/'/g, "'\\''")}'` : ` "${s}"`}`; };
=====FILE tools/lib/private.mjs 358195ca969bcaac=====
// Things that must never be seen in a film that goes out: keys, e-mail addresses, the name of someone's home folder.
const RULES = [
  [/\b(?:sk|pk|rk)-[A-Za-z0-9_-]{16,}|\bgh[pousr]_[A-Za-z0-9]{20,}|\bgithub_pat_\w{20,}|\bAKIA[0-9A-Z]{16}\b|\bxox[abpr]-[\w-]{10,}|\bAIza[\w-]{30,}|\beyJ[\w-]{10,}\.[\w-]{10,}|\bhf_[A-Za-z0-9]{20,}/g, 'a secret key'],
  [/\b(?:api[_-]?key|secret|token|password|passwd)\b\s*[=:]\s*["']?[^\s"']{6,}/gi, 'a password or key'],
  [/[\w.+-]+@[\w-]+\.[a-z]{2,}\b/gi, 'an e-mail address'],
  [/(?:\/Users\/|\/home\/|C:\\Users\\)(?!(?:you|user|me|demo|shared)\b)[\w.-]+/g, 'the name of a home folder'],
];
/** What a text gives away: [{ what, found }]. `allow`: texts that are fine. */
export const leaks = (text, allow = []) => { const seen = new Set(), out = []; for (const [re, what] of RULES) for (const m of text.matchAll(re)) { if (seen.has(m[0]) || allow.some((a) => a && m[0].includes(a))) continue; seen.add(m[0]); out.push({ what, found: what.includes('key') ? `${m[0].slice(0, 6)}...` : m[0] }); } return out; };
=====FILE tools/lib/py.mjs 0b99af100a74aa0d=====
// Python with its packages, through uv. What is on this computer already is used without asking the internet: that is faster,
// and it works when the internet is slow or gone. Several versions of uv can be installed, and each keeps packages of its own.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { delimiter, join } from 'node:path';
import './say.mjs'; // adds our own folder to PATH

const all = () => [...new Set(process.env.PATH.split(delimiter).map((d) => join(d, process.platform === 'win32' ? 'uv.exe' : 'uv')))].filter(existsSync);
/** What to start for a script of the kit: [program, arguments]. */
export const uv = (script, ...args) => {
  const ready = all().find((u) => spawnSync(u, ['sync', '--script', script, '--offline', '-q'], { stdio: 'ignore' }).status === 0);
  if (!ready) console.log(`      fetching the Python parts for ${script} (only the first time; with a slow internet this takes some minutes)`);
  return [ready ?? 'uv', ['run', ...(ready ? ['--offline'] : []), '--no-project', '-q', script, ...args.map(String)]];
};
/** Whether a program was stopped from outside. That is what the system does when the memory is full. */
export const cut = (r) => !!r.signal || r.status > 128;
=====FILE tools/lib/rows.mjs cfd4acdce11f1c25=====
// What stands on a photographed page (npm run things), as one reads it.
/** Words with their places, put together: what has one size and stands side by side or right below each other belongs together. */
export const rows = (words) => {
  const out = [];
  for (const w of words) {
    const l = out.at(-1), like = l && Math.abs(l.s - w.s) < 0.6, beside = like && Math.abs(l.y - w.y) < 0.012 && w.x > l.x - 0.01 && w.x - l.x < 0.025, below = like && w.y - l.y > 0.012 && w.y - l.y < w.h * 1.9 && w.x < l.x;
    if (beside || below) { l.text += ` ${w.w}`; l.x = w.x + w.b; l.y = w.y; } else out.push({ text: w.w, s: w.s, x: w.x + w.b, y: w.y });
  }
  return out.map(({ text, s }) => ({ text, s }));
};
=====FILE tools/lib/say.mjs 3d2dae40a13607e9=====
// How the tools talk: what happened, and what to do next. No tool ever ends in a bare stack trace.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { delimiter, join } from 'node:path';
/** Where models and helper programs are kept: outside the project, shared by all films. Delete it to free the space. */
export const CACHE = process.env.LAUNCH_FILM_CACHE ?? join(homedir(), '.cache', 'launch-film');
process.env.PATH = [process.env.PATH, join(homedir(), '.local', 'bin'), join(CACHE, 'bin')].join(delimiter);
/** How often in a row the tools have stopped for exactly this reason: what did not help once will not help the second time. */
const times = (what) => { try { const f = 'data/stop.json', last = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}, n = last.what === what ? last.n + 1 : 1; mkdirSync('data', { recursive: true }); writeFileSync(f, JSON.stringify({ what, n })); return n; } catch { return 1; } };
export const say = {
  stop: (what, fix, run) => { const n = times(what); console.log(`\nSTOP  ${what}\n      FIX: ${fix}${run ? `\n      or run: ${run}` : ''}${n > 1 ? `\n      ${n} TIMES NOW for exactly this reason. What you did in between did not help, so do not do it again: do what stands after FIX in another way${n > 2 ? ', or show this message to the person' : ''}.` : ''}\n`); process.exit(1); },
  done: (what) => console.log(`OK    ${what}`),
  note: (what) => console.log(`note  ${what}`),
};
/** A part of a guide, from one text to another. It is printed where it is needed, so that nobody has to look for it. */
export const page = (file, from = '', to) => { const s = readFileSync(file, 'utf8'), a = s.indexOf(from), b = to ? s.indexOf(to, a + 1) : -1; if (a < 0) throw new Error(`${file} has no "${from}"`); return s.slice(a, b < 0 ? undefined : b).trim(); };
/** A file an earlier step makes. */
export const need = (file, step) => { if (!existsSync(file)) say.stop(`${file} does not exist yet`, `run first: ${step}`); };
process.on('uncaughtException', (e) => say.stop(`Something unexpected happened: ${String(e.message ?? e).split('\n').slice(0, 6).join('\n      ')}`, 'read the message above; if it names a file you wrote, correct that file. Otherwise run: npm run doctor'));
process.on('unhandledRejection', (e) => { throw e; });
=====FILE tools/lib/stage.ts 64d709427aa0323f=====
// The scenes of the stage, planned: for each one where camera and block go, what happens at which word, and what is heard.
// Lengths are in units of the room, times in seconds of the film. How the scenes look is in src/stage/.
import { local } from '../../src/camera';
import type { Ease } from '../../src/ease';
import type * as P from '../../src/plan';
import { cellAt, MAZE, maze, me, PINS, PRINTS, SHEET, splitAt } from '../../src/stage/layout';
import { bad, hint, shown, type Item, type Line } from './film';
import { bare, em, fit, lineEm, match, outline, strong, time, torn } from './text';
// @ts-ignore
import { closest } from './place.mjs';
// @ts-ignore
import { rows } from './rows.mjs';
import { aloud, short } from './words';

export type Said = { at: number; end: number; words: [string, number][] };
type View = { dist: number; turn: number; x?: number; y: number; z?: number; down: number; fov?: number; lens?: number; area?: number; sun?: number; high?: number };
type Place = { x: number; z?: number; y?: number; yaw?: number; w?: number; h?: number; d?: number };
/** Something that can be heard: second, kind of sound, place in the scene, level in dB, length. */
export type Fx = { t: number; k: string; at: [number, number, number]; g?: number; len?: number };
type Box = { max?: number; width?: number; height?: number; lines?: number; y?: number; bottom?: number; middle?: number; x?: number; align?: 'left' | 'center' };
export type Scene = {
  l: Line; path: string; where: string; spot: P.Spot; /** the camera sets off; the things come up */ go: number; up: number; beat: number; said: Said | null; onPaper: string;
  put: (o: Box, from?: number) => P.Block | null; photo: (file: string, where: string) => { image: string; w: number; h: number } | null;
  /** the name of the film; a symbol made ready to stand; a photographed page with its words; the small symbol of the one the film is about */
  name: string; mark: (file: string | undefined, where: string) => { image: string; aspect: number } | null; page: (file: string | undefined, where: string) => Web | null; badge: () => string | undefined;
};
/** A photographed page: every word on it and where it stands, as shares of its width and height. */
export type Web = { image: string; host: string; head: string; words: { w: string; x: number; y: number; b: number; h: number; s: number }[] };
type Kind = P.Brick extends infer B ? (B extends P.Brick ? Omit<B, 'spot' | 'up' | 'out'> : never) : never;
export type Planned = { brick: Kind; /** nothing may leave before this second */ need: number; first: View; moves?: [number, number, View, Ease?][]; rest: View; block: Place; walk?: [number, number, Partial<Place>, Ease?][]; fx: Fx[] };

const r = (x: number) => +x.toFixed(4), WIDE = Math.tan(Math.PI / 12) * 2 * (16 / 9), HIGH = Math.tan(Math.PI / 12) * 2; // width and height in view per unit of distance
/** The camera at a scene: `turn` degrees off its front, looking at a point of it. */
export const view = (p: P.Spot, v: View): Partial<P.Pose> => ({ ...local(p, v.x ?? 0, v.z ?? 0), y: v.y, dist: v.dist, head: (p.yaw * 180) / Math.PI + v.turn, down: v.down, fov: v.fov ?? 30, lens: v.lens ?? 0.035, area: v.area ?? 7 });
/** The block at a scene. */
export const put = (p: P.Spot, b: Partial<Place>): Partial<P.Body> => { const { x, z, yaw, ...more } = b; return { ...(x !== undefined ? local(p, x, z ?? 0) : {}), ...(yaw !== undefined ? { yaw: p.yaw + yaw } : {}), ...more }; };
const BODY = { y: 0, w: 0.56, h: 1.12, d: 0.12 }, SMALL = { y: 0, w: 0.3, h: 0.62, d: 0.075 }, PLAIN = { sun: 26, high: 34 };
/** The camera's height that brings the middle of a thing to a share of the picture's height, counted from the top. */
const level = (middle: number, dist: number, share: number) => r(middle + (share - 0.5) * HIGH * dist);

/** Where the camera stands so that a thing of this size is as large as can be under the words and nothing is cut off. */
export const frame = (W: number, H: number, b: P.Block | null, more: { least?: number; foot?: number; wide?: number; under?: number } = {}) => {
  const top = b ? (b.y + b.size * (0.2 + 1.08 * b.lines.length) + 56) / 1080 : 0.13, foot = more.foot ?? 0.885, h = H + (more.under ?? 0), dist = Math.max(more.least ?? 5, W / (WIDE * (more.wide ?? 0.78)), h / (HIGH * (foot - top)));
  return { dist: r(dist), y: r(H / 2 - (more.under ?? 0) / 2 + ((top + foot) / 2 - 0.5) * HIGH * dist) };
};
/** The same for a thing that lies on the floor and is seen from above: W wide, Z deep, H high. */
export const above = (W: number, Z: number, H: number, b: P.Block | null, down: number, more: { foot?: number; wide?: number; least?: number } = {}) => {
  const top = b ? (b.y + b.size * (0.2 + 1.08 * b.lines.length) + 50) / 1080 : 0.12, foot = more.foot ?? 0.93, a = (down * Math.PI) / 180, near = (Z / 2) * Math.cos(a), h = Z * Math.sin(a) + H * Math.cos(a), dist = Math.max(more.least ?? 5, W / (WIDE * (more.wide ?? 0.92)) + near * 0.45, h / (HIGH * (foot - top)) + near * 0.2);
  return { dist: r(dist), down, y: r(H / 2 + (((top + foot) / 2 - 0.5) * HIGH * dist) / Math.cos(a)) };
};
const SMALL_WORD = /^(the|and|then|first|second|next|last|new|old|with|for|its|his|her|our|their|was|were|that|this|from|into|one|two|three|now|not|all|more|only|than|but|who|how|are|has|had)$/; // nearly every sentence has one of them, so they name nothing
/** The second at which each thing is named. What nobody names comes with its own sentence, if there are as many sentences as things, and evenly in between otherwise. */
export const named = (said: Said | null, items: Item[], from: number, gap = 0.45): number[] => {
  const n = items.length, words = said?.words ?? [], a = said?.at ?? from, z = said?.end ?? from + 0.8 * n; let last = -1; const key = (w: string) => w.toLowerCase().replace(/\W/g, ''), at = items.map((x) => { for (const s of [x.name, x.date, x.back]) { if (!s) continue; const want = aloud(s).split(/\s+/), rest = words.slice(last + 1), m = match(want, rest.map((w) => w[0])), says = want.some((w) => key(w).length > 2 && !SMALL_WORD.test(key(w))), k = want.findIndex((w, i) => m[i] >= 0 && key(w).length > 2 && !(says && SMALL_WORD.test(key(w))) && key(rest[m[i]][0]) === key(w)); if (k >= 0) { last += 1 + m[k]; return words[last][1]; } } return NaN; });
  const parts = words.filter((_, i) => !i || /[.!?]$/.test(words[i - 1][0])); if (parts.length === n && n > 1) for (let i = 0; i < n; i++) if (Number.isNaN(at[i])) at[i] = parts[i][1] + 0.3;
  for (let i = 0; i < n; i++) if (Number.isNaN(at[i])) { let k = i; while (k < n && Number.isNaN(at[k])) k++; const lo = i ? at[i - 1] : a - (z - a) / (n + 1), hi = k < n ? at[k] : Math.max(lo + 0.3, z - 0.1 + (z - a) / (n + 1) * 0.4); for (let q = i; q < k; q++) at[q] = lo + ((hi - lo) * (q - i + 1)) / (k - i + (k < n ? 1 : 0) || 1); }
  let t = from; return at.map((x) => { t = Math.max(x, t); const y = t; t += gap; return r(y); });
};
/** The second at which the number of each bar is spoken (or its name), in whatever order they are spoken. Null when one of them is not. */
const counted = (said: Said | null, items: Item[], from: number): number[] | null => {
  const words = said?.words ?? [], key = (w: string) => w.toLowerCase().replace(/\W/g, ''), used = new Set<number>(), UNIT: Record<string, string> = { K: 'thousand', M: 'million', B: 'billion' };
  const at = items.map((x) => { for (const s of [x.text, x.name]) { if (!s) continue; const want = aloud(s.replace(/(\d)\s?([KMB])\b/g, (_, d: string, u: string) => `${d} ${UNIT[u]}`)).split(/\s+/), m = match(want, words.map((w) => w[0])), k = want.findIndex((w, i) => m[i] >= 0 && !used.has(m[i]) && key(w).length > 2 && !SMALL_WORD.test(key(w)) && !/^(percent|hundred|thousand|million|billion|almost|about|nearly|over)$/.test(key(w)) && key(words[m[i]][0]) === key(w)); if (k >= 0) { used.add(m[k]); return words[m[k]][1]; } } return NaN; });
  return at.some(Number.isNaN) ? null : at.map((t) => r(Math.max(from, t)));
};
/** The second of the word in "on", or another one. */
const cue = (s: Scene, or: number) => { const { l, said, where } = s; if (!l.on || !said) return or; const key = (x: string) => x.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''), w = said.words.find(([x]) => key(x) === key(l.on as string)); if (!w) { bad(where, `"on": "${l.on}" is not a word of "say"`, `use one of: ${said.words.map((x) => key(x[0])).join(', ')}`, [`${s.path}.on`]); return or; } return w[1]; };
const TOP: Box = { y: 84, width: 1600, height: 250, lines: 2, max: 124 }, items = (s: Scene, least: number, most: number, what: string): Item[] => { const n = s.l.items?.length ?? 0; if (n < least || n > most) { bad(s.where, `"${s.l.do}" needs ${least === most ? least : `${least} to ${most}`} "items", and there ${n === 1 ? 'is 1' : `are ${n}`}`, what); return []; } return s.l.items as Item[]; };
const say = (s: Scene) => ({ V: s.said?.at ?? s.go + 0.4, Z: s.said?.end ?? s.go + 2.4 }), seen = (b: P.Block | null) => Math.max(-9, ...(b?.lines.flat().map((w) => w.at) ?? []));

export const SCENES: Record<string, { /** how far it reaches to the left and right on the floor */ wide: (l: Line) => number | [number, number]; plan: (s: Scene) => Planned }> = {
  words: { wide: () => 7, plan: (s) => {
    const { V, Z } = say(s), show = s.l.show ?? short(s.l.say ?? '', 5), gap = 0.27, em1 = (x: string[]) => lineEm(x.map(bare), strong(), undefined, gap), low = (row: string[]) => (row.some((w) => /[gjpqy,;Q]/.test(w)) ? 0.215 : 0.012);
    const feet = (rows: string[][]) => { const y: number[] = []; for (let i = rows.length - 1, at = 0; i >= 0; at += 0.988 + low(rows[i]), i--) y[i] = r(at); return y; }; // letters like p stand higher, and so does every line above them: all lines have the same distance
    let best = { cost: 1e9, dist: 1e9, rows: [] as string[][] }; for (const n of [1, 2, 3, ...(Array.isArray(show) ? [-1, -2, -3] : [])]) { /* below 0: other line breaks than the given ones, when they make the letters much larger */ const rows = fit(n < 0 ? (show as string[]).join(' ') : show, { max: 1, width: Array.isArray(show) && n > 0 ? 9 : 14 / Math.abs(n), height: 9, lines: Math.abs(n), weight: strong(), gap }).lines, w = Math.max(...rows.map(em1)), dist = Math.max(4.4, w / (WIDE * 0.76), (0.92 + feet(rows)[0] * 1.02) / (HIGH * 0.6)), cost = dist * (n < 0 ? 1.25 : 1) * torn(rows); if (cost < best.cost - 0.2) best = { cost, dist, rows }; }
    const { rows, dist } = best, n = rows.length, ys = feet(rows), mid = level(ys[0] / 2 + 0.38, dist, 0.52), W = Math.max(...rows.map(em1)), timed = time(rows, s.said?.words ?? [], V, 'accent').lines, words: Extract<P.Brick, { do: 'words' }>['words'] = [], tiers: Extract<P.Brick, { do: 'words' }>['tiers'] = [], ends: [number, number][] = [];
    timed.forEach((row, i) => { const step = n - 1 - i, y = ys[i], up = low(row.map((w) => w.w)); let x = -W / 2; if (step) tiers.push({ y, z: r(-0.66 * step), w: r(em1(row.map((w) => w.w)) + 0.75) }); for (const w of row) { const o = outline(w.w); w.at = r(Math.max(w.at, s.up + 0.4 + 0.16 * words.length)); words.push({ d: o.d, x: r(x), y: r(y + up), z: r(-0.66 * step), at: w.at, accent: !!w.color }); x += o.w + gap; if (!step) ends.push([w.at, x - gap + (w === row.at(-1) ? 0.26 : 0.13)]); /* between two words it fits into the gap, after the last one it has air */ } });
    const empty = words[0].at - s.up - 0.4; if (empty > 2.2) hint(s.where, `these words are the whole picture, and the first one on the screen, "${bare(rows[0][0])}", is spoken ${empty.toFixed(0)} seconds after the scene opens; until then it is empty. Begin "say" with the words you show, or show the words it begins with`);
    tiers.forEach((q, i) => { const row = timed[i], w = em1(row.map((x) => x.w)); q.w = r(w + 0.7); }); const last = Math.max(...words.map((w) => w.at)), tall = words.at(-1)!.y > 0.1 ? 0.95 : 0.76;
    return { brick: { do: 'words', words, tiers: tiers.map((q) => ({ ...q, z: q.z })) }, need: Math.max(Z, last + 0.7) + 0.9, first: { dist: dist * 1.12, turn: -13, y: mid, down: 8, area: Math.max(5, W * 0.7), ...PLAIN }, rest: { dist, turn: 5, y: mid, down: 6, area: Math.max(5, W * 0.7), ...PLAIN }, block: { x: -W / 2 - 0.3, z: 0, yaw: 0, y: 0, w: 0.17, h: tall, d: 0.17 }, walk: ends.map(([t, x]) => [r(t - 0.46), 0.5, { x: r(x) }, 'glide']), fx: words.map((w, i) => ({ t: w.at - 0.1, k: 'stand', at: [w.x + 0.5, w.y, w.z], g: -(i % 3) })) };
  } },
  number: { wide: () => 7, plan: (s) => {
    const { V, Z } = say(s), text = (s.l.number ?? '').replace(/\s+/g, ''); if (!text || !/\d/.test(text) || text.length > 10) { bad(s.where, text ? `"number": "${s.l.number}" is ${/\d/.test(text) ? 'too long for the flip cards' : 'no number'}` : '"number" needs "number"', 'the number as it is read, at most 10 signs: "number": "200,000" or "3.5x" or "94%"'); }
    const chars = [...text], size = (c: string) => (/[.,:]/.test(c) ? 0.42 : /[%MWw@]/.test(c) ? 1.12 : 0.92), gap = 0.06, W = chars.reduce((a, c) => a + size(c) + gap, -gap), D = Math.max(6, W / (WIDE * 0.68)), at0 = named(s.said, [{ name: text }], V)[0], spoken = aloud(text).split(/\s+/), hit = match(spoken, (s.said?.words ?? []).map((w) => w[0])), k = Math.max(-1, ...hit), land = cue(s, k >= 0 && s.said ? s.said.words[k][1] + 0.12 : Math.max(at0, Z - 0.3)), start = Math.max(s.up + 0.45, Math.min(V, land - 1.9)), digits = chars.filter((c) => /\d/.test(c)).length; let x = -W / 2, i = 0;
    const cards = chars.map((c) => { const w = size(c), q = { c, x: r(x + w / 2), w, n: 0, at: r(start), len: 1 }; x += w + gap; if (/\d/.test(c)) { q.n = 7 + i * 3; q.at = r(start + i * 0.05); q.len = r(Math.max(0.9, land + 0.15 - (digits - 1 - i) * 0.13 - q.at)); i++; } return q; }), done = Math.max(...cards.map((c) => c.at + c.len)), b = s.put({ y: undefined, bottom: s.l.note ? 948 : 996, width: 1600, height: 220, lines: 2, max: 112, align: 'center' });
    const fx: Fx[] = cards.flatMap((c) => (c.n ? Array.from({ length: c.n }, (_, j) => ({ t: c.at + c.len * (1 - (1 - (j + 1) / c.n) ** (1 / 2.2)), k: j === c.n - 1 ? 'land' : 'flap', at: [c.x, 0.7, 0] as [number, number, number], g: j === c.n - 1 ? 0 : -3 })) : []));
    return { brick: { do: 'number', cards }, need: Math.max(Z, done + 0.9, seen(b) + 0.9) + 0.5, first: { dist: D * 1.08, turn: -16, y: level(0.7, D, 0.4), down: 7, ...PLAIN }, rest: { dist: D, turn: 6, y: level(0.7, D, 0.4), down: 6, ...PLAIN }, block: { x: W / 2 + 0.5, z: 0.1, yaw: -0.25, ...SMALL }, fx: [{ t: s.up, k: 'rise', at: [0, 0.4, 0] }, ...fx] };
  } },
  bars: { wide: (l) => 1.45 * (l.items?.length ?? 3) + 2, plan: (s) => {
    const { Z } = say(s), list = items(s, 2, 5, 'one for each bar: "items": [ { "name": "2023", "value": 9000, "text": "9K" }, ... ]'), top = Math.max(...list.map((x) => x.value ?? 0), 1e-9), best = list.findIndex((x) => x.best) >= 0 ? list.findIndex((x) => x.best) : list.length - 1; list.forEach((x, i) => { if (typeof x.value !== 'number' || x.value < 0) bad(`${s.where}, item ${i + 1}`, '"value" must be a number', 'the bar is as high as its value: "value": 200000; what is written on it: "text": "200K"'); });
    const w = list.length > 4 ? 0.85 : 0.95, gap = list.length > 3 ? 0.42 : 0.6, H = 1.95, ats = counted(s.said, list, s.up + 0.6) ?? named(s.said, list, s.up + 0.6, 0.5), all = list.map((x, i) => ({ name: x.name ?? '', text: x.text ?? (x.value ?? 0).toLocaleString('en-US'), x: r((i - (list.length - 1) / 2) * (w + gap)), h: r(Math.max(0.09, ((x.value ?? 0) / top) * H)), at: ats[i], accent: i === best })), me_ = all[best] ?? { x: 0, h: 1, at: s.up }, b = s.put(TOP), F = frame(list.length * (w + gap), H + 0.45, b, { least: 6.4, under: 0.22 });
    return { brick: { do: 'bars', items: all, w }, need: Math.max(Z, seen(b) + 0.8, ...ats.map((t) => t + 1.5)) + 0.5, first: { ...F, dist: F.dist * 1.08, turn: 22, down: 9, ...PLAIN }, rest: { ...F, turn: -6, down: 8, ...PLAIN }, block: { x: me_.x, z: 0, yaw: 0, y: 0, w, h: 0.09, d: 0.42 }, walk: [[me_.at, 1.05, { h: me_.h }, 'arrive']], fx: all.flatMap((x) => [{ t: x.at, k: x.accent ? 'grow' : 'rise', at: [x.x, 0.6, 0], g: x.accent ? 2 : -2 }]) };
  } },
  cards: { wide: () => 9, plan: (s) => {
    const { Z } = say(s), list = items(s, 2, 6, 'one for each card: "items": [ { "name": "Fast", "text": "Answers in a second" }, ... ]'), n = list.length, w = n < 4 ? 1.9 : n === 4 ? 1.62 : 1.36, h = r(w * (list.some((x) => x.image) ? 1.32 : 1.2)), step = w + 0.2, W = n * step, ats = named(s.said, list, s.up + 0.55, 0.34), all = list.map((q, i) => { const x = (i - (n - 1) / 2) * step, p = q.image ? s.photo(q.image, `${s.where}, item ${i + 1}`) : null; return { name: q.name, text: q.text, date: q.date, back: q.back, ...(p ? { image: p.image } : {}), x: r(x), z: r(x * x * 0.022), yaw: r(-x * 0.055), at: r(ats[i] - 0.3) }; }), turned = list.some((x) => x.back), flip = turned ? r(Math.max(cue(s, Z - 0.5), ats[n - 1] + 1.1)) : null, b = s.put(TOP), F = frame(W + 0.7, h, b, { least: 5.6 });
    return { brick: { do: 'cards', items: all, w, h, flip }, need: Math.max(Z, seen(b) + 0.8, (ats[n - 1] ?? 0) + 1.5, flip ? flip + 1.9 + n * 0.11 : 0) + 0.5, first: { ...F, dist: F.dist * 1.1, turn: -17, down: 7, ...PLAIN }, rest: { ...F, turn: 6, down: 6, ...PLAIN }, block: { x: W / 2 + 0.3, z: 0.5, yaw: -0.4, ...SMALL }, fx: [{ t: s.up, k: 'rise', at: [0, 0.6, 0] }, ...all.map((x, i): Fx => ({ t: x.at + 0.12, k: 'deal', at: [x.x * 0.6, 0.6, 0], g: -(i % 2) })), ...(flip ? all.map((x, i): Fx => ({ t: flip + i * 0.11 + 0.1, k: 'turn', at: [x.x, 0.8, 0] })) : [])] };
  } },
  chat: { wide: () => 5, plan: (s) => {
    const { V, Z } = say(s), icon = s.badge(), ask = s.l.ask ?? '', reply = [s.l.answer ?? []].flat(), W = icon ? 2690 : 3020; if (!ask || ask.length > 48) bad(s.where, ask ? `"ask" has ${ask.length} letters` : '"chat" needs "ask"', 'the question that is typed, at most 40 letters: "ask": "What is a black hole?"'); if (!reply.length || reply.length > 3) bad(s.where, reply.length ? `"answer" has ${reply.length} lines` : '"chat" needs "answer"', 'one to three short lines: "answer": ["A place where", "nothing comes back."]'); else if (reply.some((x) => x.length > 32)) bad(s.where, 'a line of "answer" is so long that it would be printed too small', 'one to three lines, each at most 5 words: "answer": ["A place where", "nothing comes back."]');
    const start = Math.max(s.up + 0.75, V - 0.1), pace = Math.min(0.062, 2.3 / Math.max(1, ask.length)); let t = start; const keys = [...ask].map((c, i) => { const q = t; t += pace * (c === ' ' ? 1.35 : 0.8 + 0.4 * Math.abs(Math.sin(i * 7.3))); return r(q); }), enter = r(Math.max(t + 0.3, cue(s, 0) - 0.7)), lines = reply.map((x) => x.trim().split(/\s+/)), size = Math.floor(Math.min(300, W / Math.max(1, ...lines.map((l) => l.reduce((a, w) => a + em(bare(w), strong(), -0.03) + 0.24, 0))))), answer = time(lines, s.said?.words ?? [], enter + 0.55, s.onPaper).lines; let k = 0; for (const w of answer.flat()) w.at = r(Math.max(w.at, enter + 0.5 + 0.13 * k++));
    const b = s.put(TOP), h = r(Math.max(1.3, (520 + size * (1.1 + 1.18 * (lines.length - 1)) + size * 0.3 + 190) / 1000)), F = frame(4.1, h, b, { least: 4.4 }), last = Math.max(enter, ...answer.flat().map((w) => w.at));
    return { brick: { do: 'chat', h, ask, keys, enter, answer, size, ...(icon ? { image: icon } : {}) }, need: Math.max(Z, last + 1.3, seen(b) + 0.8) + 0.4, first: { ...F, dist: F.dist * 1.08, turn: 14, x: 0.15, down: 6, ...PLAIN }, rest: { ...F, turn: -4, x: 0.15, down: 5, ...PLAIN }, block: { x: 2.05, z: 0.35, yaw: -0.35, ...SMALL }, fx: [{ t: s.up, k: 'rise', at: [0, 0.6, 0] }, ...keys.map((q, i): Fx => ({ t: q, k: ask[i] === ' ' ? 'space' : 'key', at: [-0.5, 0.3, 0] })), { t: enter, k: 'enter', at: [0.5, 0.3, 0] }, { t: enter + 0.5, k: 'chime', at: [0, 1, 0], g: -4 }] };
  } },
  symbol: { wide: () => 8, plan: (s) => { // the block goes before it as a curtain, and at its name the curtain opens
    const { Z } = say(s), m = s.mark(s.l.image, s.where) ?? { image: '', aspect: 1 }, long = m.aspect > 1.7, h = r(long ? Math.min(2, 6.2 / m.aspect) : Math.min(2.3, 3.2 / m.aspect)), w = r(h * m.aspect), W = w + 0.8, H = h + 0.34, last = s.said?.words.at(-1)?.[1] ?? Z, at = r(Math.max(s.up + 1.5, cue(s, named(s.said, [{ name: s.name }], last)[0]) - 0.3));
    const b = s.put({ y: undefined, bottom: s.l.note ? 948 : 996, width: 1600, height: 220, lines: 2, max: 112, align: 'center' }), D = Math.max(4.6, w / (WIDE * (long ? 0.62 : 0.5)), h / (HIGH * (b ? 0.55 : 0.64))), share = b ? 0.415 : 0.5, see = (k: number, turn: number, down: number, sun: number, high: number): View => ({ dist: r(D * k), turn, x: 0.08, y: level(h / 2, D * k, share), down, sun, high });
    return { brick: { do: 'symbol', image: m.image, w, h, deep: long ? 0.26 : 0.42, at }, need: Math.max(Z, at + 3, seen(b) + 0.9) + 0.4, first: see(1.2, -30, 9, 56, 30), moves: [[s.up + 0.7, r(Math.max(0.6, at - s.up - 0.6)), see(1.08, -20, 8, 48, 31), 'smooth'], [at - 0.1, 2.5, see(1, 12, 7, 26, 34), 'smooth']], rest: see(0.93, 27, 6, 6, 37), block: { x: 0, z: 0.5, yaw: 0, ...SMALL },
      walk: [[s.up - 0.15, 1, { w: r(W), h: r(H), d: 0.09, yaw: 0, z: 0.46 }, 'arrive'], [at, 1.05, { x: r(W / 2 + 0.16), w: 0.3 }, 'swoop'], [at + 0.5, 0.9, { h: 0.62, d: 0.075, yaw: -0.35 }, 'smooth']], fx: [{ t: s.up, k: 'rise', at: [0, 0.8, 0.4], g: 2 }, { t: at + 0.05, k: 'slide', at: [0, 0.8, 0.4], len: 0.95 }, { t: at + 0.2, k: 'light', at: [0, 1, 0] }] };
  } },
  page: { wide: () => 6, plan: (s) => { // first the whole page, then the words that count, and the block runs over them like a marker
    const { V, Z } = say(s), p = s.page(s.l.image, s.where), W = 4.4, H = 2.75, key = (x: string) => x.toLowerCase().replace(/[’`]/g, "'").replace(/[^\p{L}\p{N}%$€]+/gu, ''), list = (p?.words ?? []).map((w) => ({ ...w, k: key(w.w) })).filter((w) => w.k), asked = s.l.text ?? p?.head ?? '', want = asked.split(/\s+/).map(key).filter(Boolean);
    const from = want.length ? list.findIndex((_, i) => want.every((k, j) => list[i + j]?.k === k)) : -1, hit = from < 0 ? [] : list.slice(from, from + want.length); if (p && s.l.text && !hit.length) { const list: string[] = rows(p.words).map((x: { text: string }) => x.text).filter((x: string) => x.split(' ').length > 1), near = closest(s.l.text, list.map((x) => x.split(' ').slice(0, 12).join(' '))); bad(s.where, `"text": "${s.l.text}" does not stand on this page in exactly these words`, `copy some words from the page, letter by letter, at most 12. On it stands: ${list.slice(0, 14).map((x) => `"${x.split(' ').slice(0, 24).join(' ')}"`).join(', ')}`, near ? [`${s.path}.text`, near] : [`${s.path}.text`]); } if (hit.length > 14) bad(s.where, `"text" has ${hit.length} words, and the marker would run for too long`, 'the 3 to 12 words that count', [`${s.path}.text`, hit.slice(0, 12).map((w) => w.w).join(' ')]);
    const lines: { x0: number; x1: number; y: number; h: number }[] = []; for (const w of hit) { const l = lines[lines.length - 1]; if (l && Math.abs(l.y - w.y) < w.h * 0.5 && w.x >= l.x1 - 0.01) { l.x1 = w.x + w.b; l.h = Math.max(l.h, w.h); } else lines.push({ x0: w.x, x1: w.x + w.b, y: w.y, h: w.h }); }
    const start = r(Math.max(s.up + 1.5, cue(s, V + 0.1) - 0.1)), all = lines.reduce((a, l) => a + l.x1 - l.x0, 0) || 1, run = Math.min(3.4, Math.max(0.62 * lines.length, Z - start - 0.1 * lines.length)), marks: Extract<P.Brick, { do: 'page' }>['marks'] = []; let t = start; for (const l of lines) { const len = Math.max(0.5, (run * (l.x1 - l.x0)) / all); marks.push({ x: r(l.x0), y: r(l.y), w: r(l.x1 - l.x0), h: r(l.h), at: r(t), len: r(len) }); t += len + 0.12; }
    const X = (x: number) => r((x - 0.5) * W), Y = (y: number) => r((1 - y) * H), x0 = Math.min(...lines.map((l) => l.x0), 1), x1 = Math.max(...lines.map((l) => l.x1), 0), y0 = Math.min(...lines.map((l) => l.y), 1), y1 = Math.max(...lines.map((l) => l.y + l.h), 0), whole = { ...frame(W + 0.5, H, null, { least: 5.2, foot: 0.93 }), turn: -17, down: 6, lens: 0.03, ...PLAIN }, near = lines.length ? { dist: r(Math.max(3, ((x1 - x0) * W) / (WIDE * 0.66), ((y1 - y0) * H) / (HIGH * 0.5))), x: X((x0 + x1) / 2), y: Y((y0 + y1) / 2 + 0.02), turn: -7, down: 3, lens: 0.02, ...PLAIN } : { ...whole, dist: r(whole.dist * 0.8), turn: 4 };
    return { brick: { do: 'page', image: p?.image ?? '', w: W, h: H, host: p?.host ?? '', marks }, need: Math.max(Z, t + 1) + 0.4, first: whole, moves: [[start - 0.95, 1.5, near, 'swoop']], rest: { ...near, dist: r(near.dist * 0.92), turn: 5 }, block: { x: W / 2 + 0.35, z: 0.4, yaw: -0.35, ...SMALL },
      walk: marks.flatMap((m, i): [number, number, Partial<Place>, Ease][] => [[r(m.at - (i ? 0.16 : 0.75)), i ? 0.15 : 0.7, { x: X(m.x - 0.006), y: Y(m.y + m.h * 0.98), z: 0.07, yaw: 0, w: 0.03, h: r(m.h * H * 0.98), d: 0.05 }, 'swoop'], [m.at, m.len, { x: X(m.x + m.w + 0.008) }, 'glide']]), fx: [{ t: s.up, k: 'rise', at: [0, 1, 0] }, ...marks.map((m): Fx => ({ t: m.at, k: 'marker', at: [X(m.x + m.w / 2), 1.5, 0], len: m.len }))] };
  } },
  photos: { wide: (l) => 4.1 * (l.items?.length ?? 1), plan: (s) => { // a gallery: the camera goes from picture to picture
    const { Z } = say(s), list = items(s, 1, 5, 'one for each picture: "items": [ { "image": "photos/bike.jpg", "name": "1885" } ]'), n = list.length, ats = named(s.said, list, s.up, 1.25).map((t, i) => (i ? t : Math.min(t, s.up + 0.1))); let x = 0;
    const all = list.flatMap((q, i) => { const p = q.image ? s.photo(q.image, `${s.where}, item ${i + 1}`) : (bad(`${s.where}, item ${i + 1}`, 'has no "image"', 'the picture file in this folder: "image": "photos/bike.jpg"'), null); if (!p) return []; const k = Math.min(3.5 / p.w, 2.25 / p.h), w = r(p.w * k + 2 * PRINTS.margin), one = { image: p.image, name: q.name, x: r(x + w / 2), z: r(i % 2 ? -0.35 : 0), yaw: 0, w, h: r(p.h * k + PRINTS.margin + (q.name ? PRINTS.foot : PRINTS.margin)), at: r(ats[i] - (i ? 0.45 : 0)) }; x += w + 0.6; return [one]; }); all.forEach((q) => { q.x = r(q.x - (x - 0.6) / 2); });
    const b = s.put(TOP), views = all.map((q, i): View => ({ ...frame(q.w + 1.5, q.h, b, { least: 4.4 }), turn: i ? 9 - 5 * (i % 2) : -14, x: r(q.x + 0.25), z: q.z, down: 5, lens: 0.05, ...PLAIN })), last = views[views.length - 1] ?? { ...frame(3, 2, b), turn: 0, down: 5 }, side = (q: (typeof all)[number]) => ({ x: r(q.x + q.w / 2 + 0.28), z: r(q.z + 0.55) });
    return { brick: { do: 'photos', items: all }, need: Math.max(Z, seen(b) + 0.8, ...ats.map((t) => t + 1.9)) + 0.4, first: views[0] ?? last, moves: views.slice(1).map((v, i) => [r(all[i + 1].at - 0.2), 1.3, v]), rest: { ...last, dist: r(last.dist * 0.93), turn: last.turn + (n > 1 ? 7 : 19), x: r((last.x ?? 0) + 0.1) }, block: { ...(all[0] ? side(all[0]) : { x: 2, z: 0.5 }), yaw: -0.35, ...SMALL }, walk: all.slice(1).map((q) => [r(q.at - 0.3), 1.2, side(q)]), fx: all.map((q) => ({ t: q.at, k: 'rise', at: [q.x, 0.6, q.z] })) };
  } },
  gate: { wide: () => 13.5, plan: (s) => {
    const { Z } = say(s), open = r(Math.max(s.up + 1, cue(s, (s.said?.words.at(-1)?.[1] ?? s.up + 1.8)) - 0.25)), D = 8.4, b = s.put({ ...TOP, height: 230 }), sun = { sun: -158, high: 25 };
    return { brick: { do: 'gate', n: 27, open }, need: Math.max(Z, open + 2.7, seen(b) + 0.8) + 0.3, first: { dist: D * 1.1, turn: 9, y: level(1.0, D, 0.63), down: 8, area: 8, ...sun }, rest: { dist: D * 0.93, turn: -7, y: level(1.0, D, 0.63), down: 8, area: 8, sun: -146, high: 29 }, block: { x: 0.25, z: 1.25, yaw: 0.12, ...BODY }, fx: [{ t: s.up, k: 'rise', at: [0, 1, 0], g: 2 }, { t: open, k: 'open', at: [0, 1.2, 0] }, { t: open + 0.25, k: 'light', at: [0, 2, 0] }] };
  } },
  order: { wide: () => 11, plan: (s) => {
    const { V, Z } = say(s), at = r(Math.max(s.up + 1.4, cue(s, (V + Z) / 2) - 0.35)), b = s.put({ ...TOP, height: 170, max: 112 }), F = above(SHEET.cols * 0.8 + 1.4, SHEET.rows * 1.06, 0.1, b, 47, { foot: s.l.note ? 0.89 : undefined });
    return { brick: { do: 'order', at }, need: Math.max(Z, at + SHEET.len + 1.5, seen(b) + 0.8) + 0.3, first: { ...F, dist: F.dist * 1.04, turn: -14, down: 42, area: 8, ...PLAIN }, rest: { ...F, turn: 4, area: 8, ...PLAIN }, block: { x: -SHEET.way, z: 0.53, yaw: 0, ...SMALL }, walk: [[at, SHEET.len, { x: SHEET.way }, 'smooth']], fx: [...Array.from({ length: 9 }, (_, i): Fx => ({ t: s.up + 0.1 + i * 0.09, k: 'paper', at: [((i * 5) % 9) - 4, 0, 0], g: -4 })), { t: at, k: 'slide', at: [0, 0, 0.5], len: SHEET.len }, ...Array.from({ length: 16 }, (_, i): Fx => ({ t: at + 0.25 + i * 0.1, k: 'paper', at: [(i - 7.5) * 0.6, 0, 0] }))] };
  } },
  crowd: { wide: () => 13, plan: (s) => {
    const { Z } = say(s), at = r(Math.max(s.up + 2.2, cue(s, Z - 0.25))), first = s.go + Math.ceil((s.up + 0.95 - s.go) / s.beat) * s.beat, turns = Array.from({ length: 12 }, (_, i) => r(first + i * s.beat * 1)).filter((t) => t < at - 0.35), D = 11.4, free = s.l.note ? 0.2 : 0, b = s.put({ ...TOP, height: 170, max: 112, width: 1400, lines: 1 }); // the camera ends low, so that no figure stands behind the words
    return { brick: { do: 'crowd', turns, at }, need: Math.max(Z, at + 2.5, seen(b) + 0.8) + 0.3, first: { dist: D * 1.05, turn: -8, y: 1.35, z: -0.4, down: 33, area: 9, ...PLAIN }, moves: [[at - 0.2, 1.7, { dist: 6.8, turn: -26, x: me.x + 0.35, y: 1.24 + free, z: me.z, down: 21, area: 7, ...PLAIN }]], rest: { dist: 6.2, turn: -31, x: me.x + 0.35, y: 1.22 + free, z: me.z, down: 19.5, area: 7, ...PLAIN }, block: { x: me.x, z: me.z, yaw: 0, y: 0, w: 0.34, h: 0.7, d: 0.07 }, fx: [{ t: s.up, k: 'rise', at: [0, 0.3, 0] }, ...turns.map((t): Fx => ({ t, k: 'march', at: [0, 0.3, 0] })), { t: at, k: 'hush', at: [me.x, 0.4, me.z] }] };
  } },
  maze: { wide: () => 12, plan: (s) => {
    const { V, Z } = say(s), way = maze.way, start = s.up + 0.95, fall = r(Math.max(start + 1.3, cue(s, (V + Z) / 2 + 0.3) - 0.1)), N = Math.max(4, Math.min(way.length - 4, Math.round((fall - start) / 0.105))), dt = (fall - start) / N, b = s.put({ ...TOP, height: 170, max: 112 }), F = above(MAZE.cols * MAZE.cell + 1.3, MAZE.rows * MAZE.cell, MAZE.h, b, 47, { foot: s.l.note ? 0.84 : undefined }), [ex, ez] = cellAt(MAZE.cols, 3), [bx, bz] = way[0];
    return { brick: { do: 'maze', line: [r(start - 0.05), r(fall + 1.35)], fall }, need: Math.max(Z, fall + 2.3, seen(b) + 0.8) + 0.3, first: { ...F, x: -0.3, turn: -11, down: 43, area: 8, ...PLAIN }, rest: { ...F, dist: F.dist * 0.98, x: 0.2, turn: 4, area: 8, ...PLAIN }, block: { x: bx - 0.75, z: bz, yaw: 0.5, y: 0, w: 0.26, h: 0.62, d: 0.26 },
      walk: [...way.slice(0, N).map(([x, z], i): [number, number, Partial<Place>, Ease] => [r(start + i * dt), r(dt * 1.7), { x: r(x), z: r(z) }, 'smooth']), [r(fall + 0.22), 1.05, { x: r(ex - 0.1), z: r(ez) }, 'swoop']], fx: [{ t: s.up, k: 'rise', at: [0, 0.2, 0] }, ...Array.from({ length: Math.floor(N / 2) }, (_, i): Fx => ({ t: start + (i * 2 + 1) * dt, k: 'tick', at: [way[i * 2][0], 0, way[i * 2][1]] })), { t: fall, k: 'sink', at: [0, 0, 0] }, { t: fall + 0.3, k: 'slide', at: [2, 0, 0], len: 0.9 }] };
  } },
  grow: { wide: () => [7, 14], plan: (s) => {
    const { V, Z } = say(s), start = r(Math.max(s.up + 0.92, cue(s, V + 0.25))), gaps = [0.56, 0.48, 0.42, 0.37, 0.33, 0.3, 0.28, 0.27, 0.27], splits = gaps.map((_, i) => r(start + gaps.slice(0, i).reduce((a, x) => a + x, 0))), end = splits[8] + 0.5, b = s.put({ ...TOP, height: 170, max: 112 }), views = splits.map((_, k): View => { const q = splits.slice(0, k + 1).map((_, j) => splitAt(j)), W = q.reduce((a, x) => a + Math.abs(x.x), 0.4), Z = q.reduce((a, x) => a + Math.abs(x.z), 0.1); return { ...above(W + 0.5, Z, 0.68, b, 16 + 2.6 * k, { least: 4.4, wide: 0.86, foot: s.l.note ? 0.89 : undefined }), turn: -20 + 3.2 * k, x: r(q.reduce((a, x) => a + x.x / 2, 0)), z: r(q.reduce((a, x) => a + x.z / 2, 0)), area: r(Math.max(4, W * 0.72)), ...PLAIN }; }), big = views[8];
    return { brick: { do: 'grow', splits }, need: Math.max(Z, end + 1.4, seen(b) + 0.8) + 0.3, first: { ...views[0], x: 0, z: 0, turn: -23 }, moves: views.map((v, k): [number, number, View, Ease] => [splits[k] - 0.05, 0.85, v, 'smooth']), rest: { ...big, dist: big.dist * 0.95, turn: 9 }, block: { x: 0, z: 0, yaw: 0, y: 0, w: 0.34, h: 0.68, d: 0.07 }, fx: splits.map((t, i) => ({ t, k: 'split', at: [0, 0.3, 0], g: i * 0.5 })) };
  } },
  wave: { wide: () => 11, plan: (s) => {
    const { Z } = say(s), word = (s.l.word ?? shown(s.l).replace(/[.!?]+$/, '')).trim(); if (!word || word.length > 11) bad(s.where, word ? `the pins cannot write "${word}"; it has ${word.length} letters` : '"wave" needs "word"', 'the word that rises out of the pins, at most 10 letters: "word": "Gemini"'); const at = r(Math.max(s.up + 1.7, named(s.said, [{ name: word }], Z - 0.6)[0] - 0.35, s.l.on ? cue(s, 0) - 0.35 : 0)), b = s.l.word && s.l.show ? s.put({ ...TOP, height: 170, max: 112 }) : null, F = above(PINS.cols * PINS.gap, PINS.rows * PINS.gap, 0.4, b, 46, { wide: 0.93, foot: b && !s.l.note ? 0.93 : 0.88 });
    return { brick: { do: 'wave', word, at }, need: Math.max(Z, at + 2.9, seen(b) + 0.8) + 0.3, first: { ...F, y: r(F.y - (s.l.note ? 0.38 : 0)), turn: -20, down: 30, area: 8, ...PLAIN }, rest: { ...F, dist: F.dist * 0.97, turn: 3, area: 8, ...PLAIN }, block: { x: 5.2, z: 2.45, yaw: -0.3, ...SMALL }, fx: [{ t: s.up, k: 'sea', at: [0, 0, 0], len: at - s.up + 0.6 }, { t: at + 0.1, k: 'pins', at: [0, 0, 0], len: 1.2 }] };
  } },
  bridge: { wide: () => 11, plan: (s) => {
    const { V, Z } = say(s), list = items(s, 2, 2, 'the two sides: "items": [ { "name": "Your question" }, { "name": "The answer" } ]'), cross = r(Math.max(s.up + 2.1, cue(s, Z - 0.35))), n = 8, a = Math.max(s.up + 0.8, Math.min(V + 0.3, cross - 1.5)), planks = Array.from({ length: n }, (_, i) => r(a + (i * Math.min(1.5, cross - a - 0.35)) / n)), H = 0.86, b = s.put({ ...TOP, height: 200 }), F = frame(10.9, H + 1.12, b, { wide: 0.92, foot: 0.82 });
    return { brick: { do: 'bridge', names: [list[0]?.name ?? '', list[1]?.name ?? ''], planks }, need: Math.max(Z, cross + 2, seen(b) + 0.8) + 0.3, first: { ...F, dist: F.dist * 1.06, turn: -20, down: 13, area: 8, ...PLAIN }, rest: { ...F, dist: F.dist * 0.98, turn: 7, down: 11, area: 8, ...PLAIN }, block: { x: -3.7, z: 0, yaw: 0.45, ...BODY }, walk: [[s.up, 0.8, { y: H }, 'arrive'], [cross, 1.25, { x: 3.5, z: 0, yaw: -0.2 }, 'swoop']], fx: [{ t: s.up, k: 'rise', at: [-3, 0.4, 0] }, { t: s.up + 0.14, k: 'rise', at: [3, 0.4, 0] }, ...planks.map((t, i): Fx => ({ t: t + 0.18, k: 'plank', at: [(i - 3.5) * 0.46, 0.8, 0], g: i * 0.25 })), { t: cross, k: 'slide', at: [0, 1, 0], len: 1.1 }] };
  } },
  stairs: { wide: (l) => 1.5 * (l.items?.length ?? 4) + 1, plan: (s) => {
    const { Z } = say(s), list = items(s, 3, 6, 'one for each step: "items": [ { "name": "Read" }, { "name": "Write" }, ... ]'), n = list.length, w = 1.5, rise = n > 4 ? 0.4 : 0.5, ats = named(s.said, list, s.up + 0.7, 0.5), at = (i: number) => (i - (n - 1) / 2) * w, H = rise * n + 0.7, b = s.put({ ...TOP, width: 1050, height: 330, lines: 3, max: 112 }), D = Math.max(6.6, (n * w + 1) / (WIDE * 0.8), H / (HIGH * 0.76)), y = r(H / 2 + 0.005 * HIGH * D);
    return { brick: { do: 'stairs', items: list.map((x, i) => ({ name: x.name ?? '', at: r(i ? ats[i] - 0.45 : Math.min(ats[i] - 0.45, s.up + 0.6)) })), w, rise }, need: Math.max(Z, (ats[n - 1] ?? 0) + 1.6, seen(b) + 0.8) + 0.4, first: { dist: D * 1.08, turn: -26, y, x: -0.3, down: 9, ...PLAIN }, rest: { dist: D, turn: -8, y, x: -0.2, down: 8, ...PLAIN }, block: { x: at(0) - 1.35, z: 0.1, yaw: 0.3, ...SMALL }, walk: list.flatMap((_, i): [number, number, Partial<Place>, Ease][] => [[r(ats[i] - 0.3), 0.42, { y: r(rise * (i + 1)) }, 'glide'], [r(ats[i] - 0.12), 0.46, { x: r(at(i) + 0.1), z: 0.1 }, 'glide']]), fx: ats.flatMap((t, i): Fx[] => [{ t: i ? t - 0.45 : Math.min(t - 0.45, s.up + 0.6), k: 'rise', at: [at(i), 0.5, 0], g: -1 }, { t: t + 0.25, k: 'step', at: [at(i), 1, 0], g: i * 0.4 }]) };
  } },
  time: { wide: () => 7, plan: (s) => {
    const { Z } = say(s), marks = s.l.items?.length ? s.l.items.map((x) => x.name ?? '') : ['12', '3', '6', '9']; if (marks.length > 12) bad(s.where, `the dial cannot hold ${marks.length} marks`, 'at most 12 "items"'); const a = s.up + 0.5, z = Math.max(Z + 0.3, a + 3), b = s.put({ ...TOP, height: 170, max: 112 }), F = above(7.4, 6.9, 0.3, b, 44, { wide: 0.7, foot: s.l.note ? 0.89 : undefined });
    return { brick: { do: 'time', marks: marks.slice(0, 12), line: [r(a), r(z)] }, need: Math.max(z + 0.4, seen(b) + 0.8), first: { ...F, turn: -15, down: 40, area: 7, sun: 60, high: 29 }, moves: [[a, z - a, { ...F, dist: F.dist * 0.98, turn: 3, area: 7, sun: 390, high: 29 }, 'smooth']], rest: { ...F, dist: F.dist * 0.96, turn: 5, area: 7, sun: 405, high: 29 }, block: { x: 0, z: 0, yaw: 0.2, ...BODY, h: 1.25 }, fx: [{ t: s.up, k: 'rise', at: [0, 0, 0] }, ...Array.from({ length: Math.floor((z - a) / (s.beat / 2)) }, (_, i): Fx => ({ t: a + (i * s.beat) / 2, k: 'clock', at: [0, 0.5, 0], g: i % 2 ? -4 : 0 }))] };
  } },
};
/** The timeline may go on over several lines; it is planned as one scene. `n`: how many stations stood before this line. */
export const station = (list: Item[], tall: boolean) => { const w = 2.45, h = tall ? 2.25 : 1.5, gap = 3.35; return { w, h, gap, x: (i: number) => r(i * gap), stop: (i: number) => r(i * gap + w / 2 + 0.42), n: list.length }; };
=====FILE tools/lib/terminal.py 7ceef0d43ac4a578=====
# /// script
# requires-python = ">=3.8"
# ///
# A real terminal for record.mjs: runs a program in a pseudo-terminal of the given size and passes bytes both ways.
# usage: terminal.py COLS ROWS FOLDER program args...
import fcntl, os, pty, select, signal, struct, sys, termios, time

cols, rows, folder, cmd = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3], sys.argv[4:]
size = struct.pack('HHHH', rows, cols, 0, 0)
pid, fd = pty.fork()
if pid == 0:
    fcntl.ioctl(0, termios.TIOCSWINSZ, size); os.chdir(folder); os.execvp(cmd[0], cmd)
fcntl.ioctl(fd, termios.TIOCSWINSZ, size)
try:
    while True:
        ready = select.select([fd, 0], [], [])[0]
        if fd in ready:
            data = os.read(fd, 65536)
            if not data: break
            os.write(1, data)
        if 0 in ready:
            data = os.read(0, 65536)
            if not data: break
            os.write(fd, data)
except OSError: pass
for sig in (signal.SIGHUP, signal.SIGTERM, signal.SIGKILL):
    try: os.killpg(pid, sig); time.sleep(0.2); os.waitpid(pid, os.WNOHANG)
    except (ProcessLookupError, PermissionError, ChildProcessError): break
=====FILE tools/lib/text.ts 484444adbcfb1bbd=====
// Type without a browser: how wide words are, how to break and size them so they always fit, and when each one lands.
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { FACES, type Face, type FaceName } from '../../src/faces';
import type { Word } from '../../src/plan';
import { aloud } from './words';

type Font = { unitsPerEm: number; layout: (s: string, features: Record<string, boolean>) => { advanceWidth: number }; getVariation: (v: Record<string, number>) => Font };
const fk = createRequire(join(process.cwd(), 'package.json'))('fontkit') as { openSync: (f: string) => Font };
const load = (f: Face) => fk.openSync(join(process.cwd(), 'node_modules/@fontsource-variable', f.file)); let face: Face = FACES.modern, base = load(face); const cuts = new Map<number, Font>();
/** The typeface all widths are measured in from now on. */
export const setFace = (name: FaceName) => { face = FACES[name]; base = load(face); cuts.clear(); };
const weighed = (weight: number) => { let f = cuts.get(weight); if (!f) cuts.set(weight, (f = base.getVariation({ ...face.axes, wght: weight }))); return f; };
/** The browser joins no letters (Th, ff, tt) where they are spaced by hand, as they are everywhere here, so nothing may be measured with them joined. */
const APART = { liga: false, clig: false };
/** Width of a word in em: multiply by the size in pixels. */
export const em = (text: string, weight = face.weight, tracking = -0.035 + face.track) => { const f = weighed(weight); return f.layout(text, APART).advanceWidth / f.unitsPerEm + tracking * [...text].length; };
export const lineEm = (words: string[], weight?: number, tracking?: number, gap = 0.225 /* as src/type.tsx draws it: 0.175 and the room around the words */) => words.reduce((s, w) => s + em(w, weight, tracking), 0) + gap * (words.length - 1);

/** `*word*` is written in the accent colour. */
export const bare = (w: string) => w.replace(/\*/g, '');
export const LINE = 1.06;
export type Fit = { lines: string[][]; size: number };
/** Breaks a sentence into balanced lines and picks the size. Given a list, its line breaks are kept. */
/** A number stands at the end of a line and what it counts on the next one: "Friday, 5 / March". Costs a little when lines are chosen. */
export const torn = (lines: string[][]) => (lines.slice(0, -1).some((x) => /^\d[\d.,:]*\d$|^\d$/.test(bare(x[x.length - 1]))) ? 1.15 : 1);
export const fit = (show: string | string[], o: { max: number; width: number; height: number; lines: number; weight?: number; tracking?: number; gap?: number }): Fit => {
  const wide = (l: string[][]) => Math.max(...l.map((x) => lineEm(x.map(bare), o.weight, o.tracking, o.gap)));
  const size = (l: string[][]) => Math.min(o.max, o.width / wide(l), o.height / (l.length * LINE));
  if (Array.isArray(show)) { const l = show.map((x) => x.trim().split(/\s+/)); return { lines: l, size: Math.floor(size(l)) }; }
  // colour marks may span several words: *two words* -> *two* *words*
  let on = false; const words = show.trim().split(/\s+/).map((w) => { const open = on || w.startsWith('*'); if ((w.match(/\*/g) ?? []).length % 2) on = !on; return open ? `*${bare(w)}*` : w; });
  let best: Fit = { lines: [words], size: size([words]) };
  for (let k = 2; k <= Math.min(o.lines, words.length); k++) {
    let top: { l: string[][]; w: number } | null = null;
    const cut = (from: number, left: number, done: string[][]) => { if (left === 1) { const l = [...done, words.slice(from)], w = wide(l) * torn(l); if (!top || w < top.w) top = { l, w }; return; } for (let i = from + 1; i <= words.length - left + 1; i++) cut(i, left - 1, [...done, words.slice(from, i)]); };
    cut(0, k, []); const l = (top as unknown as { l: string[][] }).l, s = size(l); if (s > best.size * 1.04) best = { lines: l, size: s };
  }
  return { ...best, size: Math.floor(best.size) };
};

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '');
/** Which spoken word each word on screen belongs to: equal words first (one on screen may be several spoken, as in
 *  "SourceLamp" and "Source Lamp", or "200,000" and "two hundred thousand"), the rest by their place between them; words that
 *  nobody says at the beginning come right before the first one that is said. -1: nothing like it is said. */
export const match = (shown: string[], spoken: string[], pin: Record<string, string> = {}): number[] => {
  const a = shown.map((w) => norm(bare(w))), read = shown.map((w) => (/\d/.test(w) ? norm(aloud(bare(w))) : '')), b = spoken.map(norm), n = a.length, m = b.length, D = Array.from({ length: n + 1 }, () => new Float64Array(m + 1)), from: ([number, number, number] | null)[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(null));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    if (D[i - 1][j] >= D[i][j - 1]) { D[i][j] = D[i - 1][j]; from[i][j] = [i - 1, j, -1]; } else { D[i][j] = D[i][j - 1]; from[i][j] = [i, j - 1, -1]; }
    for (let k = 1; k <= Math.min(9, j); k++) { const x = b.slice(j - k, j).join(''); if (x && (x === a[i - 1] || x === read[i - 1]) && D[i - 1][j - k] + x.length > D[i][j]) { D[i][j] = D[i - 1][j - k] + x.length; from[i][j] = [i - 1, j - k, j - k]; } }
  }
  const at = new Array<number>(n).fill(-1), end = new Array<number>(n).fill(-1); for (let i = n, j = m; i > 0 && j > 0; ) { const f = from[i][j]; if (!f) break; if (f[2] >= 0) { at[i - 1] = f[2]; end[i - 1] = j; } [i, j] = f; }
  if (at.every((x) => x < 0) && !Object.keys(pin).length) return at;
  for (let i = 0; i < n; i++) if (at[i] < 0) {
    let k = i; while (k < n && at[k] < 0) k++; const lo = i ? Math.max(end[i - 1], at[i - 1] + 1) : 0, hi = k < n ? at[k] : m, room = Math.max(0, hi - lo);
    for (let q = i; q < k; q++) { at[q] = room ? (i ? Math.min(hi - 1, lo + Math.floor(((q - i) * room) / (k - i))) : Math.max(0, hi - (k - q))) : Math.max(0, i ? at[i - 1] : hi); end[q] = at[q] + 1; } i = k - 1;
  }
  shown.forEach((w, i) => { const p = pin[bare(w)]; if (p) { const j = b.indexOf(norm(p)); if (j >= 0) at[i] = j; } });
  return at;
};
/** Words on screen with the second each one lands. `spoken`: [word, second]. Words nobody says follow from `else_`. */
export const time = (lines: string[][], spoken: [string, number][], else_: number, accent: string, pin?: Record<string, string>): { lines: Word[][]; synced: boolean } => {
  const flat = lines.flat(), at = match(flat, spoken.map((s) => s[0]), pin), synced = at.some((x) => x >= 0); let i = 0, t = else_, last = -1;
  return { synced, lines: lines.map((l) => l.map((w) => { const j = at[i++]; let s = synced ? spoken[j][1] : t; if (!synced) t += /[.!?]$/.test(bare(w)) ? 0.5 : 0.18; if (s < last + 0.05) s = last + 0.1; last = s; return { w: bare(w), at: +s.toFixed(4), ...(w.startsWith('*') ? { color: accent } : {}) }; })) };
};

const syllables = (w: string) => Math.max(1, (w.toLowerCase().replace(/[^a-z]/g, '').replace(/e$/, '').match(/[aeiouy]+/g) ?? ['a']).length);
/** Word times for a sentence nobody has recorded yet, at a calm narrator's pace. */
export const guess = (say: string) => { let t = 0; const words: [string, number][] = say.trim().split(/\s+/).map((w) => { const at = t; t += 0.12 + 0.15 * syllables(w) + (/[,;:]$/.test(w) ? 0.16 : 0); return [w, +at.toFixed(3)]; }); return { take: [0, +t.toFixed(3)] as [number, number], on: 0, words }; };

type Cmd = { command: string; args: number[] };
/** The outline of a word in em, "M x y L x y Q ...", y upwards, for letters that stand in the room. */
export const outline = (text: string, weight = face.strong, tracking = -0.03 + face.track): { d: string; w: number } => {
  const f = weighed(weight) as unknown as { unitsPerEm: number; layout: (s: string, features: Record<string, boolean>) => { glyphs: { path: { commands: Cmd[] } }[]; positions: { xAdvance: number; xOffset: number }[] } }, u = f.unitsPerEm, run = f.layout(text, APART), out: string[] = []; let x = 0;
  run.glyphs.forEach((g, i) => { for (const { command: c, args } of g.path.commands) { const k = { moveTo: 'M', lineTo: 'L', quadraticCurveTo: 'Q', bezierCurveTo: 'C' }[c]; if (k) out.push(k, ...args.map((v, j) => `${+((j % 2 ? v : v + x + run.positions[i].xOffset) / u).toFixed(4)}`)); } x += run.positions[i].xAdvance + tracking * u; });
  return { d: out.join(' '), w: x / u - tracking };
};
export const strong = () => face.strong;
=====FILE tools/lib/things.mjs 9d0b5d01d7856e08=====
// The real things a film is about: its symbol, the pages on which it was announced, and pictures of it. What was found stands
// in data/things.json, what was chosen in photos/, together with photos/credits.txt, which says whom to thank.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { headless } from './browser.mjs';
import { article, Busy, category, files, known, load, pictures, thanks, usable } from './commons.mjs';
import { facts, idea } from './idea.mjs';
import { json } from './key.mjs';
import { rows } from './rows.mjs';
import { photograph } from './webpage.mjs';

export const LIST = 'data/things.json', things = () => json(LIST), keep = (t) => { mkdirSync('data', { recursive: true }); writeFileSync(LIST, JSON.stringify(t, null, 1)); };
const text = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : ''), DULL = /^(about|after|again|also|because|been|before|being|between|could|does|each|every|everybody|film|first|from|have|here|into|just|like|make|made|many|more|most|much|nobody|only|other|over|people|same|some|such|than|that|their|them|then|there|these|they|thing|think|this|those|through|time|until|very|video|were|what|when|where|which|while|with|without|would|year|years|your)$/;
const core = (s) => [...new Set((s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((w) => (w.length > 3 && !DULL.test(w)) || /^\d{4}$/.test(w)))], share = (a, b) => { const v = new Set(core(b)); return core(a).filter((w) => v.has(w)).length; };
const bare = (s) => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), host = (u) => new URL(u).hostname.replace(/^www\./, ''), wiki = (u) => /^https?:\/\/en\.(m\.)?wikipedia\.org\/wiki\//.test(u);
export const own = (owner = '') => /^(the person|own|mine|me|us|our)\b/i.test(owner);

/** The pictures of one article that can stand in a film, the ones that fit this film best first. */
const fitting = async (a, about, told, first) => {
  const list = await pictures(a.title), all = await files([...(first ? [first] : []), ...list.map((x) => x.title)]), below = new Map(list.map((x) => [x.title.replace(/^File:/, ''), x.below]));
  return all.map((f, i) => ({ ...f, what: below.get(f.title) || f.what || '', of: a.title, n: i })).filter((f) => usable(f) || mark(f)).map((f) => { const s = `${f.title} ${f.what}`, hit = told.map((x) => [x.n, share(x.claim, s)]).filter(([, k]) => k > 1).sort((x, y) => y[1] - x[1]).slice(0, 2).map(([n]) => n); return { ...f, sign: mark(f), facts: hit, fits: share(s, about) + hit.length + (f.n < 2 ? 2 : 0) - f.n * 0.04 - (f.free < 2 ? 3 : 0) }; });
};
/** An old or a second symbol of the thing: shown on white, like a picture. */
const mark = (f) => f.free === 2 && /logo|wordmark|icon|badge|emblem/i.test(f.title) && /svg|png/.test(f.mime) && !/commons|wiki(data|quote|source|news|media)|symbol|flag|map|increase|decrease/i.test(f.title) && f.w / f.h < 8;

/** Looks for everything. `tell` says what is being looked at. */
export const gather = async (tell, more) => {
  const { v } = idea(text('idea.txt')), told = facts(text('facts.txt')), wish = text('wish.txt'), about = [wish, v.name, v.thought, v.surprise, ...told.map((f) => f.claim)].join(' '), was = more ? things() : null, notes = [], count = new Map(); for (const f of told) if (/^https?:/.test(f.source)) count.set(f.source.replace(/#.*$/, ''), [...(count.get(f.source.replace(/#.*$/, '')) ?? []), f.n]);
  const cited = [...count].sort((a, b) => b[1].length - a[1].length), out = { main: was?.main ?? null, symbols: was?.symbols ?? [], pages: was?.pages ?? [], pictures: [], mine: was?.mine ?? [], notes };
  const net = async (f, or) => { try { return await f(); } catch (e) { notes.push(e instanceof Busy ? 'Wikimedia was busy, so something may be missing: npm run things -- again' : e.message); return or; } };
  // which articles is the film about? Those the facts were taken from; without them the name is looked up
  let arts = []; if (more) arts = [await net(() => article(more), null)].filter(Boolean); else {
    for (const [u] of cited.filter(([u]) => wiki(u)).slice(0, 4)) { const a = await net(() => article(u), null); if (a && !arts.some((x) => x.title === a.title)) arts.push(a); }
    const theirs = own(v.owner) || /^(nobody|none|no one)/i.test(v.owner ?? '') ? '' : v.owner, fits = (a) => !!a && ` ${bare(a.title)} `.includes(` ${bare(v.name).split(' ')[0]} `);
    if (!arts.some(fits) && v.name && !own(v.owner)) { tell(`looking up "${v.name}"`); const a = await net(() => article(`${v.name}${theirs && !v.name.toLowerCase().includes(theirs.toLowerCase()) ? ` ${theirs}` : ''}`), null); if (fits(a) && share(a.title, about)) arts.push(a); }
    arts.sort((a, b) => fits(b) - fits(a)); }
  if (more && !arts.length) return { ...was, notes: [...notes, `Wikipedia has no article "${more}"`] };
  // the pages of the facts are photographed meanwhile: there it stands
  mkdirSync('data/found', { recursive: true }); let made = 0; const photos = async (list) => { if (!list.length) return; const shots = await photograph(list.map((x) => ({ url: x.url, file: `data/found/page-${++made}.jpg` })), (u) => tell(`the page ${host(u)}`)).catch((e) => { notes.push(`no page could be photographed: ${e.message.split('\n')[0]}`); return []; }); shots.forEach((s, i) => { if (s.wrong) notes.push(`${host(s.url)} cannot be photographed: ${s.wrong}`); else out.pages.push({ ...list[i], ...s }); }); };
  const pages = more ? null : photos(cited.filter(([u]) => !wiki(u)).slice(0, 4).map(([url, n]) => ({ url, facts: n })));
  // the symbol of the thing itself, or of the ones who make it, and the pictures
  const fits = (a) => ` ${bare(a.title)} `.includes(` ${bare(v.name ?? '').split(' ')[0]} `), compact = (f) => f.w / f.h <= 1.7;
  for (const [i, a] of arts.entries()) {
    tell(`Wikipedia: ${a.title}`); const k = await net(() => known(a.id), {}); let from = k, whose = a.title; if (!i && !more) out.main = { title: a.title, what: k.what, site: k.site, person: !!k.person }; else if (!more && !out.main.site && fits(a)) out.main.site = k.site;
    if (!more && !k.person && v.kind !== 'invite' && (!i || v.kind === 'compare' || (fits(a) && !out.symbols.some(compact)))) { let list = [...(k.signs ?? []), ...(k.logos ?? [])]; if (!list.length && k.maker && !out.symbols.length) { from = await net(() => known(k.maker), {}); list = [...(from.signs ?? []), ...(from.logos ?? [])]; whose = v.owner || 'the maker'; }
      const good = (await net(() => files(list), [])).filter((f) => f.free === 2 && f.common && (/svg/.test(f.mime) || f.w >= 400) && !out.symbols.some((x) => x.title === f.title)); out.symbols.push(...good.slice(0, 3).map((f) => ({ ...f, of: a.title, whose, other: i > 0 && v.kind === 'compare' }))); }
    const list = await net(() => fitting(a, about, told, k.image), []), used = new Set([...out.symbols, ...out.pictures, ...(was?.pictures ?? [])].map((x) => x.title)); out.pictures.push(...list.filter((f) => !used.has(f.title)).map((f) => ({ ...f, fits: f.fits - i })));
    if (k.category && (!i || fits(a) || v.kind === 'compare') && out.pictures.filter((f) => !f.sign && f.free === 2).length < 6) { const seen = new Set([...used, ...out.pictures.map((x) => x.title)]); for (const f of (await net(() => category(k.category), [])).filter((x) => usable(x) && !seen.has(x.title))) { const s = `${f.title} ${f.what}`; out.pictures.push({ ...f, of: a.title, sign: false, facts: told.filter((x) => share(x.claim, s) > 2).slice(0, 2).map((x) => x.n), fits: share(s, about) - 1 - i - (f.free < 2 ? 3 : 0) }); } }
  }
  // Wikidata names no symbol: then the one that stands in the article
  if (!more && v.kind !== 'invite') for (const [i, a] of arts.entries()) { if (out.main?.person || (i && v.kind !== 'compare') || out.symbols.some((x) => x.of === a.title)) continue; const k = out.pictures.findIndex((f) => f.sign && f.of === a.title && f.common && ` ${bare(f.title)} `.includes(` ${bare(a.title).split(' ')[0]} `)); if (k >= 0) { const [f] = out.pictures.splice(k, 1); out.symbols.push({ ...f, sign: false, whose: a.title, other: i > 0 }); } }
  const plenty = out.pictures.filter((f) => f.free === 2 && !f.sign).length > 3; out.pictures = [...out.pictures.filter((f) => !f.sign && !(plenty && f.free < 2)).sort((a, b) => b.fits - a.fits).slice(0, 9), ...out.pictures.filter((f) => f.sign).sort((a, b) => b.fits - a.fits).slice(0, 3)]; if (more) out.pictures = [...(was?.pictures ?? []), ...out.pictures.slice(0, 8)];
  await pages; const home = out.main?.site; if (!more && home && !cited.some(([u]) => u.replace(/\/$/, '') === home.replace(/\/$/, ''))) await photos([{ url: home, facts: [], home: true }]);
  // pictures of the person's own, beside the folder of the film
  if (!more) { const low = wish.toLowerCase(), here = readdirSync('..').filter((f) => /\.(jpe?g|png|webp|svg)$/i.test(f) && !f.startsWith('.')).map((f) => ({ f, at: statSync(join('..', f)).mtimeMs })).sort((a, b) => b.at - a.at), named = here.filter((x) => low.includes(x.f.toLowerCase())); out.mine = (named.length ? named : own(v.owner) ? here.slice(0, 8) : []).map((x) => ({ file: join('..', x.f), title: x.f, named: low.includes(x.f.toLowerCase()) })); }
  return out;
};
/** Everything that can be chosen, with one number each. */
export const offer = (t) => [...t.symbols.map((x) => ({ is: 'symbol', x })), ...t.mine.map((x) => ({ is: 'own', x })), ...t.pages.map((x) => ({ is: 'page', x })), ...t.pictures.map((x) => ({ is: x.sign ? 'old symbol' : 'picture', x }))].map((o, i) => ({ ...o, n: i + 1 }));
const wideAs = (x) => { const k = x.w / x.h; return k > 1.7 ? `${k.toFixed(1)} times as wide as high` : k < 0.75 ? 'upright' : 'about as wide as high'; }, clean = (s) => s.replace(/\.\w{3,4}$/, '').replace(/[_-]+/g, ' ').trim();
export const describe = ({ is, x, n }) => { const no = `${n}.`.padEnd(4), f = x.facts?.length ? `. It goes with fact ${x.facts.slice(0, 3).join(', ')}${x.facts.length > 3 ? ` and ${x.facts.length - 3} more` : ''}` : '';
  if (is === 'symbol') return `${no}THE SYMBOL of ${x.whose}: ${clean(x.title)}, ${wideAs(x)}, ${x.licence.toLowerCase()}`; if (is === 'own') return `${no}FROM THE PERSON: ${x.title}${x.named ? ' (it is named in the wish)' : ''}`;
  if (is === 'page') return `${no}THE PAGE ${host(x.url)}: "${x.head ?? x.title}"${f}${x.home ? '. The website as it looks today' : ''}`; return `${no}${is === 'old symbol' ? 'A SYMBOL' : 'A PICTURE'}: ${clean(x.title)}${x.what && bare(x.what) !== bare(clean(x.title)) ? `\n      ${x.what.slice(0, 150)}` : ''}\n      ${is === 'old symbol' ? '' : `${wideAs(x)}, `}${x.licence}${x.free < 2 ? ' (asks that it is shown whole and unchanged: in "photos" or "timeline")' : ''}${x.living ? '. A living person: only in a film about them, and never as if they recommended something' : ''}${f}`; };

/** All candidates on one sheet with their numbers, for everybody who can see. */
export const sheet = async (list) => {
  const small = new Map((await files(list.filter((o) => o.x.url && o.is !== 'page').map((o) => o.x.title), 500).catch(() => [])).map((f) => [f.title, f.small])), pics = await Promise.all(list.map(async (o) => { const b = o.is === 'page' ? readFileSync(o.x.file) : o.is === 'own' ? readFileSync(o.x.file) : small.get(o.x.title) ? await load(small.get(o.x.title)).catch(() => null) : null; return b ? `data:${type(b)};base64,${b.toString('base64')}` : ''; }));
  const b = await headless(), p = await b.newPage({ viewport: { width: 1600, height: 900 } }); await p.setContent(`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'"><body style="margin:0;padding:18px;background:#dcdad3;display:grid;grid-template-columns:repeat(4,1fr);align-content:start;gap:16px;font:600 26px sans-serif">${list.map((o, i) => `<div style="position:relative;height:250px;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden"><img src="${pics[i]}" style="max-width:94%;max-height:236px;object-fit:contain"><b style="position:absolute;left:0;top:0;background:#141413;color:#fff;padding:5px 13px">${o.n}</b></div>`).join('')}</body>`);
  await p.waitForTimeout(400); await p.locator('body').screenshot({ path: 'data/found/choice.jpg', type: 'jpeg', quality: 85 }); await b.close(); return 'data/found/choice.jpg';
};
const type = (b) => (b[0] === 0xff && b[1] === 0xd8 ? 'image/jpeg' : b[0] === 0x89 && b[1] === 0x50 ? 'image/png' : b.subarray(8, 12).toString() === 'WEBP' ? 'image/webp' : /^\s*(<\?xml|<!--|<!DOCTYPE|<svg)/i.test(b.subarray(0, 300).toString()) ? 'image/svg+xml' : null), END = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/svg+xml': 'svg' };
const slug = (s) => clean(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 34).replace(/-$/, '') || 'picture', free = (name, end) => { let f = `photos/${name}.${end}`; for (let i = 2; existsSync(f); i++) f = `photos/${name}-${i}.${end}`; return f; };
/** Whom to thank, one line for each file. */
export const credit = (file, line) => { const f = 'photos/credits.txt', all = text(f).split('\n').filter((l) => l.trim() && !l.startsWith(`${file}: `)); mkdirSync('photos', { recursive: true }); writeFileSync(f, `${[...all, `${file}: ${line}`].join('\n')}\n`); };
/** Fetches one candidate into photos/. */
export const fetched = async ({ is, x }) => {
  mkdirSync('photos', { recursive: true }); if (is === 'own') { const to = free(slug(x.title), extname(x.title).slice(1).toLowerCase()); copyFileSync(x.file, to); return { file: to, title: clean(x.title), own: true }; }
  if (is === 'page') { const to = free(`page-${slug(host(x.url).replace(/\.\w+$/, ''))}`, 'jpg'); copyFileSync(x.file, to); writeFileSync(to.replace(/\.jpg$/, '.json'), JSON.stringify({ url: x.url, head: x.head, words: x.words })); credit(to, `the page "${x.title}" of ${host(x.url)}, photographed on ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}, ${x.url}. It belongs to its owner and is shown as the source of what the film says`); return { file: to, title: x.head ?? x.title, host: host(x.url), url: x.url }; }
  const vector = /svg/.test(x.mime), b = await load(is === 'symbol' && vector ? x.url : x.small), t = b && type(b); if (!t) return null; const raw = free(is === 'symbol' ? (x.w / x.h > 1.7 ? 'logo' : 'symbol') : slug(x.title), END[t]); writeFileSync(raw, b); let file = raw;
  if (is === 'old symbol') { file = free(`${slug(x.title)}-card`, 'jpg'); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', resolve(raw), '-filter_complex', 'color=white:s=1500x1000[w];[0]scale=1040:600:force_original_aspect_ratio=decrease:flags=lanczos,format=rgba[a];[w][a]overlay=(W-w)/2:(H-h)/2:format=auto', '-frames:v', '1', '-q:v', '2', file], { stdio: 'ignore' }); }
  credit(file, thanks(x)); return { file, title: clean(x.title), what: x.what, year: x.year, aspect: x.w / x.h, ...(x.free < 2 ? { whole: true } : {}), ...(/^(cc[ -]by|attribution|ogl|kogl)/i.test(x.licence) ? { thanks: `${x.by.length > 40 ? `${x.by.slice(0, 38).replace(/[\s,;:(]+\S*$/, '')} …` : x.by} (${x.licence})` } : {}), ...(is === 'symbol' ? { whose: x.whose, other: x.other, trademark: x.trademark } : {}) };
};
/** How to choose, for whoever stands before the list. */
export const CHOOSE = ['The symbol comes by itself. Choose 2 to 5 more by their numbers: one page on which the most important thing was announced, and pictures of what your facts tell.', 'Read what stands below a picture: it has to show what the film will say. Of two that show the same take one. For a history take different years, for a person at least one portrait.', 'If something important is missing: npm run things -- of "the name of its Wikipedia article". If the film is better without real pictures: npm run things -- none "why"'];
/** What was fetched, file by file and in words: for whoever writes the film and cannot see it. */
export const shelf = () => {
  const { taken: k = { pages: [], pictures: [] }, more = [] } = things() ?? {}, cut = (x, n) => (x.split(' ').length > n ? `${x.split(' ').slice(0, n).join(' ')} ...` : x);
  return [k.symbol && `${k.symbol.file}: the symbol${k.symbol.whose ? ` of ${k.symbol.whose}` : ''}`, k.logo && k.logo.file !== k.symbol?.file && `${k.logo.file}: the logo. It comes on the last picture by itself`, ...k.pages.map((p) => `${p.file}: the page "${p.title}" of ${p.host}. On it stands:\n${rows(json(p.file.replace(/\.jpg$/, '.json'))?.words ?? []).filter((r) => r.text.split(' ').length > 2).sort((a, b) => b.s - a.s).slice(0, 10).map((r) => `     ${cut(r.text, 26)}`).join('\n')}`),
    ...[...k.pictures, ...more].map((p) => `${p.file}: ${p.sign ? 'the symbol of ' : ''}${p.title}${p.what && bare(p.what) !== bare(p.title) ? `. ${p.what}` : ''}${p.year && !`${p.title} ${p.what}`.includes(p.year) ? ` (${p.year})` : ''}`)].filter(Boolean).join('\n');
};
=====FILE tools/lib/voices.mjs 3479a5f781b3f0b1=====
// The narrators that come with the kit: "voice": { "style": "storyteller" }. The text is what the narrator is told about itself,
// `first` are the takes to begin with, `pitch` where the voice should lie, in Hz, `small` its voices on a computer that can only run the small narrator.
/** Who reads the film. A voice that somebody else has read is no voice for it, even when the words are the same. */
export const reader = (v) => [v?.style ?? 'documentary', v?.engine ?? '', v?.file ?? ''].join(' | ');
export const VOICES = {
  documentary: { about: 'a calm man, thoughtful and precise', first: [59, 11, 23, 97], pitch: [60, 170], small: ['bm_george', 'bm_lewis', 'bm_daniel', 'bm_fable', 'am_michael', 'am_fenrir'],
    text: 'Studio voice-over for a premium technology film. A man in his late thirties, mid-low resonant voice, British English. Thoughtful, understated, precise, quiet authority, measured pace, as in a science documentary. Never salesy.' },
  storyteller: { about: 'a warm woman, who tells a true story', first: [71, 31, 97, 23], pitch: [130, 215], small: ['bf_emma', 'bf_isabella', 'af_heart', 'af_bella'],
    text: 'Studio voice-over for a fine documentary film. A woman in her late forties, warm, low, clear voice, British English. Calm and wise, close to the microphone, as if telling a true story to one person, measured pace. Never salesy.' },
  friend: { about: 'a bright young woman with a smile', first: [83, 71, 23, 59], pitch: [180, 300], small: ['af_heart', 'af_bella', 'bf_emma', 'bf_isabella'],
    text: 'Studio voice-over for a charming short film. A woman around thirty, clear, natural, bright voice with a smile in it, American English. Relaxed and curious, like a friend who has something good to tell, easy pace. Never salesy, never childish.' },
  trailer: { about: 'a deep, powerful man, as in a cinema trailer', first: [71, 97, 31, 23], pitch: [60, 150], small: ['am_fenrir', 'am_michael', 'bm_george', 'bm_lewis'],
    text: 'Studio voice-over for a cinematic film trailer. A man in his late forties, deep, powerful, resonant voice, American English. Intense but controlled, every word has weight, slow and certain. Never shouting, never salesy.' },
};
=====FILE tools/lib/web.mjs 18dcbcc20c1a2bcc=====
// Pages of the web as plain text, and the passage in them that proves a fact.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

/** The one name with which this kit introduces itself everywhere. Whoever refuses it is left alone: no page is asked again under another name. */
export const AGENT = 'launch-film-kit/1.0', get = (url, more = {}) => fetch(url, { signal: AbortSignal.timeout(20000), redirect: 'follow', ...more, headers: { 'user-agent': AGENT, 'accept-language': 'en', ...more.headers } });
const ENTITY = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', middot: '·' };
export const plain = (html) => html.replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<sup\b[^>]*class="[^"]*reference[\s\S]*?<\/sup>/gi, '').replace(/<\/?(p|div|li|tr|h\d|br|section|article|table|ul|ol|header|footer|dt|dd|blockquote)\b[^>]*>/gi, '\n').replace(/<\/(td|th)>/gi, '  ').replace(/<[^>]+>/g, '')
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&(\w+);/g, (m, n) => ENTITY[n] ?? m).replace(/[ \t\u00a0\u202f]+/g, ' ').replace(/ ?\n[ \n]*/g, '\n').trim();
/** The text of a page: { text } or { wrong }. Every page is fetched once. */
export const read = async (url) => {
  const file = `data/pages/${createHash('sha256').update(url).digest('hex').slice(0, 16)}.txt`; if (existsSync(file)) return { text: readFileSync(file, 'utf8') };
  let r; try { r = await get(url); } catch (e) { return { wrong: e.name === 'TimeoutError' ? 'the page did not answer within 20 seconds' : `the page cannot be reached (${e.cause?.code ?? e.message})` }; }
  if (!r.ok) return { wrong: r.status === 404 || r.status === 410 ? 'this page does not exist' : `the page does not let programs read it (answer ${r.status})` }; const kind = r.headers.get('content-type') ?? ''; if (!/text|html|json|xml/.test(kind)) return { wrong: `this is no page with text (${kind || 'unknown kind'})` };
  const text = plain(await r.text()); if (text.length < 300) return { wrong: 'the page has no text without a browser' }; mkdirSync('data/pages', { recursive: true }); writeFileSync(file, text); return { text };
};

const SCALE = { k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, b: 1e9, bn: 1e9, billion: 1e9, trillion: 1e12 }, SMALL = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], MONTH = 'january february march april may june july august september october november december'.split(' ');
/** All numbers of a text with their places: "200K", "200,000" and "200 thousand" are the same one. */
export const numbers = (s) => { const out = [...s.matchAll(/(\d[\d,]*(?:\.\d+)?)(?:[ -]?(thousand|million|billion|trillion|bn|mn|[kmb])\b)?/gi)].flatMap((m) => { const v = +m[1].replace(/,/g, ''), at = m.index, k = SCALE[m[2]?.toLowerCase()]; return k ? [{ v: Math.round(v * k), at }, { v, at }] : [{ v, at }]; }); for (const m of s.matchAll(/\b[a-z]+\b/gi)) { const i = SMALL.indexOf(m[0].toLowerCase()); if (i >= 0) out.push({ v: i, at: m.index }); } return out; };
const UNITS = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' '), BIG = { hundred: 100, thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12 };
/** Numbers that are spoken: "two hundred thousand", "twenty twenty-three", "one point five million", "a hundred". */
export const spoken = (s) => {
  const t = [...s.matchAll(/[a-z]+|[,.;:!?]/gi)].map((m) => ({ w: m[0].toLowerCase(), at: m.index, end: m.index + m[0].length })), unit = (i) => UNITS.indexOf(t[i]?.w), ten = (i) => TENS.indexOf(t[i]?.w), big = (i) => BIG[t[i]?.w], out = [];
  const two = (i) => (ten(i) >= 0 ? (unit(i + 1) > 0 && unit(i + 1) < 10 ? [20 + ten(i) * 10 + unit(i + 1), i + 2] : [20 + ten(i) * 10, i + 1]) : unit(i) >= 0 ? [unit(i), i + 1] : null); // one group below a hundred, and where it ends
  for (let i = 0; i < t.length; ) {
    let g = two(i), j = i, sum = 0, now = 0; if (!g && !(/^an?$/.test(t[i].w) && big(i + 1))) { i++; continue; } if (!g) g = [1, i + 1];
    if (g[0] >= 10 && g[0] < 100) { const oh = t[g[1]]?.w === 'oh' && unit(g[1] + 1) > 0 ? [unit(g[1] + 1), g[1] + 2] : null, h = oh ?? two(g[1]); if (h && (oh || h[0] >= 10)) { out.push({ v: g[0] * 100 + h[0], year: true, text: s.slice(t[i].at, t[h[1] - 1].end) }); i = h[1]; continue; } } // twenty | twenty-three, nineteen | oh | three
    [now, j] = g; for (;;) {
      if (t[j]?.w === 'point' && unit(j + 1) >= 0) { let k = j + 1, f = ''; while (unit(k) >= 0 && unit(k) < 10) f += unit(k++); now += +`0.${f}`; j = k; } const b = big(j); if (b) { if (b === 100) now *= 100; else { sum += now * b; now = 0; } j++; } const k = t[j]?.w === 'and' ? j + 1 : j, more = (b || k === j) && t[j - 1] && big(j - 1) ? two(k) : null; if (more) { now += more[0]; j = more[1]; } else if (!big(j)) break; }
    const v = Math.round((sum + now) * 1000) / 1000; out.push({ v, year: v > 1499 && v < 2101 && Number.isInteger(v), text: s.slice(t[i].at, t[j - 1].end) }); i = j;
  } return out;
};
/** Looks for a claim on a page: { missing: [...] } or { proof: 'the passage' }. */
export const prove = (claim, text) => {
  const want = [...new Map(numbers(claim.replace(/\b[A-Za-z]*-?\d+[a-z]*\b(?=[^\s]*[A-Z])/g, (m) => m)).filter((n) => /\d/.test(claim[n.at])).map((n) => [n.v, claim.slice(n.at).match(/^[\d,.]*\d/)?.[0] ?? `${n.v}`])).entries()], there = numbers(text), low = text.toLowerCase();
  const months = MONTH.filter((m) => new RegExp(`\\b${m}\\b`, 'i').test(claim) && (m !== 'may' || /\bMay\b/.test(claim))), missing = [...want.filter(([v], i) => !there.some((x) => x.v === v) && !want.some(([u, s], j) => j !== i && s === want[i][1] && there.some((x) => x.v === u))).map(([, s]) => s), ...months.filter((m) => !low.includes(m) && !low.includes(m.slice(0, 3))).map((m) => m[0].toUpperCase() + m.slice(1))]; if (missing.length) return { missing: [...new Set(missing)] };
  const words = [...new Set(claim.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}.'-]*/gu) ?? [])].filter((w) => w.length > 3 || /\d/.test(w)), spots = want.length ? there.filter((x) => want.some(([v]) => v === x.v)).map((x) => x.at) : words.flatMap((w) => { const i = low.indexOf(w); return i < 0 ? [] : [i]; }); let best = { n: 0, at: -1 };
  for (const at of spots.slice(0, 4000)) { const part = low.slice(Math.max(0, at - 160), at + 200), n = words.filter((w) => part.includes(w)).length; if (n > best.n) best = { n, at }; } if (best.at < 0 || best.n < Math.min(2, words.length)) return { missing: ['the words of this fact'] };
  return { proof: text.slice(Math.max(0, best.at - 130), best.at + 170).replace(/\s+/g, ' ').trim() };
};
=====FILE tools/lib/webpage.mjs 22bb593371b60202=====
// A photograph of a public web page, as a visitor sees it: the page on which something was announced is a real thing, too.
import { headless } from './browser.mjs';
import { AGENT } from './web.mjs';

const WALL = /just a moment|verify (that )?you are|are you a (human|robot)|access denied|attention required|enable javascript|unusual traffic|captcha|page not found|\b404\b|sign in to continue/i;
/** What lies over a page: questions about cookies, newsletters, chat bubbles. It is taken away, nothing is agreed to. */
const clear = () => {
  const talk = /cookie|consent|privacy|gdpr|newsletter|subscribe|sign up|notification|adblock|your region|choose your country|donat|dismiss/i;
  const all = (root) => [...root.querySelectorAll('*')].flatMap((e) => (e.shadowRoot ? [e, ...all(e.shadowRoot)] : [e])); // many banners hide in a shadow root
  for (const e of all(document.body)) {
    const s = getComputedStyle(e);
    if (!['fixed', 'sticky'].includes(s.position) && !(e.tagName === 'DIALOG' && e.open)) continue;
    const r = e.getBoundingClientRect(), words = (e.innerText ?? '').slice(0, 1500), bar = r.top <= 4 && r.height < 130;
    if (!bar && (talk.test(words) || r.height * r.width > innerWidth * innerHeight * 0.5 || r.bottom > innerHeight - 30)) e.remove();
  }
  for (const e of document.querySelectorAll('iframe[id*="consent"],iframe[title*="onsent"],[id*="onetrust"],[id*="cookie"],[class*="cookie-banner"],[class*="CookieBanner"],[aria-label*="ookie"],[id*="CybotCookiebot"]')) e.remove();
  for (const e of [document.documentElement, document.body]) { e.style.setProperty('overflow', 'visible', 'important'); e.style.setProperty('filter', 'none'); }
};
/** The headline comes into the upper part of the picture. */
const up = () => { const h = [...document.querySelectorAll('h1')].find((e) => e.checkVisibility({ checkOpacity: true }) && e.innerText.trim().length > 3), y = h?.getBoundingClientRect().top ?? 0; if (y > innerHeight * 0.42) scrollTo({ top: y - innerHeight * 0.2, behavior: 'instant' }); };
/** Every word one can read in the picture and where it stands, as shares of width and height, and the headline. */
const words = () => {
  const out = [], W = innerWidth, H = innerHeight, walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), range = document.createRange(); let head = null, most = 0;
  for (let n = walk.nextNode(); n && out.length < 500; n = walk.nextNode()) {
    const e = n.parentElement; if (!e || !n.data.trim() || !e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue; const size = parseFloat(getComputedStyle(e).fontSize);
    for (const m of n.data.matchAll(/\S+/g)) { range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length); const r = range.getBoundingClientRect(); if (r.width < 2 || r.top < 0 || r.bottom > H || r.left < 0 || r.right > W) continue;
      const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!top || !(top === e || e.contains(top) || top.contains(e))) continue; out.push({ w: m[0], x: +(r.left / W).toFixed(4), y: +(r.top / H).toFixed(4), b: +(r.width / W).toFixed(4), h: +(r.height / H).toFixed(4), s: Math.round(size) }); }
    const h = e.closest('h1,h2,[role=heading]'), text = h?.innerText.replace(/\s+/g, ' ').trim(); if (text && text.length > 3 && text.length < 160 && size * (h.tagName === 'H1' ? 1.5 : 1) > most && h.getBoundingClientRect().top < H * 0.8 && h.getBoundingClientRect().bottom > 0) { most = size * (h.tagName === 'H1' ? 1.5 : 1); head = text; }
  }
  return { words: out, head };
};
/** Takes pictures of several pages, one after the other: [{ url, file }] -> [{ url, file, title, head, words } or { url, wrong }] */
export const photograph = async (list, tell = () => {}) => {
  if (!list.length) return [];
  const b = await headless(), out = [];
  try {
    const c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2.5, locale: 'en-US', colorScheme: 'light', userAgent: `Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/${b.version()} Safari/537.36 ${AGENT}` });
    const one = async ({ url, file }) => {
      tell(url);
      const p = await c.newPage();
      try {
        const r = await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
        await p.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {});
        await p.evaluate(clear); await p.evaluate(up); await p.waitForTimeout(600); await p.evaluate(clear);
        const title = (await p.title()).trim(), seen = await p.evaluate(words), text = seen.words.map((x) => x.w).join(' ');
        const wrong = !r || r.status() >= 400 ? `it answers ${r?.status() ?? 'nothing'}` : WALL.test(`${title} ${text.slice(0, 260)}`) || seen.words.length < 6 ? 'it does not show itself to programs' : null;
        if (wrong) return { url, wrong };
        await p.screenshot({ path: file, type: 'jpeg', quality: 92, animations: 'disabled' }); return { url, file, title, ...seen };
      } catch (e) {
        return { url, wrong: /timeout/i.test(e.message) ? 'it did not open in time' : 'it cannot be opened' };
      } finally {
        await p.close().catch(() => {});
      }
    };
    for (let i = 0; i < list.length; i += 3) out.push(...(await Promise.all(list.slice(i, i + 3).map(one)))); // three at a time
  } finally {
    await b.close().catch(() => {});
  }
  return out;
};
=====FILE tools/lib/where.mjs 38b58338e8d3ed45=====
// Finds a program the shell does not find, and the folder a command belongs to, so that a tool can propose the right line.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';

const out = (cmd, args, cwd) => (spawnSync(cmd, args, { cwd, encoding: 'utf8', timeout: 10000, stdio: ['ignore', 'pipe', 'ignore'] }).stdout ?? '').split('\n').map((x) => x.trim()).filter(Boolean);
/** The folder a program is in: the person's own shell may know it, or it is somewhere below the folder. */
export const whereIs = (program, folder) => {
  if (!/^[\w.+-]+$/.test(program)) return null; const file = out(process.env.SHELL ?? 'bash', ['-lc', `command -v ${program}`]).find((x) => x.startsWith('/')) ?? out('find', [resolve(folder), resolve('.'), '-maxdepth', '6', '-name', program, '(', '-type', 'f', '-o', '-type', 'l', ')', '-perm', '-u+x'])[0]; return file ? dirname(file) : null;
};
/** A path as one writes it from a folder: short when it lies below it, complete when not. */
export const from = (folder, path) => { const r = relative(resolve(folder), resolve(path)); return r.startsWith('..') ? resolve(path) : r || '.'; };
/** The same command, in the folder in which its files really are, with a program that is really there. Null when nothing better is known. */
export const repaired = (command, folder, others = []) => {
  const words = command.split(/\s+/), k = words.findIndex((w) => !/^\w+=/.test(w)); if (k < 0) return null; const program = words[k], files = words.slice(k + 1).filter((w) => /^[\w@+-][\w./@+-]*\.[a-z]\w{0,7}$/i.test(w) && !/^\w+:/.test(w));
  const found = files[0] ? out('find', ['.', '-maxdepth', '5', '-name', 'node_modules', '-prune', '-o', '-name', basename(files[0]), '-print']).filter((f) => f.endsWith(`/${files[0]}`)).map((f) => f.slice(0, -files[0].length - 1) || '.') : [], all = (d) => files.every((f) => existsSync(join(d, f)));
  const home = [folder, ...others, ...found].filter(Boolean).find((d) => existsSync(d) && all(d)); if (!home) return null; const there = program.includes('/') ? existsSync(resolve(home, program)) : out('sh', ['-c', `command -v ${program}`], home).length > 0, dir = there ? null : whereIs(basename(program), home); if (!there && !dir) return null;
  if (dir) words[k] = from(home, join(dir, basename(program))); const start = words.join(' '); return start === command && resolve(home) === resolve(folder) ? null : { folder: from('.', home), start };
};
=====FILE tools/lib/wish.mjs 268b1a0e6000de48=====
// From a wish to the first film.json: the idea in eight answers, the facts with their pages, the direction. Used by npm run next.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { EIGHT, idea, LEAST, proven } from './idea.mjs';
import { before, KINDS, sounds } from './kinds.mjs';
import { json } from './key.mjs';
import { page } from './say.mjs';
import { CHOOSE, describe, offer, shelf, things } from './things.mjs';

const FREE = ['story', 'idea']; // kinds that need no facts
const file = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : ''), again = 'Run npm run next again.';
export const wish = file('wish.txt').trim(), what = wish ? idea(file('idea.txt')).v : {};
/** Before there is a film.json. Comes back only for the person's own product, which has nine questions of its own. */
export const imagine = async (to, show, done) => {
  const text = file('idea.txt'), { v, wrong } = idea(text), step = 'the idea in eight answers', like = sounds(wish);
  if (!text) { show(page('references/idea.md', '', '## Read it like a stranger')); to(step, 'write the file idea.txt', 'Read the wish above twice. What does the person really want people to feel, know or do after this film? Say it to yourself in other words.',
    'Look the subject up before you decide: npm run find -- "words" finds pages, npm run read -- "address" shows one, npm run read -- "address" "word" only the passages with this word. The best surprise is found there, not invented, and it has to be true. (Skip this when you make a story up, or when it is about something only the person knows.)',
    `Write idea.txt: eight lines, each beginning with its number.\n${EIGHT.map(([name, ask], i) => `         ${i + 1}. ${name}: ${ask}`).join('\n')}\n         These are the kinds:\n${Object.entries(KINDS).map(([k, s]) => `           ${k}: ${s}`).join('\n')}\n         The wish sounds like "${like}". Take another kind if that is wrong.\n         For "product" write only the first line: 1. Kind: product. Nine other questions follow then.`, 'Ask the person only if the wish can mean two quite different films, or if something is missing that only they can know and the film needs: the name of their shop, the day, the time, the place. Then stop here, ask for all of it in one short message, and write their answer into wish.txt, below the wish. Never make such a thing up. Everything else you decide yourself, boldly.', again); }
  if (v.kind === 'product') { done.push('the idea: a film about the person\'s own product'); return; }
  if (wrong.length) { console.log(`idea.txt is not finished:\n${wrong.map((w) => `  - ${w}`).join('\n')}\n`); to(step, 'correct idea.txt', 'Change the lines named above. Every answer stands on one line of its own and begins with its number: 1. ... 2. ... 3. ...', again); }
  done.push(`the idea: ${v.kind}, "${v.thought}"`);
  const known = file('facts.txt'), least = LEAST[v.kind], facts = 'the facts';
  if (least && !known) to(facts, 'write the file facts.txt', 'Find out what is true. Never write a number, a date or a name from memory: it is often wrong, and the film would spread it. If you find a better surprise on the way, change answers 3 and 4 in idea.txt.',
    'npm run find -- "words" finds pages. npm run read -- "address" "word" shows every passage of a page with this word; without a word it shows the page. If you have a web search of your own, use it as well: the official page is the best source.',
    `Write facts.txt, one fact a line: its number, one short sentence with the date or the number in it, then | and the address of the page where it stands. ${least > 1 ? `At least ${least} facts; 8 to 12 are better, because then you can choose. Look above all for two or three numbers that can be compared (then and now, this and that), and for one that surprises.` : ''} This is the form, for another film:\n         1. The first safety bicycle was sold in 1885 | https://en.wikipedia.org/wiki/Safety_bicycle\n         2. It weighed 17 kilograms | https://en.wikipedia.org/wiki/Safety_bicycle`,
    'What only the person can know (their own date, place, price) has this source: | told by the person. It must stand in wish.txt. If they told you in the chat, add their words to wish.txt.', again);
  if (known) { const r = await proven(known, v.kind, wish); if (r.wrong.length) { console.log(`${r.wrong.length} thing${r.wrong.length > 1 ? 's' : ''} to fix in facts.txt:\n\n${r.wrong.map((w, i) => `${i + 1}. ${w}`).join('\n')}\n`); to(facts, 'correct facts.txt', 'Do what stands above. The other facts are proven and stay as they are.', again); }
    done.push(`${r.all.length} facts, each of them found on its page`); show(`# Your facts, and the passages that prove them. Compare them once: where a passage says something else, correct facts.txt\n\n${r.shown.join('\n')}`); }
  if (FREE.includes(v.kind)) { // ---- a story or a poem has no symbol and no page, but it wants to be seen as well
    const t = things() ?? {}, has = [...(t.more ?? []), ...(t.taken?.pictures ?? [])], seen = 'the pictures'; if (has.length < 2 && !t.none) to(seen, 'npm run photo -- "red fox snow"   (with your own words)', `Real photographs and paintings make this film rich; without them it is only paper and words. ${has.length ? `There is one already: ${has[0].file}. ` : ''}Choose 3 to 5, all of one kind and one mood, so that they look like one film: the one it is about, the place where it begins, the place where it ends.`,
      'The command lists free pictures of what you name, one or two plain words for something one can see, and puts them onto one sheet: look at it before you choose. For an old tale paintings are best: npm run photo -- "Icarus painting". The same command with a number at its end fetches one: npm run photo -- "red fox snow" 2', 'A picture of a real person never plays a person of a made-up story: take animals, places, things, hands, figures seen from behind, or paintings.', 'If the story is the person\'s own, their own pictures are better than all others: npm run things shows the ones that lie beside the folder of the film.', 'Is the film better without pictures? npm run things -- none "why"', again);
    done.push(t.none ? `no pictures: ${t.none}` : `${has.length} pictures`); } else { // ---- what it really looks like: nobody believes a film about a real thing that never shows it
    const t = things(), real = 'the real things'; if (!t?.symbols) to(real, 'npm run things', 'This film is about something real, so people want to see it: its symbol, the page on which it was announced, pictures of it. The command looks for all of that where it may be used, and lists it with numbers.', 'Then choose from its list, with the command that stands at its end.', again);
    if (!t.taken) { console.log(`${offer(t).map(describe).join('\n')}\n`); to(real, 'npm run things -- take 3 5 6   (with your numbers from the list above)', ...CHOOSE, again); }
    done.push(t.none ? `no real pictures: ${t.none}` : `the real things: ${[t.taken.symbol && 'the symbol', t.taken.pages.length && `${t.taken.pages.length} page${t.taken.pages.length > 1 ? 's' : ''}`, t.taken.pictures.length && `${t.taken.pictures.length} picture${t.taken.pictures.length > 1 ? 's' : ''}`].filter(Boolean).join(', ')}`); }
  console.log(`${spawnSync(process.execPath, ['tools/draft.mjs'], { encoding: 'utf8' }).stdout.split('\nOK ')[0].trim()}\n`);
  to('the direction', 'npm run draft -- A   (or B, or C, or your own)', `Choose the direction above whose first picture fits the surprise best: "${v.surprise}". Do not simply take the first one, and if you see a better film in your mind than all three, make your own.${before().length ? ' Two films in a row should not look alike: compare it with the last films above.' : ''}`, 'Run the command with your letter. It writes film.json: the form is right, and in every place that is still empty it says what belongs there.', again);
};
/** The draft is there, but nobody has written it yet. */
export const fill = (to, show) => { const text = file('film.json'), n = (text.match(/\bTODO\b/g) ?? []).length; if (n < 10) return;
  show(page('references/scenes.md'), `# idea.txt\n\n${file('idea.txt').trim()}`, ...(file('facts.txt') ? [`# facts.txt: the only numbers, dates and names that may stand in the film\n\n${file('facts.txt').trim()}`] : []), ...(shelf() ? [`# The real things in photos/. ${FREE.includes(what.kind) ? 'In the draft they stand anywhere: put each one where your text needs it' : 'In the draft they stand in their places already'}\n\n${shelf()}\n\nSay only what one really sees on a picture. The marker of \"page\" runs only over words that stand on this page: copy them from above.`] : []), `# film.json: the draft\n\n${text.trim()}`);
  to('the film in words', 'write film.json again, as a whole', `Keep its form and put your own words in all ${n} places where TODO stands. What stands after TODO says what belongs there; it must not stay.`, 'Write the "say" texts first, one after the other, as one story that is told to one person: each sentence follows from the one before. Then take the words for "show" out of them.',
    '"say" is what is spoken: one sentence of 5 to 12 words, numbers as words. "show" is what stands on the screen: 2 to 5 of the same words, one or two of them between * for the colour.', 'You may leave a scene out, or put another one from the list above in its place, when it tells your thought better. 5 to 7 scenes, no picture twice, the first one a picture and not a list.', ...(before().length ? [`The last film here had ${before()[0].scenes.join(', ')}. Where another scene tells your thought just as well, take that one.`] : []), `${again} It checks every rule and names each mistake together with its repair, so do not read the programs in tools/ and src/ for this: everything that counts stands above.`); };
/** Facts that came into film.json later are looked up as well. */
export const checked = async (film) => (await proven((film.facts ?? []).map((f, i) => `${i + 1}. ${f.claim} | ${f.source}`).join('\n'), 'idea', wish)).wrong;
/** The film is right in its form; now somebody has to read it like a viewer. */
export const review = (to, show, notes = []) => { if (json('data/reviewed.json')?.good) return; const s = spawnSync(process.execPath, ['tools/script.mjs'], { encoding: 'utf8' }).stdout.split('\nOK ')[0].trim();
  show(page('references/idea.md', '## Read it like a stranger')); console.log(`${s}\n`); if (notes.length) console.log(`The program noticed ${notes.length > 1 ? 'these weak places' : 'this weak place'}. It is no mistake, but the film gets better when you change it:\n${notes.map((x) => `- ${x}`).join('\n')}\n`); to('read the text once as a viewer', 'answer the eight questions above for this text, then change what is weak', 'Change single places with the command: npm run set -- room.2.say "New sentence"   ("show" the same way: room.2.show)', 'When every answer is yes: npm run script -- good', again); };
=====FILE tools/lib/words.ts 13ca147f7fc62026=====
// Proposals in plain English for the messages: a shorter text for the screen, numbers as they are spoken, a title in lines.
const split = (s: string) => s.replace(/\*/g, '').trim().split(/\s+/).filter(Boolean);
const BREAK = /^(that|which|and|so|because|when|who|with|for|in|from|while|until|where|if|but|or|as|without|into|of|on|at|by)$/i, HANGS = /^(an?|the|to|of|in|on|at|by|for|with|from|into|onto|over|under|about|and|or|but|so|than|then|as|if|that|which|who|how|what|where|when|why|is|are|was|were|be|been|has|have|had|do|does|can|could|will|would|should|may|might|must|its?|your|our|their|his|her|my|this|these|those|no|not|very|more|most|many|much|every|each|all|see|get|make|let|want|wants|need|needs|like|help|helps|able|going|you|try|there|nobody|somebody|anybody|else)$/i;
/** The beginning of a sentence up to a natural break, at most so many words and letters. It never ends in the middle of a thought ("to see how"). */
export const short = (s: string, most = 7, letters = 60): string => {
  const w = split(s), long = (n: number) => w.slice(0, n).join(' ').replace(/[,;:.!?…]+$/, '').length, hangs = (n: number) => n < w.length && HANGS.test(w[n - 1]); let cut = 0;
  for (let i = 2; i <= Math.min(w.length, most) && long(i) <= letters; i++) if (i === w.length || /[,;:.!?]$/.test(w[i - 1]) || (i > 2 && !hangs(i) && (BREAK.test(w[i]) || (!cut && /^to$/i.test(w[i]))))) cut = i;
  for (let i = Math.min(most, w.length); !cut && i > 1; i--) if (long(i) <= letters && !hangs(i)) cut = i;
  for (let i = Math.min(most, w.length); !cut && i > 0; i--) if (long(i) <= letters) cut = i;
  return `${w.slice(0, Math.max(1, cut)).join(' ').replace(/[,;:.!?…]+$/, '')}${/\?\s*$/.test(s) && cut === w.length ? '?' : '.'}`;
};
const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TENS = '  twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const small = (n: number): string => (n < 20 ? ONES[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : '') : `${ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` and ${small(n % 100)}` : ''}`);
const whole = (n: number): string => { for (const [k, name] of [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']] as const) if (n >= k) { const rest = n % k; return `${whole(Math.floor(n / k))} ${name}${rest ? `${rest < 100 ? ' and' : ''} ${whole(rest)}` : ''}`; } return small(n); };
const WHEN = /^(in|since|from|until|till|by|to|of|before|after|years?|and|or|between|around|during|late|early|spring|summer|autumn|fall|winter|january|february|march|april|may|june|july|august|september|october|november|december)$/i, GOES_ON = /^(and|or|to|until|till|but|by|on|at|in|with|when|was|is|were|has|had|the|an?|it|we|they|he|she|you|i|there|this|that|its?|our|your|their|my|his|her|one|nobody|everybody|everything|nothing|something|alone)$/i;
/** Four digits are a year only where a year stands: "in 2020", "since 1998,", "the 2020 paper"; but "1520 rows" is a number. */
const isYear = (n: number, before: string, after: string) => { const p = /(\p{L}+)\W*$/u.exec(before)?.[1], q = /^\s+(\p{L}+)/u.exec(after)?.[1]; return n > 1499 && n < 2100 && n !== 2000 && (((!p || !q || WHEN.test(p)) && (!q || GOES_ON.test(q))) || (!!p && !!q && /^(the|an?|this|that|its|our|your|their)$/i.test(p) && !/s$|^(people|data)$/i.test(q))); };
/** Digits as one speaks them: 1,240 is a number, 2020 is a year, 1.5 has a point. */
export const aloud = (s: string): string => s.replace(/(\d[\d,]*)(\.\d+)?(\s?%)?/g, (all, a: string, b: string | undefined, c: string | undefined, at: number) => { const n = +a.replace(/,/g, ''), end = /,$/.test(a) ? ',' : ''; if (!Number.isFinite(n) || n >= 1e12) return all;
  const year = !b && !c && /^\d{4},?$/.test(a) && isYear(n, s.slice(0, at), end + s.slice(at + all.length)), said = year ? `${small(Math.floor(n / 100))} ${n % 100 ? (n % 100 < 10 ? `oh ${ONES[n % 100]}` : small(n % 100)) : 'hundred'}` : whole(n) + (b ? ` point ${[...b.slice(1)].map((d) => ONES[+d]).join(' ')}` : ''); return `${said}${c ? ' percent' : ''}${end}`; }).replace(/^\p{Ll}/u, (x) => x.toUpperCase());
/** A title broken into lines of at most 24 letters. */
export const lines = (title: string[]): string[] => { const out: string[] = []; for (const w of split(title.join(' '))) { const l = out[out.length - 1]; if (l !== undefined && (l + ' ' + w).length <= 24) out[out.length - 1] = `${l} ${w}`; else out.push(w); } return out.slice(0, 4); };
=====FILE tools/logo.mjs cffe1d1f31168f16=====
// Prepares the logo named in film.json, and every symbol that stands in the film as a thing. A mark made of a few strokes is
// drawn on the last picture like a pen would; any other one is cut free from its background and spreads like ink. Writes
// data/logo.json, data/marks.json and the pictures in public/. Runs by itself with `npm run plan`.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';
import { headless } from './lib/browser.mjs';
import { json } from './lib/key.mjs';
import { say } from './lib/say.mjs';

const MIME = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' }, film = json('film.json') ?? {}, { logo, accent = '' } = film, dark = film.look?.floor === 'night';
const file = (f, what) => { const mime = MIME[extname(f).toLowerCase()]; if (!existsSync(f)) say.stop(`${what} ${f} does not exist`, 'write its path as seen from this folder, or leave it out'); if (!mime) say.stop(`${what} is a ${extname(f) || 'strange'} file`, 'use an SVG or a PNG with a transparent background'); return { bytes: readFileSync(f), mime }; };
const print = (bytes, ...more) => createHash('sha256').update(bytes).update(JSON.stringify(['2', dark, ...more])).digest('hex').slice(0, 16);
let tab = null; const page = async () => { if (!tab) { const b = await headless(), p = await b.newPage(); await p.route('**/*', (r) => r.abort()); tab = { b, p }; } return tab.p; }; // a foreign file may load nothing

/** An SVG without a size is given one, or the browser would guess. */
const sized = (s) => { const m = s.match(/<svg[^>]*>/); if (!m) return s; const t = m[0], v = t.match(/viewBox\s*=\s*["']\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)/); if (!v || /\swidth\s*=\s*["']\d/.test(t)) return s; return s.replace(t, t.replace(/\s(width|height)\s*=\s*["'][^"']*["']/g, '').replace('<svg', `<svg width="${v[1]}" height="${v[2]}"`)); };
const url = ({ bytes, mime }) => `data:${mime};base64,${(mime === MIME['.svg'] ? Buffer.from(sized(bytes.toString('utf8'))) : bytes).toString('base64')}`;

/** Only strokes, and at most one full dot? Then it can be drawn like with a pen. */
const strokes = async ({ bytes, mime }) => mime !== MIME['.svg'] ? null : (await page()).evaluate((source) => {
  const doc = new DOMParser().parseFromString(source, 'image/svg+xml'), root = doc.documentElement; if (root.nodeName !== 'svg' || root.querySelector('script,foreignObject,style,[transform],image,text,mask,clipPath,use,linearGradient,radialGradient')) return null;
  for (const e of [root, ...root.querySelectorAll('*')]) for (const a of [...e.attributes]) if (/^on|href$/i.test(a.name)) e.removeAttribute(a.name); document.body.replaceChildren(document.importNode(root, true)); const s = document.querySelector('svg');
  const v = s.viewBox.baseVal, box = v && v.width ? v : { x: 0, y: 0, width: s.width.baseVal.value, height: s.height.baseVal.value }, k = 32 / Math.max(box.width, box.height), dx = (32 - box.width * k) / 2 - box.x * k, dy = (32 - box.height * k) / 2 - box.y * k;
  const X = (x) => +(x * k + dx).toFixed(3), Y = (y) => +(y * k + dy).toFixed(3), hex = (c) => { const m = c.match(/[\d.]+/g); return m ? '#' + m.slice(0, 3).map((x) => Math.round(+x).toString(16).padStart(2, '0')).join('') : null; }, out = { strokes: [], dot: null };
  for (const e of s.querySelectorAll('path,line,polyline,polygon,circle,ellipse,rect')) { const c = getComputedStyle(e), filled = c.fill !== 'none' && !c.fill.includes('rgba(0, 0, 0, 0)'), lined = c.stroke !== 'none' && parseFloat(c.strokeWidth) > 0;
    if (e.tagName === 'circle' && filled && !lined) { if (out.dot) return null; out.dot = [X(e.cx.baseVal.value), Y(e.cy.baseVal.value), +(e.r.baseVal.value * k).toFixed(3)]; out.dotColor = hex(c.fill); continue; } if (filled || !lined || !e.getTotalLength) return null;
    const L = e.getTotalLength(), n = 48; if (e.tagName === 'path' && (e.getAttribute('d').match(/m/gi) ?? []).length > 1) return null; let d = ''; for (let i = 0; i <= n; i++) { const p = e.getPointAtLength((L * i) / n); d += `${i ? 'L' : 'M'}${X(p.x)} ${Y(p.y)}`; } if (e.tagName === 'path' && k === 1 && !dx && !dy) d = e.getAttribute('d'); out.strokes.push({ d, color: hex(c.stroke), width: +(parseFloat(c.strokeWidth) * k).toFixed(3), length: L * k }); }
  if (!out.strokes.length || out.strokes.length > 8) return null; return out;
}, bytes.toString('utf8').replace(/<!DOCTYPE[^>]*(\[[\s\S]*?\])?\s*>/g, ''));

/** Cuts a mark free: a plain background is taken away, black or white parts that would vanish on the floor turn round, empty edges go. */
const cut = async (f, what) => {
  const r = await (await page()).evaluate(async ([src, dark]) => {
    const i = new Image(); await new Promise((ok, no) => { i.onload = ok; i.onerror = () => no(new Error('the logo cannot be read')); i.src = src; }); const w0 = i.naturalWidth || 300, h0 = i.naturalHeight || 300, k = 2048 / Math.max(w0, h0), w = Math.round(w0 * k), h = Math.round(h0 * k), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, w, h); const D = g.getImageData(0, 0, w, h), d = D.data, at = (x, y) => (y * w + x) * 4;
    const near = (q, f) => { const x = q % w; if (x > 0) f(q - 1); if (x < w - 1) f(q + 1); if (q >= w) f(q - w); if (q < w * (h - 1)) f(q + w); };
    const corners = [at(1, 1), at(w - 2, 1), at(1, h - 2), at(w - 2, h - 2)], solid = corners.every((q) => d[q + 3] > 250 && Math.abs(d[q] - d[corners[0]]) + Math.abs(d[q + 1] - d[corners[0] + 1]) + Math.abs(d[q + 2] - d[corners[0] + 2]) < 18); let cleaned = false;
    if (solid) { const [R, G, B] = [d[corners[0]], d[corners[0] + 1], d[corners[0] + 2]], seen = new Uint8Array(w * h), todo = []; for (let x = 0; x < w; x++) todo.push(x, (h - 1) * w + x); for (let y = 0; y < h; y++) todo.push(y * w, y * w + w - 1); while (todo.length) { const q = todo.pop(); if (seen[q]) continue; seen[q] = 1; const o = q * 4, far = Math.abs(d[o] - R) + Math.abs(d[o + 1] - G) + Math.abs(d[o + 2] - B); if (far > 150) continue; d[o + 3] = far < 24 ? 0 : Math.min(d[o + 3], Math.round((far / 150) * 255)); if (far < 120) near(q, (n) => todo.push(n)); } cleaned = true; }
    // black letters on a dark floor become light, white ones on paper become dark; what lies inside a coloured shape stays
    const lum = (o) => (0.2126 * d[o] + 0.7152 * d[o + 1] + 0.0722 * d[o + 2]) / 255, grey = (o) => Math.max(d[o], d[o + 1], d[o + 2]) - Math.min(d[o], d[o + 1], d[o + 2]) < 34, lost = (o) => d[o + 3] > 24 && grey(o) && (dark ? lum(o) < 0.5 : lum(o) > 0.86), done = new Uint8Array(w * h); let turned = 0;
    for (let s = 0; s < w * h; s++) { if (done[s] || !lost(s * 4)) continue; const part = [s]; done[s] = 1; let open = 0, shut = 0; for (let j = 0; j < part.length; j++) near(part[j], (n) => { if (done[n] === 1) return; const o = n * 4; if (d[o + 3] <= 24) open++; else if (lost(o)) { done[n] = 1; part.push(n); } else shut++; }); if (open <= shut || part.length < 12) continue; turned += part.length; for (const q of part) { const o = q * 4, l = Math.round(255 * (dark ? 0.965 - lum(o) * 0.6 : 0.08 + (1 - lum(o)) * 0.6)); d[o] = l; d[o + 1] = l; d[o + 2] = l; } }
    let x0 = w, x1 = 0, y0 = h, y1 = 0, n = 0, light = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = at(x, y); if (d[o + 3] > 24) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); n++; light += lum(o); } } if (!n) return { empty: true }; g.putImageData(D, 0, 0); const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1; o.getContext('2d').drawImage(c, -x0, -y0); return { png: o.toDataURL('image/png'), aspect: o.width / o.height, small: Math.max(w0, h0) < 300 && !src.startsWith('data:image/svg'), light: light / n, cleaned, turned: turned > n * 0.02 };
  }, [url(f), dark]);
  if (r.empty) say.stop(`${what} is empty`, 'use a file that shows it on a transparent background'); if (dark ? r.light < 0.09 : r.light > 0.9) say.stop(`${what} is almost ${dark ? 'black' : 'white'} and cannot be seen on this floor`, `use its ${dark ? 'light' : 'dark'} or coloured version, or another floor: npm run set -- look.floor ${dark ? 'paper' : 'night'}`);
  if (r.small) say.note(`${what}: the file is small and may look soft; an SVG is best`); return { ...r, png: Buffer.from(r.png.split(',')[1], 'base64') };
};

mkdirSync('data', { recursive: true }); mkdirSync('public/marks', { recursive: true });
if (!logo) rmSync('data/logo.json', { force: true });
else { const f = file(logo, 'The logo'), id = print(f.bytes, accent);
  if (json('data/logo.json')?.id !== id) { const s = await strokes(f);
    if (s) { // two long open strokes and a dot can carry the whole floor plan of the room
      const long = s.strokes, plan = long.length === 2 && !!s.dot && long[0].length >= 24 && long[1].length >= 16, near = (c) => (c === accent.toLowerCase() ? 'accent' : c); writeFileSync('data/logo.json', JSON.stringify({ id, kind: 'strokes', aspect: 1, strokes: long.map(({ length: _, ...x }) => ({ ...x, color: near(x.color) })), dot: s.dot, plan })); console.log(`logo: ${long.length} strokes${s.dot ? ' and a dot' : ''}, drawn like a pen${plan ? '; the room is built along them' : ''}`);
    } else { const r = await cut(f, 'The logo'); writeFileSync('public/logo.png', r.png); writeFileSync('data/logo.json', JSON.stringify({ id, kind: 'image', file: 'logo.png', aspect: +r.aspect.toFixed(4) })); console.log(`logo: cut free${r.cleaned ? ' from its background' : ''}, ${r.aspect.toFixed(2)} times as wide as high${r.turned ? `; what would vanish on the ${dark ? 'dark' : 'light'} floor is ${dark ? 'light' : 'dark'} now` : ''}; it spreads like ink`); } } }
// the symbols that stand in the film as things
const had = json('data/marks.json') ?? {}, marks = {}, asked = (film.room?.lines ?? []).filter((l) => l?.do === 'symbol').map((l) => l.image ?? logo).filter((f) => typeof f === 'string' && existsSync(f) && MIME[extname(f).toLowerCase()]);
for (const f of new Set(asked)) { const x = file(f, 'The symbol'), id = print(x.bytes); if (had[f]?.id === id && existsSync(`public/${had[f].image}`)) { marks[f] = had[f]; continue; } const r = await cut(x, `The symbol ${f}`); marks[f] = { id, image: `marks/${id}.png`, aspect: +r.aspect.toFixed(4) }; writeFileSync(`public/${marks[f].image}`, r.png); }
if (JSON.stringify(had) !== JSON.stringify(marks)) writeFileSync('data/marks.json', JSON.stringify(marks)); await tab?.b.close();
=====FILE tools/music.mjs 3dd5db546d590179=====
// npm run music: which music there is. npm run music -- add NAME FILE: makes a piece of music of your own ready for the film
// (finds its tempo, first full bar, calm opening, richest part, last chords and key). Keeps it in public/music and music.json.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { json } from './lib/key.mjs';
import { uv } from './lib/py.mjs';
import { say } from './lib/say.mjs';
const [what, name, file] = process.argv.slice(2), given = JSON.parse(readFileSync('tools/tracks.json', 'utf8')), own = json('music.json') ?? {};
if (what !== 'add') { for (const [n, t] of Object.entries({ ...given, ...own })) console.log(`  "${n}"  ${t.by ? `${t.title} by ${t.by}, ` : t.file ? `${t.title}, ` : ''}${t.bar === undefined ? 'no music' : `${t.bpm} beats a minute${t.mood ? `. ${t.mood}` : ''}`}`); console.log('\nIn film.json: "music": "NAME". Your own: npm run music -- add NAME FILE.mp3'); process.exit(0); }
if (!name || !file) say.stop('A name and a file are needed', 'npm run music -- add calm ~/Downloads/calm.mp3'); if (!/^[a-z0-9][a-z0-9-]{0,30}$/.test(name) || given[name]) say.stop(`"${name}" cannot be used as a name`, `use small letters, digits and hyphens${given[name] ? ', and not the name of the music that comes with the kit' : ''}`); if (!existsSync(file)) say.stop(`The file ${resolve(file)} does not exist`, 'give the whole path of the music file, in quotes if it has spaces');
const r = spawnSync(...uv('tools/music.py', file), { encoding: 'utf8' }); if (r.error) say.stop('Python\'s runner uv is not installed', 'run: npm run doctor'); if (r.status !== 0) say.stop(`The music could not be measured: ${r.stderr.trim().split('\n').pop()}`, 'try another file, or run: npm run doctor');
const m = JSON.parse(r.stdout.trim().split('\n').pop()); if (m.stop) say.stop(`This music does not fit: ${m.stop}`, m.do);
const to = `public/music/${name}${extname(file).toLowerCase() || '.mp3'}`, at = (t) => `${Math.floor(t / 60)}:${`${Math.floor(t % 60)}`.padStart(2, '0')}`; mkdirSync('public/music', { recursive: true }); if (resolve(file) !== resolve(to)) copyFileSync(file, to);
const { seconds, levels: _, ...found } = m; writeFileSync('music.json', JSON.stringify({ ...own, [name]: { title: name, file: to, ...found } }, null, 2)); const b = 60 / m.bpm;
console.log(`${name}: ${m.bpm} beats a minute, ${m.key}, ${at(seconds)} long. The calm opening is taken from ${at(m.open)}, the beat starts at ${at(m.bar)}, the richest part is at ${at(m.bar + m.full * b)}.`);
say.done(`write "music": "${name}" in film.json. Then run npm run next, and listen to the preview: only a person can hear whether the music fits. Make sure that its licence allows your film`);
=====FILE tools/music.py 699c2dba8099e6fc=====
# /// script
# requires-python = "==3.12.*"
# dependencies = ["numpy==2.5.5", "scipy==1.18.1", "soundfile==0.14.0", "pyloudnorm==0.2.0"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# Finds in a piece of music what the film needs: tempo, the first bar with the full beat, a calm opening, the place where
# everything plays, the last chords, and the key. Prints it as JSON. Run by: npm run music -- add NAME FILE
import json, subprocess, sys
import numpy as np, scipy.signal as ss, pyloudnorm as pyln

stop = lambda what, do: (print(json.dumps({'stop': what, 'do': do})), sys.exit(0))
SR, HOP = 22050, 128
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'], capture_output=True)
if raw.returncode or len(raw.stdout) < SR * 4: stop('this file cannot be read as music', 'use an MP3, WAV, M4A or OGG file that plays in a normal player')
x = np.frombuffer(raw.stdout, np.float32).astype(float); LONG = len(x) / SR
if LONG < 70: stop(f'the music is only {LONG:.0f} seconds long', 'use a track of at least 70 seconds, better two minutes or more')

# where notes and drums begin: the rise of the spectrum, 172 values a second
F, T, Z = ss.stft(x, SR, nperseg=1024, noverlap=1024 - HOP, boundary='zeros'); M = np.log1p(1000 * np.abs(Z) / np.abs(Z).max()); RATE = SR / HOP
rise = np.maximum(0, M[:, 2:] - M[:, :-2]).sum(0); rise = np.concatenate([[0, 0], rise])[: M.shape[1]]; rise = np.maximum(0, rise - ss.medfilt(rise, 87)); rise /= rise.std()
def comb(bpm):  # how well a steady beat of this tempo fits the whole track, for the best start; and that start in seconds
    p = 60 / bpm * RATE; n = int(len(rise) / p) - 1; at = np.arange(n) * p; o = np.arange(0, p, 1.0); v = np.array([np.interp(at + k, np.arange(len(rise)), rise).mean() for k in o]); return v.max(), o[v.argmax()] / RATE
ac = ss.correlate(rise - rise.mean(), rise - rise.mean(), 'full')[len(rise) - 1:]; lags = np.arange(len(ac)); bpms = np.arange(84, 168, 0.25); power = np.array([sum(np.interp(60 / b * RATE * k, lags, ac) for k in (1, 2, 4, 8)) for b in bpms])
best = bpms[power.argmax()]; fine = np.arange(best - 0.6, best + 0.6, 0.01); fit = np.array([comb(b)[0] for b in fine]); bpm = float(fine[fit.argmax()])
for whole in (round(bpm), round(bpm * 2) / 2): 
    if abs(whole - bpm) < 0.12 and comb(whole)[0] > 0.93 * fit.max(): bpm = float(whole); break
if bpm > 136: bpm /= 2  # counted twice as fast
if bpm < 92 or bpm > 136: stop(f'its tempo is about {bpm:.0f} beats a minute', 'the film is cut for 95 to 130 beats a minute; use another track')
strong, start = comb(bpm); beat = 60 / bpm
def off(a, b):  # how far the beat of one part is from the grid
    i, j = int(a * RATE), int(b * RATE); g = np.arange(np.ceil((a - start) / beat), (b - start) / beat - 1) * beat + start; o = np.arange(-0.06, 0.0601, 0.004); v = [np.interp((g + k) * RATE, np.arange(len(rise)), rise).mean() for k in o]; return o[int(np.argmax(v))], max(v)
drift = [q for q, s in (off(a, a + 16) for a in np.arange(8, LONG - 24, 16)) if s > 0.35 * strong]
if len(drift) < 3 or np.percentile(np.abs(np.array(drift) - np.median(drift)), 80) > 0.028: stop('its beat is not steady enough to cut a film on it', 'use music that was made on a computer, with a clear, steady beat')
start += float(np.median(drift)); start %= beat

# one row for each beat: loudness, bass, and which notes sound
n = int((LONG - start) / beat) - 1; edge = lambda i: int((start + i * beat) * SR); low = ss.sosfiltfilt(ss.butter(4, 130, 'low', fs=SR, output='sos'), x); rms = lambda y, i: np.sqrt(np.mean(y[edge(i): edge(i + 1)] ** 2) + 1e-12)
loud, bass = np.array([rms(x, i) for i in range(n)]), np.array([rms(low, i) for i in range(n)])
F2, T2, Z2 = ss.stft(x, SR, nperseg=8192, noverlap=8192 - 2048); use = (F2 > 55) & (F2 < 2000); pc = np.round(12 * np.log2(F2[use] / 440) + 69).astype(int) % 12; P = np.abs(Z2[use]); chroma = np.array([P[pc == k].sum(0) for k in range(12)]); bt = np.clip(((start + (np.arange(n) + 0.5) * beat) * SR / 2048).astype(int), 0, chroma.shape[1] - 1); C = chroma[:, bt]; C = C / (np.linalg.norm(C, axis=0) + 1e-9)
turn = np.array([0] + [1 - float(C[:, i - 1] @ C[:, i]) for i in range(1, n)]);  # chords change on beat one
step = np.array([abs(np.log(loud[i: i + 4].mean() / loud[max(0, i - 4): i].mean())) + abs(np.log(bass[i: i + 4].mean() / bass[max(0, i - 4): i].mean())) * 0.5 if 4 <= i < n - 4 else 0 for i in range(n)])
one = max(range(4), key=lambda k: turn[k::4].mean() / (turn.mean() + 1e-9) + step[k::4].mean() / (step.mean() + 1e-9) + np.sort(step[k::4])[-4:].mean() / (np.sort(step)[-8:].mean() + 1e-9))
bars = np.arange(one, n - 4, 4); L = np.array([np.sqrt((loud[b: b + 4] ** 2).mean()) for b in bars]); B = np.array([np.sqrt((bass[b: b + 4] ** 2).mean()) for b in bars]); on = B > 0.5 * np.percentile(B, 80)
k = x
for f in pyln.Meter(SR)._filters.values(): k = f.apply_filter(k)
sofar = np.concatenate([[0], np.cumsum(k ** 2)]); sec = lambda b: start + b * beat
def lufs(a, z): i, j = int(max(0, a) * SR), min(len(x), int(z * SR)); return -0.691 + 10 * np.log10((sofar[j] - sofar[i]) / max(1, j - i) + 1e-9)  # level with the ear's weighting
need, rest = 14, 13  # bars the beat has to last, bars the rich part lasts
go = next((i for i in range(2, len(bars) - need) if on[i: i + need].mean() > 0.9 and on[i] and L[i] > 0.6 * np.percentile(L, 70)), None)
if go is None: stop('there is no long part with a steady beat', 'use a track with a clear beat that plays for at least 30 seconds')
full = max(range(go, len(bars) - rest), key=lambda i: L[i: i + rest].min() * 0.5 + L[i: i + rest].mean() + (0.02 * L.mean() if (i - go) % 4 == 0 else 0))
CALM = 16.5  # the hook is this long at most. Quiet and without much bass is calm; the way the piece begins is best; a fade-out is not calm, it is an end
def calm(t): v = [lufs(t + k * CALM / 3, t + (k + 1) * CALM / 3) for k in range(3)]; return lufs(t, t + CALM) - A + 26 * np.mean(np.interp(np.arange(t, t + CALM, beat), sec(np.arange(n)), bass)) / np.percentile(bass, 80) + max(0, v[0] - v[2] - 3) * 3 + max(0, A - 22 - min(v)) * 3 - (8 if t < 1 else 0)
A = lufs(sec(bars[full]), sec(bars[full]) + 24); starts = [0.0] + [sec(b) for b in range(n) if sec(b) < LONG - CALM - 25]; open_ = float(min(starts, key=calm))
quiet = [b for b in bars if open_ - 0.1 <= sec(b) <= open_ + CALM - 8.2] or [bars[int(np.argmin(np.abs(sec(bars) - open_)))]]; close = max(quiet, key=lambda b: turn[b] + 0.4 * step[b])
gain = lambda a, z, under: round(float(np.clip(A - under - lufs(a, z), -9, 9)), 1)
major, minor = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88]), np.array([6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17]); all_ = chroma.sum(1); key = max(((np.corrcoef(all_, np.roll(m, k))[0, 1], k, name) for k in range(12) for m, name in ((major, 'major'), (minor, 'minor'))))
root = 440 * 2 ** ((key[1] - 9) / 12); 
while root > 58.3: root /= 2
print(json.dumps({'bpm': round(bpm, 2), 'bar': round(float(sec(bars[go])), 3), 'root': round(float(root), 2), 'open': round(open_, 3), 'openGain': gain(open_ + 0.35, open_ + 15, 3.4), 'full': int(bars[full] - bars[go]), 'close': int(close - bars[go]), 'closeGain': gain(sec(close), sec(close) + 7, 1.7), 'key': f"{'C C# D Eb E F F# G Ab A Bb B'.split()[key[1]]} {key[2]}", 'seconds': round(LONG, 1), 'levels': [round(A, 1), round(lufs(open_ + 0.35, open_ + 15), 1), round(lufs(sec(close), sec(close) + 7), 1)]}))
=====FILE tools/next.mjs b3fd68587db88d2c=====
// npm run next: looks at what is there and names the one next step, with what to read and what to write for it.
import { spawnSync } from 'node:child_process';
import { lookup } from 'node:dns/promises';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { answers, NINE } from './lib/answers.mjs';
import { misformed } from './lib/form.mjs';
import { readJson } from './lib/json.mjs';
import { json, outdated, pictureKey, soundKey } from './lib/key.mjs';
import { kit, REPAIR } from './lib/kit.mjs';
import { command } from './lib/place.mjs';
import { CACHE, page } from './lib/say.mjs';
import { get } from './lib/web.mjs';
import { checked, fill, imagine, review, what as meant, wish } from './lib/wish.mjs';

const done = [];
const again = 'Run npm run next again.', stopped = 'If it stops, do what stands after FIX, then run the same command again.', wait = 'While it says NOT DONE YET, run the same command again.';
/** Why a command stopped the last time, when nothing was changed since: nobody should run into the same wall twice. */
const wall = (cmd) => {
  const end = `data/jobs/${cmd}.exit`; if (!existsSync(end) || readFileSync(end, 'utf8') === '0') return ''; const when = statSync(end).mtimeMs; if (['film.json', 'terminal.json', 'shots.json', ...readdirSync('data/jobs').map((f) => `data/jobs/${f}`)].some((f) => existsSync(f) && statSync(f).mtimeMs > when + 50)) return '';
  const t = readFileSync(`data/jobs/${cmd}.log`, 'utf8'); if (t.includes('the computer was asleep')) return ''; const at = [t.lastIndexOf('STOP  '), t.search(/^\d+ things? to fix/m), t.search(/^FAIL  /m)].filter((i) => i >= 0); return at.length ? t.slice(Math.max(...at)).trim() : '';
};
/** Prints what is done and the next step, and ends. Several sentences become numbered small steps. */
const to = (what, next, ...how) => {
  const cmd = /^npm run (\w+)/.exec(next)?.[1], why = cmd && wall(cmd); if (why) { console.log(`${why}\n`); how = [`"${next}" stopped for the reason above the last time, and nothing was changed since. Running it again before that does not help.`, why.includes('or run:') ? 'Run the command that stands after "or run:", or do what stands after FIX.' : 'Do what stands after FIX.', `Then run: ${next}`, again]; next = 'first do what stands after FIX above'; }
  for (const d of done) console.log(`  [x] ${d}`); console.log(`  [ ] ${what}   <- you are here\n\nNEXT: ${next}`);
  how.forEach((h, i) => console.log(`      ${how.length > 1 ? `${i + 1}. ` : ''}${h}`)); console.log(''); process.exit(0);
};
/** What one has to know for the next step, printed right in front of it: nobody has to open a file. */
const show = (...parts) => { for (const p of parts) console.log(`${p}\n\n${'='.repeat(80)}\n`); };
/** A file somebody has written by hand, or the step to correct it. */
const own = (what, file) => { const { value, wrong } = readJson(file); if (wrong) { console.log(`${wrong}\n`); to(what, `correct ${file}`, 'Change only what is wrong in this line.', again); } return value; };

if (process.argv[2] === 'change' && existsSync('film.json')) { show(page('references/steps.md', '# How to change a film', '## Step 8')); console.log(`${spawnSync(process.execPath, ['tools/script.mjs'], { encoding: 'utf8' }).stdout.split('\nOK ')[0].trim()}\n`); to('the change', 'make the change with the commands shown above', 'The lines of the film stand directly above, with their numbers: "room 3" is changed with npm run set -- room.3.say "New sentence"', 'Then run npm run next, again and again until it says finished. It makes only what has changed.'); }
if (wish) console.log(`THE WISH: ${wish.replace(/\n+/g, ' / ')}\n`);
const k = kit(); if (k.gone.length) to('the kit itself', REPAIR, `These files are missing: ${k.gone.join(', ')}. Your own files stay as they are.`); if (k.changed.length) console.log(`note  files of the kit were changed: ${k.changed.join(', ')}\n      If you did not do this on purpose, put the original files back: ${REPAIR}\n`);
if (!existsSync('node_modules/remotion')) to('install the packages', 'npm install', 'Lines with "npm warn" do not matter.');
if (!existsSync(join(CACHE, 'machine.json'))) to('check this computer', 'npm run doctor', 'It installs what it can by itself and says how to get the rest.'); done.push('this computer is ready');

if (!existsSync('film.json')) { // first think, then write
  if (wish) await imagine(to, show, done);
  const text = existsSync('answers.txt') ? readFileSync('answers.txt', 'utf8') : '', wrong = text ? answers(text) : [], what = 'the story in nine answers';
  if (wrong.length) { console.log(`answers.txt is not finished:\n${wrong.map((w) => `  - ${w}`).join('\n')}\n`); to(what, 'correct answers.txt', 'Change the lines named above. Every answer stands on one line of its own and begins with its number: 1. ... 2. ... 3. ...', again); }
  if (!text) { show(page('references/story.md')); to(what, 'write the file answers.txt',
    'Learn the product before you write: read its README or its website, and run it once. What does it really print and show?',
    'If you can talk with the person now, ask in one message what you could not find out, at most five questions. If not, take your own best answer.',
    `Write answers.txt: nine lines, each beginning with its number. They answer these questions about YOUR product, and everything in them is true:\n${NINE.map((n) => `         ${n}`).join('\n')}`, again); }
  done.push(what); show(page('references/film-json.md'), `# film.example.json: a complete film about another product, in the right form\n\n${page('film.example.json')}`, `# answers.txt: your answers\n\n${text.trim()}`); to('the film in words', 'write the file film.json',
    'Take exactly the form of film.example.json above: the same parts, and the same names of fields. Leave no part out, except "terminal" when the product has no command line.',
    'Write every text new, from your nine answers above. Nothing of the other product may stay.',
    '"say" is what is spoken: at most 12 words, no digits (numbers as words). "show" is what stands on the screen: 2 to 6 of the same words.', `${again} It checks film.json and names every mistake.`);
}
const film = own('the film in words', 'film.json'), repair = (...a) => { const p = spawnSync(process.execPath, ['tools/plan.mjs', ...a], { encoding: 'utf8' }); if (p.status !== 0) { console.log(p.stdout + p.stderr); const same = json('data/tried.json'), text = readFileSync('film.json', 'utf8'), n = same?.text === text ? same.n + 1 : 1; mkdirSync('data', { recursive: true }); writeFileSync('data/tried.json', JSON.stringify({ text, n }));
  if (n > 1) console.log(`film.json IS STILL THE SAME as the last time (${n} times now): NOW is what stands in it, and it was not changed. Writing the whole file again does not help. Change only the place that is named above.\n`);
  to('a film without mistakes', 'correct film.json', p.stdout.includes('or run:') ? 'For every point above: run the command that stands after "or run:", or do what stands after FIX. The command changes only this one place; put better words into it if you know some.' : 'Do what stands after every FIX above. Change nothing else. (npm run set -- terminal.2.show "New words" changes one place.)', again); } return p.stdout; };
const free = wish && meant.kind !== 'product'; if (free) fill(to, show);
repair('check'); // its form and its words, before anything is recorded for it
if (free) { const lost = await checked(film); if (lost.length) { console.log(`${lost.map((w) => w.replace(/^Fact (\d+)/, 'facts.$1:')).join('\n')}\n`); to('a film without mistakes', 'correct the facts in film.json', 'Do what stands above. If the fact is not true, take it out of the film as well.', again); } }
const links = [['hook.page.source', film.hook?.page?.source], ...(film.facts ?? []).map((x, i) => [`facts.${i + 1}.source`, x.source])].filter(([, u]) => /^https?:\/\/\S+$/.test(u ?? '')), seen = json('data/links.json') ?? {}; // a source must exist: an invented one is worse than none
await Promise.all(links.filter(([, u]) => !(u in seen)).map(async ([, u]) => { try { const r = await get(u, { signal: AbortSignal.timeout(12000) }); seen[u] = r.status; await r.body?.cancel(); } catch (e) { if (e.cause?.code === 'ENOTFOUND' && (await lookup('registry.npmjs.org').then(() => true, () => false))) seen[u] = 404; } })); if (links.length) writeFileSync('data/links.json', JSON.stringify(seen));
const invented = links.filter(([, u]) => seen[u] === 404 || seen[u] === 410); if (invented.length) { console.log(`${invented.map(([at, u]) => `${at}: ${u} does not exist. A source must be a real address, where everybody can see that it is true\n    FIX: write the right address${at.startsWith('hook') ? ', or \"illustration\" when the page is only an example' : ', or the command that prints it; if there is none, take the number out of the film'}${at.startsWith('hook') ? `\n    or run: ${command(at, 'illustration')}` : ''}`).join('\n')}\n`); to('a film without mistakes', 'correct film.json', 'Do what stands after FIX above. Change nothing else.', again); }

/** The recordings or pictures the film uses: describe them, then make them. */
const footage = (what, names, file, key, have, cmd, describe, look) => {
  if (!names.length) return; const title = `${what}: ${names.join(', ')}`, gone = names.filter((n) => !existsSync(have(n))), example = file.replace('.json', '.example.json');
  if (!existsSync(file)) { if (!gone.length) return void done.push(title); show(...describe.pages, `# ${example}: the right form, for another product\n\n${page(example)}`); to(title, `write the file ${file}`, ...describe.how, again); }
  const J = own(title, file), shape = misformed(file, J); if (shape) { console.log(`${shape}\n`); to(title, `correct ${file}`, 'Do what stands after every FIX above.', again); }
  const few = key ? undefined : names.map((n) => [n, typed[n], (J[n]?.steps ?? []).filter((s) => s.type !== undefined || s.paste !== undefined).length]).find(([n, film_, here]) => J[n] && here < film_);
  if (few) { const at = film.terminal.lines.map((l, i) => [l, i + 1]).filter(([l], i, a) => l.do === 'type' && i && i < a.length - 1).at(-1)?.[1] ?? film.terminal.lines.length; to(title, 'make the two files fit together', `film.json has ${few[1]} lines with "do": "type", and each of them needs a command of its own. But "${few[0]}" in terminal.json types only ${few[2]}.`, `Either add the missing command to "steps" in terminal.json, or take a line out of film.json, for example this one: ${command(`terminal.${at}`)}`, again); }
  const list = (key ? J[key] : J) ?? {}, lost = gone.filter((n) => !(n in list) && n !== 'pictures'), old = names.filter((n) => !gone.includes(n) && outdated(file, J, n)), open = names.filter((n) => gone.includes(n) || old.includes(n)); if (!open.length) return void done.push(title);
  if (lost.length) to(title, `add ${lost.map((n) => `"${n}"`).join(' and ')} to ${file}`, `film.json uses ${lost.length > 1 ? 'these names' : 'this name'}, but ${file} does not describe ${lost.length > 1 ? 'them' : 'it'}. It describes: ${Object.keys(list).join(', ') || 'nothing'}. Correct the names in one of the two files. (How to describe it: references/footage.md)`, again);
  to(title, `npm run ${cmd} -- ${open.join(' ')}`, ...(old.length ? [`${file} was changed since ${old.join(', ')} ${old.length > 1 ? 'were' : 'was'} made, so ${old.length > 1 ? 'they have' : 'it has'} to be made again.`] : []), stopped, look, again);
};
const uniq = (a) => [...new Set(a.filter(Boolean))], T = film.terminal, R = film.room?.lines ?? [], screens = uniq(R.filter((l) => l.do === 'screen').map((l) => l.screen));
const typed = {}; if (T) { let now = T.recording; for (const l of T.lines ?? []) { now = l.recording ?? now; if (l.do === 'type' && now) typed[now] = Math.max((typed[now] ?? 0) + 1, l.step ?? 0); } }
if (T) footage('the terminal recorded', uniq([T.recording, ...(T.lines ?? []).map((l) => l.recording)]), 'terminal.json', null, (n) => `public/casts/${n}.json`, 'record',
  { pages: [page('references/footage.md', '', '## shots.json')], how: [`Write terminal.json in the form shown above, with the real commands of your product. ${Object.entries(typed).map(([n, c]) => `The recording is called "${n}", as in film.json, and has ${c} step${c > 1 ? 's' : ''} with "type", one for each line with "do": "type"`).join('. ')}.`, 'Try the commands yourself first, so that you know what they print. "until" is a text from the last thing they print.'] },
  'It prints the rows of the screen. In film.json, the "text" of every "mark" must be words from these rows, letter by letter.');
footage('the screens photographed', screens, 'shots.json', 'screens', (n) => `public/web/${n}.json`, 'shots',
  { pages: [page('references/footage.md', '## shots.json')], how: [`Write shots.json in the form shown above, with the real address and pages of your product. It needs ${screens.length > 1 ? 'these screens' : 'this screen'}, called as in film.json: ${screens.join(', ')}.`] },
  'Look at the pictures in public/web/, or read the words of each picture that are printed: is it the right page, finished, with nothing private on it, and does it show what the voice says over it?');
if (R.some((l) => l.do === 'pictures')) footage('the pictures before and after', ['pictures'], 'shots.json', 'pictures', () => 'public/pictures/pictures.json', 'shots', { pages: [page('references/footage.md', '**Before and after**', '**An app that needs')], how: ['Write shots.json with "pictures", as described above.'] }, 'Look at the pictures in public/pictures/.');

const planned = repair(); done.push('film.json has no mistakes'); if (free) { review(to, show, planned.split('\n').filter((l) => /^ +note /.test(l) && !l.includes('the name is not written next to it')).map((l) => l.replace(/^ +note +/, ''))); done.push('the text read as a viewer'); }
const plan = json('data/plan.json'), key = pictureKey(), looked = json('data/looked.json'), look = ['It draws every moment that matters and checks that all words can be read. If it finds something, do what stands after FIX.', 'Look at the sheets it names, and go through the list it prints. If you cannot see pictures, ask the person to look, and go on.', again];
const read = json('data/voice.json')?.lines?.map((l) => l.say) ?? [], reread = ['hook', 'terminal', 'room', 'end'].flatMap((x) => film[x]?.lines ?? []).every((l) => !l.say || read.includes(l.say)); // the same words, only another narrator
if (plan.estimated) { if (looked?.key !== key && !reread) to('look at every moment', 'npm run look', ...look); if (!reread) done.push('every moment looked at'); to('the voice', 'npm run voice', `The first time it fetches the narrator (about 3 GB). ${wait}`, again); }
done.push(`the voice: take ${json('data/voice.json')?.take ?? 'own'}`); if (looked?.key !== key) to('look once more, now with the real timing', 'npm run look', ...look); done.push('every moment looked at');
const sound = soundKey(), last = json('data/film.json'), same = (x) => x?.key === key && x?.sound === sound;
if (!same(json('data/previewed.json')) && !same(last)) to('the preview', 'npm run preview', `It mixes the sound and draws the whole film small. ${wait}`, ...(wish ? ['Tell the person that they can watch out/preview.mp4 already, and go on without waiting for an answer.'] : ['Ask the person to watch out/preview.mp4, with sound.']), again); done.push('the preview: out/preview.mp4');
if (!same(last) || !existsSync(last.file)) { show(page('references/steps.md', '# How to change a film', '## Step 8')); to('the film', 'npm run film', wish ? 'Start it now. If the person wants a change meanwhile, make it as shown above, and run npm run next instead.' : 'Start it when the person says that the preview is right. If they want a change, make it as shown above, and run npm run next instead.', `It takes longest. ${wait}`, again); } done.push(`the film: ${last.file}`);
const ok = json('data/verified.json'); if (!same(ok) || !ok.ok) to('the final check', 'npm run verify', 'Every line must say PASS. A FAIL says what to do.', again); done.push('all checks passed');
for (const d of done) console.log(`  [x] ${d}`); console.log(`\nOK    finished: ${last.file}\n      Give the person this file, and tell them in a few plain sentences:\n\n${page('references/steps.md', '- what the film shows', '## What the kit cannot do')}`);
=====FILE tools/photo.mjs 5fd4d3bf9bc512b1=====
// npm run photo -- "what it shows": more free pictures, by words, from Wikimedia Commons. Without a number it lists what there
// is and puts it onto one sheet to look at; with a number it fetches that one into photos/ and notes whom to thank. What a film
// is about: see npm run things.
import { mkdirSync } from 'node:fs';
import { search, usable } from './lib/commons.mjs';
import { say } from './lib/say.mjs';
import { describe, fetched, keep, sheet, things } from './lib/things.mjs';

const args = process.argv.slice(2), n = /^\d+$/.test(args.at(-1) ?? '') && args.length > 1 ? +args.pop() : 0, q = args.join(' ').trim(); if (!q) say.stop('There are no words to look for', 'for example: npm run photo -- "safety bicycle 1885"');
const all = (await search(q).catch((e) => say.stop(`Wikimedia Commons does not answer (${e.message})`, 'wait a minute and run the same command again'))).filter(usable).sort((a, b) => b.free - a.free).slice(0, 8);
if (!all.length) say.stop(`There is no free picture for "${q}" that is large enough`, `take one or two plain words for one thing one can see: npm run photo -- "${q.split(/\s+/).slice(0, 2).join(' ')}". For the subject of the film itself npm run things finds more`);
if (!n) { const list = all.map((x, i) => ({ is: 'picture', x, n: i + 1 })); mkdirSync('data/found', { recursive: true }); const seen = await sheet(list).catch(() => ''); console.log(list.map((o) => `${describe(o)}\n      ${o.x.page}`).join('\n')); say.done(`${seen ? `on one sheet, with their numbers: ${seen}. Look at it before you choose.\n      ` : ''}Fetch one: npm run photo -- "${q}" 1`); process.exit(0); }
const x = all[n - 1]; if (!x) say.stop(`There are only ${all.length} pictures`, `npm run photo -- "${q}" shows them`); const f = await fetched({ is: 'picture', x }).catch((e) => say.stop(`It could not be fetched: ${e.message.split('\n')[0]}`, 'wait a minute and run the same command again')); if (!f) say.stop('This picture cannot be fetched', 'take another number');
const t = things() ?? {}; keep({ ...t, more: [...(t.more ?? []), f] }); say.done(`${f.file}: ${f.title}. In film.json: "image": "${f.file}". Whom to thank stands in photos/credits.txt`);
=====FILE tools/plan.mjs 3720c650b6304637=====
// npm run plan: works out the whole film from film.json, the voice and the footage. The planner is written in TypeScript and
// shares its maths with the picture; this builds it and runs it.
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { buildSync } from 'esbuild';
const run = (f) => { const r = spawnSync(process.execPath, [f, ...process.argv.slice(2)], { stdio: 'inherit' }); if (r.status !== 0) process.exit(r.status ?? 1); };
mkdirSync('node_modules/.cache', { recursive: true }); mkdirSync('data', { recursive: true });
buildSync({ entryPoints: ['tools/plan.ts'], bundle: true, platform: 'node', format: 'cjs', outfile: 'node_modules/.cache/plan.cjs', logLevel: 'error' });
run('tools/logo.mjs'); run('node_modules/.cache/plan.cjs');
=====FILE tools/plan.ts c3204985306754fe=====
// Turns film.json, the voice, the recordings and the screens into data/plan.json (when and where everything happens) and
// data/cues.json (everything that can be heard). All timing rules of the film are in this file. Run: npm run plan
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { CH, CW, facing, fly, hookShot, local, rowAt, walk } from '../src/camera';
import { cursorAt, frameAt, rowText, type Cast } from '../src/cast';
import { chain } from '../src/chain';
import { contrast, mix, readable } from '../src/colour';
import { BASE, FACES } from '../src/faces';
import { ARCS, floor, SCREEN, toWorld, trail } from '../src/floor';
import type * as P from '../src/plan';
import { cues } from './lib/cues';
import { bad, digits, hint, asked, readFilm, taken, report, shown, type Line } from './lib/film';
import { above, frame, named, put as at_, SCENES, station, view, type Fx, type Web } from './lib/stage';
import { bare, fit, guess, lineEm, LINE, setFace, time } from './lib/text';
// @ts-ignore
import { reader } from './lib/voices.mjs';
import { short } from './lib/words';

process.on('uncaughtException', (e) => { console.log(`\nSTOP  Something in film.json, terminal.json or shots.json is not as expected: ${e.message}\n      FIX: compare your files with film.example.json, terminal.example.json and shots.example.json, field by field`); process.exit(1); });
const film = readFilm(), type = film.look?.type && film.look.type in FACES ? film.look.type : 'modern', face = FACES[type]; setFace(type); const json = (f: string) => JSON.parse(readFileSync(f, 'utf8')), r = (x: number) => +x.toFixed(4);
/** Words that stand on the upper edge of a picture, in one row: their lines, and their size when they are as wide as the picture. */
const row = (l: Line) => { const f = fit([Array.isArray(l.show) ? l.show.join(' ') : (l.show as string)], { max: 1, width: 9, height: 9, lines: 1 }), wide = l.do === 'pictures' ? 4.2 : SCREEN.w; return { lines: f.lines, size: wide / lineEm(f.lines[0].map(bare), undefined, undefined, 0.2) }; };
film.room.lines.forEach((l, i) => { if (l.show && ['screen', 'pictures'].includes(l.do) && row(l).size < 0.135) bad(`room line ${i + 1}`, `"show" has ${shown(l).length} letters; it stands on one line on top of the picture and would be too small`, 'at most about 26 letters: choose the 2 to 5 words that matter most', [`room.${i + 1}.show`, short(shown(l), 6, 26)]); });
const tracks = { ...json('tools/tracks.json'), ...(existsSync('music.json') ? json('music.json') : {}) } as Record<string, { bpm: number }>, music = film.music ?? 'autofahren'; if (!tracks[music]) { bad('music', `there is no track "${music}"`, `use one of: ${Object.keys(tracks).join(', ')}; or add your own file with: npm run music -- add NAME FILE.mp3`); report(); }
report(process.argv[2] === 'check'); if (process.argv[2] === 'check') process.exit(0); // mistakes in film.json itself come first; with "check" that is all, before anything is recorded for it
const FPS = 60, BEAT = 60 / tracks[music].bpm;

// ---- colours: the accent block has to stand out on every floor of this film, and marked words from the black ones ----------
const LIGHT = '#f4f3ef', BLACK = '#141413', NIGHT = '#10100f', DIM = '#a5a39b', night = film.look?.floor === 'night', PAPER = night ? '#222225' : film.look?.floor === 'tint' ? mix(film.accent.toLowerCase(), '#ffffff', 0.84) : LIGHT, INK = night ? LIGHT : BLACK, GREY = night ? DIM : '#6d6b64';
let accent = film.accent.toLowerCase();
const strong = (() => { const v = [1, 3, 5].map((i) => parseInt(accent.slice(i, i + 2), 16)); return Math.max(...v) - Math.min(...v) > 130; })(); // a strong colour stands out on paper by itself, even a light one
const dark = night || !!film.terminal, least = dark ? 3.2 : 2.2; if (contrast(accent, NIGHT) < least) accent = readable(accent, NIGHT, dark ? 3.6 : 2.4); if (contrast(accent, PAPER) < (strong ? 1.15 : 1.7)) accent = readable(accent, PAPER, strong ? 1.3 : 1.9);
if (accent !== film.accent.toLowerCase()) hint('accent', `${film.accent} ${contrast(film.accent, NIGHT) >= least ? 'cannot be seen on the paper' : dark ? 'cannot be seen on the dark floor' : 'can hardly be told from black'}, so the film uses ${accent}. If the brand has a second colour that is strong and neither very dark nor very light, use that instead`);
const onNight = readable(accent, NIGHT, 4.5), onPaper = readable(accent, PAPER, 3);
const look = { paper: PAPER, ink: INK, night: NIGHT, accent, grey: GREY, dim: DIM, label: contrast(BLACK, accent) >= contrast(LIGHT, accent) ? BLACK : LIGHT, type };

// ---- the voice: measured where it is recorded, estimated where it is not ----------------------------------------------------
type Take = { say: string; take: [number, number]; on: number; words: [string, number][] };
const made = existsSync('data/voice.json') ? (json('data/voice.json') as { lines: Take[]; reader?: string }) : null, takes = made && (made.reader ?? reader(film.voice)) === reader(film.voice) ? made.lines : [], key = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const phrases: P.Phrase[] = [], missing: string[] = []; let quiet = -9; // the second at which the narrator last stopped
const spoken = (l: Line) => takes.find((v) => key(v.say) === key(l.say ?? '')) ?? { say: l.say ?? '', ...guess(l.say ?? '') };
const lasts = (l: Line) => { if (!l.say) return 0; const v = spoken(l); return v.take[1] - v.on; };
type Said = { at: number; end: number; words: [string, number][] };
/** The narrator says a line: at second `t`, or as soon as the line before is over. */
const speak = (id: string, l: Line, t: number): Said | null => {
  if (!l.say) return null; const v = spoken(l), at = Math.max(t, quiet + 0.2) + (l.wait ?? 0), words = v.words.map(([w, o]): [string, number] => [w, r(at + o)]); if (!takes.includes(v as Take)) missing.push(id);
  const end = at + v.take[1] - v.on; quiet = end + (l.hold ?? 0); phrases.push({ id, say: l.say, t: r(at), from: v.take[0], to: v.take[1], on: v.on, gain: l.gain ?? 0, words }); return { at, end, words };
};
const wordAt = (s: Said, l: Line, where: string) => { if (!l.on) return s.words[s.words.length - 1][1]; const w = s.words.find(([x]) => key(x) === key(l.on as string)); if (!w) { bad(where, `"on": "${l.on}" is not a word of "say"`, `use one of: ${s.words.map((x) => key(x[0])).join(', ')}`); return s.at; } return w[1]; };

// ---- words on screen ------------------------------------------------------------------------------------------------------------
const blocks: P.Block[] = [];
type Box = { act: P.Block['act']; where: string; max: number; width: number; height: number; lines: number; y?: number; bottom?: number; middle?: number; dark?: boolean; from?: number; align?: 'left' | 'center' };
/** Sets a line's words large: size and line breaks fit the box, each word lands when it is spoken. */
const put = (l: Line, s: Said | null, t: number, o: Box): P.Block | null => {
  if (!l.show) return null;
  const f = fit(l.show, o), size = Math.min(l.size ?? 1e9, f.size), h = f.lines.length * size * LINE; if (size < 56) bad(o.where, `"show" would only be ${size} pixels high`, 'use fewer or shorter words'); if (l.size && l.size > f.size) hint(o.where, `"size": ${l.size} does not fit; ${f.size} is the largest that does`);
  const lines = time(f.lines, s?.words ?? [], s?.at ?? t, o.dark ? onNight : onPaper, l.sync).lines; if (o.from !== undefined) { let k = 0; for (const w of lines.flat()) w.at = r(Math.max(w.at, o.from + 0.17 * k++)); }
  const b: P.Block = { act: o.act, x: 160, y: r(o.y ?? (o.bottom !== undefined ? o.bottom - h : (o.middle as number) - h / 2)), size, color: o.dark ? LIGHT : INK, lines, ...(o.align === 'center' ? { align: 'center' as const, width: 1600 } : {}) }; blocks.push(b); return b;
};
const words = (b: P.Block | null) => b?.lines.flat() ?? [], first = (b: P.Block | null, or: number) => words(b)[0]?.at ?? or, last = (b: P.Block | null) => words(b)[words(b).length - 1]?.at ?? -9;
/** The words go at second t, but never before they could be read. */
const leave = (b: P.Block | null, t: number) => { if (b && b.out === undefined) b.out = r(Math.max(t, last(b) + 0.35 - 0.025 * (words(b).length - 1))); }; // the last word leaves last, so it still stands for 0.35 s
/** Seconds between a block starting to leave and other words landing in its place. */
const swap = (b: P.Block | null) => 0.34 + 0.025 * Math.max(0, words(b).length - 1) + 0.13, after = (b: P.Block | null) => (b ? last(b) + 0.35 + swap(b) : -9);
const note = (act: P.Block['act'], text: string | undefined, y: number, at: number, out: number, dark = false) => { if (text) blocks.push({ act, x: 164, y: r(y), size: 36, weight: face.light, tracking: r(-0.012 + face.track), color: dark ? DIM : GREY, out: r(out), lines: [text.trim().split(/\s+/).map((w, i) => ({ w, at: r(at + i * 0.07) }))] }); };

// ---- the hook --------------------------------------------------------------------------------------------------------------------
let t2 = film.hook ? 0 : film.terminal ? -0.1 : -0.4, hook: P.Hook | null = null; // without a hook the film begins on its way out of the block: the first frame is never a plain colour
if (film.hook) {
  const L = film.hook.lines, id = (l: Line) => `hook-${L.indexOf(l) + 1}`, where = (l: Line) => `hook line ${L.indexOf(l) + 1}`, get = (d: string) => L.find((l) => l.do === d), pages = L.filter((l) => l.do === 'page');
  const many = get('many') as Line, pass = get('time'), hit = get('strike'), ask = get('question') as Line; if (!many || !ask || !pages.length) report();
  const box = { act: 'hook' as const, max: 124, width: 830, height: 420, lines: 3, middle: 470 }, rest = Math.min(...pages.slice(1).filter((l) => l.show).map((l) => fit(l.show as string, box).size), 124); // the later lines share one size
  let t = 0.35, was: P.Block | null = null;
  pages.forEach((l, i) => { const v = spoken(l), k = l.show ? time([[shown(l).split(/\s+/)[0]]], v.words, 0, INK).lines[0][0].at : 9, s = speak(id(l), l, Math.max(t, after(was) - k)) as Said, b = put(l, s, t, { ...box, where: where(l), max: i ? rest : 124 }); if (b) { leave(was, first(b, s.at) - swap(was)); was = b; } t = quiet + 0.3; });
  const n = digits(shown(many)).map(Number).find((x) => x >= 20 && x <= 700), copies = film.hook.copies ?? n ?? 542; if (film.hook.copies && n && n !== film.hook.copies) bad('hook.copies', `the picture would show ${film.hook.copies} pages while the words say ${n}`, `write "copies": ${n}, or leave it out`);
  const { WAVE } = chain(copies), m = speak(id(many), many, t + 0.3) as Said, rise = m.at - 0.55; leave(was, rise - 0.05);
  const mb = put(many, m, t, { act: 'hook', where: where(many), max: 112, width: 1600, height: 130, lines: 1, y: 84 }); t = quiet;
  let years: number | null = null, strike: number | null = null;
  if (pass) { const s = speak(id(pass), pass, Math.max(t + 0.5, rise + 3.05)); years = s ? s.at - 0.15 : Math.max(t + 0.35, rise + 2.9); t = s ? quiet : years + 0.6; }
  if (hit) { const at = Math.max(t + 0.7, (years !== null ? years + 1.5 : rise + 4.95) - lasts(hit) * 0.5), s = speak(id(hit), hit, at) as Said; strike = wordAt(s, hit, where(hit)) - 0.04; t = quiet; }
  const tip = Math.max(t + 0.5, strike !== null ? strike + 1.22 : years !== null ? years + 2.7 : rise + 6.1), gone = years ?? (strike ?? tip - 1.225) - 0.35 - 1.725;
  leave(mb, gone - 0.1); note('hook', many.note, 84 + (mb?.size ?? 0) * LINE + 19, last(mb) + 0.35, (mb?.out ?? gone) + 0.1);
  const q = speak(id(ask), ask, tip + WAVE + 0.85) as Said, qb = put(ask, q, q.at, { act: 'hook', where: where(ask), max: 136, width: 900, height: 300, lines: 2, y: 118 }), dive = Math.max(quiet + 0.23, last(qb) + 0.55); leave(qb, dive - 0.02);
  t2 = dive + 0.9; const { source: _, ...page } = film.hook.page; hook = { page, copies, rise: r(rise), years: years === null ? null : r(years), strike: strike === null ? null : r(strike), tip: r(tip), dive: r(dive), end: r(t2) };
}

// ---- the terminal --------------------------------------------------------------------------------------------------------------
type Session = Cast & { steps: { type: number; enter: number; settled: number }[] };
const sessions: Record<string, Session & { text: string[] }> = {};
const session = (name: string, where: string) => {
  if (sessions[name]) return sessions[name]; const f = `public/casts/${name}.json`; if (!existsSync(f)) { bad(where, `there is no recording "${name}"`, `add "${name}" to terminal.json and run: npm run record -- ${name}`); report(); }
  const c = json(f) as Session; return (sessions[name] = { ...c, text: c.pool.map((_, i) => rowText(c, i)) });
};
/** Where and when a text is on a recorded screen: from its first complete print to the moment it is gone. */
const find = (c: Session & { text: string[] }, text: string, from: number) => {
  const ids = new Map<number, number>(); c.text.forEach((s, i) => { const k = s.indexOf(text); if (k >= 0) ids.set(i, k); }); if (!ids.size) return null;
  let on: { t: number; row: number; col: number } | null = null, gone = 1e9; for (const f of c.frames) { if (f.t < from) continue; const y = f.r.findIndex((q) => ids.has(q)); if (y >= 0 && !on) on = { t: f.t, row: y, col: ids.get(f.r[y]) as number }; if (y < 0 && on) { if (f.t - on.t < 0.6) on = null; else { gone = f.t; break; } } }
  return on ? { ...on, gone } : null;
};
const nearest = (c: Session & { text: string[] }, text: string, from: number) => {
  const grams = (s: string) => new Set(Array.from({ length: Math.max(0, s.length - 2) }, (_, i) => s.toLowerCase().slice(i, i + 3))), g = grams(text), seen = new Set<number>(); for (const f of c.frames) if (f.t >= from) f.r.forEach((q) => seen.add(q));
  return [...seen].map((i) => ({ s: c.text[i].trim(), k: [...grams(c.text[i])].filter((x) => g.has(x)).length })).filter((x) => x.s && x.k).sort((a, b) => b.k - a.k).slice(0, 4).map((x) => x.s);
};
let terminal: P.Terminal | null = null, t3 = t2; const enters: number[] = [], /** camera moves one can hear: second, level */ sweeps: [number, number][] = [], /** while the machine works */ checks: [number, number][] = [];
if (film.terminal) {
  const T = film.terminal, B = (n: number) => t2 + n * BEAT, beat = (t: number) => (t - t2) / BEAT, up = (t: number, k = 1) => B(Math.ceil((beat(t) - 0.25) / k) * k);
  const moves: P.Move[] = [], reels: (P.Reel & { stop: number })[] = [], cuts: number[] = [], marks: (P.Mark & { text: string; c: string })[] = [], blur: P.Terminal['blur'] = [], focus: P.Terminal['focus'] = [], used: Record<string, number> = {};
  let s = t2, was: P.Block | null = null, name = T.recording, step = { type: 0, enter: 0, settled: 0 }, since = 0, place = { x: 34, y: 10, w: 84 }, haze: number | null = null, view: P.View | null = null;
  const reel = (at: number, cast: string, t0: number, speed: number, stop = 1e9) => { for (let i = reels.length - 1; i >= 0 && reels[i].at > at - 0.02; i--) reels.pop(); reels.push({ at: r(at), cast, t0: r(t0), speed, stop }); };
  const now = (t: number) => { const q = reels[reels.length - 1]; return q ? q.t0 + (t - q.at) * q.speed : 0; };
  const next = (c: Session, t: number) => c.steps.find((q) => q.type > t + 0.05)?.type ?? 1e9;
  /** The way out begins at t at the earliest: the cut falls on the first beat of a bar, and the dive takes 1.5 to 2.1 seconds. */
  const way = (t: number) => { t3 = B(Math.ceil((beat(t + 1.5) - 0.05) / 4) * 4); return Math.max(t, t3 - 2.1); };
  const clear = (t: number) => { if (haze !== null) { blur.push([r(haze), r(haze + 0.8), r(t - 0.42), r(t - 0.02)]); haze = null; } };
  T.lines.forEach((l, i) => {
    const id = `terminal-${i + 1}`, where = `terminal line ${i + 1}`, before = T.lines[i - 1]?.do, end = i === T.lines.length - 1, cut = before === 'mark' && l.do !== 'think';
    if (l.do === 'type' || l.recording) { name = l.recording ?? T.recording; }
    const c = session(name, where), box = { act: 'terminal' as const, where, dark: true, max: 176, width: 1600, height: 380, lines: 2 };
    if (l.do === 'type') {
      const k = l.step ?? (used[name] ?? 0) + 1; used[name] = k; step = c.steps[k - 1]; if (!step) { bad(where, `the recording "${name}" has only ${c.steps.length} typed command${c.steps.length === 1 ? '' : 's'}`, `every "type" line uses the next step of the recording; add a step to terminal.json and record again, or name the step: "step": 1`); report(); }
      const [cx, cy] = cursorAt(c, step.type - 0.02), cols = Math.max(cx, cursorAt(c, step.enter - 0.01)[0]), len = step.enter - step.type; since = step.enter;
      if (!i || end) { // the command alone, big: the way in and the way out
        const w = Math.max(36, (cols + 5) / 0.86), k2 = w / 36, to = { x: r(w / 2 - 4 * k2), y: r(cy + 0.5 - 1.9 * k2), w: r(w), turn: 0 }, v = Math.max(1, len / (i ? 2 : 2.4)), box1 = { ...box, max: 158, height: 180, lines: 1, bottom: 403 };
        if (!i) {
          view = { x: cx + 0.5, y: cy + 0.5, w: 0.8, tilt: 0.5, turn: 0 }; moves.push({ at: r(t2), len: 1.15, to: { ...to, tilt: 16 }, ease: 'emerge' }); reel(t2 - 1, name, step.type - 0.01, 0); reel(B(2), name, step.type - 0.0085, r(v), next(c, step.type));
          const said = speak(id, l, t2 + 1.2), enter = B(2) + len / v; was = put(l, said, t2 + 1.2, box1); enters.push(enter); s = up(Math.max(last(was) + 0.35, enter + 0.5));
        } else {
          cuts.push(r(s)); clear(s); leave(was, s - 0.38); moves.push({ at: r(s), len: 0.001, to: { ...to, tilt: 12 } }); if (frameAt(c, step.type).r.some((q, y) => y !== cy && c.text[q].trim())) focus.push({ row: [[0, cy]], from: r(s - 0.41), to: 1e6, amount: 1 }); const enter = s + 0.2 + len / v; reel(s, name, step.type - 0.2 * v, r(v)); reel(enter + 0.15, name, step.enter + 0.02, 0);
          const said = speak(id, l, s + 0.07), b = put(l, said, s + 0.17, box1), dive = way(Math.max(enter + 0.35, last(b) + 0.45)); leave(b, dive + 0.1); enters.push(enter);
          const [x, y] = cursorAt(c, step.enter + 0.02); moves.push({ at: r(dive), len: r(t3 - dive), to: { x: x + 0.5, y: y + 0.5, w: 0.8, tilt: 0.5, turn: 0 }, ease: 'dive' });
        }
      } else {
        const v = Math.max(1, len / 3.4), d = len / v, start = up(s + d) - d < s - 0.1 ? up(s + d + BEAT) - d : up(s + d) - d, enter = start + d, x0 = Math.max(17.4, cx - 7.6), said = speak(id, l, Math.max(s + 0.4, enter + 0.6 - lasts(l)));
        leave(was, s - (cut ? 0.38 : 0.25 * BEAT)); was = null; clear(s); if (cut) cuts.push(r(s)); moves.push({ at: r(cut ? s : s - 0.35 * BEAT), len: cut ? 0.001 : 1.05, to: { x: r(x0), y: cy + 0.3, w: 42, tilt: 10, turn: 0 } }); if (!cut) sweeps.push([s - 0.35 * BEAT, -23]);
        reel(start, name, step.type, r(v)); if (v > 1) reel(enter, name, step.enter, 1, next(c, step.enter)); else reels[reels.length - 1].stop = next(c, step.enter);
        if (cols > x0 + 16) { let q = step.type; while (q < step.enter && cursorAt(c, q)[0] < x0 + 11) q += 0.02; const w = cols + 10, at = Math.max(s + 0.5, start + (q - step.type) / v - 0.08); moves.push({ at: r(at), len: 0.8, to: { x: r(Math.max(x0, w / 2 - 3.6)), y: cy - 0.1, w } }); sweeps.push([at, -27]); }
        // after Enter the camera draws back to where the answer appears
        const a = frameAt(c, step.enter).r, z = frameAt(c, Math.min(step.settled, step.enter + 6)).r, ch = a.map((q, y) => (q !== z[y] ? y : -1)).filter((y) => y >= 0), mid = ch.length ? (ch[0] + ch[ch.length - 1]) / 2 : cy; place = { x: 34, y: r(Math.min(cy + 8, Math.max(cy - 9, mid + 1))), w: 84 };
        moves.push({ at: r(enter - 0.05), len: 1, to: { ...place, tilt: 12 } }); sweeps.push([enter - 0.05, -25]); enters.push(enter); s = Math.max(enter + 0.7, (said ? quiet : 0) + 0.4);
      }
    } else if (l.do === 'wide') {
      const at = Math.max(now(s), Math.min(step.settled, next(c, step.enter) - 0.3)), rows = frameAt(c, at).r.map((q) => c.text[q].trimEnd().length), w = Math.min(122, Math.max(62, 1.27 * Math.max(...rows), 2.65 * (rows.length - [...rows].reverse().findIndex((n) => n))));
      if (cut) cuts.push(r(s)); clear(s); leave(was, cut ? s - 0.38 : s - 0.1 * BEAT); moves.push({ at: r(cut ? s : s - 0.3 * BEAT), len: cut ? 0.001 : 1.5, to: { x: r(0.046 * w), y: r(0.118 * w), w: r(w), tilt: 45, turn: -18 } }); if (!cut) sweeps.push([s - 0.3 * BEAT, -21]);
      if (at > now(s) + 0.05) reel(s, name, at - 0.2, 1, next(c, step.enter)); const said = speak(id, l, s + 0.5); was = put(l, said, s + 0.5, { ...box, max: 100, width: 700, height: 470, lines: 5, middle: 534 });
      const low = was ? was.y + was.lines.length * was.size * LINE + 54 : 800, start = s; s = Math.max(up(quiet - 0.3), up(last(was) + 0.35), up(s + 4 * BEAT)); note('terminal', l.note, low, start + 2 * BEAT, s - 0.25 * BEAT, true);
    } else if (l.do === 'think') {
      const again = before === 'think'; if (!again) { moves.push({ at: r(s), len: 1.2, to: { x: place.x, y: r(place.y - 0.6), w: 96, tilt: 22, turn: 0 } }); haze = s + 0.1; sweeps.push([s, -28]); }
      const said = speak(id, l, again ? quiet + 0.65 : s + 0.2), at = said?.at ?? s + 0.2; const b = put(l, said, at, { ...box, middle: 516 }); leave(was, Math.min(at - 0.2, first(b, at) - swap(was))); was = b; s = Math.max(quiet, last(was) + 0.6) + 0.4;
    } else {
      const text = l.text as string, hit = find(c, text, before === 'mark' && !T.lines[i - 1].recording ? Math.max(since, now(s) - 0.2) : since) ?? find(c, text, since);
      if (!hit) { const rows = nearest(c, text, since); bad(where, `"text" is not on the recorded screen: "${text}" never stands on one row of "${name}" after its command`, `copy the words exactly as they are printed, from one row. ${rows.length ? 'The most similar rows are:' : `Nothing similar was printed. To see the screen: npm run screen -- ${name}`}${rows.map((x) => `\n        ${x}`).join('')}`, rows.length && [...rows[0]].length <= 48 ? [`terminal.${i + 1}.text`, rows[0]] : undefined); return; }
      const row = c.text[frameAt(c, hit.t).r[hit.row]], pad = hit.col > 0 && row[hit.col - 1] === ' ' && (row[hit.col + text.length] ?? ' ') === ' ' ? 1 : 0, x = hit.col - pad, n = [...text].length + 2 * pad, w = Math.max(44, (n + 3) / 0.8), k = w / 44, again = before === 'mark'; if (n > 50) bad(where, `"text" is ${text.length} letters long`, 'cover at most 48 letters: the part that matters');
      const wait = Math.min(2.2, Math.max(0.35, hit.t - step.enter)), M = again ? s : before === 'think' ? up(Math.max(quiet + 0.6, last(was) + 1.1), 4) : before === 'type' ? up(Math.max(enters[enters.length - 1] + wait, quiet - 0.4)) : up(Math.max(quiet + 0.5, last(was) + 1.1));
      if (again) { cuts.push(r(M)); const done = c.frames[c.frames.length - 1].t; reel(M, name, Math.max(hit.t, 0), r(Math.min(3.4, Math.max(1, (Math.min(done, next(c, hit.t), hit.gone) - hit.t) / (4 * BEAT)))), Math.min(hit.gone, next(c, hit.t))); }
      else if (now(M) < hit.t || now(M) > hit.gone - 0.1) { const pre = Math.max(0, Math.min(4 * BEAT, hit.t - step.enter - 0.05, M - Math.max(enters[enters.length - 1] + 0.5, reels[reels.length - 1].at))); if (pre > 0.1) { reel(M - pre, name, hit.t - pre, 1); checks.push([M - pre, M]); } reel(M, name, hit.t, 1, Math.min(hit.gone, next(c, hit.t))); }
      else { reels[reels.length - 1].stop = Math.min(reels[reels.length - 1].stop, hit.gone); if (before === 'type') checks.push([enters[enters.length - 1] + 0.1, M]); }
      moves.push({ at: r(again ? M : M - 0.55), len: again ? 0.001 : 0.75, to: { x: r(x + 0.4167 * w), y: r(hit.row + (l.show ? 2.4 : 1.2) * k), w: r(w), tilt: 9, turn: 0 } }); if (!again) sweeps.push([M - 0.55, -20]);
      clear(M); leave(was, M - (again ? 0.38 : 0.62)); const said = speak(id, l, M + (again ? 0.3 : 0.84)); was = put(l, said, M + 0.5, { ...box, max: 176, height: 190, lines: 1, y: 690 });
      s = Math.max(up(quiet + 0.1), up(last(was) + 0.7), M + 4 * BEAT); marks.push({ at: r(again ? M + 0.12 : M - 0.42), until: r(s), x, y: [[0, hit.row]], n, len: again ? 0.6 : 0.44, text, c: name }); if (!again || l.show) focus.push({ row: [[0, hit.row]], from: r(again ? M - 0.41 : M - 0.05), to: r(s) });
      if (T.lines[i + 1]?.do === 'think') marks[marks.length - 1].until = r(s - 0.1);
    }
    if (end && l.do !== 'type') { // no way out was typed: into the block where it is
      const m = l.do === 'mark' ? marks[marks.length - 1] : null, dive = way(up(Math.max(quiet + 0.3, s - BEAT))), q = reels[reels.length - 1], rec = Math.max(q.t0, Math.min(now(dive), q.stop - 0.05)), row = m ? frameAt(c, rec).r.findIndex((k) => c.text[k].includes(m.text)) : -1, [x, y] = m ? [m.x + m.n / 2 - 0.5, row < 0 ? m.y[0][1] : row] : cursorAt(c, rec); reel(dive, name, rec, 0); /* the recording stands still from here, so the block is where the camera goes */ if (m) m.until = r(t3 + 1); for (const f of focus) if (f.to >= s - 0.01) f.to = r(t3 + 1);
      clear(dive + 0.3); leave(was, dive + 0.05); moves.push({ at: r(dive), len: r(t3 - dive), to: { x: x + 0.5, y: y + 0.5, w: 0.8, tilt: 0.5, turn: 0 }, ease: 'dive' });
    }
  });
  report();
  // a recording never runs into its next command, or past the moment a highlighted text is gone: it is stretched, but typing keeps its pace
  for (let i = 0; i < reels.length; i++) {
    const q = reels[i], until = reels[i + 1]?.at ?? t3 + 0.3, long = until - q.at; if (!q.speed || q.t0 + long * q.speed <= q.stop - 0.04) continue;
    const typed = sessions[q.cast].steps.find((x) => x.enter > q.t0 && x.enter < q.stop - 0.04), at = typed ? q.at + (typed.enter + 0.02 - q.t0) / q.speed : until;
    if (typed && at < until - 0.1) reels.splice(i + 1, 0, { ...q, at: r(at), t0: r(typed.enter + 0.02) }); else q.speed = r(Math.max(0, (q.stop - 0.04 - q.t0) / long));
  }
  const recAt = (t: number) => { let q = reels[0]; for (const x of reels) if (x.at <= t + 1e-6) q = x; return q.t0 + Math.max(0, t - q.at) * q.speed; };
  for (const m of marks) { const c = sessions[m.c], y: P.Track = [], ids = new Set(c.text.flatMap((x, i) => (x.includes(m.text) ? [i] : []))); for (let f = Math.round((m.at - 0.2) * FPS); f / FPS < m.until - 0.002; f++) { const row = frameAt(c, recAt(f / FPS)).r.findIndex((q) => ids.has(q)); if (row >= 0 && (!y.length || y[y.length - 1][1] !== row)) y.push([r(f / FPS - 0.5 / FPS), row]); } if (y.length) { y[0][0] = 0; m.y = y; for (const q of focus) if (Math.abs(q.to - m.until) < 0.02) q.row = y; } }
  const locks = marks.filter((m) => m.y.length > 1).map((m) => ({ from: r(m.at - 0.12), to: m.until, y: m.y }));
  terminal = { view: view as unknown as P.View, moves, push: 0.012, reels: reels.map(({ stop: _, ...q }) => q), cuts, marks: marks.map(({ text: _, c: __, ...m }) => m), locks, blur, focus, colors: T.colors ?? {}, on: T.on ?? {} };
}

// ---- the room ---------------------------------------------------------------------------------------------------------------------
const c = (n: number) => t3 + n * BEAT, R = film.room.lines;
type Act = { do: 'scroll'; to: number } | { do: 'click'; x: number; y: number; hover?: string; image: string; panel?: number } | { do: 'drag'; image: string; x: number; x1: number; y: number; h: number };
const shot = (name: string, where: string): { image: string; steps: Act[] } => { const f = `public/web/${name}.json`; if (!existsSync(f)) { bad(where, `there is no screen "${name}"`, `add "${name}" to shots.json and run: npm run shots -- ${name}`); report(); } return json(f); };
type Mark = { kind: 'strokes' | 'image'; file?: string; aspect: number; strokes?: P.Logo['strokes']; dot?: P.Logo['dot']; plan?: boolean };
const drawn: Mark | null = film.logo && existsSync('data/logo.json') ? json('data/logo.json') : null;
const logo: P.Logo = drawn ? { kind: drawn.kind, file: drawn.file, aspect: drawn.aspect, unit: 1, strokes: drawn.strokes ?? [], dot: drawn.dot ?? null, arcs: drawn.plan ? [(drawn.strokes ?? [])[0].d, (drawn.strokes ?? [])[1].d] : ARCS } : { kind: 'block', aspect: 0.5, unit: 1, strokes: [], dot: null, arcs: ARCS };
const pics = R.some((l) => l.do === 'pictures') ? (existsSync('public/pictures/pictures.json') ? (json('public/pictures/pictures.json') as { before: string[]; after: string[] }) : (bad('room', 'the before-and-after pictures are missing', 'add "pictures" to shots.json and run: npm run shots -- pictures'), report(), null)) : null;
const plan3 = floor(logo, R.filter((l) => l.do === 'screen').length, pics?.before.length ?? 0), slabAt = plan3.slab;
const steps: P.Step[] = [], screens: P.Screen[] = []; let pictures: P.Pictures | null = null, F = 0, n = 0;
// The stage: when one of the lines is a scene of its own, every line gets a spot on the floor. The way leads from one to the
// next, turns a little each time, and ends where the logo will be. The block goes along.
const staged = R.some((l) => l.do in SCENES || l.do === 'timeline'), spots: P.Spot[] = [], bricks: P.Brick[] = [], fx: (Fx & { spot: P.Spot })[] = [], places: { screens: P.Spot[]; pictures: P.Spot[] } = { screens: [], pictures: [] }, BLOCK: Omit<P.Body, 'x' | 'z' | 'yaw'> = { y: 0, w: 0.56, h: 1.12, d: 0.12 }; let start: P.Body = { x: 0, z: 0, yaw: 0, ...BLOCK }; const goes: P.Walk[] = []; let sun = 26;
const chain_ = (i: number) => { let a = i; while (a > 0 && R[a].do === 'timeline' && R[a - 1].do === 'timeline') a--; let z = i; while (R[z + 1]?.do === 'timeline' && R[z].do === 'timeline') z++; return { a, z, list: R.slice(a, z + 1).flatMap((l) => l.items ?? []), before: R.slice(a, i).reduce((k, l) => k + (l.items?.length ?? 0), 0) }; };
if (staged) { // the scenes stand on part of a ring and look at its middle, where the block goes in the end
  const size = R.map((l, i): [number, number] => { if (l.do === 'timeline') return [2.4, station(chain_(i).list, false).x(Math.max(0, chain_(i).list.length - 1)) + 2.6]; const w = l.do in SCENES ? SCENES[l.do].wide(l) : l.do === 'pictures' ? 7 : 5; return typeof w === 'number' ? [w / 2, w / 2] : w; }), first = (i: number) => chain_(i).a === i, L = R.reduce((a, _, i) => a + (first(i) ? size[i][0] + size[i][1] + 0.9 : 0), 0), A = (Math.min(205, 38 * R.filter((_, i) => first(i)).length) * Math.PI) / 180, D = Math.max(15, L / A + 3); let run = 0;
  R.forEach((_, i) => { if (!first(i)) { spots.push(spots[i - 1]); return; } const w = size[i][0] + size[i][1] + 0.9, a = A * ((run + w / 2) / L - 0.5), p = { x: slabAt.x + D * Math.sin(a), z: slabAt.z - D * Math.cos(a), yaw: -a }; run += w; spots.push({ ...local(p, (size[i][0] - size[i][1]) / 2, 0), yaw: r(-a) }); });
}
const recap = staged && new Set(spots).size > 1;
const hash = (b: Buffer) => createHash('sha256').update(b).digest('hex').slice(0, 10);
/** A picture of the person's own, made ready for the film. */
const photo = (file: string, where: string) => {
  if (!existsSync(file)) { bad(where, `there is no picture "${file}"`, `put the file into this folder and write its path, or fetch a free one: npm run photo -- "what it shows"`); return null; } const image = `photos/${hash(readFileSync(file))}.jpg`, to = `public/${image}`; mkdirSync('public/photos', { recursive: true });
  try { if (!existsSync(to)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', file, '-frames:v', '1', '-vf', "scale='min(2400,iw)':'min(2400,ih)':force_original_aspect_ratio=decrease,format=rgba,split[a][b];[a]lutrgb=r=255:g=255:b=255:a=255[w];[w][b]overlay=format=auto", '-pix_fmt', 'yuvj420p', '-q:v', '2', to], { stdio: 'ignore' }); const [w, h] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', to]).toString().trim().split(',').map(Number); if (Math.max(w, h) < 700) hint(where, `the picture "${file}" is only ${w} x ${h} pixels and will look soft; 1600 or more is good`); return { image, w, h }; } catch { bad(where, `"${file}" is not a picture that can be read`, 'use a JPG, PNG or WebP file'); return null; }
};
const marks = (): Record<string, { image: string; aspect: number }> => (existsSync('data/marks.json') ? json('data/marks.json') : {});
/** A symbol, cut free by tools/logo.mjs. */
const mark = (file: string | undefined, where: string) => {
  const f = file ?? film.logo, m = f ? marks()[f] : null; if (m) return m;
  bad(where, f ? `there is no symbol "${f}"` : '"symbol" needs the picture of a symbol', 'a file in this folder, SVG or PNG: "image": "photos/symbol.svg". npm run things finds the real symbol of nearly everything. Without a symbol take another scene, for example "wave"'); return null;
};
/** A page photographed by npm run things, with its words. */
const page = (file: string | undefined, where: string): Web | null => {
  const about = file?.replace(/\.jpg$/, '.json') ?? ''; if (!file || !existsSync(file)) { bad(where, file ? `there is no page "${file}"` : '"page" needs a photographed page', 'a page that npm run things has photographed: "image": "photos/page-blog-google.jpg". An ordinary picture belongs into "photos"'); return null; } if (about === file || !existsSync(about)) { bad(where, `"${file}" is a picture and no page of the web`, 'show it with "do": "photos", or take a page that npm run things has photographed'); return null; }
  const d: { url: string; head?: string; words: Web['words'] } = json(about), image = `photos/${hash(readFileSync(file))}.jpg`; mkdirSync('public/photos', { recursive: true }); if (!existsSync(`public/${image}`)) copyFileSync(file, `public/${image}`); return { image, host: new URL(d.url).hostname.replace(/^www\./, ''), head: d.head ?? '', words: d.words };
};
/** The small symbol beside an answer: the one of the film, when it is not a long word. */
const badge = () => { const m = Object.values(marks()).find((x) => x.aspect > 0.55 && x.aspect < 1.75); return m?.image ?? (logo.kind === 'image' && logo.aspect > 0.55 && logo.aspect < 1.75 ? logo.file : undefined); };
/** The block goes to a scene, a touch ahead of the camera and on the same curve, so it stays in the picture all the way; at the very beginning it is there already, as large as always. */
const travel = (i: number, to: Partial<P.Body>, len = 1.3) => { if (!i) { start = { ...start, ...to, ...BLOCK, y: 0 }; goes.push({ at: r(c(0.35)), len: 0.9, to }); } else goes.push({ at: r(c(F + 0.1) - 0.05), len, to }); };
/** Words standing on a picture: one line, as large as its width allows. */
const standing = (l: Line, s: Said | null, t: number, from: number, max: number) => {
  const f = row(l), size = Math.min(max, f.size);
  const w = time(f.lines, s?.words ?? [], Math.max(t, from), onPaper, l.sync).lines[0]; let k = 0; for (const x of w) x.at = r(Math.max(x.at, from + 0.18 * k++)); return { line: w, size: r(size) };
};
/** The end card falls on the first beat of a bar; the camera keeps closing in on the last screen until it lifts off for it. */
/** A film that begins on the stage has music with an arc: calm, then the beat with the second scene, then everything. Bars are counted from that beat. */
const starts: number[] = []; let drop: number | null = null, lead = 0;
const barAfter = (f: number) => lead + 4 * Math.ceil((f + (recap ? 8 : 6) - 0.01 - lead) / 4), toCrane = recap ? 8.3 : 6.3;
/** The light comes from the side on which it is already nearly. */
const lit = (to: Partial<P.Pose>, v: { sun?: number; high?: number }, by: number) => { sun = by + (v.sun ?? 26); return { ...to, sun: r(sun - (to.head ?? 0)), high: v.high ?? 34 }; }, near = (want: number) => want + 360 * Math.round((sun - want) / 360);
let road: Extract<P.Brick, { do: 'timeline' }> | null = null;
/** Between two moves of a scene the camera does not wait, it glides on slowly: a picture that stands still looks broken. */
const flow = (first: number) => { for (let k = steps.length - 2; k >= first; k--) { const a = steps[k], t = a.at + Math.max(a.len * 0.5, a.len - 0.4), gap = steps[k + 1].at - t, by = Math.min(8, gap * 1.7); if (gap > 0.8) steps.splice(k + 1, 0, { at: r(t), len: r(gap + 0.35), to: { dist: r((a.to.dist as number) * (1 - by / 100)), head: r((a.to.head as number) + by), sun: r((a.to.sun as number) - by) }, ease: 'smooth' }); } };
const LINGER = 0.25; // seconds for which the things of a scene still stand when the camera has set off, so that it never looks at a bare floor
const CLOSE: [number, number, number][] = [[4.35, 0.06, 1.5], [4.2, 0, 1.52], [4.05, 0, 1.54], [4.05, 0, 1.54]];
R.forEach((l, i) => {
  const where = `room line ${i + 1}`, from = F + (i ? 0.1 : 0), end = i === R.length - 1, s = speak(`room-${i + 1}`, l, i ? c(from + 0.7) : Math.max(t3 - 0.9, 0.35)), voiced = (quiet - t3) / BEAT - from;
  const V = s?.at ?? c(from + 0.7), up1 = r(c(from + (i ? 0.3 : 0.5))); starts.push(r(c(F))); if (drop === null && staged && !film.hook && !film.terminal && c(F) - t3 >= 4.5) { drop = r(c(F)); lead = F % 4; }
  if (l.do === 'timeline') { // several lines go on along the same way
    const own = steps.length, g = chain_(i), here = l.items ?? [], st = station(g.list, g.list.some((x) => x.image)), new_ = g.a === i, ats = named(s, here, new_ ? up1 + 0.75 : c(from) + 0.5, 0.55).map((t, k) => (new_ && !k && t > up1 + 1.35 ? r(up1 + 0.75) : t)), b = put(l, s, V, { act: 'room', where, max: 112, width: 1600, height: 230, lines: 2, y: 84, from: c(from + 0.9) }), f = frame(4.5, st.h + 0.1, b, { least: 4.9, under: 0.42, foot: 0.9 }), D = f.dist, look2 = (k: number, more = {}) => ({ ...f, turn: -19, x: st.x(k) + 0.45, z: -0.3, down: 11, area: 7, ...more }), all = here.flatMap((x, k) => { const p = x.image ? photo(x.image, `${where}, item ${k + 1}`) : null; return [{ name: x.name, text: x.text, date: x.date, ...(p ? { image: p.image } : {}), x: st.x(g.before + k), at: r(ats[k] - 0.28) }]; });
    if (!here.length) { bad(where, '"timeline" needs "items"', 'one for each station: "items": [ { "date": "March 2023", "name": "Claude", "text": "The first one" }, ... ]'); return; }
    const by = near((spots[i].yaw * 180) / Math.PI + 26) - 26; if (new_) { travel(i, at_(spots[i], { x: -1.9, z: 0.36, yaw: 0.25, y: 0, w: 0.26, h: 0.56, d: 0.09 })); steps.push({ at: r(c(from)), len: i ? 1.25 : 1.5, to: lit({ ...view(spots[i], look2(0, { x: st.x(0) - 0.5, turn: -27, dist: D * 1.1 })) }, {}, by), ease: i ? 'swoop' : 'open' }); road = { do: 'timeline', spot: spots[i], up: up1, out: 0, items: [], w: st.w, h: st.h, line: [r(ats[0] - 0.95), 0] }; bricks.push(road); }
    here.forEach((_, k) => { const n0 = g.before + k, t = ats[k]; goes.push({ at: r(t - 0.8), len: 0.95, to: at_(spots[i], { x: st.stop(n0), z: 0.36 }), ease: 'glide' }); steps.push({ at: r(t - 0.85), len: 1.25, to: lit(view(spots[i], look2(n0)), {}, by) }); fx.push({ t: t - 0.75, k: 'slide', at: [st.x(n0), 0.2, 0.3], len: 0.8, spot: spots[i] }, { t: t - 0.28, k: 'rise', at: [st.x(n0), 0.6, -0.7], g: -1, spot: spots[i] }); }); (road as typeof road & object)!.items.push(...all);
    const shut = i === g.z, whole = shut && g.list.length > 3, z = Math.max(quiet, last(b) + 0.7, ats[ats.length - 1] + 1.3), long = Math.max(4, Math.ceil(((whole ? z + 3 : z + 0.35) - t3) / BEAT - from - 0.25)), out = r(c(from + long + (end ? 0.3 : 0.1)));
    if (whole) { const W = st.x(g.list.length - 1) + 3.1, { dist, y } = frame(W, st.h + 0.3, b, { least: 9, wide: 0.86, foot: b ? 0.86 : 0.8, under: 0.4 }); steps.push({ at: r(z - 0.1), len: 1.9, to: lit(view(spots[i], { dist, turn: -13, x: st.x(g.list.length - 1) / 2 + 0.3, y, z: 0, down: 15, area: W * 0.62 }), {}, by), ease: 'smooth' }, { at: r(z + 1.4), len: r(c(end ? barAfter(F + long) - toCrane + 1.5 : from + long + 0.5) - z - 1.4), to: lit(view(spots[i], { dist: dist * 0.94, turn: -6, x: st.x(g.list.length - 1) / 2 + 0.3, y, z: 0, down: 13, area: W * 0.62 }), {}, by), ease: 'smooth' }); }
    else { const n0 = g.before + here.length - 1, at = ats[ats.length - 1] + 0.1; steps.push({ at: r(at), len: r(Math.max(0.8, c(end ? barAfter(F + long) - toCrane + 1.5 : from + long + 0.5) - at)), to: lit(view(spots[i], look2(n0, { dist: D * 0.93, turn: -13, x: st.x(n0) + 0.6 })), {}, by), ease: 'smooth' }); }
    flow(own); leave(b, out - 0.15); if (road) { road.out = r(out + (end ? 0 : LINGER)); road.line[1] = r(Math.max(ats[ats.length - 1] + 0.2, road.line[0] + 0.5)); } F += long; return;
  }
  if (l.do in SCENES) {
    const words_: P.Block[] = [], p = SCENES[l.do].plan({ l, path: `room.${i + 1}`, where, spot: spots[i], go: c(from), up: up1, beat: BEAT, said: s, onPaper: readable(accent, '#fdfcfa', 3), photo, name: film.name, mark, page, badge, put: (o) => { const b = put(l, s, V, { act: 'room', where, max: 124, width: 1600, height: 250, lines: 2, ...o, from: c(from + 0.9) }); if (b) words_.push(b); return b; } }), deg = (spots[i].yaw * 180) / Math.PI, first = p.first.sun ?? 26, by = near(deg + first) - first, long = Math.max(5, Math.ceil(Math.max(voiced + 1.25, (p.need - t3) / BEAT - from) - 0.25)), out = r(c(from + long + (end ? 0.3 : 0.1))), until = c(end ? barAfter(F + long) - toCrane + 1.5 : from + long + 0.5), to = (v: typeof p.first) => lit(view(spots[i], v), v, by), arrive = i ? 1.3 : 1.5;
    const own = steps.length; travel(i, at_(spots[i], p.block)); steps.push({ at: r(c(from)), len: arrive, to: to(p.first), ease: i ? 'swoop' : 'open' }); let t = c(from) + arrive * 0.62; for (const [at, len, v, ease] of p.moves ?? []) { steps.push({ at: r(at), len: r(len), to: to(v), ease }); t = at + len * 0.8; } steps.push({ at: r(t), len: r(Math.max(0.6, until - t)), to: to(p.rest), ease: 'smooth' }); flow(own);
    for (const [at, len, v, ease] of p.walk ?? []) goes.push({ at: r(at), len: r(len), to: at_(spots[i], v), ease }); fx.push(...p.fx.map((x) => ({ ...x, spot: spots[i] }))); bricks.push({ ...p.brick, spot: spots[i], up: up1, out: r(out + (end ? 0 : LINGER)) } as P.Brick); for (const b of words_) leave(b, out - 0.15); if (l.note) note('room', l.note, l.do === 'crowd' && words_[0] ? words_[0].y + words_[0].lines.length * words_[0].size * LINE + 26 : 1000, c(from + 2.2), out - 0.1); F += long; return;
  }
  if (staged) { sun = near((spots[i].yaw * 180) / Math.PI + 26); travel(i, at_(spots[i], { x: l.do === 'pictures' ? 3.5 : 2.25, z: 0.5, yaw: -0.35, y: 0, w: 0.3, h: 0.62, d: 0.075 })); }
  if (l.do === 'pictures' && pics) {
    const m = pics.before.length, set = staged ? Array.from({ length: m }, (_, k) => { const x = (k - (m - 1) / 2) * 1.5; return { ...local(spots[i], x, x * x * 0.03), yaw: spots[i].yaw - x * 0.05 }; }) : plan3.pictures, a = set[Math.ceil(m / 2) - 1], b = set[Math.min(m - 1, Math.ceil(m / 2))], mid = { x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, yaw: (a.yaw + b.yaw) / 2 }, long = Math.max(5, Math.ceil(Math.max(voiced + 1.25, 2.7 + (m * 0.1282) / BEAT) - 0.25)), out = c(from + long);
    steps.push({ at: r(c(from)), len: 1.4, to: { ...facing(mid, 5.3, -7, 0, 0.78, 2), fov: 34 } }, { at: r(c(from + 2)), len: r(c(end ? barAfter(F + long) - toCrane - 0.3 : from + long + 0.607) - c(from + 2)), to: facing(mid, 4.7, 5, 0.1, 0.78, 2), ease: 'smooth' });
    const w = standing(l, s, c(from + 1.3), c(from + 1.2), 0.29); pictures = { ...pics, up: r(c(from + 1.05)), down: r(out), again: 0, turn: r(c(from + 2.7)), out: r(out), ...w }; if (staged) places.pictures = set; note('room', l.note, 958, c(from + 2.5), out - 0.05); F += long; return;
  }
  if (!shot(l.screen as string, where).steps.length) { // the same page twice, and nothing happens on it: nobody needs to see that
    const same = R.slice(0, i).findIndex((q) => q.do === 'screen' && !shot(q.screen as string, where).steps.length && readFileSync(`public/web/${q.screen}.jpg`).equals(readFileSync(`public/web/${l.screen}.jpg`)));
    if (same >= 0) bad(where, `"${l.screen}" is exactly the same picture as in line ${same + 1}, so the viewer sees nothing new`, `show something else: another page in "open" of "${l.screen}" in shots.json, or something that happens there ("steps" with a click or a scroll), then npm run shots -- ${l.screen}. Or take this line out`, [`room.${i + 1}`]);
  }
  const d = shot(l.screen as string, where), k = n++, stand = staged ? spots[i] : plan3.screens[k], up = c(from + (i ? 0.3 : 0.5)), changes: P.Change[] = [], pointer: P.Tap[] = []; let scroll: P.Screen['scroll'] = null, q = 0, need = 0, wasDo = '';
  const clicks = d.steps.filter((x) => x.do === 'click').length; let clicked = 0;
  for (const a of d.steps) {
    const least = { scroll: 2.2, drag: 2.65, click: 3.7 }[a.do]; q = wasDo ? q + { scroll: 4.6, drag: 1.4, click: 2.4 }[wasDo as 'scroll'] : least; let t = c(from + q); wasDo = a.do;
    if (a.do === 'scroll') { scroll = { at: r(t), len: 1.9, to: a.to }; need = q + 2.9; continue; }
    if (a.do === 'click') { if (++clicked === clicks && l.on && s) { t = Math.max(c(from + 2.6), wordAt(s, l, where)); q = (t - t3) / BEAT - from; } }
    if (!pointer.length) pointer.push({ t: r(Math.max(c(from + 1.1), t - 1.7 * BEAT)), x: r(Math.min(0.9, a.x + 0.12)), y: 1.12 });
    if (a.do === 'drag') { changes.push({ t: r(t), how: 'drag', image: a.image, x: a.x, x1: 1, y: a.y, h: a.h, len: 0.48 }); pointer.push({ t: r(t), x: a.x, y: a.y, down: true }, { t: r(t + 0.48), x: Math.min(0.985, a.x1), y: a.y, held: true }); need = q + 0.65; }
    else {
      pointer.push({ t: r(t - 0.3), x: a.x, y: a.y }, { t: r(t), x: a.x, y: a.y, down: true }); need = q + 2.1; if (a.hover) changes.push({ t: r(t - 0.36), how: 'cut', image: a.hover, x: 0, x1: 0, y: 0, h: 0, len: 0 });
      changes.push(a.panel ? { t: r(t + 0.05), how: 'panel', image: a.image, x: a.panel, x1: 1, y: 0, h: 1, len: 0.5 } : { t: r(t + 0.07), how: 'cut', image: a.image, x: 0, x1: 0, y: 0, h: 0, len: 0 });
    }
  }
  if (pointer.length) { const z = pointer[pointer.length - 1]; if (!z.held) pointer.push({ t: r(z.t + 1.3 * BEAT), x: r(Math.min(0.95, z.x + 0.03)), y: r(Math.min(1, z.y + 0.08)) }); pointer.push({ t: r(z.t + 2.7 * BEAT), x: r(Math.min(1, z.x + 0.06)), y: 1.25 }); }
  const long = Math.max(5, Math.ceil(Math.max(voiced + 1.25, need) - 0.25)), [dist, x, y] = end ? [3.95, 0, 1.56] : CLOSE[Math.min(3, k)], len = i ? (k === 1 ? 1.15 : 1.1) : 1.5, until = c(end ? barAfter(F + long) - toCrane + 1.5 : from + long + 0.5);
  steps.push({ at: r(c(from)), len, to: { ...facing(stand, 5.5, 9, 0, 1.24), fov: 30, lens: 0.05, area: 6, ...(staged ? { sun: r(sun - (stand.yaw * 180) / Math.PI - 9), high: 34 } : {}) }, ease: i ? 'swoop' : 'open' }, { at: r(c(from) + len * 0.62), len: r(until - c(from) - len * 0.62), to: { ...facing(stand, dist, 1.5, x, y), ...(staged ? { sun: r(sun - (stand.yaw * 180) / Math.PI - 1.5) } : {}) }, ease: 'smooth' }); if (staged) places.screens.push(spots[i]);
  screens.push({ image: d.image, up: r(up), out: r(c(from + long + (end ? 0.3 : 0.1))), changes, pointer, scroll, ...standing(l, s, c(from + 1.9), i ? c(from + 0.6) : c(1.9), 0.225) }); F += long;
});
report();

// ---- up and out: the plan of the room is inked in and becomes the mark; name, last sentence, address ---------------------------------
const card = barAfter(F), crane = card - toCrane, again = recap ? { at: r(c(crane + 0.7)), back: r(c(crane + 5)), leave: r(c(crane - 0.1)) } : null, late = recap ? 2 : 0, [nameLine, tag] = film.end.lines; if (screens.length && R[R.length - 1].do === 'screen') screens[screens.length - 1].out = r(c(crane + 0.3)); if (staged) goes.push({ at: r(c(crane - 0.1)), len: 1.9, to: { x: slabAt.x, z: slabAt.z, yaw: 0.35, ...BLOCK, ...(recap ? { w: 2.4, h: 4.8, d: 0.52 } : {}) } }); if (pictures && staged) (pictures as P.Pictures).again = again?.at ?? 1e9; else if (pictures) { const p = pictures as P.Pictures; p.again = r(c(crane + 0.7)); if (R[R.length - 1].do === 'pictures') { p.out = r(c(crane + 0.3)); p.down = r(c(crane - 0.4)); } }
const stays = staged && (R[R.length - 1].do in SCENES || R[R.length - 1].do === 'timeline'); if (stays) bricks[bricks.length - 1].out = again?.back ?? r(c(crane) + 0.1); // the last scene stays where it is while the camera rises, and the others come up around it
const ink = (() => { // the mark's box on the floor
  if (logo.kind === 'block') return { x: slabAt.x, z: slabAt.z, w: 6, h: 12 };
  if (logo.kind !== 'strokes') { const h = Math.min(16.5, (380 * 0.0569) / logo.aspect); return { x: 0, z: 0.38, w: h * logo.aspect, h }; }
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const box = (x: number, z: number, m: number) => { x0 = Math.min(x0, x - m); x1 = Math.max(x1, x + m); z0 = Math.min(z0, z - m); z1 = Math.max(z1, z + m); }; for (const s of logo.strokes) for (const p of trail(s.d, 60)) box(p.x, p.z, (s.width / 2) * 0.77); if (logo.dot) { const p = toWorld(logo.dot[0], logo.dot[1]); box(p.x, p.z, logo.dot[2] * 0.77); }
  return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, h: z1 - z0 };
})();
const alone = logo.kind === 'image' && logo.aspect >= 2.6; if (alone) { ink.h = Math.min(16.5, (1100 * 0.0569) / logo.aspect); ink.w = ink.h * logo.aspect; hint('logo', 'it is wide enough to hold the name, so the name is not written next to it'); }
const title = shown(nameLine).trim() || film.name, em1 = lineEm(title.split(/\s+/), face.strong, -0.045 + face.track) * 218, mw = ink.w / 0.0569, all = alone ? mw : mw + 56 + em1, k0 = Math.min(1, 1500 / all), PXU = 0.0569 / k0, left = 960 - (all * k0) / 2, markX = alone ? 960 : left + (mw * k0) / 2, dist = (1080 * PXU) / 2 / Math.tan(Math.PI / 12);
const cname = speak('end-1', nameLine, c(card)), ctag = speak('end-2', tag, Math.max(c(card + 3.5), quiet + 0.5)), size1 = Math.round(218 * k0 * 10) / 10;
if (!alone) blocks.push({ act: 'end', x: r(left + (mw + 56) * k0), y: r(416 - (BASE - face.cap / 2 + 0.0296) * size1), size: size1, weight: face.strong, tracking: r(-0.045 + face.track), color: INK, lines: [title.split(/\s+/).map((w, i) => ({ w, at: r((cname?.at ?? c(card)) + 0.05 + i * 0.12) }))] });
const tf = fit(tag.show ?? shown(tag) ?? '', { max: 104, width: 1560, height: 200, lines: 2 }), tb: P.Block = { act: 'end', x: 160, y: tf.lines.length > 1 ? 588 : 604 + (104 - tf.size) * 0.5, size: tf.size, color: INK, width: 1600, align: 'center', lines: time(tf.lines, ctag?.words ?? [], ctag?.at ?? c(card + 3.5), onPaper, tag.sync).lines }; blocks.push(tb);
const urlAt = Math.max(c(card + 6.6), quiet + 0.25), us = Math.min(44, 1500 / lineEm([film.url], face.light, -0.012 + face.track)), end = Math.max(c(card + 15), urlAt + 4.3); blocks.push({ act: 'end', x: 160, y: 826, size: Math.floor(us), weight: face.light, tracking: r(-0.012 + face.track), color: GREY, width: 1600, align: 'center', lines: [[{ w: film.url, at: r(urlAt) }]] });
const small = (line: string, y: number, max: number) => { const size = Math.min(max, 1500 / lineEm([line], face.light, -0.008 + face.track)); blocks.push({ act: 'end', x: 160, y, size: Math.floor(size), weight: face.light, tracking: r(-0.008 + face.track), color: GREY, width: 1600, align: 'center', lines: [[{ w: line, at: r(urlAt + 0.5) }]] }); };
if (film.not_by) small(`An independent film. Not made by ${film.not_by}.`, 968, 28);
const inFilm = JSON.stringify(film.room), owed = [...new Set([...taken().pictures, ...taken().more].filter((x) => x.thanks && inFilm.includes(`"${x.file}"`)).map((x) => x.thanks as string))]; if (owed.length) small(`Pictures: ${owed.slice(0, 3).join(', ')}${owed.length > 3 ? ' and others' : ''}`, film.not_by ? 1010 : 972, 24); // whoever asks to be named is named in the film itself
const hung = new Map<string, number[]>(); film.room.lines.forEach((l, i) => { if (l.do !== 'symbol') for (const x of new Set([l.image, ...(l.items ?? []).map((q) => q.image)])) if (x) hung.set(x, [...(hung.get(x) ?? []), i + 1]); }); for (const [x, at] of hung) if (at.length > 1) hint('pictures', `${x} is shown in room lines ${at.join(' and ')}. A picture is strong only once: take another one there, or leave "image" out`);
const want = asked(); if (want && want < 200 && Math.abs(end - want) > Math.max(6, want * 0.25)) hint('the length', `the wish asks for about ${want} seconds, and the film has ${Math.round(end)}. ${end > want ? `${want < 30 ? 'The shortest film takes about 30. ' : ''}Shorten sentences, or take the weakest scene out` : 'Add a scene'}`);
const frames = Math.round(end * FPS), push = { at: r(c(card - 0.4)), len: r(frames / FPS - 1.4 - c(card - 0.4)), by: 1.04 };
if (recap) { // the whole story once more, as a small world around the block
  const x0 = Math.min(slabAt.x, ...spots.map((p) => p.x)) - 5, x1 = Math.max(slabAt.x, ...spots.map((p) => p.x)) + 5, z0 = Math.min(...spots.map((p) => p.z)) - 4, z1 = Math.max(slabAt.z, ...spots.map((p) => p.z)) + 4, v = above(x1 - x0, z1 - z0, 1.5, null, 41, { foot: 0.93 });
  steps.push({ at: r(c(crane)), len: 2.5, to: lit({ ...v, x: r((x0 + x1) / 2), z: r((z0 + z1) / 2), head: 7, fov: 30, lens: 0.3, area: r(Math.max(x1 - x0, z1 - z0) * 0.62) }, { sun: 28.65, high: 36 }, near(28.65) - 28.65), ease: 'crane' }, { at: r(c(crane + 4.3)), len: 1.95, to: { x: r(ink.x + (960 - markX) * PXU), y: 0, z: r(ink.z + (540 - 416) * PXU), dist: r(dist * push.by), head: 0, down: 89.9, lens: 0, area: 13, sun: r(near(28.65)) }, ease: 'swoop' }, { at: push.at, len: push.len, to: { dist: r(dist) }, ease: 'push' });
  for (const [i, p] of spots.entries()) if (spots.indexOf(p) === i && !(stays && p === spots[spots.length - 1])) fx.push({ t: r(again!.at + 0.07 * (spots.length - 1 - i)), k: 'rise', at: [0, 0.5, 0], spot: p, g: 1 }); fx.push({ t: again!.back, k: 'sink', at: [0, 0, 0], spot: { x: slabAt.x, z: slabAt.z, yaw: 0 } });
} else steps.push({ at: r(c(crane)), len: 2.15, to: { x: logo.kind === 'block' ? 0 : r(ink.x), y: 0, z: logo.kind === 'block' ? 0.38 : r(ink.z), dist: 50, head: 0, down: 89.9, lens: 0, area: 13, ...(staged ? { sun: r(near(28.65)), high: 36 } : {}) }, ease: 'crane' }, { at: r(c(crane + 4.5)), len: 1.15, to: { x: r(ink.x + (960 - markX) * PXU), z: r(ink.z + (540 - 416) * PXU), dist: r(dist * push.by) } }, { at: push.at, len: push.len, to: { dist: r(dist) }, ease: 'push' });
const room: P.Room = {
  ...(staged ? { stage: { bricks, ...places, block: { from: start, moves: goes }, again } } : {}), logo, camera: { from: staged ? { x: r(start.x + Math.sin(start.yaw) * 0.06), y: 0.62, z: r(start.z + Math.cos(start.yaw) * 0.06), dist: 0.42, head: r((start.yaw * 180) / Math.PI), down: 0, fov: 30, lens: 0, area: 6, sun: steps[0].to.sun! + steps[0].to.head! - r((start.yaw * 180) / Math.PI), high: steps[0].to.high } : { x: slabAt.x + Math.sin(0.35) * 0.06, y: 0.62, z: slabAt.z + Math.cos(0.35) * 0.06, dist: 0.42, head: 20, down: 0, fov: 30, lens: 0, area: 6 }, steps }, screens, pictures, sink: r(c(crane + late + (logo.kind === 'block' ? 3.8 : logo.kind === 'image' ? 3.2 : 5))),
  ink: { at: logo.kind === 'strokes' ? logo.strokes.map((_, i) => r(c(crane + late + 2.9 + i * Math.min(0.6, 1.4 / logo.strokes.length)))) : [r(c(crane + late + 3.3))], len: 1.35, dot: r(c(crane + late + (logo.kind === 'block' ? 3.8 : 5.05))) }, mark: { x: r(ink.x), z: r(ink.z), size: r(ink.h) }, push,
};
report();

// ---- are any words cut off, or on top of each other? and which moments are worth a look? ------------------------------------------------
const seen = blocks.map((b) => {
  const wide = b.lines.map((l) => lineEm(l.map((w) => w.w), b.weight ?? face.weight, b.tracking ?? -0.035 + face.track) * b.size), w = Math.max(...wide), x0 = b.align === 'center' ? b.x + ((b.width as number) - w) / 2 : b.x, scene = { hook: t2, terminal: t3, room: c(card), end }[b.act];
  return { b, text: b.lines.flat().map((x) => x.w).join(' '), box: [x0, b.y + 0.08 * b.size, x0 + w, b.y + (b.lines.length - 1) * b.size * LINE + 0.98 * b.size], from: first(b, 0) - 0.17, full: last(b) + 0.5, gone: Math.min(scene, (b.out ?? 1e9) + 0.3 + 0.025 * words(b).length) };
});
seen.forEach((p, i) => {
  const [x0, y0, x1, y1] = p.box; if (x0 < 60 || x1 > 1862 || y0 < 36 || y1 > 1046) bad(`the words "${p.text}"`, `would reach outside the picture (${Math.round(x0)} to ${Math.round(x1)} across, ${Math.round(y0)} to ${Math.round(y1)} down)`, 'use fewer or shorter words, or remove "size"');
  for (const q of seen.slice(i + 1)) if (Math.min(p.gone, q.gone) - Math.max(p.from, q.from) > 0.12 && Math.min(x1, q.box[2]) - Math.max(x0, q.box[0]) > 4 && Math.min(y1, q.box[3]) - Math.max(y0, q.box[1]) > 4) bad(`the words "${p.text}" and "${q.text}"`, `would stand on top of each other at second ${Math.max(p.from, q.from).toFixed(1)}`, 'give the second line "wait": 0.5, or shorten the first');
});
const moments: { t: number; name: string; words?: { box: number[]; color: string; text: string }[] }[] = [], look1 = (t: number, name: string) => moments.push({ t, name });
for (const p of seen) if (p.b.weight !== face.light) look1(Math.min(p.full, (p.b.out ?? 1e9) - 0.01, p.gone - 0.02), `${p.b.act}: ${p.text}`);
if (hook) { const h = hook as P.Hook; look1(0.05, 'the first frame'); look1(h.rise + 2.3, 'hook: the pages stand'); if (h.strike !== null) look1(h.strike + 0.6, 'hook: struck through'); look1(h.tip + 1.7, 'hook: they fall'); look1(h.tip + 3.1, 'hook: one is left'); }
if (!hook) look1(0.01, 'the first frame'); if (terminal) { const T = terminal as P.Terminal; if (hook) look1(t2 - 1 / FPS, 'into the block'); look1(t2 + 0.7, 'terminal: the cursor'); for (const m of T.marks) look1(m.at + 0.75, 'terminal: highlighted'); look1(t3 - 0.45, 'out of the cursor'); } if (hook || terminal) look1(t3 - 1 / FPS, 'into the room');
screens.forEach((x, i) => { look1(x.up + 1.5, `room: screen ${i + 1}`); x.changes.filter((y) => y.len || !y.image.endsWith('h.jpg')).forEach((y) => look1(y.t + 0.7, `room: screen ${i + 1}, after the ${y.how === 'drag' ? 'drag' : 'click'}`)); if (x.scroll) look1(x.scroll.at + 1.4, `room: screen ${i + 1}, scrolled`); });
for (const b of bricks) { const out = Math.min(b.out, c(crane)), t = b.do === 'gate' ? b.open + 1.6 : b.do === 'order' || b.do === 'crowd' || b.do === 'wave' ? b.at + 1.9 : b.do === 'maze' ? b.fall + 1.2 : b.do === 'grow' ? b.splits[8] + 0.7 : b.do === 'symbol' ? b.at + 1.7 : b.do === 'page' && b.marks.length ? b.marks[b.marks.length - 1].at + b.marks[b.marks.length - 1].len + 0.4 : null; look1(b.up + 1.3, `room: ${b.do}`); if (t) look1(Math.min(t, out - 0.1), `room: ${b.do}, after`); else look1(out - 0.25, `room: ${b.do}, at the end`); if (b.do === 'timeline') b.items.forEach((x, k) => look1(Math.max(x.at + 0.35, Math.min(x.at + 1.2, (b.items[k + 1]?.at ?? 1e9) - 0.6)), `room: ${x.name ?? x.date ?? 'station'}`)); }
if (pictures) { const q = pictures as P.Pictures; look1(q.up + 1.1, 'room: the pictures before'); look1(q.turn + 1.9, 'room: the pictures after'); }
look1(c(card) - 1.7, 'the plan of the room'); look1(c(card) - 0.4, 'the mark'); look1(end - 0.05, 'the last frame');
for (const m of moments) { m.t = r(Math.min(end - 0.05, Math.max(0, m.t))); const w = seen.filter((p) => m.t > p.full - 0.25 && m.t < (p.b.out ?? 1e9) && m.t < p.gone).map((p) => ({ box: p.box.map(Math.round), color: p.b.color, text: p.text })); if (w.length) m.words = w; }
moments.sort((a, b) => a.t - b.t); report();
const plan: P.Plan = { name: film.name, fps: FPS, frames, beat: BEAT, t2: r(t2), t3: r(t3), card: r(c(card)), end: r(end), music, look, blocks, hook, terminal, room, voice: phrases, estimated: missing.length > 0 };
mkdirSync('data', { recursive: true }); writeFileSync('data/plan.json', JSON.stringify(plan)); writeFileSync('data/cues.json', JSON.stringify({ ...cues(plan, sessions, sweeps, checks, fx), track: tracks[music], mix: film.mix ?? {}, ...(drop === null ? {} : { drop, lift: starts.filter((t) => t - (drop as number) > 7.9 * BEAT && c(card) - t > 15 * BEAT).sort((a, b) => Math.abs(a - t3 - 0.6 * (c(card) - t3)) - Math.abs(b - t3 - 0.6 * (c(card) - t3)))[0] ?? null }) })); writeFileSync('data/words.json', JSON.stringify(seen.map((p) => ({ text: p.text, box: p.box.map(Math.round), from: r(p.from), to: r(p.gone) })))); writeFileSync('data/look.json', JSON.stringify(moments.filter((m, i) => !i || m.t - moments[i - 1].t > 0.04 || m.name.startsWith('the '))));

// ---- what was decided ------------------------------------------------------------------------------------------------------------
const clock = (t: number) => t.toFixed(2).padStart(6); console.log(`\n${film.name}: ${(frames / FPS).toFixed(1)} seconds${missing.length ? '  (voice still estimated: these times will move a little when it is recorded)' : ''}\n`);
const rows = phrases.map((p) => { const [a, i] = p.id.split('-'), l = film[a as 'hook']?.lines[+i - 1] as Line; return `${clock(p.t)} - ${clock(p.t + p.to - p.on)}  ${a.padEnd(8)} ${i}  ${l.do.padEnd(9)} says "${l.say}"${l.show ? `  shows "${shown(l)}"` : ''}`; }); console.log(rows.join('\n')); console.log(`\nscenes: ${hook ? `hook 0.00, ` : ''}${terminal ? `terminal ${t2.toFixed(2)}, ` : ''}room ${t3.toFixed(2)}, end card ${c(card).toFixed(2)}, end ${end.toFixed(2)}`);
if (!want && end > 95) hint('length', `${end.toFixed(0)} seconds is long for a launch film; 45 to 80 is best. Cut the weakest line`); if (!want && end < 30) hint('length', `${end.toFixed(0)} seconds is short`); report(true); // whoever asked for a length has had the note above
=====FILE tools/read.mjs 7db8cef6b89104ad=====
// npm run read -- "address" ["word"]: the text of a page, or only the passages with a word.
import { say } from './lib/say.mjs';
import { read } from './lib/web.mjs';

const [url, ...rest] = process.argv.slice(2), word = rest.join(' ').trim(); if (!/^https?:\/\//.test(url ?? '')) say.stop(url ? `"${url}" is no address of a page` : 'The address is missing', 'npm run read -- "https://en.wikipedia.org/wiki/Bicycle" "1885"');
const { text, wrong } = await read(url); if (wrong) say.stop(`${wrong[0].toUpperCase()}${wrong.slice(1)}: ${url}`, 'take another page about it: npm run find -- "words"');
if (/^\d+$/.test(word) && +word < 60) { const n = 9000, k = +word; console.log(text.slice((k - 1) * n, k * n)); say.done(`part ${k} of ${Math.ceil(text.length / n)}`); }
else if (word) { const low = text.toLowerCase(), out = []; let last = -1e9; for (let i = low.indexOf(word.toLowerCase()); i >= 0 && out.length < 14; i = low.indexOf(word.toLowerCase(), i + 1)) if (i > last + 420) { last = i; out.push(text.slice(Math.max(0, i - 200), i + 420).replace(/\s*\n\s*/g, ' / ')); } if (!out.length) say.stop(`"${word}" does not stand on this page`, 'look for another word, or run it without a word to see the whole text'); console.log(out.map((x) => `... ${x} ...`).join('\n\n')); say.done(`${out.length} passages with "${word}"`); }
else { console.log(text.slice(0, 9000)); say.done(text.length > 9000 ? `part 1 of ${Math.ceil(text.length / 9000)}. The next part: npm run read -- "${url}" 2   Only the passages with a word: npm run read -- "${url}" "word"` : 'this is the whole page'); }
=====FILE tools/record.mjs 5db14dae7618aeda=====
// npm run record [-- NAME ...]: types the steps of terminal.json into a real shell, like a person would, and keeps every
// state its screen goes through, cell by cell, with the real times. Nothing is acted: what is not printed is not in the film.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { userInfo } from 'node:os';
import { basename, relative, resolve } from 'node:path';
import xterm from '@xterm/headless';
import { misformed } from './lib/form.mjs';
import { asleep, job } from './lib/job.mjs';
import { readJson } from './lib/json.mjs';
import { remember } from './lib/key.mjs';
import { command } from './lib/place.mjs';
import { leaks } from './lib/private.mjs';
import { need, say } from './lib/say.mjs';
import { whereIs } from './lib/where.mjs';

const COLS = 96, ROWS = 46; // the film's camera moves are made for this size
const KEYS = { enter: '\r', escape: '\x1b', tab: '\t', space: ' ', backspace: '\x7f', up: '\x1b[A', down: '\x1b[B', right: '\x1b[C', left: '\x1b[D', 'ctrl-c': '\x03', 'ctrl-d': '\x04', 'ctrl-l': '\x0c', 'ctrl-u': '\x15' };
need('terminal.json', 'npm run next');
const args = process.argv.slice(2); if (args[0] !== '--work') { await job('record', 'tools/record.mjs', ['--work', ...args]); process.exit(0); } // the program may think for minutes
const { value: all, wrong } = readJson('terminal.json'); if (wrong) say.stop(wrong, 'correct this line'); const shape = misformed('terminal.json', all); if (shape) { console.log(shape); process.exit(1); }
const names = args.length > 1 ? args.slice(1) : Object.keys(all);
if (process.platform === 'win32') say.stop('Recording a terminal needs macOS or Linux', 'on Windows, do this whole project inside WSL (Ubuntu): run "wsl --install" once, open Ubuntu, and work there');
const py = spawnSync('python3', ['-c', 'import pty'], { stdio: 'ignore' }).status === 0 ? ['python3'] : ['uv', 'run', '--quiet', '--no-project'];
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));

// ---- the exact screen as rows of styled runs -------------------------------------------------------------------------------
const PAL = ['#0e0e0d', '#ec928b', '#93c99d', '#e3b46c', '#a3b8e6', '#c9a3d8', '#8fc7c9', '#bdbbb3', '#8d8b84', '#f2a9a2', '#a9dab3', '#f0c988', '#bccdf2', '#dbbde6', '#a9dcde', '#edece7'];
const two = (x) => x.toString(16).padStart(2, '0'), c256 = (n) => { if (n < 16) return PAL[n]; if (n > 231) return '#' + two(8 + (n - 232) * 10).repeat(3); n -= 16; const f = (x) => (x ? 55 + x * 40 : 0); return '#' + two(f(Math.floor(n / 36))) + two(f(Math.floor(n / 6) % 6)) + two(f(n % 6)); };
const recorder = (term) => {
  const styles = [], sid = new Map(), pool = [], rid = new Map(), id = (list, map, v) => { const k = JSON.stringify(v); if (!map.has(k)) { map.set(k, list.length); list.push(v); } return map.get(k); };
  const color = (c, fg) => { const v = fg ? c.getFgColor() : c.getBgColor(); return (fg ? c.isFgRGB() : c.isBgRGB()) ? '#' + v.toString(16).padStart(6, '0') : (fg ? c.isFgPalette() : c.isBgPalette()) ? c256(v) : null; };
  const rows = () => { const b = term.buffer.active; return Array.from({ length: ROWS }, (_, y) => {
    const line = b.getLine(b.viewportY + y), runs = []; let cur = null;
    for (let x = 0; x < COLS; x++) {
      const c = line?.getCell(x); if (!c || c.getWidth() === 0) { cur = null; continue; } let fg = color(c, true), bg = color(c, false); if (c.isInverse()) [fg, bg] = [bg ?? '#0e0e0d', fg ?? '#edece7'];
      const s = id(styles, sid, [fg, bg, c.isBold() ? 1 : 0, c.isDim() ? 1 : 0, c.isItalic() ? 1 : 0, c.isUnderline() ? 1 : 0]), ch = c.isInvisible() ? ' ' : c.getChars() || ' '; if (cur && cur[1] === s && [...ch].length === 1) cur[2] += ch; else runs.push((cur = [x, s, ch])); if ([...ch].length > 1) cur = null;
    }
    while (runs.length && !runs[runs.length - 1][2].trim() && !styles[runs[runs.length - 1][1]][1]) runs.pop(); return id(pool, rid, runs);
  }); };
  return { styles, pool, rows, text: () => rows().map((r) => { const a = new Array(COLS).fill(' '); for (const [x, , s] of pool[r]) [...s].forEach((ch, i) => { a[x + i] = ch; }); return a.join('').trimEnd(); }) };
};

/** What can serve as "until": a text from the last printed rows that is there only once, without digits, because they may change every time. */
const proof = (rows) => {
  const real = (x) => (x.match(/[a-z]/gi) ?? []).length > 3, all = rows.join('\n'), parts = [...rows].reverse().flatMap((r) => r.trim().split(/\s{2,}/).sort((a, b) => b.length - a.length)).filter(real);
  let s = parts.flatMap((x) => x.split(/\d[\d.,:]*/)).map((x) => x.trim()).find((x) => real(x) && all.split(x).length === 2) ?? parts[0]; while (s?.length > 44 && s.includes(' ')) s = s.slice(0, s.lastIndexOf(' ')); return s?.slice(0, 60);
};

const record = async (name) => {
  const job = all[name]; if (!job) say.stop(`terminal.json has no recording "${name}"`, `it has: ${Object.keys(all).join(', ')}`); if (!job.steps.length) say.stop(`"${name}" has no steps`, 'add "steps": [{"type": "your command", "until": "text that shows it is ready"}]');
  job.steps.forEach((s, i) => { if (s.type === undefined && s.paste === undefined && !s.key && !s.wait) say.stop(`"${name}" step ${i + 1} does nothing`, 'every step needs "type" (text to type), "paste", "key" (e.g. "ctrl-c") or "wait" (seconds)'); if (s.key && !KEYS[s.key]) say.stop(`"${name}" step ${i + 1}: the key "${s.key}" is unknown`, `use one of: ${Object.keys(KEYS).join(', ')}`); });
  const folder = resolve(job.folder ?? '.'); if (!existsSync(folder) || !statSync(folder).isDirectory()) say.stop(`The folder ${folder} does not exist`, `correct "folder" of "${name}" in terminal.json. It is seen from ${resolve('.')}`);
  const title = (f) => (existsSync(f) ? readJson(f).value?.name : undefined), mine = title('film.json'); if (job.prompt && mine && mine !== title('film.example.json') && job.prompt === Object.values(readJson('terminal.example.json').value ?? {})[0]?.prompt) say.stop(`"${name}": "prompt" is still "${job.prompt}", the folder of the example`, 'write a short folder name that fits your product; it stands before every command in the film', command(`${name}.prompt`, `~/${(job.folder && resolve(job.folder) !== resolve('.') ? basename(folder) : mine).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'demo'} $`, 'terminal.json'));
  const env = { ...process.env, TERM: 'xterm-256color', COLORTERM: 'truecolor', LANG: process.env.LANG?.includes('UTF') ? process.env.LANG : process.platform === 'darwin' ? 'en_US.UTF-8' : 'C.UTF-8', COLUMNS: `${COLS}`, LINES: `${ROWS}`, HISTFILE: '/dev/null', BASH_SILENCE_DEPRECATION_WARNING: '1', PROMPT_COMMAND: '', LC_MESSAGES: 'C', ...(job.env ?? {}) }; delete env.NO_COLOR; delete env.CI; for (const k of Object.keys(env)) if (/^(CLAUDE|npm_|INIT_CWD|NODE_OPTIONS)/.test(k)) delete env[k];
  const [where, sign] = (job.prompt ?? '$').trim().match(/^(.*?)\s*([$%>❯#]?)$/).slice(1); env.PS1 = `\\[${' '.repeat(COLS - 1)}\\r\\]${where ? `\\[\\e[90m\\]${where}\\[\\e[0m\\] ` : ''}${sign || '$'} `; /* the blanks wrap when the last output had no line end, so the prompt always begins a new row */ const sayPrompt = `${where ? `${where} ` : ''}${sign || '$'}`;
  const term = new xterm.Terminal({ cols: COLS, rows: ROWS, allowProposedApi: true, scrollback: 5000 }), rec = recorder(term), shell = spawn(py[0], [...py.slice(1), 'tools/lib/terminal.py', `${COLS}`, `${ROWS}`, folder, 'bash', '--noprofile', '--norc', '-i'], { env, stdio: ['pipe', 'pipe', 'inherit'] });
  let t0 = Date.now(), frames = [], inputs = [], lastKey = '', lastOut = Date.now(), over = false, busy = Promise.resolve(); const now = () => (Date.now() - t0) / 1000, send = (s) => shell.stdin.write(s);
  term.onData(send); // the emulator answers what programs ask a terminal
  shell.stdin.on('error', () => {}); shell.on('exit', () => { over = true; });
  shell.stdout.on('data', (d) => { const at = now(); lastOut = Date.now(); const s = d.toString('latin1'); if (s.includes('\x1b]11;?')) send('\x1b]11;rgb:0e0e/0e0e/0d0d\x07'); if (s.includes('\x1b]10;?')) send('\x1b]10;rgb:eded/ecec/e7e7\x07');
    busy = busy.then(() => new Promise((ok) => term.write(d, () => { const r = rec.rows(), b = term.buffer.active, c = [Math.min(COLS - 1, b.cursorX), b.cursorY], k = `${r}|${c}`; if (k !== lastKey) { lastKey = k; const f = frames[frames.length - 1], t = +Math.max(0, at).toFixed(4); if (f && t - f.t < 0.012) Object.assign(f, { r, c }); else frames.push({ t, r, c }); } ok(); }))); });
  const quiet = async (ms, limit) => { const end = Date.now() + limit; while (!over && Date.now() < end && Date.now() - lastOut < ms) await sleep(30); await busy; };
  await quiet(400, 8000); const failed = []; for (const c of job.setup ?? []) { send(`${c}\r`); await sleep(150); await quiet(700, 60000); send('echo "[setup $?]"\r'); await sleep(80); await quiet(200, 3000); const x = rec.text().filter(Boolean), i = x.findLastIndex((l) => /^\[setup \d+\]$/.test(l)); if (i > 0 && x[i] !== '[setup 0]') { failed.push(c); say.note(`the command ${JSON.stringify(c)} in "setup" of "${name}" failed: ${x.slice(0, i - 1).slice(-1)[0] ?? ''}`); } } send('clear\r'); await sleep(200); await quiet(400, 4000); if (over) say.stop('The shell ended before the recording began', `look at "setup" of "${name}" in terminal.json: one of its commands closes the shell`);
  t0 = Date.now(); frames = [{ t: 0, r: rec.rows(), c: [term.buffer.active.cursorX, term.buffer.active.cursorY] }]; lastKey = ''; await sleep(900);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, steps = [], shown = [];
  for (const [i, s] of job.steps.entries()) {
    if (over) say.stop(`The shell was closed before step ${i + 1} of "${name}"`, 'a step must not end the shell; leave "exit" out');
    if (s.wait) { await sleep(s.wait * 1000); if (s.type === undefined && s.paste === undefined && !s.key) continue; }
    if (s.key) { inputs.push([+now().toFixed(4), KEYS[s.key]]); send(KEYS[s.key]); await sleep(200); await quiet(600, 5000); continue; }
    if (s.clear) { send('\x0c'); await sleep(150); await quiet(300, 3000); }
    const type = +now().toFixed(4); for (const ch of s.type ?? '') { inputs.push([+now().toFixed(4), ch]); send(ch); await sleep((1000 / (s.speed ?? 16)) * (0.6 + 0.85 * rnd()) * (ch === ' ' ? 1.7 : 1)); }
    if (s.paste) { await sleep(350); inputs.push([+now().toFixed(4), s.paste]); const wrapped = term.modes.bracketedPasteMode; send(wrapped ? `\x1b[200~${s.paste}\x1b[201~` : s.paste); await sleep(250); }
    await sleep(480); await busy; const before = rec.text().join('\n'), enter = +now().toFixed(4); inputs.push([enter, '\r']); if (s.enter !== false) send('\r');
    const limit = Date.now() + (s.timeout ?? 60) * 1000, holds = () => { const x = rec.text().join('\n'); return x.includes(s.until) && (x.split(s.until).length > before.split(s.until).length || !before.includes(s.until)); };
    const fresh = () => { const x = rec.text(), old = new Set(before.split('\n')); return x.filter((l) => l && !old.has(l) && l.trim() !== sayPrompt); }, back = () => !/&\s*$/.test(s.type ?? '') && rec.text()[term.buffer.active.cursorY]?.trim() === sayPrompt && Date.now() - lastOut > 1500; // the prompt is back: nothing more will come
    if (s.enter !== false) { await sleep(300); await busy; const no = fresh().map((l) => /^bash: (?:line \d+: )?(.+?): (command not found|No such file or directory|Permission denied)/.exec(l)).find(Boolean); if (no && (s.type ?? s.paste).includes(no[1])) { const dir = no[2] === 'command not found' && whereIs(no[1], folder), near = dir && relative(folder, dir), at = dir && (near.startsWith('..') ? dir : `$PWD/${near}`) /* as in the example */; say.stop(`"${name}" step ${i + 1}: the terminal says "${no[1]}: ${no[2]}"`, at ? `the program is in ${dir}. Add this folder in "setup" of "${name}" in terminal.json: "export PATH=\\"${at}:$PATH\\""` : no[2] === 'command not found' ? `the shell starts clean, without personal settings. Add the folder of the program in "setup" of "${name}" in terminal.json: "export PATH=\\"/full/path/bin:$PATH\\""` : `correct "type" in terminal.json. The shell starts in ${folder}`, at ? command(`${name}.setup`, [`export PATH="${at}:$PATH"`, ...(job.setup ?? []).filter((x) => !failed.includes(x))], 'terminal.json') : undefined); } }
    if (s.until) { while (!over && Date.now() < limit) { await busy; if (holds() || back()) break; await sleep(60); } if (!holds()) { const rows = fresh(), p = proof(rows); console.log(rec.text().filter(Boolean).map((l) => `   | ${l}`).join('\n')); say.stop(`"${name}" step ${i + 1}: "${s.until}" was not printed${back() ? ', and the command has finished' : ` within ${s.timeout ?? 60} seconds`}. The screen above is what was there instead`, 'copy "until" from what the program really prints (one row, letter by letter), or correct the command, or give a longer "timeout"', p ? command(`${name}.${i + 1}.until`, p, 'terminal.json') : undefined); } }
    const seen = now(); await quiet((s.quiet ?? 1.2) * 1000, s.until ? 5000 : Math.max(5000, limit - Date.now())); const last = frames[frames.length - 1].t; steps.push({ type, enter, seen: +seen.toFixed(3), settled: +Math.max(enter + 0.05, last).toFixed(3) }); shown.push(rec.text()); await sleep(s.enter === false ? 200 : 700);
  }
  await busy; shell.stdin.end(); setTimeout(() => shell.kill('SIGKILL'), 1500).unref(); if (asleep()) say.stop('The computer fell asleep during the recording, so the recording has a hole. It was not saved', 'keep the computer open and plugged in, then run the same command again');
  const flat = rec.pool.map((r) => r.map((x) => x[2]).join('')).join('\n') + '\n' + job.steps.map((s) => `${s.type ?? ''}${s.paste ?? ''}`).join('\n'), bad = leaks(flat, job.allow);
  if (bad.length) say.stop(`The recording "${name}" shows ${bad.map((b) => `${b.what} (${b.found})`).join(', ')}, which everybody would see in the film. It was not saved`, `for a home folder: copy what the command needs to a neutral folder such as /tmp/demo and set "folder": "/tmp/demo". For a key or an address: use example data. If it is meant to be public, add it to "allow": ["..."] of "${name}"`);
  const me = userInfo().username; if (me.length > 3 && new RegExp(`\\b${me.replace(/\W/g, '.')}\\b`).test(flat)) say.note(`"${name}" shows the word "${me}", which is the user name on this computer. If that is not wanted, use a command that does not print it`);
  mkdirSync('public/casts', { recursive: true }); const file = `public/casts/${name}.json`; writeFileSync(file, JSON.stringify({ cols: COLS, rows: ROWS, styles: rec.styles, pool: rec.pool, frames, inputs, steps })); remember('terminal.json', all, name);
  console.log(`\n${file}: ${frames.length} states in ${now().toFixed(1)} s, ${steps.length} typed command${steps.length === 1 ? '' : 's'}`);
  steps.forEach((s, i) => { console.log(`\n--- the screen after command ${i + 1} ("${`${job.steps.filter((x) => x.type !== undefined || x.paste !== undefined)[i].type ?? ''}`.slice(0, 60)}"), done ${(s.settled - s.enter).toFixed(1)} s after Enter. Copy the words for "text" of a "mark" from here:`); console.log(shown[i].map((l, y) => (l ? `${String(y).padStart(3)} | ${l}` : '')).filter(Boolean).join('\n')); });
};
for (const n of names) await record(n);
say.done(`recorded: ${names.join(', ')}`); process.exit(0);
=====FILE tools/render.mjs 3f2fdc7d01a63510=====
// npm run look       pictures of every moment that matters, on sheets to look at; each is checked: can its words be read?
// npm run preview    the whole film with sound, small and rough, made to be watched
// npm run film       the film at full quality. It is drawn in parts and goes on where it stopped; then it is checked
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { bundle } from '@remotion/bundler';
import { openBrowser, renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { headless } from './lib/browser.mjs';
import { job } from './lib/job.mjs';
import { pictureKey, soundKey } from './lib/key.mjs';
import { free as memory, gentle } from './lib/machine.mjs';
import { command } from './lib/place.mjs';
import { need, page, say } from './lib/say.mjs';

const args = process.argv.slice(2), work = args[0] === '--work', mode = work ? args[1] : args[0], ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { maxBuffer: 1e9 }), json = (f) => JSON.parse(readFileSync(f, 'utf8'));
if (!['look', 'preview', 'film'].includes(mode)) say.stop(`render.mjs does not know "${mode ?? ''}"`, 'use: npm run look, npm run preview or npm run film');
if (!work) {
  need('film.json', 'npm run next'); const r = spawnSync(process.execPath, ['tools/plan.mjs'], { encoding: 'utf8' }); if (r.status !== 0) { process.stdout.write(r.stdout + r.stderr); process.exit(r.status ?? 1); } const { estimated } = json('data/plan.json');
  if (mode === 'film' && estimated) say.stop('The voice of this film is not recorded yet, or a line has been changed since', 'run first: npm run voice');
  if (mode !== 'look' && estimated) say.note('this preview has no voice yet; make it with: npm run voice');
  await job(mode, 'tools/render.mjs', ['--work', mode]); process.exit(0);
}

if (mode !== 'look') { const r = spawnSync(process.execPath, ['tools/sound.mjs', '--work'], { stdio: 'inherit' }); if (r.status !== 0) process.exit(r.status ?? 1); }
const plan = json('data/plan.json'), M = await gentle(), { gl } = M, chromiumOptions = { gl, ...(gl === 'swangle' ? { flags: { 'enable-unsafe-swiftshader': true } } : {}) }, common = { chromiumOptions, logLevel: 'error', timeoutInMilliseconds: M.soft ? 600000 : 120000 };
const key = pictureKey(), site = `out/.work/${key}`;
mkdirSync(site, { recursive: true }); for (const d of readdirSync('out/.work')) if (d !== key) rmSync(join('out/.work', d), { recursive: true, force: true }); // the parts of an older version of the film are of no use
const serveUrl = existsSync(`${site}/site/index.html`) ? join(process.cwd(), site, 'site') : await bundle({ entryPoint: join(process.cwd(), 'src/index.tsx'), outDir: join(process.cwd(), site, 'site'), symlinkPublicDir: process.platform !== 'win32', enableCaching: false /* it would leave 290 MB behind with every film */ });
const clock = (s) => (s > 5400 ? `${(s / 3600).toFixed(1)} hours` : s > 100 ? `${Math.round(s / 60)} minutes` : `${Math.max(1, Math.round(s))} seconds`);

/** Single pictures, several at once. list: [{ f, to }] */
const stills = async (list, inputProps, more = {}) => {
  const todo = [...list], open = () => openBrowser('chrome', { chromiumOptions, logLevel: 'error' }), one = async () => { let b = await open(), composition = await selectComposition({ serveUrl, id: 'film', inputProps, puppeteerInstance: b, ...common }); for (let x; (x = todo.shift()); ) for (let k = 0; ; k++) try { await renderStill({ composition, serveUrl, frame: x.f, output: x.to, inputProps, puppeteerInstance: b, overwrite: true, imageFormat: 'png', ...common, ...more }); break; } catch (e) { if (k > 1) throw e; await b.close({ silent: true }).catch(() => {}); b = await open(); composition = await selectComposition({ serveUrl, id: 'film', inputProps, puppeteerInstance: b, ...common }); } await b.close({ silent: true }); };
  await Promise.all(Array.from({ length: Math.min(M.tabs, 4, list.length) }, one));
};

/** The whole film as one silent file, drawn in parts by several browsers at once. */
const picture = async (dir, inputProps, { size, nth = 1, scale = 1, crf, format }) => {
  mkdirSync(dir, { recursive: true }); const n = plan.frames, list = []; for (let a = 0; a < n; a += size) list.push([a, Math.min(n, a + size) - 1]); const file = (i) => `${dir}/part-${String(i).padStart(3, '0')}.mp4`, len = ([a, z]) => Math.ceil((z - a + 1) / nth), total = list.reduce((s, x) => s + len(x), 0), todo = list.map((_, i) => i).filter((i) => !existsSync(file(i)));
  let done = list.reduce((s, x, i) => s + (todo.includes(i) ? 0 : len(x)), 0); const before = done, t0 = Date.now(), live = new Map(); if (done) console.log(`  ${done} of ${total} frames are already there`); let told = Date.now() - 12000;
  const tell = () => { const now = done + [...live.values()].reduce((a, b) => a + b, 0), v = (now - before) / ((Date.now() - t0) / 1000); if (v > 0) console.log(`  picture: ${now} of ${total} frames, ${v.toFixed(v < 3 ? 2 : 0)} a second, about ${clock((total - now) / v)} left`); told = Date.now(); };
  const workers = Math.max(1, Math.min(todo.length, Math.ceil(M.tabs / 2))), concurrency = Math.max(1, Math.floor(M.tabs / workers)), full = Math.max(workers, Math.min(todo.length, Math.ceil(M.most / 2)));
  let busy = workers; const tight = () => { if (busy < 2 || !todo.length || memory() > 2.5) return false; busy--; say.note('other programs need the memory now, so fewer pictures are drawn at a time until there is room again'); return true; }; // one browser less gives about 3 GB back
  const run = async (start) => {
    let b = null; for (let i; !tight() && (i = todo.shift()) !== undefined; ) for (let k = 0; ; k++) try {
      b ??= await openBrowser('chrome', { chromiumOptions, logLevel: 'error' }); const composition = await selectComposition({ serveUrl, id: 'film', inputProps, puppeteerInstance: b, ...common }), tmp = file(i).replace('.mp4', '.tmp.mp4');
      await renderMedia({ composition, serveUrl, codec: 'h264', outputLocation: tmp, inputProps, frameRange: list[i], everyNthFrame: nth, scale, muted: true, imageFormat: format, ...(format === 'jpeg' ? { jpegQuality: 90 } : {}), crf, x264Preset: 'fast', pixelFormat: 'yuv420p', colorSpace: 'bt709', concurrency: k ? 1 : concurrency, puppeteerInstance: b, overwrite: true, ...common, onProgress: ({ encodedFrames }) => { live.set(i, encodedFrames); if (Date.now() - told > 20000) tell(); } });
      renameSync(tmp, file(i)); live.delete(i); done += len(list[i]); if (busy < full && todo.length > 1 && memory() > 7) { busy++; start(); } break; // there is room again: one browser more
    } catch (e) { live.delete(i); await b?.close({ silent: true }).catch(() => {}); b = null; if (k > 2) throw new Error(`frames ${list[i].join(' to ')} could not be drawn: ${e.message}`); }
    await b?.close({ silent: true }).catch(() => {});
  };
  await new Promise((ok, no) => { let on = 0; const start = () => { on++; run(start).then(() => { if (!--on) ok(); }, no); }; for (let i = 0; i < workers; i++) start(); });
  tell(); writeFileSync(`${dir}/list.txt`, list.map((_, i) => `file '${file(i).split('/').pop()}'`).join('\n')); ff('-f', 'concat', '-safe', '0', '-i', `${dir}/list.txt`, '-c', 'copy', `${dir}/picture.mp4`);
  const got = +execFileSync('ffprobe', ['-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', `${dir}/picture.mp4`]).toString().replace(/\D/g, ''); if (got !== total) { rmSync(dir, { recursive: true, force: true }); say.stop(`The parts hold ${got} frames instead of ${total}`, 'run the same command again; it starts afresh'); } return `${dir}/picture.mp4`;
};

if (mode === 'look') {
  const L = json('data/look.json').map((m) => ({ ...m, f: Math.min(plan.frames - 1, Math.round(m.t * plan.fps)) })), id = (m) => `${String(m.f).padStart(4, '0')}-${m.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40).replace(/-$/, '')}`; rmSync('out/look', { recursive: true, force: true }); mkdirSync('out/look', { recursive: true }); mkdirSync(`${site}/bare`, { recursive: true });
  const t0 = Date.now(); await stills(L.map((m) => ({ f: m.f, to: `out/look/${id(m)}.png` })), { passes: M.soft ? 8 : 32, sound: false, words: true }); const told = L.filter((m) => m.words); await stills(told.map((m) => ({ f: m.f, to: `${site}/bare/${m.f}.png` })), { passes: M.soft ? 4 : 12, sound: false, words: false });
  const lum = (r, g, b) => { const f = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); }, bad = [], film = json('film.json'), plain = (x) => [x ?? ''].flat().join(' ').replace(/\*/g, '').trim();
  const line = (text) => { for (const act of ['hook', 'terminal', 'room', 'end']) { const k = (film[act]?.lines ?? []).findIndex((l) => plain(l.note) === text); if (k >= 0) return { fix: `the small line "note" of ${act} line ${k + 1} cannot be read on this picture. Take it out there, or put it into another line`, run: `npm run set -- ${act}.${k + 1}.note` }; const i = (film[act]?.lines ?? []).findIndex((l) => plain(l.show ?? l.say) === text), w = film[act]?.lines[i]?.wait ?? 0; if (i >= 0 && act === 'room' && !['screen', 'pictures'].includes(film.room.lines[i].do)) return { fix: `make "show" of room line ${i + 1} shorter: 2 to 4 words` }; if (i >= 0) return { fix: `change "show" of ${act} line ${i + 1} (shorter, or broken into a list of lines), choose another "text" to mark there, or let it come later with "wait"`, run: w < 1.5 ? command(`${act}.${i + 1}.wait`, w + 0.5) : undefined }; } return { fix: 'make these words shorter in film.json' }; };
  for (const m of told) { // what stands behind the words?
    const px = ff('-i', `${site}/bare/${m.f}.png`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-');
    for (const w of m.words) { const [x0, y0, x1, y1] = w.box.map((v, i) => Math.max(0, Math.min(i % 2 ? 1079 : 1919, v))), own = lum(...[1, 3, 5].map((i) => parseInt(w.color.slice(i, i + 2), 16))), c = []; let edge = 0, n = 0; const y8 = (o) => 0.2126 * px[o] + 0.7152 * px[o + 1] + 0.0722 * px[o + 2];
      for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1 - 3; x += 2) { const o = (y * 1920 + x) * 3, l = lum(px[o], px[o + 1], px[o + 2]); c.push((Math.max(l, own) + 0.05) / (Math.min(l, own) + 0.05)); if (Math.abs(y8(o) - y8(o + 9)) > 38) edge++; n++; }
      c.sort((a, b) => a - b); const low = c[Math.floor(c.length * 0.02)], busy = (100 * edge) / n; if (process.env.LOOK_NUMBERS) console.log(`  ${m.t.toFixed(2)} contrast ${low.toFixed(1)}, edges ${busy.toFixed(2)} %  ${w.text}`); const see = `see out/look/${id(m)}.png`; if (low < 3) bad.push({ what: `second ${m.t.toFixed(1)}: "${w.text}" is hard to read (contrast ${low.toFixed(1)}, at least 3 is needed), ${see}`, ...line(w.text) }); else if (busy > 0.8) bad.push({ what: `second ${m.t.toFixed(1)}: something stands behind "${w.text}", ${see}`, ...line(w.text) }); }
  }
  for (const m of L) { // an empty picture? and at the cuts between scenes: is the block in the middle, so that no cut can be seen?
    const cut = /^into the (block|room)$/.test(m.name), g = ff('-i', `out/look/${id(m)}.png`, '-vf', `${cut ? 'crop=iw/3:ih/3,' : ''}scale=192:108`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'), n = g.length / 3, a = [0, 0, 0], v = [0, 0, 0]; g.forEach((x, i) => { a[i % 3] += x / n; }); g.forEach((x, i) => { v[i % 3] += (x - a[i % 3]) ** 2 / n; });
    const plain = Math.max(...v) < 1, brand = plain && a.every((x, i) => Math.abs(x - parseInt(plan.look.accent.slice(1 + i * 2, 3 + i * 2), 16)) < 6);
    if (cut && !brand) bad.push({ what: `second ${m.t.toFixed(1)}: the cut to the next scene would be seen, see out/look/${id(m)}.png`, fix: 'run npm run look again. If it stays, a file in src/ was changed: npm run next names it and says how to get it back' }); else if (plain && !cut && !/the plan of the room|the mark/.test(m.name)) bad.push({ what: `second ${m.t.toFixed(1)} (${m.name}): the picture is empty, see out/look/${id(m)}.png`, fix: 'if it is a screen of the app, take its picture again, with "wait": "a text from the finished page" in shots.json. Otherwise run npm run look again' });
  }
  const b = await headless(), p = await b.newPage({ viewport: { width: 1956, height: 1000 } }), sheets = []; // the sheets, with captions
  for (let s = 0; s * 12 < L.length; s++) { const part = L.slice(s * 12, s * 12 + 12); await p.setContent(`<body style="margin:0;background:#222;color:#fff;font:600 21px system-ui,sans-serif"><div id="g" style="display:grid;grid-template-columns:repeat(3,640px);gap:12px;padding:6px">${part.map((m) => `<div><img width="640" height="360" src="data:image/jpeg;base64,${ff('-i', `out/look/${id(m)}.png`, '-vf', 'scale=960:-1', '-q:v', '3', '-f', 'mjpeg', '-').toString('base64')}"><div style="padding:3px 4px;white-space:nowrap;overflow:hidden;width:630px">${m.t.toFixed(1)} s &nbsp;${m.name.replace(/</g, '&lt;')}</div></div>`).join('')}</div></body>`); const to = `out/look/sheet-${s + 1}.jpg`; await p.locator('#g').screenshot({ path: to, type: 'jpeg', quality: 86 }); sheets.push(to); }
  await b.close(); console.log(`${L.length} pictures in ${clock((Date.now() - t0) / 1000)}. ${bad.length ? '' : `The words can be read in all ${told.length} places that have words.`}`); if (bad.length) { console.log(`\n${bad.length} thing${bad.length > 1 ? 's' : ''} to fix:\n${bad.map((x, i) => `${i + 1}. ${x.what}\n    FIX: ${x.fix}${x.run ? `\n    or run: ${x.run}` : ''}`).join('\n')}\n`); process.exit(1); }
  writeFileSync('data/looked.json', JSON.stringify({ key, sheets })); say.done(`now LOOK at ${sheets.join(', ')} (or let a person look):\n\n${page('references/steps.md', '- [ ] All words', 'Something is wrong?').split('\n').filter((l) => (film.terminal || !/In the terminal/.test(l)) && (film.room?.lines?.some((x) => x.do === 'screen') || !/The app's screens|After a click/.test(l))).join('\n')}\n\n      Something is wrong? Correct the line in film.json, or take the picture again. Then: npm run next`); process.exit(0);
}
if (mode === 'preview') {
  const v = await picture(`${site}/preview`, { passes: M.soft ? 4 : 10, sound: false, words: true }, { size: 480, nth: 2, scale: 0.5, crf: 16, format: 'jpeg' }); ff('-i', v, '-i', 'public/audio/mix.wav', '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', 'out/preview.mp4'); writeFileSync('data/previewed.json', JSON.stringify({ key, sound: soundKey() })); say.done('out/preview.mp4 is ready: small and a little rough, but with the real timing and sound. A person should watch it now, before the full film is drawn'); process.exit(0);
}
const passes = +(process.env.PASSES ?? (M.soft ? 16 : 64)), name = plan.name.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'film', to = `out/${name}.mp4`; if (M.soft) say.note('this computer has no graphics chip the browser can use, so drawing takes long and is done with fewer passes; a Mac with an Apple chip or a computer with a graphics card gives the full quality');
const free = Number(execFileSync('df', ['-k', '.']).toString().trim().split('\n').pop().trim().split(/\s+/)[3]) / 1e6; if (free < 3) say.stop(`Only ${free.toFixed(1)} GB of the disk is free, 3 are needed`, 'free some space, then run npm run film again');
const v = await picture(`${site}/film-${passes}`, { passes, sound: false, words: true }, { size: 240, crf: 5, format: 'png' }); console.log('  putting picture and sound together');
ff('-i', v, '-i', 'public/audio/mix.wav', '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'libx264', '-preset', 'slow', '-crf', '15', '-profile:v', 'high', '-level', '4.2', '-refs', '4', '-maxrate', '50M', '-bufsize', '62M', '-pix_fmt', 'yuv420p', '-g', '120', '-x264-params', 'aq-mode=3', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv', '-c:a', 'aac', '-b:a', '320k', '-ar', '48000', '-movflags', '+faststart', '-metadata', `title=${plan.name}`, `${to}.part.mp4`); renameSync(`${to}.part.mp4`, to);
writeFileSync('data/film.json', JSON.stringify({ file: to, key, sound: soundKey(), passes, size: statSync(to).size })); say.done(`the film is ${to} (${(statSync(to).size / 1e6).toFixed(0)} MB). Next: npm run verify`); process.exit(0);
=====FILE tools/screen.mjs c15519dd479196c7=====
// npm run screen -- NAME [SECOND]: prints what a recording shows at a second (default: at its end).
import { readFileSync } from 'node:fs';
import { need, say } from './lib/say.mjs';
const [name, at] = process.argv.slice(2); if (!name) say.stop('Which recording?', 'npm run screen -- NAME [SECOND]'); const f = `public/casts/${name}.json`; need(f, `npm run record -- ${name}`);
const c = JSON.parse(readFileSync(f, 'utf8')), t = at === undefined ? 1e9 : +at, fr = [...c.frames].reverse().find((x) => x.t <= t) ?? c.frames[0];
console.log(`${name} at ${fr.t.toFixed(2)} s (of ${c.frames[c.frames.length - 1].t.toFixed(1)}); commands: ${c.steps.map((s, i) => `${i + 1}: typed ${s.type.toFixed(1)}, Enter ${s.enter.toFixed(1)}, done ${s.settled.toFixed(1)}`).join(' | ')}`);
fr.r.forEach((r, y) => { const a = new Array(c.cols).fill(' '); for (const [x, , s] of c.pool[r]) [...s].forEach((ch, i) => { a[x + i] = ch; }); const l = a.join('').trimEnd(); if (l) console.log(`${String(y).padStart(3)} | ${l}`); });
=====FILE tools/script.mjs df135235a80ed6f3=====
// npm run script: the film as a text to read aloud, with questions a good director asks. npm run script -- good: it stays so.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { need, say } from './lib/say.mjs';

need('film.json', 'npm run next'); const f = JSON.parse(readFileSync('film.json', 'utf8')), plain = (x) => [x ?? ''].flat().join(' ').replace(/\*/g, '');
if (process.argv[2] === 'good') { mkdirSync('data', { recursive: true }); writeFileSync('data/reviewed.json', JSON.stringify({ good: true })); say.done('the text stays as it is. Next: npm run next'); process.exit(0); }
for (const act of ['hook', 'terminal', 'room', 'end']) (f[act]?.lines ?? []).forEach((l, i) => console.log(`${act} ${i + 1}, ${l.do}: ${l.say ? `"${plain(l.say)}"` : '(nobody speaks)'}${l.show ? `   on the screen: ${plain(l.show)}` : ''}${l.items ? `\n      ${l.items.map((x) => [x.date, x.name, x.back && `-> ${x.back}`, x.text].filter(Boolean).join(' ')).join(' | ')}` : ''}`));
say.done('this is the text of the film');
=====FILE tools/set.mjs 795b86479a5fad3e=====
// npm run set -- terminal.2.show "New words": changes one place in film.json and nothing else. Lines are counted from 1.
// Without a value it takes the field out, or the whole line (npm run set -- terminal.2). The other two files work in the same
// way when they are named first: npm run set -- terminal.json check.1.until "3 dead links".
import { writeFileSync } from 'node:fs';
import { readJson } from './lib/json.mjs';
import { get, pretty, put } from './lib/place.mjs';
import { need, say } from './lib/say.mjs';

const args = process.argv.slice(2), file = ['film.json', 'terminal.json', 'shots.json'].includes(args[0]) ? args.shift() : 'film.json', [path, ...rest] = args, text = rest.join(' ');
const HOW = { 'film.json': 'npm run set -- terminal.2.show "New words". That is "show" in the second line of the terminal scene', 'terminal.json': 'npm run set -- terminal.json check.1.until "3 dead links". That is "until" in the first step of the recording "check"', 'shots.json': 'npm run set -- shots.json screens.list.wait "dead links". That is "wait" of the screen "list"' }[file];
need(file, 'npm run next'); if (!path) say.stop('It has to know what to change', `write it like this: ${HOW}`); const { value: all, wrong } = readJson(file); if (wrong) say.stop(wrong, `correct this line in ${file} by hand`);
const key = path.split('.').at(-1), top = path.split('.')[0]; if (file === 'film.json' && rest.length && ['mix', 'voice', 'look'].includes(top) && !all[top]) all[top] = {}; // groups that may be missing
let value = rest.length ? text : undefined; const LISTS = /^(\d+|show|items|answer|look|title|page|lines|facts|sync|colors|seeds|hook|terminal|room|end|mix|voice|setup|env|allow|hide|steps|before|screens|pictures|fill|click)$/, NUMBERS = /^(value|copies|size|gain|wait|hold|step|timeout|quiet|width|scroll|top)$/;
if (/^\s*[[{]/.test(text) && (LISTS.test(key) || !path.includes('.'))) { try { value = JSON.parse(text); } catch (e) { say.stop(`The value is not valid JSON: ${e.message}`, 'put it in single quotes, with double quotes inside: npm run set -- hook.page.title \'["Two short", "lines"]\''); } }
else if (/^(clear|enter|dark|phone|best)$/.test(key) && /^(true|false)$/.test(text)) value = text === 'true'; else if ((NUMBERS.test(key) || top === 'mix') && text.trim() && !Number.isNaN(+text)) value = +text;
const was = get(all, path); if (value === undefined && was === undefined) say.stop(`There is nothing at ${path} in ${file}`, `write it like this: ${HOW}`); if (!put(all, path, value)) say.stop(`There is no place ${path} in ${file}`, `write it like this: ${HOW}`);
if (value !== undefined && JSON.stringify(was) === JSON.stringify(value)) say.note(`${path} was ${JSON.stringify(was)} already, so nothing has changed. If a tool has stopped because of it, another value is needed`);
writeFileSync(file, `${pretty(all)}\n`); say.done(value === undefined ? `${path} is taken out of ${file} (it was ${JSON.stringify(was)})` : `${path} in ${file} is now ${JSON.stringify(value)}`); console.log('      Next: npm run next');
=====FILE tools/shots.mjs e86d746ce4bdf44e=====
// npm run shots [-- NAME ...]: opens the real app and takes the pictures shots.json asks for: each screen, and what it looks
// like after every click, drag or scroll, with the places the pointer went to. `npm run shots -- login` lets a person sign in.
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { headless } from './lib/browser.mjs';
import { misformed } from './lib/form.mjs';
import { job } from './lib/job.mjs';
import { readJson } from './lib/json.mjs';
import { remember } from './lib/key.mjs';
import { closest, command } from './lib/place.mjs';
import { leaks } from './lib/private.mjs';
import { need, say } from './lib/say.mjs';
import { repaired } from './lib/where.mjs';

const W = 2040, H = 1290, IN_FILM = 1690; // a picture's size; how many pixels wide it stands in the film
need('shots.json', 'npm run next');
const args = process.argv.slice(2); if (args[0] !== '--work') { await job('shots', 'tools/shots.mjs', ['--work', ...args]); process.exit(0); }
const { value: S, wrong } = readJson('shots.json'); if (wrong) say.stop(wrong, 'correct this line'); const shape = misformed('shots.json', S); if (shape) { console.log(shape); process.exit(1); }
const wanted = args.slice(1), sleep = (ms) => new Promise((ok) => setTimeout(ok, ms)), FFMPEG = ['-v', 'error', '-y'], ff = (...a) => execFileSync('ffmpeg', [...FFMPEG, ...a], { maxBuffer: 1e9 });
mkdirSync('public/web', { recursive: true });

if (wanted[0] === 'login') { // a person signs in by hand; only the cookies are kept, in this folder
  const url = S.base ?? Object.values(S.screens ?? {})[0]?.open; let b; try { b = await chromium.launch({ channel: 'chrome', headless: false }); } catch { say.stop('Google Chrome is needed to sign in by hand', 'install Google Chrome, or point "open" at a page that needs no sign-in'); }
  const c = await b.newContext(), p = await c.newPage(); await p.goto(url); console.log('A browser window is open. Sign in there, then close the window.'); let state = null; while (!p.isClosed()) { try { state = await c.storageState(); } catch { break; } await sleep(700); } writeFileSync('.login.json', JSON.stringify(state)); await b.close().catch(() => {}); say.done('signed in; the session is kept in .login.json (never share this file)'); process.exit(0);
}

/** What changed between two pictures, as shares of the picture: [left, top, right, bottom], or null. */
const changed = (a, b) => { const w = 408, h = 258, raw = (f) => ff('-i', f, '-vf', `scale=${w}:${h}`, '-f', 'rawvideo', '-pix_fmt', 'gray', '-'), p = raw(a), q = raw(b); let x0 = w, x1 = -1, y0 = h, y1 = -1, n = 0; for (let i = 0; i < w * h; i++) if (Math.abs(p[i] - q[i]) > 3) { n++; const x = i % w, y = (i / w) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return n < 12 ? null : [x0 / w, y0 / h, (x1 + 1) / w, (y1 + 1) / h]; };
const blank = (f) => { const p = ff('-i', f, '-vf', 'scale=204:129', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'); let m = 0, v = 0; for (const x of p) m += x; m /= p.length; for (const x of p) v += (x - m) ** 2; return Math.sqrt(v / p.length) < 2.2; };
/** How far to the right there is something to see, as a share of the picture. */
const reach = (f) => { const w = 408, h = 258, p = ff('-i', f, '-vf', `scale=${w}:${h}`, '-f', 'rawvideo', '-pix_fmt', 'gray', '-'); for (let x = w - 2; x > 0; x--) { let n = 0; for (let y = 0; y < h; y++) if (Math.abs(p[y * w + x] - p[y * w + x + 1]) > 10) n++; if (n > 1) return (x + 2) / w; } return 1; };
const size = (f) => execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f]).toString().trim().split(',').map(Number);

// ---- pictures the person already has ------------------------------------------------------------------------------------------
/** A picture of a phone stands upright on a plain ground. Returns where it stands, as shares of the whole picture. */
const phone = async (f, out) => { const b = await headless(), p = await b.newPage({ viewport: { width: W, height: H } }); await p.setContent(`<body style="margin:0;height:${H}px;background:#e9e7e1;display:grid;place-items:center"><img style="height:${H - 110}px;border-radius:66px;box-shadow:0 34px 90px #0000003d" src="data:image/${extname(f).slice(1).toLowerCase().replace('jpg', 'jpeg')};base64,${readFileSync(f).toString('base64')}"></body>`); await p.locator('img').evaluate((i) => i.decode()); const r = await p.locator('img').boundingBox(); await p.screenshot({ path: `public/web/${out}`, type: 'jpeg', quality: 95 }); await b.close(); return { x: r.x / W, y: r.y / H, w: r.width / W, h: r.height / H }; };
const own = async (name, d) => {
  for (const f of [d.image, d.then].filter(Boolean)) if (!existsSync(f)) say.stop(`"${name}": the picture ${f} does not exist`, 'write its path as seen from this folder');
  const fit = (f, out) => { const [w, h] = size(f), top = d.top ?? 0, tall = h / w > H / W * 1.02; if (w < 1400) say.note(`"${name}": ${f} is only ${w} pixels wide and will look soft; 2000 or more is best`); ff('-i', f, '-vf', d.scroll || !tall ? `scale=${W}:-2${d.scroll ? '' : `,crop=${W}:min(ih\\,${H}):0:0,pad=${W}:${H}:0:0:white`}` : `crop=iw:iw*${H}/${W}:0:(ih-iw*${H}/${W})*${top},scale=${W}:${H}`, '-q:v', '2', `public/web/${out}`); };
  if (d.phone) { const at = await phone(d.image, `${name}.jpg`); if (!d.then) return []; if (!Array.isArray(d.click)) say.stop(`"${name}" has "then" but no "click"`, 'add "click": [0.5, 0.4], the place that is touched, as shares of the width and height of the phone picture'); await phone(d.then, `${name}-1.jpg`); return [step(`public/web/${name}.jpg`, null, `public/web/${name}-1.jpg`, at.x + d.click[0] * at.w, at.y + d.click[1] * at.h, name)]; }
  fit(d.image, `${name}.jpg`); const steps = []; if (d.scroll) { const [, h] = size(`public/web/${name}.jpg`); if (h < H * 1.15) say.stop(`"${name}": the picture is not tall enough to scroll`, 'take a picture of the whole page, or leave "scroll" out'); steps.push({ do: 'scroll', to: +Math.min(1 - H / h, (d.scroll * W) / 1000 / h).toFixed(4) }); }
  if (d.then) { if (!Array.isArray(d.click)) say.stop(`"${name}" has "then" but no "click"`, 'add "click": [0.5, 0.4], the place that is clicked, as shares of the width and height'); fit(d.then, `${name}-1.jpg`); steps.push(step(`public/web/${name}.jpg`, null, `public/web/${name}-1.jpg`, d.click[0], d.click[1], name)); }
  return steps;
};
const step = (base, hover, after, x, y, name, what = `the place ${x.toFixed(2)}, ${y.toFixed(2)}`, out) => { const c = changed(hover ?? base, after); if (!c) say.stop(`"${name}": nothing changes when ${what} is clicked`, 'click something that opens or changes a visible part of the page, wait for the change with "wait": "a text that appears", or take this step out', out); const side = c[0] > 0.3 && c[2] > 0.97 && c[3] - c[1] > 0.7; return { do: 'click', x: +x.toFixed(4), y: +y.toFixed(4), ...(hover ? { hover: hover.replace('public/', '') } : {}), image: after.replace('public/', ''), ...(side ? { panel: +c[0].toFixed(4) } : {}) }; };

// ---- pictures of the running app -----------------------------------------------------------------------------------------------
const texts = (page, css) => page.evaluate((css) => [...document.querySelectorAll(css)].filter((e) => e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && (e.innerText || e.placeholder || '').trim()).map((e) => (e.innerText || e.placeholder).trim().split('\n')[0].slice(0, 50)), css).then((l) => l.filter((x, i, a) => a.indexOf(x) === i));
/** The words one can read in the picture, for everybody who cannot see it. */
const seen = {}, READ = 'h1,h2,h3,th,caption,label,legend,button,a,p,td,li', visible = (page) => page.evaluate((css) => [...document.querySelectorAll(css)].filter((e) => { const r = e.getBoundingClientRect(); return e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && r.top < innerHeight - 8 && r.bottom > 8 && r.left < innerWidth - 8 && r.right > 8; }).map((e) => (e.innerText || '').trim().split('\n')[0].slice(0, 44)), READ).then((l) => l.filter((x, i, a) => /\p{L}/u.test(x) && a.indexOf(x) === i)).catch(() => []);
const change = (at, v) => (v ? command(at, v, 'shots.json') : undefined);
const find = async (page, q, name, at) => { // visible text first, then CSS ("css=...")
  const list = q.startsWith('css=') ? [page.locator(q.slice(4))] : [page.getByRole('button', { name: q, exact: true }), page.getByRole('link', { name: q, exact: true }), page.getByRole('tab', { name: q, exact: true }), page.getByLabel(q, { exact: true }), page.getByPlaceholder(q, { exact: true }), page.getByText(q, { exact: true }), page.getByText(q)];
  for (let i = 0; i < 25; i++) { for (const l of list) { const seen = l.filter({ visible: true }); if (await seen.count()) return seen.first(); } await sleep(200); }
  const near = await texts(page, 'button,a,[role=button],[role=tab],input,select,summary,label'), other = await texts(page, 'td,li,p,h1,h2,h3'), drag = at?.endsWith('.drag'); return say.stop(`"${name}": "${q}" is not on the page ${page.url()}`, `use a text that is really there, or "css=SELECTOR". ${drag ? 'The page says' : 'These can be clicked'}: ${(drag ? other : [...near, ...other]).slice(0, 24).map((x) => `"${x}"`).join(', ') || 'nothing (is the page empty or still loading?)'}`, at && change(at, (drag ? null : closest(q, near)) ?? closest(q, other)));
};
/** Waits until nothing is loading any more, also when a click leads to another page: at most 6 seconds for data, 45 for a page. */
const calm = async (page) => { const t0 = Date.now(), main = (r) => { try { return r.isNavigationRequest() && r.frame() === page.mainFrame(); } catch { return false; } }; for (let quiet = 0; quiet < 4; ) { await sleep(100); const t = Date.now() - t0; if (t > 45000 || (t > 6000 && ![...page.open].some(main))) break; quiet = page.open.size ? 0 : quiet + 1; } await page.waitForLoadState('load', { timeout: 45000 }); };
const settle = async (page, w, at) => { for (let i = 0; ; i++) try {
  await calm(page); if (typeof w === 'number') await sleep(w * 1000); else if (w) { const q = w.startsWith('css=') ? page.locator(w.slice(4)) : page.getByText(w); try { await q.filter({ visible: true }).first().waitFor({ timeout: 20000 }); } catch { const l = await texts(page, 'h1,h2,h3,th,caption,label,legend,button,a,p,td,li'); say.stop(`"${w}" did not appear on ${page.url()} within 20 seconds`, `"wait" must be a text from the finished page, letter by letter. The page shows: ${l.slice(0, 16).map((x) => `"${x}"`).join(', ') || 'nothing'}`, at && change(at, closest(w, l.filter((x) => x !== w)) ?? l.find((x) => x !== w))); } await calm(page); }
  await page.evaluate((css) => { if (!document.getElementById('launch-film')) { const s = document.createElement('style'); s.id = 'launch-film'; s.textContent = css; document.documentElement.append(s); } return document.fonts.ready.then(() => 0); }, page.css); await sleep(350); return;
} catch (e) { if (i > 4 || !/context was destroyed|navigat/i.test(e.message)) throw e; } }; // the page changed while we looked at it: look again
const press = async (el, click) => { await el.evaluate((e) => e.closest('[target]')?.removeAttribute('target')); await click(); }; // a link must not open a new tab, nobody would see it
const act = async (page, a, name, at) => { if (a.click) { const el = await find(page, a.click, name, `${at}.click`); await press(el, () => el.click()); } if (a.fill) await (await find(page, a.fill[0], name)).fill(a.fill[1]); if (a.press) await page.keyboard.press(a.press); if (a.open) await page.goto(new URL(a.open, S.base ?? page.url()).href); if (a.scroll) await page.evaluate((y) => { const e = document.elementFromPoint(innerWidth / 2, innerHeight / 2); let q = e; while (q && q.scrollHeight <= q.clientHeight + 4) q = q.parentElement; (q && q !== document.body ? q : document.scrollingElement).scrollBy(0, y); }, a.scroll); await settle(page, a.wait, `${at}.wait`); };
const photograph = async (browser, name, d) => {
  const width = Math.round(d.width ?? S.width ?? 1020), height = Math.round((width * H) / W), context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: W / width, bypassCSP: true, colorScheme: d.dark ?? S.dark ? 'dark' : 'light', reducedMotion: 'reduce', ...(existsSync('.login.json') ? { storageState: '.login.json' } : {}) }), page = await context.newPage(); page.open = new Set(); page.on('request', (r) => { if (!/^(data|blob):/.test(r.url()) && !['eventsource', 'websocket', 'media'].includes(r.resourceType())) page.open.add(r); }); for (const e of ['requestfinished', 'requestfailed']) page.on(e, (r) => page.open.delete(r));
  const url = new URL(d.open ?? '/', S.base ?? undefined).href; try { const r = await page.goto(url, { waitUntil: 'load', timeout: 45000 }); if (r && r.status() >= 400) { await page.goto(S.base ?? new URL('/', url).href).catch(() => {}); const l = (await page.evaluate(() => [...document.querySelectorAll('a[href]')].filter((e) => e.origin === location.origin).map((e) => e.pathname + e.search))).filter((x, i, a) => a.indexOf(x) === i); say.stop(`"${name}": ${url} answers with error ${r.status()}`, `correct "open". ${l.length ? `The start page leads to: ${l.slice(0, 16).join(', ')}` : 'The start page has no links to other pages'}. If the page needs a sign-in: npm run shots -- login`, change(`screens.${name}.open`, closest(d.open ?? '/', l))); } } catch (e) { say.stop(`"${name}": ${url} cannot be opened (${e.message.split('\n')[0]})`, 'start the app first, or let this tool start it: "start": "npm run dev" at the top of shots.json'); }
  page.css = `*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important;caret-color:transparent!important}${[...(S.hide ?? []), ...(d.hide ?? [])].map((q) => `${q}{visibility:hidden!important}`).join('')}`;
  const here = `screens.${name}`; await settle(page, d.wait, `${here}.wait`); for (const [i, a] of (d.before ?? []).entries()) await act(page, a, name, `${here}.before.${i + 1}`); await page.mouse.move(2, height - 2); await sleep(120);
  const shoot = async (file, more = {}) => { await page.screenshot({ path: `public/web/${file}`, type: 'jpeg', quality: 94, ...more }); return `public/web/${file}`; }, steps = [], list = d.steps ?? [];
  const first = list[0]?.click ?? list[0]?.drag; if (first) { const el = await find(page, first, name, `${here}.1.${list[0].click ? 'click' : 'drag'}`), r = await el.boundingBox(); if (r && (r.y < 0 || r.y + r.height > height)) { await el.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await sleep(300); say.note(`"${name}": "${first}" stands further down, so the page is scrolled there before the first picture`); } }
  const read = async () => { const texts = await page.evaluate(() => { const n = {}, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let all = ''; while (w.nextNode()) { const e = w.currentNode.parentElement, s = w.currentNode.data.trim(), r = e?.getBoundingClientRect(); if (!s || !r || r.bottom < 0 || r.top > innerHeight || r.width < 2 || getComputedStyle(e).visibility === 'hidden') continue; const f = Math.round(parseFloat(getComputedStyle(e).fontSize)); n[f] = (n[f] ?? 0) + s.length; all += s + '\n'; } return { n, all }; }), bad = leaks(texts.all, S.allow ?? []); if (bad.length) say.stop(`"${name}" shows ${bad.map((b) => `${b.what} (${b.found})`).join(', ')}, which everybody would see in the film`, 'use example data, hide it with "hide": ["css selector"], or add it to "allow": ["..."] at the top of shots.json if it is public'); return texts; }, texts = await read();
  const total = Object.values(texts.n).reduce((a, b) => a + b, 0); let half = 0, common = 16; for (const [f, k] of Object.entries(texts.n)) { half += k; if (half >= total / 2) { common = +f; break; } } const px = (common * IN_FILM) / width; if (total > 20 && px < 21) say.note(`"${name}": most of its text is ${common} px and would be ${px.toFixed(0)} px high in the film, hard to read. Set "width": ${Math.max(480, Math.floor((common * IN_FILM) / 24 / 20) * 20)} for this screen to bring it closer`);
  const scroll = list.find((x) => x.scroll); if (scroll && list.length > 1) say.stop(`"${name}" scrolls and does something else`, 'a screen either scrolls or is clicked; make two screens of it');
  if (scroll) {
    let far = Math.round(Math.min(scroll.scroll, height * 1.6)); await page.setViewportSize({ width, height: height + far }); await sleep(400);
    const end = await page.evaluate(() => Math.max(0, ...[...document.querySelectorAll('body *')].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || /^(IMG|SVG|CANVAS|VIDEO)$/i.test(e.tagName)).map((e) => e.getBoundingClientRect()).filter((b) => b.width && b.height).map((b) => b.bottom))); // where the content stops
    if (end + 48 < height + far) { far = Math.round(end + 48 - height); if (far < 100) say.stop(`"${name}": the page is not long enough to scroll: ${far < 20 ? 'all of it is seen at once' : `only ${far} pixels are hidden`}`, 'leave "scroll" out, open a longer page, or set a smaller "width"'); say.note(`"${name}": the page ends after ${far} pixels, so it scrolls ${far} instead of ${scroll.scroll}`); await page.setViewportSize({ width, height: height + far }); await sleep(300); }
    await read(); await shoot(`${name}.jpg`); steps.push({ do: 'scroll', to: +(far / (height + far)).toFixed(4) }); }
  else await shoot(`${name}.jpg`); if (blank(`public/web/${name}.jpg`)) say.stop(`"${name}" is an empty page`, 'wait for something that is on the finished page: "wait": "a text from it"');
  const right = reach(`public/web/${name}.jpg`), better = Math.max(640, Math.ceil((width * Math.min(0.97, right + 0.03)) / 20) * 20), empty = `"${name}": the right ${Math.round(100 - right * 100)} % of the picture`; if (right < 0.74 && better < width) { // half of the page is empty: a smaller one is filled
    if (list.length || d.before?.length) say.note(`${empty} are empty. With a smaller page it is filled: ${command(`screens.${name}.width`, better, 'shots.json')}`);
    else { await page.setViewportSize({ width: better, height: Math.round((better * H) / W) }); await sleep(500); const less = (await read()).all.length < 0.85 * texts.all.length; // but not when it would push the interesting part out at the bottom
      if (!less && d.width === undefined) { await context.close(); say.note(`${empty} were empty, so the page is ${better} wide now instead of ${width}. If you want it as it was: ${command(`screens.${name}.width`, width, 'shots.json')}`); return photograph(browser, name, { ...d, width: better }); } }
  }
  let last = `public/web/${name}.jpg`, k = 0; seen[name] = { first: await visible(page) };
  for (const a of list) {
    if (a.scroll) continue; if (!a.click && !a.drag) say.stop(`"${name}": the step ${JSON.stringify(a)} does nothing`, 'steps are {"click": "text on a button"}, {"drag": "a sentence to select"} or {"scroll": 600}; anything that has to happen before the picture belongs in "before"');
    k++; const el = await find(page, a.click ?? a.drag, name, `${here}.${list.indexOf(a) + 1}.${a.click ? 'click' : 'drag'}`); const r = await el.boundingBox(); if (!r || r.y + r.height > height || r.y < 0) say.stop(`"${name}": "${a.click ?? a.drag}" is outside the visible part of the page`, 'choose something that is in the picture at that moment, set a larger "width", or make two screens of it');
    if (a.click) { const x = r.x + Math.min(r.width / 2, 160), y = r.y + r.height / 2; await page.mouse.move(x, y); await sleep(200); const hover = await shoot(`${name}-${k}h.jpg`), over = changed(last, hover); await press(el, async () => { await page.mouse.down(); await page.mouse.up(); }); await settle(page, a.wait, `${here}.${list.indexOf(a) + 1}.wait`); await read(); const after = await shoot(`${name}-${k}.jpg`); steps.push(step(last, over ? hover : null, after, x / width, y / height, name, `"${a.click}"`, command(`${here}.${list.indexOf(a) + 1}`, undefined, 'shots.json'))); last = after; }
    else { const x0 = r.x + 1, x1 = r.x + r.width - 1, y = r.y + Math.min(r.height / 2, 14); await page.mouse.move(x0, y); await page.mouse.down(); await page.mouse.move((x0 + x1) / 2, y, { steps: 6 }); await page.mouse.move(x1, y, { steps: 6 }); await page.mouse.up(); await settle(page, a.wait); const after = await shoot(`${name}-${k}.jpg`); if (!changed(last, after)) say.stop(`"${name}": nothing changes when "${a.drag}" is dragged over`, 'drag works where the app marks the selected text; otherwise use a click'); steps.push({ do: 'drag', image: after.replace('public/', ''), x: +(x0 / width).toFixed(4), x1: +Math.min(0.985, x1 / width).toFixed(4), y: +(y / height).toFixed(4), h: +Math.min(0.09, (Math.max(r.height, 22) + 6) / height).toFixed(4) }); last = after; }
  }
  if (k) seen[name].then = (await visible(page)).filter((x) => !seen[name].first.includes(x)); await context.close(); return steps;
};

const screens = S.screens ?? {}, list = Object.keys(screens).filter((n) => !wanted.length || wanted.includes(n)); for (const n of wanted) if (!(n in screens) && n !== 'pictures') say.stop(`shots.json has no screen "${n}"`, `it has: ${Object.keys(screens).join(', ')}`);
const live = list.filter((n) => !screens[n].image); let app = null, browser = null;
const stop = () => { if (app) try { process.kill(process.platform === 'win32' ? app.pid : -app.pid, 'SIGTERM'); } catch {} }; process.on('exit', stop); // also when something goes wrong: nothing keeps running
if (live.length) {
  const answers = async (at = S.base) => { try { await fetch(at, { signal: AbortSignal.timeout(2500) }); return true; } catch { return false; } }, local = (log) => /https?:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1?\]):\d+/.exec(log)?.[0].replace(/0\.0\.0\.0|127\.0\.0\.1|\[::1?\]/, 'localhost'), base = S.base?.replace('127.0.0.1', 'localhost').replace(/\/$/, '');
  if (S.start && S.base && !(await answers())) { let log = ''; app = spawn(S.start, { shell: true, cwd: S.folder ?? '.', detached: process.platform !== 'win32', stdio: ['ignore', 'pipe', 'pipe'] }); app.stdout.on('data', (d) => (log += d)); app.stderr.on('data', (d) => (log += d)); let ok = false; for (let i = 0; i < 120 && !ok; i++) { await sleep(500); ok = await answers(); if ((app.exitCode !== null && !ok) || (i > 5 && !ok && local(log) && local(log) !== base && (await answers(local(log))))) break; } if (!ok) { const real = local(log), better = () => { const T = existsSync('terminal.json') ? readJson('terminal.json').value ?? {} : {}, r = repaired(S.start, S.folder ?? '.', Object.values(T).map((x) => x?.folder)); return r ? [r.folder !== (S.folder ?? '.') && change('folder', r.folder), r.start !== S.start && change('start', r.start)].filter(Boolean).join(' && ') : undefined; }; say.stop(`"start": "${S.start}" did not bring up ${S.base}. It said:\n${log.trim().split('\n').slice(-12).map((x) => `   | ${x}`).join('\n') || '   (nothing)'}`, `correct "start" and "base" in shots.json. "start" runs in the folder ${resolve(S.folder ?? '.')}${/not found|no such file|not exist/i.test(log) ? '; something was not found there. Name the folder of the app with "folder", and write the path of the program as seen from it' : /address already in use|EADDRINUSE|port \d+ is (?:already )?in use/i.test(log) ? '. Another program uses this address already: take another port, in "start" and in "base"' : ''}`, real && real !== base ? change('base', real) : better()); } }
  browser = await headless();
}
const film = existsSync('film.json') ? readJson('film.json').value : null, over = (n) => (Array.isArray(film?.room?.lines) ? film.room.lines : []).map((l, i) => (l?.screen === n && l.say ? `      the voice says over it (room line ${i + 1}): "${l.say}"` : '')).filter(Boolean), read = (l) => l.map((x) => `"${x}"`).join(', ');
for (const n of list) { if (!/^[\w-]+$/.test(n)) say.stop(`"${n}" cannot be a name`, 'letters, digits and - only'); const d = screens[n], steps = d.image ? await own(n, d) : await photograph(browser, n, d); writeFileSync(`public/web/${n}.json`, JSON.stringify({ image: `web/${n}.jpg`, steps }, null, 1)); remember('shots.json', S, n); console.log(`${n}: public/web/${n}.jpg${steps.length ? `, then ${steps.map((s) => (s.do === 'click' ? `click at ${s.x}, ${s.y}${s.panel ? ' (a side panel opens)' : ''}` : s.do)).join(', ')}` : ''}${seen[n]?.first.length ? `\n      on it one reads: ${read(seen[n].first.slice(0, 14))}` : ''}${seen[n]?.then?.length ? `\n      and at the end also: ${read(seen[n].then.slice(0, 8))}` : ''}${over(n).map((x) => `\n${x}`).join('')}`); }
await browser?.close(); stop();
if (S.pictures && (!wanted.length || wanted.includes('pictures'))) { // before-and-after pairs, square
  if (!Array.isArray(S.pictures) || S.pictures.length < 2 || S.pictures.length > 8 || S.pictures.some((p) => !Array.isArray(p) || p.length !== 2)) say.stop('"pictures" must be 2 to 8 pairs', '"pictures": [["before-a.png", "after-a.png"], ["before-b.png", "after-b.png"]]; 6 to 8 pairs look best');
  mkdirSync('public/pictures', { recursive: true }); const out = { before: [], after: [] }; S.pictures.forEach((p, i) => ['before', 'after'].forEach((k, j) => { if (!existsSync(p[j])) say.stop(`The picture ${p[j]} does not exist`, 'write its path as seen from this folder'); ff('-i', p[j], '-vf', 'crop=min(iw\\,ih):min(iw\\,ih),scale=1024:1024', '-q:v', '2', `public/pictures/${k}-${i}.jpg`); out[k].push(`pictures/${k}-${i}.jpg`); })); writeFileSync('public/pictures/pictures.json', JSON.stringify(out)); remember('shots.json', S, 'pictures'); console.log(`${S.pictures.length} pairs of pictures`);
}
say.done('the pictures are in public/. Look at each one (or compare the words above): is it the right page, finished, with nothing private on it? And does it show what the voice says over it? If not, open the page that does ("open" or "before" in shots.json), or say what this page shows, for example: npm run set -- room.2.say "...", and the same for room.2.show'); process.exit(0);
=====FILE tools/sound.mjs dc3e03a1ca993df4=====
// npm run sound: fetches effects and music if they are missing, then mixes the film's sound.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fetchSounds } from './assets.mjs';
import { job } from './lib/job.mjs';
import { json, soundKey } from './lib/key.mjs';
import { cut, uv } from './lib/py.mjs';
import { need, say } from './lib/say.mjs';

const args = process.argv.slice(2); need('data/cues.json', 'npm run plan'); if (args[0] !== '--work') { await job('sound', 'tools/sound.mjs', ['--work', ...args]); process.exit(0); }
if (!args.includes('again') && json('data/mixed.json')?.key === soundKey() && existsSync('public/audio/mix.wav')) { say.done('the sound is mixed already: public/audio/mix.wav'); process.exit(0); }
const { music, track } = JSON.parse(readFileSync('data/cues.json', 'utf8')), lost = await fetchSounds(music);
if (track.url && !existsSync(`public/music/${music}.mp3`)) say.stop(`The music could not be fetched: ${lost.find((x) => x.what === 'music')?.why}`, `check the internet and run this again. If it still fails, open ${track.page} in a browser, download the track and save it as public/music/${music}.mp3. Or set "music": "none" in film.json to go on without music`);
if (track.file && !existsSync(track.file)) say.stop(`The music file ${track.file} is gone`, 'put it back, or choose another track in film.json');
const r = spawnSync(...uv('tools/sound.py'), { stdio: 'inherit' });
if (r.error) say.stop('Python\'s runner uv is not installed', 'run: npm run doctor'); if (cut(r)) say.stop('The mix was stopped from outside, most likely because the memory of this computer was full', 'close programs you do not need, then run the same command again'); if (r.status !== 0) say.stop('The mix was not finished; the reason is printed above', 'if it says that a package could not be downloaded, check the internet and run the same command again'); if (!lost.length) writeFileSync('data/mixed.json', JSON.stringify({ key: soundKey() })); say.done('the sound is mixed: public/audio/mix.wav');
=====FILE tools/sound.py 8c0300c0c8619e34=====
# /// script
# requires-python = "==3.12.*"
# dependencies = ["numpy==2.5.5", "scipy==1.18.1", "soundfile==0.14.0", "pyloudnorm==0.2.0"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# The film's sound: voice, music and effects, placed from data/cues.json (written by `npm run plan`) and mixed here.
# Writes public/audio/{voice,music,effects}.wav and the finished public/audio/mix.wav. Same input, same output.
# Run it with: npm run sound
import json, os, subprocess, sys
import numpy as np, scipy.signal as ss, soundfile as sf, pyloudnorm as pyln

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(HERE)
C = json.load(open('data/cues.json')); ONE, TWO, THREE, BEAT, T2, T3, CARD, END = (C[k] for k in ('one', 'two', 'three', 'BEAT', 'T2', 'T3', 'card', 'END'))
TRACK = C['track']; KEY = TRACK.get('root', 41.2) / 41.2  # every tuned sound is in the music's key
VOICE = json.load(open('data/voice.json')).get('file') if os.path.exists('data/voice.json') else None
SR = 48000; N = int(round(END * SR)); rng = np.random.default_rng(542)
db = lambda g: 10 ** (g / 20); lev = lambda x: 20 * np.log10(np.sqrt(np.mean(np.square(x))) + 1e-9)
def heard(x):  # level with the ear's weighting (ITU-R BS.1770)
    for f in pyln.Meter(SR)._filters.values(): x = f.apply_filter(x)
    return lev(x)

# ---- tools -------------------------------------------------------------------------------------------------------
def filt(x, kind, f, order=2): return ss.sosfilt(ss.butter(order, f, kind, fs=SR, output='sos'), x, axis=0)
def eq(x, kind, f, g, q=0.8):  # peaking and shelving filters (RBJ)
    A, w = 10 ** (g / 40), 2 * np.pi * f / SR; al, c, r = np.sin(w) / (2 * q), np.cos(w), 2 * np.sqrt(A)
    if kind == 'bell': b, a = [1 + al * A, -2 * c, 1 - al * A], [1 + al / A, -2 * c, 1 - al / A]
    elif kind == 'high': b, a = [A * ((A + 1) + (A - 1) * c + r * al), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - r * al)], [(A + 1) - (A - 1) * c + r * al, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - r * al]
    else: b, a = [A * ((A + 1) - (A - 1) * c + r * al), 2 * A * ((A - 1) - (A + 1) * c), A * ((A + 1) - (A - 1) * c - r * al)], [(A + 1) + (A - 1) * c + r * al, -2 * ((A - 1) + (A + 1) * c), (A + 1) + (A - 1) * c - r * al]
    return ss.lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=0)
HOP = 48  # gains move at 1 kHz
def follow(x, attack, release):  # level in dB, one value per millisecond
    m = np.square(x if x.ndim == 1 else x.max(1)); e = 10 * np.log10(m[: len(m) // HOP * HOP].reshape(-1, HOP).mean(1) + 1e-10); a, r = np.exp(-1 / attack), np.exp(-1 / release); o = np.empty_like(e); y = -100.0
    for i, v in enumerate(e): k = a if v > y else r; y = v + (y - v) * k; o[i] = y
    return o
def ride(g, n): return np.interp(np.arange(n), np.arange(len(g)) * HOP + HOP / 2, g)
def squeeze(e, thr, ratio, knee=6): over = e - thr; return -(1 - 1 / ratio) * np.where(over < -knee / 2, 0, np.where(over > knee / 2, over, (over + knee / 2) ** 2 / (2 * knee)))
def noise(n, ch=1): return rng.standard_normal((n, ch)) if ch > 1 else rng.standard_normal(n)
def edges(x, a=0.004, z=0.02): x = x.copy(); i, j = max(1, int(a * SR)), max(1, int(z * SR)); s = (slice(None),) + (None,) * (x.ndim - 1); x[:i] *= np.linspace(0, 1, i)[s][: len(x)]; x[-j:] *= (np.cos(np.linspace(0, np.pi, j)) * 0.5 + 0.5)[s][-len(x):]; return x
def room(rt, pre, lo, hi):  # a small synthetic space: decaying noise, highs die first
    n = int(rt * 1.25 * SR); t = np.arange(n)[:, None] / SR; x = noise(n, 2); low = filt(x, 'low', 700); y = low * 10 ** (-3 * t / rt) + (x - low) * 10 ** (-3 * t / (rt * 0.6)); y = filt(filt(y, 'high', lo), 'low', hi); y[: int(0.004 * SR)] *= np.linspace(0, 1, int(0.004 * SR))[:, None]
    return np.vstack([np.zeros((int(pre * SR), 2)), y / np.sqrt((y ** 2).sum(0))])
def wet(x, ir): x = x if x.ndim == 2 else np.repeat(x[:, None], 2, 1); return np.stack([ss.oaconvolve(x[:, k], ir[:, k]) for k in (0, 1)], 1)
def air(length, f, width, amp):  # moving air: noise in a band whose pitch and level follow curves (0..1 -> Hz, gain)
    n = int(length * SR); F, _, Z = ss.stft(noise(n), SR, nperseg=2048, noverlap=1536); u = np.linspace(0, 1, Z.shape[1]); lf = np.log2(np.maximum(F, 20))[:, None]
    Z = Z * np.exp(-0.5 * ((lf - np.log2(f(u))) / width) ** 2) * amp(u); y = ss.istft(Z, SR, nperseg=2048, noverlap=1536)[1][:n]; return edges(y / (np.abs(y).max() + 1e-9), 0.01, 0.03)
hump = lambda at, a=2.0, z=2.0: (lambda u: np.where(u < at, (u / at) ** a, np.maximum(0, (1 - u) / (1 - at)) ** z))
glide = lambda *p: (lambda u: np.exp(np.interp(u, np.linspace(0, 1, len(p)), np.log(p))))
def sub(f0, f1, length, drop=0.06): t = np.arange(int(length * SR)) / SR; f = f1 + (f0 - f1) * np.exp(-t / drop); return edges(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (length / 4.2)), 0.003, 0.05)
def mallet(f, length=1.6, soft=1.0): t = np.arange(int(length * SR)) / SR; f = f * KEY; return edges(sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d) for r, a, d in ((1, 1, 0.42), (2.003, 0.16 * soft, 0.3), (3.93, 0.13 * soft, 0.09), (9.1, 0.03 * soft, 0.03))), 0.0025, 0.1)

# Stand-ins for effects that could not be fetched, so a film never stops for a missing file.
ping = lambda f, d, l=0.3: np.sin(2 * np.pi * f * np.arange(int(l * SR)) / SR) * np.exp(-np.arange(int(l * SR)) / SR / d)
def hiss(lo, hi, l, d=None, shape=None): n = int(l * SR); y = filt(noise(n), 'band', [lo, hi]); return y * (np.exp(-np.arange(n) / SR / d) if d else shape(np.linspace(0, 1, n))) * 0.6
STAND = {
    'mixkit-1125': lambda: ping(190, 0.012) * 0.5 + hiss(1800, 6500, 0.3, 0.007), 'mixkit-2542': lambda: ping(140, 0.02) * 0.7 + hiss(900, 3600, 0.3, 0.012), 'mixkit-2533': lambda: ping(95, 0.045) + hiss(500, 2600, 0.3, 0.02) * 0.6,
    'mixkit-1530': lambda: hiss(320, 6000, 0.6, shape=hump(0.3, 1.4, 1.8)), 'mixkit-2070': lambda: ping(58, 0.14, 0.9) + hiss(60, 520, 0.9, 0.08), 'mixkit-2182': lambda: ping(410, 0.03) + ping(980, 0.018) * 0.5 + ping(1730, 0.01) * 0.3 + hiss(900, 5000, 0.3, 0.005),
    'mixkit-2384': lambda: hiss(1500, 9000, 0.34, shape=hump(0.25, 1.2, 1.6)), 'mixkit-2857': lambda: ping(92, 0.06) + ping(610, 0.02) * 0.4 + hiss(300, 3200, 0.3, 0.04), 'mixkit-2997': lambda: np.pad(hiss(1500, 7000, 0.3, 0.004), (0, 0)) + np.pad(hiss(1800, 8000, 0.3, 0.003), (int(0.085 * SR), 0))[: int(0.3 * SR)] * 0.7,
    'kenney-interface-click_001': lambda: ping(1250, 0.007, 0.1) * 0.5 + hiss(2000, 9000, 0.1, 0.004), 'kenney-interface-tick_001': lambda: ping(2100, 0.006, 0.06) + hiss(3000, 9000, 0.06, 0.003) * 0.4, 'kenney-interface-tick_002': lambda: ping(2600, 0.005, 0.05) + hiss(3000, 9000, 0.05, 0.003) * 0.4,
    'kenney-rpg-bookflip2': lambda: hiss(800, 9000, 0.42, shape=lambda u: hump(0.1)(u) + 0.7 * hump(0.45, 6, 3)(u) + 0.6 * hump(0.75, 9, 3)(u)), 'kenney-rpg-bookflip3': lambda: hiss(1200, 11000, 0.24, shape=lambda u: hump(0.12)(u) + 0.6 * hump(0.55, 6, 3)(u)), 'kenney-rpg-bookopen': lambda: hiss(500, 6000, 0.16, shape=hump(0.4)), 'kenney-rpg-cloth1': lambda: hiss(180, 2500, 0.55, shape=hump(0.22, 1.5, 2.2)),
}
BANK, FAKE = {}, []
def snd(name):  # a recorded sound, mono, cut to start at its onset
    if name not in BANK:
        f = next((p for p in (f'public/sfx/{name}.wav', f'public/sfx/{name}.ogg') if os.path.exists(p)), None)
        if f: x, r = sf.read(f)
        else: x, r = STAND[name](), SR; FAKE.append(name)
        x = x if x.ndim == 1 else x.mean(1); x = x if r == SR else ss.resample_poly(x, SR // np.gcd(SR, r), r // np.gcd(SR, r)); i = int(np.argmax(np.abs(x) > 0.12 * np.abs(x).max())); x = x[max(0, i - int(0.002 * SR)):]; e = np.where(np.abs(x) > 0.002 * np.abs(x).max())[0][-1]; BANK[name] = x[: e + 1] / np.abs(x).max()
    return BANK[name]
def pitch(x, r): return ss.resample(x, max(8, int(len(x) / r)))
def cut(x, a, z, fade=0.006): y = x[int(a * SR): int(z * SR)]; return edges(y, 0.0015, fade)

class Bus:
    def __init__(s): s.dry = np.zeros((N + SR * 6, 2)); s.send = np.zeros((N + SR * 6, 2))
    def add(s, x, t, g=0.0, pan=0.0, send=-14.0):  # g and send in dB; pan -1..1
        i = int(round(t * SR)); x = x if i >= 0 else x[-i:]; i = min(max(0, i), len(s.dry)); p = (np.clip(pan, -1, 1) * 0.8 + 1) * np.pi / 4
        y = x[:, None] * np.array([np.cos(p), np.sin(p)]) * db(g) * np.sqrt(2) if x.ndim == 1 else x * db(g); y = y[: len(s.dry) - i]; s.dry[i: i + len(y)] += y; s.send[i: i + len(y)] += y * db(send)
    def out(s, ir): return (s.dry + wet(s.send, ir)[: len(s.dry)])[:N]

# ---- voice: each phrase levelled, then warmth, clarity, softer s, even level, and a trace of room ---------------------
def voice():
    o = np.zeros(N)
    if not VOICE: return np.zeros((N, 2))
    x, r = sf.read(VOICE); x = x if x.ndim == 1 else x.mean(1); g = int(np.gcd(SR, r)); x = ss.resample_poly(x, SR // g, r // g, window=('kaiser', 10)) if r != SR else x
    for p in C['voice']:
        y = edges(x[int(p['from'] * SR): int(p['to'] * SR)], 0.006, 0.045)
        if len(y) < SR * 0.08: continue
        y = filt(y, 'high', 72, 3); f = int(0.03 * SR); q = np.array([lev(y[i: i + f]) for i in range(0, len(y) - f, f)]); act = np.concatenate([y[i * f: (i + 1) * f] for i in np.where(q > q.max() - 20)[0]])
        i = int(round((p['t'] - (p['on'] - p['from'])) * SR)); y = (y * db(-22 - heard(act) + p['gain']))[max(0, -i):]; i = max(0, i); y = y[: max(0, N - i)]; o[i: i + len(y)] += y
    o = eq(eq(eq(eq(o, 'low', 130, -1.5), 'bell', 360, -2.6, 0.9), 'bell', 3200, 3.2, 0.7), 'high', 9000, 2.0)
    s = ss.sosfiltfilt(ss.butter(3, [4800, 10500], 'bandpass', fs=SR, output='sos'), o); g = np.minimum(0, -(follow(s, 1.5, 45) - np.maximum(follow(o, 6, 140) - 13.5, -48)) * 0.75); o = o + s * (db(np.maximum(g, -10))[np.minimum(np.arange(N) // HOP, len(g) - 1)] - 1)
    o = o * db(ride(squeeze(follow(o, 9, 110), -25, 2.6), N)); o = o * db(ride(squeeze(follow(o, 1.5, 60), -15, 4), N)); o = limit(np.repeat(o[:, None], 2, 1), 20 * np.log10(np.sqrt(np.mean(o[np.abs(o) > 1e-3] ** 2))) + 11.5)[0][:, 0]
    w = wet(filt(o, 'high', 220), room(0.42, 0.012, 260, 6500))[:N]; return np.repeat(o[:, None], 2, 1) + w * db(-21)

# ---- music: one track, cut on its own beats. `bar`: its first full bar; `open`: chords for the hook; `full`: beats after ------
# the bar where the whole arrangement plays; `close`: beats after (or before) the bar where the last chords start ---------------
def music():
    src = TRACK.get('file') or f"public/music/{C['music']}.mp3"; o = np.zeros((N + SR * 6, 2))
    if 'bar' not in TRACK: return o[:N]
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout; m = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float); BAR = TRACK['bar']
    def lay(a, z, track, fi, fo, g=0.0):
        i, j = int(round((a - fi / 2) * SR)), int(round((z + fo / 2) * SR)); k = int(round(track * SR)) + i - int(round(a * SR)); i0 = max(0, -i, -k); x = m[k + i0: k + j - i].copy(); n1, n2 = min(int(fi * SR), len(x)), min(int(fo * SR), len(x)); x[:n1] *= np.sin(np.linspace(0, np.pi / 2, n1))[:, None]; x[len(x) - n2:] *= np.cos(np.linspace(0, np.pi / 2, n2))[:, None]; o[i + i0: i + i0 + len(x)] += x * db(g)
    def ring(t, back, rt, lo, hi, g): i, k = int(t * SR), int(back * SR); tail = wet(o[max(0, i - k): i] * np.linspace(0, 1, min(i, k))[:, None] ** 2, room(rt, 0.0, lo, hi))[min(i, k):]; tail = tail[: len(o) - i]; o[i: i + len(tail)] += tail * db(g)  # the last chord rings on in a room
    if ONE:
        stop = ONE['strike'] or ONE['tip']; lay(0.35, stop, TRACK['open'] + 0.35, 0.7, 0.012, TRACK['openGain']); ring(stop, 1.2, 1.9, 160, 3800, -5)  # the opening chords, stopped dead by the strike
        lay(T2 - 2 * BEAT, T2, BAR - 2 * BEAT, 0.012, 0.0)  # two beats of pick-up, then the beat
    full = BAR + TRACK['full'] * BEAT
    if C.get('drop'):  # calm chords; the beat comes in with a scene; for the last third everything plays. The bars run through
        a, z = C['drop'], C.get('lift'); back = (BAR - TRACK['open'] - (a - T3)) / BEAT; lay(T3, a - 2 * BEAT, TRACK['open'] + (back % 4) * BEAT, 0.012, 0.05, TRACK['openGain']); lay(a - 2 * BEAT, a, BAR - 2 * BEAT, 0.05, 0.0)
        n = int(round((z - a) / BEAT)) if z else 0
        if n and TRACK['full'] > n: lay(a, z, BAR, 0.0, 0.012); lay(z, CARD, full + (n % 4) * BEAT, 0.012, 0.03)
        else: lay(a, CARD, BAR, 0.0, 0.03)
    elif TWO: lay(T2, T3, BAR, 0.0 if ONE else 0.012, 0.012); lay(T3, CARD, full, 0.012, 0.03)
    else: lay(T3, CARD, full, 0.0 if ONE else 0.012, 0.03)
    ring(CARD, 0.8, 1.6, 200, 5000, -9); lay(CARD, END, BAR + TRACK['close'] * BEAT, 0.02, 0.05, TRACK['closeGain'])  # the opening chords again, ringing out
    o = o[:N]; j = int(2.6 * SR); o[-j:] *= (np.cos(np.linspace(0, np.pi, j)) * 0.5 + 0.5)[:, None] ** 0.8; return o

# ---- effects --------------------------------------------------------------------------------------------------------------
def effects():
    B = Bus(); a = B.add; near = lambda d, r=3.0, k=0.8: -20 * k * np.log10(max(d, 1.2) / r)
    slide, slice_, flip = filt(snd('mixkit-1530'), 'high', 260), snd('mixkit-2384'), [snd('kenney-rpg-bookflip2'), snd('kenney-rpg-bookflip3')]
    ground, wood, cloth = snd('mixkit-2070'), snd('mixkit-2182'), snd('kenney-rpg-cloth1')
    thud = lambda t, g, pan=0.0, f=62: (a(sub(f * 1.7 * KEY, f * KEY, 0.42, 0.03), t, g - 3, pan * 0.4, -20), a(filt(ground, 'low', 420), t, g - 4, pan, -12))
    bits = [filt(cut(x, s, s + l), 'high', 1100) for x, s, l in ((flip[0], 0, 0.03), (flip[0], 0.17, 0.024), (flip[0], 0.3, 0.026), (flip[1], 0, 0.028), (flip[1], 0.1, 0.022), (slice_, 0.0, 0.02), (slice_, 0.2, 0.024), (snd('kenney-rpg-bookopen'), 0.02, 0.03))]; bits = [pitch(x / (np.sqrt(np.mean(x ** 2)) + 1e-9), r) * 0.1 for x in bits for r in (0.8, 0.95, 1.12, 1.3)]
    marker = lambda t, l, g, p0=-0.3, p1=0.3: [a(edges(filt(filt(slide[: int(0.44 * SR)], 'high', 1400), 'low', 7500)[: int(min(l, 0.44) * SR)], 0.02, 0.08), t, g, (p0 + p1) / 2, -16)] and a(air(l, glide(2600, 3400, 2900), 0.5, hump(0.4, 0.6, 0.8)), t, g - 7, p1 * 0.5, -16)
    if ONE:  # the page slides up; hundreds of papers riffle up; light sweeps by; the strike; the fall; one knock; the dive
        a(pitch(slide, 0.82), 0.0, -10, 0.45, -12); thud(0.46, -14, 0.4)
        T = np.array([r['t'] for r in ONE['rises']]); rate = np.array([np.sum(np.abs(T - t) < 0.05) / 0.1 for t in T])
        for r, q in zip(ONE['rises'], rate): a(bits[rng.integers(len(bits))], r['t'], -1.0 - 7.4 * np.log10(1 + q / 14) + near(r['d'], 6, 0.45) + rng.uniform(-3, 2), r['x'], -11)
        a(air(2.5, glide(260, 700, 2400), 0.75, hump(0.9, 2.2, 1.4)), ONE['rise'] - 0.05, -25, 0.1, -14); a(pitch(slide, 0.7), ONE['slab'], -17, -0.1, -10); thud(ONE['slab'] + 0.34, -11, -0.1, 55)
        if ONE['years'] is not None: a(air(1.75, glide(170, 520, 210), 0.8, hump(0.45)), ONE['years'] - 0.1, -18, 0.0, -10)
        for i, t in enumerate(ONE['strokes']): a(pitch(slice_, 0.92 + 0.07 * i), t - 0.045, -8 - i * 0.6, -0.25 + 0.12 * i, -13); a(cut(pitch(wood, 1.5), 0, 0.06), t, -17 - i, -0.2, -12)
        if ONE['strokes']: t = ONE['strokes'][0]; a(sub(96 * KEY, 41.2 * KEY, 1.25, 0.07), t, -9.5, 0, -24); a(filt(ground, 'low', 900), t, -14, 0, -9); a(cut(flip[1], 0, 0.16), t + 0.1, -20, 0.2, -12)
        a(pitch(cloth, 0.9), ONE['tip'] - 0.06, -16, 0, -12)
        card = [cut(pitch(wood, r), 0, 0.075, 0.03) for r in (1.35, 1.5, 1.66, 1.82, 2.0)]; card = [filt(x, 'high', 240) for x in card]; tick = [cut(pitch(snd('kenney-interface-click_001'), r), 0, 0.03, 0.012) for r in (0.62, 0.72, 0.84, 0.96)]
        H = ONE['hits']; T = np.array([h['t'] for h in H]); rate = np.array([np.sum(np.abs(T - t) < 0.06) / 0.12 for t in T])
        arc = lambda s: np.interp(s * 4.45 / ONE['wave'], (0, 0.5, 1.3, 2.2, 2.9, 3.6, 4.5), (-9, -7.5, -3, 1.5, -2, -5.5, -3))  # close taps, a rush, then knocks one can count
        for i, (h, q) in enumerate(zip(H, rate)):
            g = -3.5 + arc(h['t'] - ONE['tip']) - 7.2 * np.log10(1 + q / 12) + near(h['d'], 3, 0.42) + rng.uniform(-2.2, 1.4) + (3.2 * (i - len(H) + 11) / 10 if i > len(H) - 12 else 0)
            a(card[rng.integers(5)], h['t'], g, h['x'], -10 if q > 40 else -13); a(tick[rng.integers(4)], h['t'] + 0.002, g - 9, h['x'], -12); a(bits[rng.integers(len(bits))], h['t'] + 0.004, g + 1, h['x'], -12)
        k = ONE['knock']; a(cut(pitch(wood, 0.8), 0, 0.3, 0.12), k, -5, 0.15, -9); thud(k, -6.5, 0.12, 49); a(filt(ground, 'low', 1400), k, -9, 0.12, -8)
        n = int((k - ONE['tip']) * SR); t = np.arange(n) / SR; u = t / t[-1]; fc = 130 * (900 / 130) ** (u ** 1.6); low = np.zeros((n, 2))  # a low note in the music's key opens under the fall and stops with the knock
        for ch, det in ((0, 0.9975), (1, 1.0025)):
            for f0, g0 in ((41.2, 1), (61.74, 0.55), (82.41, 0.6), (123.47, 0.25)):
                f0 *= KEY
                for h in range(1, int(1100 / f0)): low[:, ch] += g0 / h / (1 + (h * f0 / fc) ** 4) * np.sin(2 * np.pi * h * f0 * det * t + h * 1.7)
        a(edges(low / np.abs(low).max() * (u ** 1.4)[:, None], 0.2, 0.012), ONE['tip'], -15.5, 0, -14)
        a(air(1.0, glide(180, 420, 1900), 0.9, hump(0.86, 2.4, 1.2)), ONE['dive'] - 0.02, -15, 0.1, -15)
    if TWO:  # keys, pasted text, Enter; soft moves; the machine at work; the block lands on what matters; the marker
        thud(T2, -13, 0, 52); soft, lap, deep = snd('mixkit-1125'), snd('mixkit-2542'), snd('mixkit-2533')
        for q in TWO['keys']:
            r, g, p = rng.uniform(0.94, 1.07), rng.uniform(-1.6, 1.2), rng.uniform(-0.16, 0.16)
            if q['k'] == 'enter': a(cut(pitch(deep, 0.86), 0, 0.2, 0.05), q['t'], -6, 0.12, -15); a(cut(pitch(lap, 0.8), 0, 0.14), q['t'] + 0.004, -10, 0.12, -15)
            elif q['k'] == 'paste': a(cut(pitch(lap, 0.92), 0, 0.14), q['t'], -9.5, -0.1, -15); a(air(0.34, glide(600, 2600, 1500), 0.8, hump(0.35)), q['t'] - 0.02, -17, 0.1, -14)
            else: a(cut(pitch(soft, r * (0.86 if q['k'] == 'space' else 1)), 0, 0.055), q['t'], -10.5 + g, p, -16); a(cut(pitch(lap, r * 1.06), 0, 0.11), q['t'] + 0.002, -13 + g, p, -16)
        for t, g in TWO['sweeps']: a(air(0.95, glide(210, 640, 260), 0.8, hump(0.42)), t + 0.08, g, 0, -12)
        last = 0
        for t in TWO['prints']:
            if t - last > 0.06: a(pitch(snd('kenney-interface-tick_002'), rng.uniform(0.5, 0.66)), t, -26, rng.uniform(-0.4, 0.4), -12); last = t
        for m in TWO['marks']:
            if m['cut']: marker(m['t'], m['len'], -14); continue
            v = m['t'] + 0.42; a(cut(snd('mixkit-2857'), 0, 0.2, 0.04), v - 0.012, -8, 0.05, -11); thud(v, -7, 0, 41.2); a(filt(ground, 'low', 1100), v, -12, 0, -8)
        a(air(T3 - TWO['dive'] + 0.05, glide(160, 380, 1700), 0.9, hump(0.88, 2.6, 1.2)), TWO['dive'] - 0.03, -15, 0, -15)
    # the room: screens rise and stand; a page scrolls; pictures; the marker; clicks; up and out; the logo is drawn
    thud(T3, -16, 0, 52)
    for i, t in enumerate(q for q in (C.get('drop'), C.get('lift')) if q):  # the air is drawn in, then the beat lands
        a(air(2 * BEAT, glide(240, 700, 2600), 0.75, hump(0.93, 2.6, 1.2)), t - 2 * BEAT, -19 + 2 * i, 0, -13); a(sub(96 * KEY, 41.2 * KEY, 1.25, 0.07), t, -11.5 + i, 0, -22); a(filt(ground, 'low', 900), t, -15, 0, -9)
    for s in THREE['screens']: a(pitch(slide, 0.62), s['t'] + 0.02, -17, s['x'], -10); thud(s['t'] + 0.36, -11, s['x'], 58)
    for t in THREE['moves']: a(air(1.05, glide(200, 700, 240), 0.8, hump(0.4)), t + 0.05, -21, 0, -12)
    for s in THREE['scrolls']:
        for i in range(9): u = i / 8; a(pitch(snd('kenney-interface-tick_001'), 0.55), s['t'] + s['len'] * (0.12 + 0.72 * (0.5 - 0.5 * np.cos(np.pi * u) if u else 0)), -24, 0.1, -16)
    pan = lambda x: np.clip(x * 0.55, -0.95, 0.95)
    if THREE['art']:
        n = len(THREE['art']['turns'])
        for i, s in enumerate(THREE['art']['ups']): a(cut(pitch(slide, 1.0 + 0.04 * i), 0, 0.3, 0.1), s['t'], -17, pan(s['x']), -11); a(cut(pitch(wood, 1.25), 0, 0.09, 0.04), s['t'] + 0.27, -16, pan(s['x']), -10)
        for i, s in enumerate(THREE['art']['turns']): a(pitch(flip[i % 2], 0.9 + 0.03 * i), s['t'] + 0.13, -7.5 - 0.8 * abs(i - (n - 1) / 2), pan(s['x']), -11); a(cut(pitch(wood, 1.4), 0, 0.08, 0.04), s['t'] + 0.42, -18, pan(s['x']), -10)
        a(pitch(cloth, 0.8), THREE['art']['down'], -20, 0, -12)
    for i, d in enumerate(THREE['drags']): marker(d['t'], d['len'], -12.5 - (i % 4) * 0.5)
    click = snd('mixkit-2997')
    for i, q in enumerate(THREE['clicks']):
        t = q['t']; done = i == len(THREE['clicks']) - 1 and q['how'] == 'cut'; a(cut(click, 0, 0.32 if done else 0.1), t, -9 if done else -9.5, 0, -16)
        if q['how'] == 'panel': a(air(0.45, glide(500, 1500, 700), 0.7, hump(0.35)), t + 0.04, -20, 0.4, -12)
        if done: a(mallet(493.88, 1.2), t + 0.2, -21, -0.08, -9); a(mallet(659.26, 1.5), t + 0.2 + BEAT / 4, -19, 0.08, -8)
    cr = THREE['crane']; a(air(cr['len'] + 0.5, glide(150, 760, 420, 230), 0.85, hump(0.42, 1.6, 1.8)), cr['t'] + 0.05, -16, 0, -9)
    ink = THREE['ink']
    def stroke(t, length, g, x0, x1): y = air(length, glide(1500, 2500, 1900), 0.75, hump(0.45, 0.7, 0.9)); w = np.interp(np.linspace(0, 1, len(y)), [0, 1], [x0, x1]); p = (w + 1) * np.pi / 4; a(np.stack([y * np.cos(p), y * np.sin(p)], 1) * 1.41, t, g, 0, -13); a(filt(ss.resample(slide[: int(0.44 * SR)], int(length * 0.8 * SR)), 'low', 3200), t + 0.05, g - 1, (x0 + x1) / 2, -13)
    for i, (t, p) in enumerate(zip(ink['at'], ink['paths'])): stroke(t + 0.05, ink['len'] * (0.86 if i else 1), -20 if i else -16, -0.3 if i else -0.45, 0.35 if i else 0.25)
    a(mallet(329.63, 2.2, 0.8), ink['dot'] + 0.05, -17, 0.25, -7); a(mallet(659.26, 1.6, 0.6), ink['dot'] + 0.05, -22, 0.25, -7); thud(ink['dot'] + 0.05, -16.5, 0.2, 41.2)
    # the scenes of the stage: every kind of thing has a sound of its own, heard from where it stands; notes are in the music's key
    if THREE.get('fx'):
        soft, lap, deep = snd('mixkit-1125'), snd('mixkit-2542'), snd('mixkit-2533'); tap = [cut(pitch(wood, r), 0, 0.075, 0.03) for r in (1.3, 1.45, 1.62, 1.8)]; NOTE = (329.63, 369.99, 493.88, 659.26, 739.99, 987.77); count = {}
        for x in THREE['fx']:
            t, k, p = x['t'], x['k'], pan(x['x']); n = count[k] = count.get(k, -1) + 1; g = x.get('g', 0) + max(-7, min(2, near(x['d'], 8, 0.5))); L = x.get('len', 1); some = lambda q: q[int(rng.integers(len(q)))]
            if k == 'rise': a(pitch(slide, rng.uniform(0.6, 0.68)), t + 0.02, -17 + g, p, -10); thud(t + 0.34, -13 + g, p, 58)
            elif k == 'stand': a(cut(pitch(slide, rng.uniform(0.8, 0.9)), 0, 0.3, 0.12), t, -17 + g, p, -11); a(some(tap), t + 0.25, -10 + g, p, -11); thud(t + 0.25, -17 + g, p, 72)
            elif k == 'flap': a(some(bits), t, -5 + g, p, -13); a(some(tap), t + 0.004, -17 + g, p, -13)
            elif k == 'land': a(cut(pitch(wood, 1.05), 0, 0.14, 0.06), t, -9 + g, p, -10); a(some(bits), t, -3 + g, p, -12); thud(t, -18 + g, p, 66)
            elif k == 'grow': a(air(0.95, glide(180, 900, 1500), 0.7, hump(0.75, 1.6, 1.2)), t, -19 + g, p, -11); a(pitch(slide, 0.58), t, -18 + g, p, -10); a(mallet(NOTE[3]), t + 0.62, -21 + g, p, -8); thud(t + 0.6, -13 + g, p, 49)
            elif k == 'deal': a(cut(flip[n % 2], 0, 0.3, 0.1), t, -10 + g, p, -12); a(some(tap), t + 0.42, -14 + g, p, -11)
            elif k == 'turn': a(pitch(flip[n % 2], 0.94 + 0.03 * (n % 5)), t + 0.1, -9 + g, p, -11); a(some(tap), t + 0.5, -16 + g, p, -11)
            elif k in ('key', 'space'): r = rng.uniform(0.94, 1.07); a(cut(pitch(soft, r * (0.86 if k == 'space' else 1)), 0, 0.055), t, -12 + g + rng.uniform(-1.6, 1.2), p, -14); a(cut(pitch(lap, r * 1.06), 0, 0.11), t + 0.002, -14.5 + g, p, -14)
            elif k == 'enter': a(cut(pitch(deep, 0.86), 0, 0.2, 0.05), t, -7 + g, p, -13); a(cut(pitch(lap, 0.8), 0, 0.14), t + 0.004, -11 + g, p, -13); a(air(0.6, glide(300, 1500, 700), 0.7, hump(0.4)), t + 0.02, -20 + g, p, -12)
            elif k == 'chime': a(mallet(NOTE[2]), t, -19 + g, p, -7); a(mallet(NOTE[4]), t + 0.11, -21 + g, p, -7)
            elif k == 'open':
                a(air(2.0, glide(140, 420, 900), 0.8, hump(0.5, 1.3, 1.2)), t, -16 + g, 0, -9); thud(t + 0.1, -11 + g, 0, 41.2)
                for i in range(13): a(some(tap), t + 0.3 + i * 0.075, -15 + g - i * 0.5, (-1) ** i * min(0.8, i * 0.07), -10)
            elif k == 'light': [a(mallet(f, 2.6, 0.5), t + 0.5 + i * 0.09, -22 + g - i, q, -5) for i, (f, q) in enumerate(((NOTE[0], -0.3), (NOTE[2], 0.1), (NOTE[4], 0.35)))]
            elif k == 'paper': a(cut(pitch(flip[n % 2], rng.uniform(0.95, 1.2)), 0, 0.24, 0.1), t, -14 + g + rng.uniform(-2, 1), p, -12)
            elif k == 'slide': a(air(L, glide(260, 760, 300), 0.75, hump(0.5)), t, -19 + g, p, -12); a(cut(pitch(slide, 0.5), 0, min(L, 0.8), 0.25), t + 0.05, -21 + g, p, -11)
            elif k == 'marker': a(air(L, glide(1900, 3000, 2300), 0.7, hump(0.4, 0.6, 0.9)), t, -21 + g, p, -14); a(filt(ss.resample(slide[: int(0.4 * SR)], int(max(0.3, L * 0.9) * SR)), 'low', 3400), t + 0.02, -15 + g, p, -13); a(some(tap), t, -19 + g, p, -12)  # a felt pen on paper
            elif k == 'march': [a(cut(pitch(wood, r), 0, 0.12, 0.05), t + 0.2 + d, -11 + g, q, -10) for r, d, q in ((0.95, 0, -0.35), (1.08, 0.018, 0.3), (1.2, 0.034, 0))]; a(filt(ground, 'low', 300), t + 0.2, -15 + g, 0, -11)
            elif k == 'hush': a(air(1.1, glide(240, 620, 180), 0.8, hump(0.4)), t, -17 + g, 0, -10); a(sub(82.4 * KEY, 41.2 * KEY, 1.3, 0.09), t + 0.35, -13, 0, -20); [a(some(bits), t + 0.1 + i * 0.045, -9 + g, rng.uniform(-0.6, 0.6), -11) for i in range(14)]
            elif k == 'tick': a(some(tap), t, -19 + g, p, -12)
            elif k == 'sink': a(filt(ground, 'low', 500), t, -12 + g, p, -10); a(cut(pitch(slide, 0.48), 0, 0.7, 0.3), t + 0.03, -17 + g, p, -10)
            elif k == 'split': [a(some(bits), t + 0.06 + 0.3 * i / (4 + 3 * n), -9 + g + rng.uniform(-3, 1), rng.uniform(-0.7, 0.7) * min(1, n / 4), -11) for i in range(4 + 3 * min(n, 7))]; a(cut(pitch(wood, 0.9 + 0.07 * n), 0, 0.12, 0.05), t + 0.2, -13 + g, 0, -11); a(mallet(NOTE[n % 6] * (1 if n < 6 else 2)), t + 0.2, -25 + g, 0, -8)
            elif k == 'sea': a(air(L, glide(170, 380, 240, 420, 200), 0.85, lambda u: np.sin(np.pi * u) ** 0.6 * (0.7 + 0.3 * np.sin(u * 14))), t, -20 + g, 0, -8)
            elif k == 'pins': [a(some(bits), t + L * (i / 60) ** 0.8, -11 + g + rng.uniform(-3, 2), -0.8 + 1.6 * i / 60, -11) for i in range(60)]; a(mallet(NOTE[2]), t + L * 0.8, -20 + g, 0, -6); thud(t + L * 0.8, -11 + g, 0, 41.2)
            elif k == 'plank': a(cut(pitch(wood, 0.84 + 0.05 * (n % 8)), 0, 0.16, 0.07), t, -9 + g, p, -11); thud(t, -19 + g, p, 70)
            elif k == 'step': a(mallet(NOTE[n % 6]), t, -18 + g, p, -8); a(some(tap), t, -11 + g, p, -11)
            elif k == 'clock': a(cut(pitch(wood, 1.9 if n % 2 else 1.6), 0, 0.05, 0.02), t, -14 + g, p, -12)
            else: raise SystemExit(f'sound.py knows no sound "{k}"')
    return B.out(room(1.05, 0.009, 170, 7800))

# ---- mix --------------------------------------------------------------------------------------------------------------------
def limit(x, ceiling=-1.2):  # look-ahead limiter on the true (4x oversampled) peak
    pk = np.abs(ss.resample_poly(x, 4, 1, axis=0)).max(1)[: len(x) * 4]; e = pk[: len(pk) // (HOP * 4) * HOP * 4].reshape(-1, HOP * 4).max(1); g = np.minimum(1, db(ceiling) / np.maximum(e, 1e-9)); w = 7
    g = np.array([g[max(0, i - w): i + w + 1].min() for i in range(len(g))]); k = np.hanning(2 * w + 1); g = np.convolve(np.pad(g, w, mode='edge'), k / k.sum(), 'valid'); return x * ride(g, len(x))[:, None], 20 * np.log10(g.min())
def packed(x):  # the highest true peak after the compression to AAC that the film gets: it can lie above that of the mix
    go = lambda i, *a: subprocess.run(['ffmpeg', '-v', 'error', *a, '-'], input=i, capture_output=True, check=True).stdout; raw = ['-f', 'f32le', '-ar', str(SR), '-ac', '2']
    y = np.frombuffer(go(go(x.astype(np.float32).tobytes(), *raw, '-i', '-', '-c:a', 'aac', '-b:a', '320k', '-f', 'adts'), '-f', 'aac', '-i', '-', *raw), np.float32).reshape(-1, 2); return 20 * np.log10(np.abs(ss.resample_poly(y, 4, 1, axis=0)).max() + 1e-9)
if __name__ == '__main__':
    lufs = pyln.Meter(SR).integrated_loudness; level = lambda x, want, part=None: x * db(want - lufs(x if part is None else part)) if np.abs(x).max() > 1e-5 else x
    v, m, f = voice(), music(), effects(); v = level(v, -16.5); m = level(m, -17.0, m[max(0, int(T3 * SR)): int(CARD * SR)])
    v, m, f = (x * db(C.get('mix', {}).get(k, 0)) for x, k in ((v, 'voice'), (m, 'music'), (f, 'effects')))
    # the music steps back for the voice: a little everywhere, more where speech lives; and dips under the big hits
    talk = np.clip((follow(v, 1, 1) + 46) / 14, 0, 1); w = np.hanning(261); lead = np.array([talk[i: i + 170].max() for i in range(len(talk))]); lead = np.convolve(np.pad(lead, 130, mode='edge'), w / w.sum(), 'valid')[: len(talk)]
    mid = ss.sosfiltfilt(ss.butter(1, [320, 5200], 'bandpass', fs=SR, output='sos'), m, axis=0); m = (m - mid) * db(ride(-5.0 * lead, N))[:, None] + mid * db(ride(-8.5 * lead, N))[:, None]
    f = f * db(ride(-2.0 * lead, N))[:, None]
    hum = filt(noise(N, 2), 'low', 900, 1); hum *= db(-64 - lev(hum)); mix = v + m + f + hum; mix = mix * db(ride(squeeze(follow(mix, 12, 180), -13, 1.8), N))[:, None]
    g = -14.2 - lufs(mix); out, red = limit(mix * db(g)); g2 = -14.2 - lufs(out); top = -1.2
    for _ in range(4):
        out, red = limit(mix * db(g + g2), top); out = edges(out, 0.002, 0.03); over = packed(out) + 1
        if over <= 0: break
        top -= over + 0.1
    os.makedirs('public/audio', exist_ok=True)
    for n, x in (('voice', v), ('music', m), ('effects', f)): sf.write(f'public/audio/{n}.wav', (x * db(g + g2)).astype(np.float32), SR, subtype='FLOAT')
    sf.write('public/audio/mix.wav', out, SR, subtype='PCM_24'); tp = 20 * np.log10(np.abs(ss.resample_poly(out, 4, 1, axis=0)).max()); part = lambda x: f'{lufs(x * db(g + g2)):.1f}' if np.abs(x).max() > 1e-5 else 'none'
    print(f'mix {lufs(out):.1f} LUFS, true peak {tp:.2f} dBTP, limiter at most {red:.1f} dB, {len(out) / SR:.2f} s | voice {part(v)}, music {part(m)}, effects {part(f)} LUFS')
    if FAKE: print(f"note: {len(FAKE)} effects could not be fetched and are played by stand-ins: {', '.join(FAKE)}. Run `npm run sound` again when the internet works.")
=====FILE tools/start.mjs acb8f8efbc21e1bc=====
// node ~/.film/tools/start.mjs "the wish": makes a folder of its own for this film, with everything in it, and says how to go
// on. Without a wish it goes back to the film that was worked on last. A wish that sounds like a change of a film that is there
// already makes no new one by itself: it shows both ways (start.mjs new "the wish" begins a new film in any case).
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOME = dirname(dirname(fileURLToPath(import.meta.url))), film = (d) => existsSync(join(d, 'tools/next.mjs')) && existsSync(join(d, 'film.example.json')), base = film('.') ? resolve('..') : resolve('.'); // a new film stands beside the others, never inside one
const fresh = process.argv[2] === 'new' && process.argv.length > 3, wish = process.argv.slice(fresh ? 3 : 2).join(' ').replace(/\s+/g, ' ').trim(), end = (s, code) => { console.log(s); process.exit(code); }, go = (d) => `\nNEXT: cd "${d}" && npm run next\n      The film is made in this folder and nowhere else. Begin every command with: cd "${d}" &&\n      Do what stands after NEXT, then run npm run next again, until it says "finished".`;
const when = (d) => Math.max(...['wish.txt', 'idea.txt', 'film.json', 'data/film.json'].map((f) => join(d, f)).filter(existsSync).map((f) => statSync(f).mtimeMs)), all = readdirSync(base).map((d) => join(base, d)).filter((d) => existsSync(join(d, 'wish.txt')) && film(d)).sort((a, b) => when(b) - when(a)), said = (d) => readFileSync(join(d, 'wish.txt'), 'utf8').trim();
if (!wish) {
  if (!all.length) end(`STOP  There is no wish, and no film was begun in ${base}\n      FIX: ask the person what the film should be about, then run this again with their answer in quotation marks`, 1);
  end(`OK    the film that was worked on last: ${all[0]}\n      Its wish: "${said(all[0])}"${all.length > 1 ? `\n      Other films here: ${all.slice(1, 6).join(', ')}` : ''}\n${go(all[0])}`, 0);
}
const DULL = /^(an?|the|of|for|me|my|our|us|we|i|it|its|is|are|be|to|in|on|at|by|with|and|or|that|this|these|some|please|pls|hey|make|making|create|build|do|does|give|show|want|need|would|like|could|can|you|your|new|nice|cool|good|great|best|premium|high|end|quality|professional|creative|short|video|videos|film|movie|clip|animation|motion|graphics?|about|suppose|told|him|how|what|which)$/i;
const words = wish.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g, '').split(/[\s-]+/).filter((w) => w && !DULL.test(w)).slice(0, 4), slug = words.join('-').slice(0, 32).replace(/-$/, '') || 'new'; let dir = join(base, `film-${slug}`); for (let i = 2; existsSync(dir); i++) dir = join(base, `film-${slug}-${i}`);
const CHANGE = /\b(dark|light|bright|short|long|fast|slow|loud|quiet|soft|calm|big|small|warm|cold|funn|seriou|simpl|clear|strong|deep|better)\w*er\b|\b(other|another|different|instead|again|change|remove|replace|without|fix|correct|redo|more|less|better|take out|leave out)\b/i;
if (all.length && !fresh && CHANGE.test(wish)) { // is it this film or a new one? Only somebody who understands the wish can say
  const near = (d) => words.filter((w) => w.length > 2 && said(d).toLowerCase().includes(w)).length, list = [...all].sort((a, b) => near(b) - near(a)).slice(0, 5);
  end(`OK    Films that are here already:\n${list.map((d) => `      ${d}   (its wish: "${said(d)}")`).join('\n')}\n\nNEXT: decide what the person means\n      A change of a film that is here: cd "${list[0]}" && npm run next -- change\n      A new film about something else: node "${fileURLToPath(import.meta.url)}" new "${wish.replace(/["$`\\]/g, '')}"`, 0);
}
const names = [...Object.keys(JSON.parse(readFileSync(join(HOME, 'tools/manifest.json'), 'utf8'))), 'tools/manifest.json', 'package-lock.json'];
for (const f of names) if (existsSync(join(HOME, f))) { mkdirSync(dirname(join(dir, f)), { recursive: true }); copyFileSync(join(HOME, f), join(dir, f)); }
if (existsSync(join(HOME, 'node_modules/remotion')) && process.platform !== 'win32') spawnSync('cp', [...(process.platform === 'darwin' ? ['-Rc'] : ['-R', '--reflink=auto']), join(HOME, 'node_modules'), join(dir, 'node_modules')], { stdio: 'ignore' }); // the same blocks on the disk, so it takes no room; if it fails, npm run next says "npm install"
writeFileSync(join(dir, 'wish.txt'), `${wish}\n`); end(`OK    a new folder for this film: ${dir}\n      The wish: "${wish}"\n${go(dir)}`, 0);
=====FILE tools/things.mjs 3996fcc765919799=====
// npm run things: looks for the real things of this film: its symbol, the pages its facts come from, and free pictures.
// npm run things -- take 3 5 6: fetches these into photos/. npm run things -- of "Boeing 747": more pictures, from another
// article. npm run things -- again: looks once more. npm run things -- none "why": the film does without them.
import { existsSync, readFileSync } from 'node:fs';
import { idea } from './lib/idea.mjs';
import { job } from './lib/job.mjs';
import { need, say } from './lib/say.mjs';
import { CHOOSE, describe, fetched, gather, keep, offer, sheet, things } from './lib/things.mjs';

need('idea.txt', 'npm run next'); const args = process.argv.slice(2), [what, ...rest] = args, t = things(), { v } = idea(readFileSync('idea.txt', 'utf8'));
if (what === 'none') { const why = rest.join(' ').trim(); if (why.length < 8) say.stop('The reason is missing', 'npm run things -- none "why this film is better without real pictures"'); keep({ ...(t ?? { symbols: [], pages: [], pictures: [], mine: [] }), taken: { pages: [], pictures: [] }, none: why }); say.done('the film does without real pictures. Next: npm run next'); process.exit(0); }

if (what === 'take') { // ---- fetch the chosen ones ----
  if (!t?.symbols) say.stop('Nothing was looked for yet', 'npm run things'); const all = offer(t), want = [...new Set(rest.join(' ').match(/\d+/g)?.map(Number) ?? [])], lost = want.filter((n) => !all[n - 1]); if (!want.length && all.some((o) => o.is !== 'symbol')) say.stop('The numbers are missing', 'npm run things -- take 3 4 6   (the numbers stand in front of the things)'); if (lost.length) say.stop(`There is no number ${lost.join(', ')}`, `the numbers go from 1 to ${all.length}`);
  const signs = all.filter((o) => o.is === 'symbol'), chosen = [...new Set([...all.filter((o) => o.is === 'own' && o.x.named) /* named in the wish */, ...want.map((n) => all[n - 1])])], asked = chosen.filter((o) => o.is === 'symbol'), wide = (o) => o.x.w / o.x.h > 1.7, named = v.name && t.main && t.main.title.toLowerCase().includes(v.name.toLowerCase()), old = t.taken ?? {}, have = new Map([old.symbol, old.logo, ...(old.pages ?? []), ...(old.pictures ?? [])].filter((x) => x && existsSync(x.file)).map((x) => [x.key, x]));
  if (chosen.filter((o) => o.is === 'page').length > 2 || chosen.filter((o) => !['page', 'symbol'].includes(o.is)).length > 6) say.stop('That is more than one film can show', 'at most 2 pages and 6 pictures: take the ones that tell something'); const get = async (o, key = `${o.is} ${o.x.title ?? o.x.url} ${o.x.url ?? ''}`) => { if (have.has(key)) return have.get(key); const f = await fetched(o).catch((e) => say.stop(`${o.x.title ?? o.x.url} could not be fetched: ${e.message.split('\n')[0]}`, 'wait a minute, then run the same command again')); if (!f) say.note(`${o.x.title} cannot be fetched and is left out`); return f && { ...f, key }; };
  const taken = { pages: [], pictures: [] };
  if (v.kind === 'compare' && signs.some((o) => o.x.other)) { for (const who of [...new Set(signs.map((o) => o.x.of))].slice(0, 3)) { const o = (asked.length ? asked : signs).find((s) => s.x.of === who); const f = o && (await get({ ...o, is: 'old symbol' })); if (f) taken.pictures.push({ ...f, title: who, sign: true }); } } // both symbols side by side, and none of them on the last picture
  else { const pool = asked.length ? asked : signs, small = pool.find((o) => !wide(o)), large = pool.find(wide); if (small) taken.symbol = await get(small); if (large && (named || !small || asked.includes(large))) taken.logo = await get(large); taken.symbol ??= taken.logo; taken.logo ??= taken.symbol; }
  for (const o of chosen.filter((x) => x.is !== 'symbol')) { const f = await get(o); if (!f) continue; if (o.is === 'page') taken.pages.push(f); else if (o.is === 'own' && /logo|symbol|icon|mark/i.test(o.x.title) && !taken.logo) { taken.logo = taken.symbol = { ...f, own: true }; } else taken.pictures.push(f); }
  keep({ ...t, taken, none: undefined }); for (const [k, x] of Object.entries({ 'the symbol': taken.symbol, 'the logo for the last picture': taken.logo === taken.symbol ? null : taken.logo })) if (x) console.log(`${k}: ${x.file}`); for (const x of [...taken.pages, ...taken.pictures]) console.log(`${x.file}: ${x.title}`);
  say.done('they are in photos/, and photos/credits.txt says whom to thank. Next: npm run next'); process.exit(0);
}

if (what === '--work') { // ---- look for them ----
  const more = rest[0] === 'of' ? rest.slice(1).join(' ') : ''; const found = await gather((s) => console.log(`      ${s}`), more), list = offer(found); if (list.length > 0) await sheet(list).catch(() => {}); if (!list.length) { found.taken = { pages: [], pictures: [] }; found.none = 'nothing was found'; } else if (t?.taken && !t.none) found.taken = t.taken; if (t?.more) found.more = t.more; keep(found);
  console.log(`\n${list.map(describe).join('\n')}\n`); for (const n of found.notes) say.note(n); if (!list.length) say.done('no symbol, page or picture was found for exactly this subject. A free picture of something that belongs to it (a loaf, a cup, a mountain) can still be had: npm run photo -- "fresh bread". Never show a place or a person as if it were theirs. If the film is good without: npm run next'); else say.done(`${list.length} things. On one sheet, with their numbers: data/found/choice.jpg\n\nNOW CHOOSE: npm run things -- take 3 5 6   (with your numbers)\n${CHOOSE.map((x) => `      ${x}`).join('\n')}`); process.exit(0);
}
if (what === 'of' && !rest.length) say.stop('The name of the article is missing', 'npm run things -- of "Boeing 747"'); if (what && !['of', 'again'].includes(what)) say.stop(`"${what}" is unknown here`, 'npm run things -- take 3 5 6, or -- of "Boeing 747", or -- again, or -- none "why"');
await job('things', 'tools/things.mjs', ['--work', ...args]);
=====FILE tools/tracks.json 1afc1be2cc4194b1=====
{
  "autofahren": {
    "title": "Autofahren",
    "by": "Mauro Urbina",
    "page": "https://mixkit.co/free-stock-music/discover/autofahren-770/",
    "licence": "Mixkit Stock Music Free License",
    "url": "https://assets.mixkit.co/music/770/770.mp3",
    "sha256": "8c32497dfe276280c99b8f1433f557050752772185ed0d97d29a1de81c7c6427",
    "bpm": 117,
    "bar": 33.418,
    "root": 41.2,
    "open": 13.1,
    "openGain": 5,
    "full": 192,
    "close": -25,
    "closeGain": 7,
    "mood": "deep house, clear and calm: technology, products"
  },
  "mountains": {
    "title": "Mountains",
    "by": "Andrew Ev",
    "page": "https://mixkit.co/free-stock-music/discover/mountains-187/",
    "licence": "Mixkit Stock Music Free License",
    "url": "https://assets.mixkit.co/music/187/187.mp3",
    "sha256": "a096933b71ff9264dd3b20dcad5c01ef237658e30954f5c5cc8741266098f639",
    "bpm": 122.0,
    "bar": 47.451,
    "root": 49.0,
    "open": 4.172,
    "openGain": 13,
    "full": 224,
    "close": -88,
    "closeGain": 15,
    "mood": "electronica, begins very quietly and grows large: progress, courage"
  },
  "masters": {
    "title": "Masking the Masters",
    "by": "Eugenio Mininni",
    "page": "https://mixkit.co/free-stock-music/discover/masking-the-masters-552/",
    "licence": "Mixkit Stock Music Free License",
    "url": "https://assets.mixkit.co/music/552/552.mp3",
    "sha256": "4a25af9231e40f1abde1f251ca88c57c8b1d5fe9c8a56ec7f97f02456eeb7eca",
    "bpm": 100.0,
    "bar": 67.287,
    "root": 36.71,
    "open": 0.0,
    "openGain": 9.0,
    "full": 184,
    "close": -100,
    "closeGain": 9.0,
    "mood": "orchestra and electronics: large, serious, dramatic"
  },
  "dreaming": {
    "title": "Dreaming of You",
    "by": "Michael Ramir C.",
    "page": "https://mixkit.co/free-stock-music/discover/dreaming-of-you-952/",
    "licence": "Mixkit Stock Music Free License",
    "url": "https://assets.mixkit.co/music/952/952.mp3",
    "sha256": "bce812ed2d91237a0c73d161cce74a8ae9f8966527ef85bfb42aef0550b5eee2",
    "bpm": 105.0,
    "bar": 32.002,
    "root": 49.0,
    "open": 0.0,
    "openGain": 2.5,
    "full": 128,
    "close": -48,
    "closeGain": 3.6,
    "mood": "film score: warm, thoughtful, for true stories"
  },
  "hollidays": {
    "title": "Hollidays",
    "by": "Grigoriy Nuzhny",
    "page": "https://mixkit.co/free-stock-music/discover/hollidays-690/",
    "licence": "Mixkit Stock Music Free License",
    "url": "https://assets.mixkit.co/music/690/690.mp3",
    "sha256": "0cfe61c2de979772a3ae004dfe752daf72d3c06fc800672466c30635610d56f5",
    "bpm": 108.0,
    "bar": 20.029,
    "root": 49.0,
    "open": 0.0,
    "openGain": 4.3,
    "full": 8,
    "close": -32,
    "closeGain": 5.9,
    "mood": "indie pop, light and friendly: people, places, events"
  },
  "none": {
    "title": "no music",
    "by": "",
    "page": "",
    "licence": "",
    "bpm": 117,
    "root": 41.2
  }
}
=====FILE tools/verify.mjs 5504859cc6765d71=====
// npm run verify: measures the finished film. Every line says PASS or FAIL, and a FAIL says what to do.
import { execFile, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { promisify } from 'node:util';
import { job } from './lib/job.mjs';
import { getModels } from './lib/models.mjs';
import { json } from './lib/key.mjs';
import { command } from './lib/place.mjs';
import { uv } from './lib/py.mjs';
import { CACHE, need, say } from './lib/say.mjs';

need('data/film.json', 'npm run film'); const { file, key, sound, passes } = JSON.parse(readFileSync('data/film.json', 'utf8')); need(file, 'npm run film'); if (process.argv[2] !== '--work') { await job('verify', 'tools/verify.mjs', ['--work']); process.exit(0); }
const plan = JSON.parse(readFileSync('data/plan.json', 'utf8')), run = promisify(execFile), big = { maxBuffer: 1e9 }, fps = plan.fps, sec = (f) => (f / fps).toFixed(2), rows = [], before = existsSync('data/verified.json') ? JSON.parse(readFileSync('data/verified.json', 'utf8')) : {}, redone = {}, at = statSync(file).mtimeMs, check = (name, ok, text, fix, run) => rows.push({ name, ok, text, fix, run }),
  /** A mistake in the picture: the parts with these frames are thrown away, so that npm run film draws them again. When they come out the same, it was no accident. */
  same = (name, frames) => { const x = before.key === key && before.redone?.[name]; return !!x && (x.twice || x.at !== at) && JSON.stringify(x.frames) === JSON.stringify(frames); },
  drawn = (name, ok, text, frames) => { const twice = same(name, frames); if (!ok || twice) redone[name] = { frames, at, twice }; if (ok) return check(name, ok, text); if (twice) return check(name, ok, text, 'these pictures were drawn a second time and came out the same, so drawing them again does not help. Show this message to the person, and let them look at this second of the film');
    for (const i of new Set(frames.map((f) => Math.floor(f / 240)))) rmSync(`out/.work/${key}/film-${passes}/part-${String(i).padStart(3, '0')}.mp4`, { force: true }); check(name, ok, text, 'the parts with these pictures are thrown away now. Run npm run film: it draws only them again. Then: npm run verify'); },
  louder = (b) => { const p = plan.voice.find((x) => x.t === b.at && x.say === b.line); return p && (p.gain ?? 0) < 4 ? command(`${p.id.replace('-', '.')}.gain`, Math.max(2, (p.gain ?? 0) + 2)) : 'npm run voice -- more'; }; mkdirSync('out/.work', { recursive: true }); await getModels('whisper');
ex('ffmpeg', ['-v', 'error', '-y', '-i', file, '-map', '0:a:0', '-ac', '1', '-ar', '16000', 'out/.work/a16.wav']); function ex(...a) { return execFileSync(...a, big).toString(); }
writeFileSync('out/.work/phrases.json', JSON.stringify(plan.voice.map((p) => ({ say: p.say, from: p.t, to: p.t + p.to - p.on }))));
const py = (...a) => run(...uv(...a), { ...big, env: { ...process.env, LAUNCH_MODELS: CACHE, HF_HUB_OFFLINE: '1', PYTHONWARNINGS: 'ignore' } });
const [look, words, loud] = await Promise.all([py('tools/verify.py', file, String(plan.frames), 'data/words.json'), py('tools/voice/listen.py', '--film', 'out/.work/a16.wav', 'out/.work/phrases.json'), run('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-map', '0:a:0', '-af', 'ebur128=peak=true:framelog=quiet', '-f', 'null', '-'], big)]);
const p = JSON.parse(look.stdout), bad = JSON.parse(words.stdout), info = JSON.parse(ex('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_name,profile,level,width,height,r_frame_rate,pix_fmt,color_space,sample_rate,channels,start_time,duration', '-of', 'json', file])).streams, V = info.find((s) => s.width), A = info.find((s) => s.sample_rate);
const again = 'run npm run film again; if it stays, delete the folder out/.work and run it once more';
check('file', V.width === 1920 && V.height === 1080 && V.r_frame_rate === '60/1' && V.codec_name === 'h264' && V.pix_fmt === 'yuv420p' && V.level <= 42 && A?.codec_name === 'aac' && +A.sample_rate === 48000 && A.channels === 2, `${V.width}x${V.height}, ${V.r_frame_rate.replace('/1', '')} frames a second, ${V.codec_name} level ${V.level / 10}, sound ${A?.codec_name} ${A?.sample_rate} Hz`, again);
check('length', p.frames === plan.frames && Math.abs(+A.duration - plan.frames / fps) < 0.12 && Math.abs(+V.start_time) < 0.03 && Math.abs(+A.start_time) < 0.03, `${p.frames} frames, ${(p.frames / fps).toFixed(2)} seconds, sound ${(+A.duration).toFixed(2)} seconds`, again);
const I = +/I:\s+(-?[\d.]+) LUFS/.exec(loud.stderr)?.[1], T = +/Peak:\s+(-?[\d.]+) dBFS/.exec(loud.stderr)?.[1]; check('loudness', Math.abs(I + 14) <= 0.8 && T <= -0.9, `${I} LUFS, highest peak ${T} dB (wanted: about -14 and below -1)`, 'run npm run sound, then npm run film');
check('speech', !bad.length, bad.length ? bad.map((b) => `second ${b.at.toFixed(1)}: "${b.line}" is heard as "${b.heard}"`).join('; ') : `all ${plan.voice.length} lines can be understood through the music`, 'listen to these places. If a line is really hard to follow, give it "gain": 2 in film.json, or choose another take: npm run voice -- more', [...new Set(bad.map(louder))].join(' && '));
const grey = [0.2126, 0.7152, 0.0722].reduce((a, k, i) => a + k * parseInt(plan.look.accent.slice(1 + i * 2, 3 + i * 2), 16), 0), cuts = [...new Set([plan.hook && plan.t2, (plan.terminal || plan.hook) && plan.t3].filter((t) => t > 0))], brand = ([, y]) => Math.abs(y - grey) < 8, inside = new Set(p.flat.filter((x) => brand(x) && cuts.some((t) => x[0] / fps > t - 0.6 && x[0] / fps < t + 0.5)).map((x) => x[0])), core = new Set(p.core.filter(brand).map((x) => x[0])), empty = p.flat.map((x) => x[0]).filter((f) => !inside.has(f)), seen = cuts.filter((t) => { const f = Math.round(t * fps); return !core.has(f - 1) || !core.has(f); });
drawn('cuts', !seen.length, seen.length ? `the cut at second ${seen.map((t) => t.toFixed(2)).join(' and ')} can be seen` : cuts.length ? 'the scenes change inside the block of colour, so no cut can be seen' : 'there are none', seen.flatMap((t) => [Math.round(t * fps) - 1, Math.round(t * fps)])); let row = 0, longest = 0; empty.forEach((f, i) => { row = f === empty[i - 1] + 1 ? row + 1 : 1; longest = Math.max(longest, row); }); const swing = longest <= 8 && same('empty pictures', empty); // some frames of bare floor while the camera swings fast
drawn('empty pictures', !empty.length || swing, empty.length ? `${empty.length}, the first at second ${sec(empty[0])}${swing ? '; drawn twice, they belong to a fast move of the camera' : ''}` : `none${p.flat.length ? ` (the ${inside.size} frames inside the block of colour are meant to be plain)` : ''}`, empty);
let still = 0, worst = [0, 0]; const rest = plan.frames - 2.6 * fps; p.change.forEach((d, i) => { still = d < 0.012 && i < rest ? still + 1 : 0; if (still > worst[0]) worst = [still, i]; }); check('movement', worst[0] < 1.3 * fps, worst[0] < 1.3 * fps ? 'the picture never stands still' : `the picture stands still for ${(worst[0] / fps).toFixed(1)} seconds, up to second ${sec(worst[1])}`, 'something waits too long there: shorten the line before it, or remove its "hold"');
drawn('first frame', !p.flat.some((x) => x[0] === 0) && p.change.slice(0, 12).some((d) => d > 0.05), 'the film starts with a picture that already moves', [0]);
const joins = []; for (let j = 240; j < plan.frames; j += 240) { const around = [...p.change.slice(j - 6, j - 1), ...p.change.slice(j, j + 5)].sort((a, b) => a - b), here = p.change[j - 1]; if (here > 4 * around[around.length - 1] + 1.5) joins.push(j); } drawn('joins', !joins.length, joins.length ? `the picture jumps where parts meet: second ${joins.map(sec).join(', ')}` : 'the parts of the film meet without a jump', joins.flatMap((j) => [j - 1, j]));
drawn('flicker', p.flicker.length < 6, p.flicker.length ? `${p.flicker.length} frames, from second ${sec(p.flicker[0])}` : 'no word jumps to and fro', p.flicker);
const off = p.card.filter((r) => Math.abs(r[2]) > 7); check('end card', p.card.length >= 2 && !off.length, off.length ? `a row is ${Math.abs(off[0][2])} pixels off centre` : 'every row stands in the middle', 'a logo file with empty space at one side does this: crop it, then run npm run plan and npm run film');
const real = json('data/things.json'); if (real?.taken) { // every real thing in the film has its source written down
  const film = readFileSync('film.json', 'utf8'), t = real.taken, thanks = existsSync('photos/credits.txt') ? readFileSync('photos/credits.txt', 'utf8') : '', shown = [...new Map([t.symbol, t.logo, ...t.pages, ...t.pictures, ...(real.more ?? [])].filter((x) => x && film.includes(`"${x.file}"`)).map((x) => [x.file, x])).values()], open = shown.filter((x) => !x.own && !thanks.includes(`${x.file}: `));
  check('real things', !open.length, open.length ? `photos/credits.txt does not say where ${open.map((x) => x.file).join(', ')} comes from` : shown.length ? `${shown.length} in the film: ${shown.map((x) => x.file.replace('photos/', '')).join(', ')}. photos/credits.txt says where each one comes from` : `none${real.none ? `: ${real.none}` : ''}`, 'write a line for it into photos/credits.txt: FILE: what it is, by whom, the licence, the address'); }
console.log(''); for (const r of rows) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}: ${r.text}${r.ok ? '' : `\n      FIX: ${r.fix}${r.run ? `\n      or run: ${r.run}` : ''}`}`); const n = rows.filter((r) => !r.ok).length; writeFileSync('data/verified.json', JSON.stringify({ key, sound, ok: !n, file, redone })); console.log(n ? `\n${n} of ${rows.length} checks failed` : `\nOK    all ${rows.length} checks passed: ${file} is finished. Let a person watch it once from start to end, with sound.`); process.exit(n ? 1 : 0);
=====FILE tools/verify.py 411f22decf6ca4ac=====
# /// script
# requires-python = "==3.12.*"
# dependencies = ["numpy==2.5.5"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# The measurements behind `npm run verify`: looks at every frame of the finished film. Prints JSON.  verify.py FILM FRAMES WORDS.json
import json, os, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np

F, W, H, B = sys.argv[1], 480, 270, 40
def read(vf, first=None, count=None, size=(W, H)):  # frames as grey pictures, one after the other
    a = ['ffmpeg', '-v', 'error', '-threads', '2'] + (['-ss', f'{max(0, (first + 0.25) / 60 - 1 / 120):.5f}'] if first else []) + ['-i', F] + (['-frames:v', str(count)] if count else []) + (['-vf', vf] if vf else []) + ['-pix_fmt', 'gray', '-f', 'rawvideo', '-']; p = subprocess.Popen(a, stdout=subprocess.PIPE); n = size[0] * size[1]
    while len(b := p.stdout.read(n)) == n: yield np.frombuffer(b, np.uint8).reshape(size[1], size[0]).astype(np.int16)
    p.wait()
def whole(_):  # empty pictures, how much changes from frame to frame
    flat, core, d, prev, i = [], [], [], None, 0
    for x in read(f'scale={W}:{H}'):
        if x.std() < 1.2: flat.append([i, round(float(x.mean()), 1)])
        c = x[H // 3: H * 2 // 3, W // 3: W * 2 // 3]
        if c.std() < 1.5: core.append([i, round(float(c.mean()), 1)])  # one colour in the middle
        if prev is not None: d.append(float(np.abs(x - prev).mean()))
        prev = x; i += 1
    return dict(frames=i, flat=flat, core=core, change=d)
def flicker(ab):  # words that jump to and fro on every other frame: two browser tabs drawing the same thing differently
    words = json.load(open(sys.argv[3])); a, z = ab; prev = prev2 = None; run = np.zeros((1080 // B, 1920 // B), int); out = []; m = lambda q: np.abs(q).reshape(1080 // B, B, 1920 // B, B).mean((1, 3))
    for n, x in zip(range(a, z + 1), read(None, a, z - a + 1, (1920, 1080))):
        if prev2 is not None:
            d1, d2 = m(x - prev), m(x - prev2); run = np.where((d1 > 0.5) & (d2 < 0.35 * d1), run + 1, 0)
            at = np.zeros(run.shape, bool)
            for w in words:
                if w['from'] * 60 <= n <= w['to'] * 60: x0, y0, x1, y1 = w['box']; at[int(y0) // B: int(y1) // B + 1, int(x0) // B: int(x1) // B + 1] = True
            if ((run >= 5) & at).any(): out.append(n)
        prev2, prev = prev, x
    return out
def card(n):  # the closing picture: is every row centred?
    x = next(read(None, n, 1, (1920, 1080))); ink = np.abs(x - np.median(x)) > 25; rows = ink.any(1); e = np.flatnonzero(np.diff(np.r_[0, rows, 0])); out = []
    for y0, y1 in zip(e[::2], e[1::2]):
        if y1 - y0 > 6: c = np.flatnonzero(ink[y0:y1].any(0)); out.append([int(y0), int(y1), round((int(c[0]) - (1919 - int(c[-1]))) / 2, 1)])
    return out
if __name__ == '__main__':
    n = int(sys.argv[2]); k = max(2, min(6, (os.cpu_count() or 4) // 2)); e = np.linspace(0, n, k + 1).astype(int); parts = [(max(0, int(e[i]) - 6), int(e[i + 1]) - 1) for i in range(k)]
    with ProcessPoolExecutor(k + 2) as ex: w, c, f = ex.submit(whole, 0), ex.submit(card, n - 12), list(ex.map(flicker, parts)); print(json.dumps(dict(**w.result(), card=c.result(), flicker=sorted({i for p in f for i in p}))))
=====FILE tools/voice.mjs 7563c6f3595765e4=====
// npm run voice                makes takes of the narrator, listens to each, compares it with the script and keeps the best
// npm run voice -- more        three more takes, then the best of all
// npm run voice -- use 23      keeps take 23, whatever the scores say
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import { job } from './lib/job.mjs';
import { free } from './lib/machine.mjs';
import { getModels } from './lib/models.mjs';
import { cut, uv } from './lib/py.mjs';
import { CACHE, need, say } from './lib/say.mjs';
import { reader, VOICES } from './lib/voices.mjs';

const SEEDS = [59, 11, 23, 97, 31, 47, 71, 83, 5, 17, 29, 41, 13, 37, 61], GOOD = 82, args = process.argv.slice(2), work = args[0] === '--work', [what, which] = work ? args.slice(1) : args;
need('film.json', 'npm run next');
if (!work) { const r = spawnSync(process.execPath, ['tools/plan.mjs'], { encoding: 'utf8' }); if (r.status !== 0) { process.stdout.write(r.stdout + r.stderr); process.exit(r.status ?? 1); } } // no voice for a film with mistakes in it
const film = JSON.parse(readFileSync('film.json', 'utf8')), v = film.voice ?? {}, lines = ['hook', 'terminal', 'room', 'end'].flatMap((a) => film[a]?.lines ?? []).map((l) => l.say).filter(Boolean), who = VOICES[v.style ?? 'documentary'], style = who?.text ?? v.style, words = lines.join(' ').split(/\s+/).length;
const apple = process.platform === 'darwin' && process.arch === 'arm64', nvidia = () => { try { return +execFileSync('nvidia-smi', ['--query-gpu=memory.total', '--format=csv,noheader,nounits'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().split('\n')[0] >= 7000; } catch { return false; } }, ram = os.totalmem() / 2 ** 30;
const engine = v.file ? 'own' : v.engine === 'kokoro' ? 'kokoro' : apple && (ram > 11 || v.engine) ? 'qwen-mlx' : nvidia() || v.engine ? 'qwen-torch' : 'kokoro', key = createHash('sha256').update(JSON.stringify([lines, engine, engine.startsWith('qwen') ? style : v.file ? readFileSync(v.file).length : ''])).digest('hex').slice(0, 10), dir = `voice/takes/${key}`;
const now = existsSync('data/voice.json') ? JSON.parse(readFileSync('data/voice.json', 'utf8')) : null, study = (n) => `${dir}/${n}.json`, takes = () => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => ({ n: f.slice(0, -5), ...JSON.parse(readFileSync(`${dir}/${f}`, 'utf8')) })).sort((a, b) => b.score - a.score) : []);
const keep = (t) => {
  copyFileSync(`${dir}/${t.n}.wav`, 'voice/take.wav'); writeFileSync('data/voice.json', JSON.stringify({ file: 'voice/take.wav', key, reader: reader(film.voice), take: t.n, engine, lines: t.lines }, null, 1)); console.log('');
  for (const w of t.wrong) say.note(`"${w.line}" was heard as "${w.heard}". Read it differently: write difficult words the way they sound, or change the line`); for (const l of t.together) say.note(`there is no pause before "${l}"; end the line before it with a full stop`); for (const l of t.pauses) say.note(`there is a long pause inside "${l}"`);
  const r = spawnSync(process.execPath, ['tools/plan.mjs'], { encoding: 'utf8' }); if (r.status !== 0) { process.stdout.write(r.stdout + r.stderr); process.exit(r.status ?? 1); } console.log(r.stdout.trim().split('\n').filter((l) => !/^(OK|logo)/.test(l)).join('\n')); console.log('');
  say.done(`the voice is take ${t.n} (score ${Math.round(t.score)}, ${t.wrong.length ? `${t.wrong.length} lines read wrong` : 'every line read right'}), in voice/take.wav, and the film now follows it. Other takes: ${takes().filter((x) => x.n !== t.n).map((x) => `${x.n} (score ${Math.round(x.score)}${x.wrong.length ? ', with mistakes' : ''})`).join(', ') || 'none'}`); console.log(`      A computer cannot judge whether a voice is beautiful: a person should listen to it. To change it: ${t.n === 'own' ? 'record it again, replace the file and run npm run voice' : 'npm run voice -- use NUMBER, or: npm run voice -- more'}`);
};

if (what === 'use') { const t = takes().find((x) => x.n === String(which)); if (!t) say.stop(`There is no take "${which ?? ''}" of this script`, takes().length ? `choose one of: ${takes().map((x) => x.n).join(', ')}` : 'make some first: npm run voice'); keep(t); process.exit(0); }
if (what && what !== 'more') say.stop(`npm run voice does not know "${what}"`, 'use: npm run voice, npm run voice -- more, or npm run voice -- use NUMBER');
if (!work) {
  if (!what && now?.key === key && existsSync('voice/take.wav')) { say.done(`the voice of this script is already there: take ${now.take}, in voice/take.wav`); process.exit(0); }
  if (spawnSync('uv', ['--version']).status !== 0) say.stop('The program "uv" is missing; it runs the voice', 'install it with: curl -LsSf https://astral.sh/uv/install.sh | sh');
  await job('voice', 'tools/voice.mjs', ['--work', ...(what ? [what] : [])]); process.exit(0);
}

// ---- the work itself, in the background ------------------------------------------------------------------------------------------
const py = (script, list) => { if (!list.length) return; const r = spawnSync(...uv(`tools/voice/${script}`, ...list), { stdio: 'inherit', env: { ...process.env, LAUNCH_MODELS: CACHE, HF_HUB_OFFLINE: '1', HF_HUB_DISABLE_TELEMETRY: '1', TOKENIZERS_PARALLELISM: 'false', TRANSFORMERS_VERBOSITY: 'error', PYTHONWARNINGS: 'ignore' } }); if (cut(r)) say.stop('The voice was stopped from outside, most likely because the memory of this computer was full', 'close programs you do not need, then run the same command again. If it happens once more, put "voice": { "engine": "kokoro" } into film.json: that narrator needs very little memory'); if (r.status !== 0) say.stop(`tools/voice/${script} failed; its message is above`, engine.startsWith('qwen') && !script.startsWith('listen') ? 'if it ran out of memory or does not support this computer, put "voice": { "engine": "kokoro" } into film.json and run the same command again' : 'read the message above; without internet the first run cannot fetch its parts'); };
mkdirSync(dir, { recursive: true }); mkdirSync('data', { recursive: true }); writeFileSync('data/script.json', JSON.stringify({ name: `${film.name} ${film.end?.lines?.[0]?.say ?? ''}`, lines, style, pitch: engine === 'own' ? undefined : who?.pitch, small: (who ?? VOICES.documentary).small, tokens: Math.ceil((words / 1.5) * 12.5) + 200, takes: dir }, null, 1));
const listen = () => py('listen.py', readdirSync(dir).filter((f) => /^\w+\.wav$/.test(f) && !existsSync(`${dir}/${f.slice(0, -4)}.json`)).map((f) => `${dir}/${f}`));
if (engine === 'own') { execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', v.file, '-ac', '1', '-ar', '48000', `${dir}/own.wav`]); await getModels('whisper', 'dnsmos'); listen(); keep(takes()[0]); process.exit(0); }
console.log(`The narrator is ${engine === 'kokoro' ? 'Kokoro (small, runs anywhere)' : 'Qwen3-TTS (the voice of the original film)'}; ${lines.length} lines, ${words} words.`); await getModels('whisper', 'dnsmos', engine);
if (engine === 'qwen-mlx' && free() < 7.5) say.note(`the narrator needs about 7 GB of memory for a moment, and only ${Math.max(1, Math.round(free()))} are free. It still works, but the computer may get slow: close programs you do not need`);
const pool = [...new Set([...(v.seeds ?? []), ...(engine === 'kokoro' ? (who ?? VOICES.documentary).small.keys() : [...(who?.first ?? []), ...SEEDS])])], fresh = (n) => pool.filter((s) => !existsSync(`${dir}/${s}.wav`)).slice(0, n); let round = fresh(what === 'more' ? 3 : Math.max(0, 3 - takes().length));
for (let k = 0; k < 3; k++) { py(`${engine.replace('-', '_')}.py`, round); listen(); const best = takes()[0]; if (best && !best.wrong.length && best.score >= GOOD) break; round = fresh(3); if (!round.length) break; if (k < 2) console.log('  none of these is good enough yet; three more takes'); }
keep(takes().find((t) => !t.wrong.length) ?? takes()[0]);
=====FILE tools/voice/kokoro.py cb7498ab9457f99f=====
# /// script
# requires-python = "==3.12.*"
# dependencies = ["kokoro-onnx==0.7.0", "onnxruntime==1.32.0", "soundfile==0.14.0", "numpy==2.5.5"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# A small narrator that runs on any computer: Kokoro. Its "seeds" are its voices; which ones, stands in lib/voices.mjs.
import json, os, sys, time
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

S = json.load(open('data/script.json')); OUT, M = S['takes'], os.environ['LAUNCH_MODELS'] + '/kokoro'; k = Kokoro(f'{M}/kokoro-v1.0.fp16.onnx', f'{M}/voices-v1.0.bin'); VOICES = S['small']
for n in map(int, sys.argv[1:]):
    out = f'{OUT}/{n}.wav'
    if os.path.exists(out): continue
    v = VOICES[n % len(VOICES)]; t = time.time(); parts = []
    for line in S['lines']: y, sr = k.create(line.replace('...', ','), voice=v, speed=0.88, lang='en-gb' if v[0] == 'b' else 'en-us'); parts += [y, np.zeros(int(0.42 * sr), np.float32)]
    y = np.concatenate(parts); sf.write(out + '.part.wav', y, sr); os.replace(out + '.part.wav', out); print(f'  take {n} ({v}): {len(y) / sr:.0f} seconds of speech, made in {time.time() - t:.0f}', flush=True)
=====FILE tools/voice/listen.py 8ebf970d24845640=====
# /// script
# requires-python = "==3.12.*"
# dependencies = ["faster-whisper==1.2.1", "ctranslate2==4.9.5", "onnxruntime==1.32.0", "soundfile==0.14.0", "numpy==2.5.5", "scipy==1.18.1"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# Listens to takes and compares them with the script. For every take: was each line read right, where does each word start,
# where can the lines be cut apart, how does the voice sound. Writes TAKE.json next to each TAKE.wav.
import json, logging, os, re, sys, unicodedata
import ctranslate2, numpy as np, onnxruntime as ort, scipy.signal as ss, soundfile as sf
from faster_whisper import WhisperModel

ctranslate2.set_log_level(logging.ERROR); MODELS = os.environ['LAUNCH_MODELS']; S = json.load(open('data/script.json')) if os.path.exists('data/script.json') else {}; LINES = S.get('lines', [])
plain = lambda s: re.sub(r'[^a-z]', '', unicodedata.normalize('NFKD', s.lower())); NAME = {plain(w) for w in S.get('name', '').split()}
wm = WhisperModel(f'{MODELS}/whisper', device='cpu', compute_type='int8', cpu_threads=max(2, min(6, (os.cpu_count() or 4) // 2)))
DIGIT = [-1] + [i for i in range(wm.hf_tokenizer.get_vocab_size()) if re.search(r'[0-9%$£€&@]', wm.hf_tokenizer.decode([i]))]  # numbers come back as words, as in the script
judge = ort.InferenceSession(f'{MODELS}/dnsmos/sig_bak_ovr.onnx')

def hear(y):  # every letter that is heard, with its time
    segs, _ = wm.transcribe(y, word_timestamps=True, beam_size=5, language='en', suppress_tokens=DIGIT, condition_on_previous_text=False); W = [w for s in segs for w in s.words]; out = []
    for w in W: p = plain(w.word); d = (w.end - w.start) / max(1, len(p)); out += [(ch, w.start + d * i, w.start + d * (i + 1)) for i, ch in enumerate(p)]
    return out, ' '.join(w.word.strip() for w in W)
def pair(a, b):  # the best match of two strings of letters: for each letter of a its place in b, or -1
    n, m = len(a), len(b); D = np.zeros((n + 1, m + 1), np.int32); D[:, 0] = np.arange(n + 1); D[0] = np.arange(m + 1); bb = np.array([ord(c) for c in b], np.int32)
    for i in range(1, n + 1):
        row = np.minimum(D[i - 1, 1:] + 1, D[i - 1, :-1] + (bb != ord(a[i - 1])) * 2); prev = i
        for j in range(1, m + 1): prev = min(prev + 1, int(row[j - 1])); D[i, j] = prev
    o = [-1] * n; i, j = n, m
    while i and j:
        if a[i - 1] == b[j - 1] and D[i, j] == D[i - 1, j - 1]: o[i - 1] = j - 1; i -= 1; j -= 1
        elif D[i, j] == D[i - 1, j] + 1: i -= 1
        else: j -= 1
    return o
def align(words, H):  # for each word: letters recognised, start, end, and where its letters were found
    ok, a, b, at = [0] * len(words), [None] * len(words), [None] * len(words), [[] for _ in words]
    for (n, k), j in zip([(n, k) for n, w in enumerate(words) for k in range(len(w))], pair(''.join(words), ''.join(h[0] for h in H))):
        if j < 0: continue
        d = H[j][2] - H[j][1]; ok[n] += 1; at[n].append(j)
        if a[n] is None: a[n] = max(0, H[j][1] - k * d)  # the first letters may have been heard differently
        b[n] = H[j][2] + (len(words[n]) - 1 - k) * d
    return ok, a, b, at
def error(words, ok, heard):  # share of a line that was read differently; the product's name is left out, listeners rarely know it
    k = [n for n, w in enumerate(words) if w not in NAME]; size = sum(len(words[n]) for n in k); name = sum(len(w) for w in words) - size
    return 0 if not size else max(1 - sum(ok[n] for n in k) / size, (heard - size - name - 2) / (size + name))
def mos(y):  # Microsoft's DNSMOS: how clean and natural speech sounds, 1 to 5
    n = int(9.01 * 16000); y = np.tile(y, int(np.ceil(n / len(y))) + 1) if len(y) < n else y; r = [judge.run(None, {judge.get_inputs()[0].name: y[a: a + n][None].astype(np.float32)})[0][0][2] for a in range(0, len(y) - n + 1, 16000)]; return float(np.polyval([-0.06766283, 1.11546468, 0.04602535], np.mean(r)))
def pitch(y):  # the usual pitch of a stretch of speech, in Hz
    y = ss.resample_poly(y, 1, 2); w, f = 400, []
    for i in range(0, len(y) - w, 160):
        q = y[i: i + w] * np.hanning(w)
        if np.sqrt(np.mean(q ** 2)) < 0.01: continue
        c = np.fft.irfft(np.abs(np.fft.rfft(q, 1024)) ** 2)[:w]; k = 23 + int(np.argmax(c[23:133]))
        if c[k] > 0.45 * c[0]: f.append(8000 / k)
    return float(np.median(f)) if len(f) > 8 else None

def study(f):
    x, sr = sf.read(f); x = x if x.ndim == 1 else x.mean(1); g = int(np.gcd(sr, 16000)); y = (ss.resample_poly(x, 16000 // g, sr // g) if sr != 16000 else x).astype(np.float32); T = len(x) / sr
    said = [[(w, plain(w)) for w in l.split() if plain(w)] for l in LINES]; W = [p for l in said for _, p in l]; H, text = hear(y); ok, a, b, at = align(W, H); rows, n = [], 0
    for l in said: rows.append(list(range(n, n + len(l)))); n += len(l)
    for n in range(len(W)):  # a word that was not heard at all lies between its neighbours
        if a[n] is None: lo = next((b[k] for k in range(n - 1, -1, -1) if b[k] is not None), 0); a[n], b[n] = lo, max(lo, next((a[k] for k in range(n + 1, len(W)) if a[k] is not None), T))
    h = int(0.005 * sr); e = np.sqrt(np.convolve(x ** 2, np.ones(2 * h) / (2 * h), 'same')[::h] + 1e-12); db = 20 * np.log10(e / np.percentile(e, 99)); hush = db < min(-20, max(-36, np.percentile(db, 4) + 7)); still = []; k = 0
    while k < len(hush):  # silences
        j = k
        while j < len(hush) and hush[j] == hush[k]: j += 1
        if hush[k] and (j - k) * 0.005 >= 0.07: still.append((k * 0.005, j * 0.005))
        k = j
    low = ss.sosfiltfilt(ss.butter(4, [110, 900], 'bandpass', fs=sr, output='sos'), x)
    def voiced(s, z): q = low[int(s * sr): int(z * sr)]; w = int(0.004 * sr); v = np.array([np.sqrt(np.mean(q[i: i + 2 * w] ** 2)) for i in range(0, max(1, len(q) - 2 * w), w)]); return s + int(np.argmax(v > v.max() * 0.09)) * 0.004  # skips a breath
    cuts, together = [(0, next((q for p, q in still if p < 0.02), 0))], []
    for i in range(1, len(LINES)):  # lines are cut apart in the longest silence between them, or else at the quietest moment
        p, q = b[rows[i - 1][-1]], a[rows[i][0]]; lo, hi = min(p, q) - 0.25, max(p, q) + 0.3; best = max(((min(z, hi) - max(s, lo), s, z) for s, z in still if z > lo and s < hi), default=None)
        if best and best[0] >= 0.07: cuts.append(best[1:])
        else: k = int(max(0, lo + 0.1) / 0.005); k += int(np.argmin(db[k: max(k + 1, int((hi - 0.1) / 0.005))])); cuts.append((k * 0.005, k * 0.005)); together.append(LINES[i])
    end = max(b[-1] + 0.1, next((p for p, q in still if q >= T - 0.02), T)); cuts.append((min(T, end), T)); out, wrong, pauses, tone = [], [], [], []
    for i, l in enumerate(LINES):
        R = rows[i]; words = [W[n] for n in R]; s, z = max(0, cuts[i][1] - 0.02), cuts[i + 1][0] + min(0.06, (cuts[i + 1][1] - cuts[i + 1][0]) / 2); hits = [j for n in R for j in at[n]]; bad = error(words, [ok[n] for n in R], hits[-1] - hits[0] + 1 if hits else 0); heard = ''
        if bad > 0.08:  # listen to this line once more, by itself
            H2, heard = hear(np.concatenate([np.zeros(4800), y[int(s * 16000): int(z * 16000)], np.zeros(8000)]).astype(np.float32)); o2, a2, b2, _ = align(words, H2); bad2 = error(words, o2, len(H2))
            if bad2 < bad:
                bad = bad2
                for n, p, q in zip(R, a2, b2):
                    if p is not None: a[n], b[n] = p + s - 0.3, q + s - 0.3
        if bad > 0.16: wrong.append(dict(line=l, heard=heard))
        on = max(s, voiced(s, min(z, s + 1.2)) - (0.07 if words[0][0] in 'fsth' else 0.02)); w = [[said[i][0][0], 0.0]]
        for k, n in enumerate(R[1:], 1):  # after a pause a word starts where the sound starts again
            comma = said[i][k - 1][0][-1] in ',.:;!?…–—'; gap = max(((q - p, q) for p, q in still if q - p >= 0.1 and p > a[n - 1] + 0.05 and q < b[n] + 0.02 and (p - (0.4 if comma else 0.06) <= a[n] <= q + 0.12)), default=None); w.append([said[i][k][0], round(float(min(max(gap[1] if gap else a[n], on + w[-1][1] + 0.06), z) - on), 3)])
        hole = max((q - p for p, q in still if p > on and q < z - 0.1), default=0)
        if hole > (1.1 if re.search(r'\.\.\.|…', l) else 0.8): pauses.append(l)
        if z - on > 0.7: tone.append(pitch(y[int(on * 16000): int(z * 16000)]))
        out.append(dict(say=l, take=[round(float(s), 3), round(float(z), 3)], on=round(float(on), 3), words=w))
    tone = np.array([t for t in tone if t]); drift = float(np.std(12 * np.log2(tone / np.median(tone)))) if len(tone) > 2 else 0; pace = len(W) / sum(o['take'][1] - o['on'] for o in out) * 60; m = mos(y); err = 1 - sum(ok) / sum(map(len, W))
    lo, hi = S.get('pitch') or (0, 1e4); mid = float(np.median(tone)) if len(tone) else lo; off = max(0, lo - mid, mid - hi)  # a deep man must not sound like a boy
    score = 100 - 120 * err - 25 * len(wrong) - 6 * len(together) - 8 * len(pauses) - 0.6 * max(0, abs(pace - 156) - 16) - 5 * max(0, drift - 1.5) + 18 * (m - 3.3) - min(30, 0.5 * off)
    json.dump(dict(score=round(float(score), 1), wrong=wrong, together=together, pauses=pauses, pace=round(float(pace)), quality=round(m, 2), pitch=round(float(np.median(tone))) if len(tone) else None, drift=round(drift, 1), seconds=round(T, 1), heard=text, lines=out), open(re.sub(r'\.wav$', '.json', f), 'w'), indent=1)
    print(f"  {os.path.basename(f)}: score {score:.0f}; {'every line read right' if not wrong else str(len(wrong)) + ' lines read wrong'}, {pace:.0f} words a minute, sound {m:.2f} of 5, pitch {np.median(tone) if len(tone) else 0:.0f} Hz" + (f', {len(together)} lines run together' if together else '') + (f', {len(pauses)} strange pauses' if pauses else ''), flush=True)
def finished(f, phrases):  # the finished film: can every line be understood through music and effects?
    x, _ = sf.read(f, dtype='float32'); bad = []; said = [[q for q in map(plain, p['say'].split()) if q] for p in phrases]; H, _ = hear(x); ok, _, _, _ = align([w for l in said for w in l], H); n = 0
    for p, w in zip(phrases, said):
        e = error(w, ok[n: n + len(w)], 0); n += len(w)
        for before, behind in ((0.12, 0.15), (0.6, 0.4), (0.3, 0.05)):  # a doubtful line is listened to again by itself
            if e <= 0.3: break
            H, text = hear(np.concatenate([np.zeros(3200), x[max(0, int((p['from'] - before) * 16000)): int((p['to'] + behind) * 16000)], np.zeros(8000)]).astype(np.float32)); e = min(e, error(w, align(w, H)[0], 0))
        if e > 0.3: bad.append(dict(at=p['from'], line=p['say'], heard=text))
    print(json.dumps(bad))
if sys.argv[1] == '--film': finished(sys.argv[2], json.load(open(sys.argv[3])))
else:
    for f in sys.argv[1:]: study(f)
=====FILE tools/voice/qwen_mlx.py 59c9559b4e78d632=====
# /// script
# requires-python = "==3.12.*"
# dependencies = ["mlx-audio==0.6.13", "mlx==0.33.0", "transformers==5.27.1", "soundfile==0.14.0", "numpy==2.5.5"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# The narrator on a Mac with an Apple chip: Qwen3-TTS VoiceDesign, which speaks in the voice it is described. One take per seed.
import json, os, sys, time
import mlx.core as mx, numpy as np, soundfile as sf
from mlx_audio.tts.utils import load_model

S = json.load(open('data/script.json')); OUT = S['takes']; model = load_model(os.environ['LAUNCH_MODELS'] + '/qwen-mlx')
mx.set_cache_limit(int(1e9)); mx.set_memory_limit(int(4e9)); T = model.speech_tokenizer  # the sound is made in pieces of 24 seconds, each one finished before the next begins: 7 GB for a moment instead of 13, and exactly the same sound
T.decode = lambda codes: (mx.concatenate(list(T.streaming_decode(codes, chunk_tokens=300)), axis=-1), (codes[..., 0] > 0).sum(axis=1) * T.decode_upsample_rate)
for seed in map(int, sys.argv[1:]):
    out = f'{OUT}/{seed}.wav'
    if os.path.exists(out): continue
    mx.random.seed(seed); t = time.time(); a = [np.array(r.audio) for r in model.generate_voice_design(text='\n'.join(S['lines']), instruct=S['style'], language='English', temperature=0.8, max_tokens=S['tokens'])]
    y = np.concatenate(a); sr = getattr(model, 'sample_rate', 24000); sf.write(out + '.part.wav', y, sr); os.replace(out + '.part.wav', out); print(f'  take {seed}: {len(y) / sr:.0f} seconds of speech, made in {time.time() - t:.0f}', flush=True)
=====FILE tools/voice/qwen_torch.py 3f060fe6344a1b17=====
# /// script
# requires-python = "==3.12.*"
# dependencies = ["qwen-tts==0.1.1", "soundfile==0.14.0"]
# [tool.uv]
# exclude-newer = "2026-12-29T00:00:00Z"
# ///
# The same narrator on a computer with an NVIDIA card (or, slowly, on any other).
import json, os, sys, time
import soundfile as sf, torch
from qwen_tts import Qwen3TTSModel

S = json.load(open('data/script.json')); OUT = S['takes']; gpu = torch.cuda.is_available()
model = Qwen3TTSModel.from_pretrained(os.environ['LAUNCH_MODELS'] + '/qwen-torch', device_map='cuda:0' if gpu else 'cpu', dtype=(torch.bfloat16 if torch.cuda.is_bf16_supported() else torch.float16) if gpu else torch.float32)
for seed in map(int, sys.argv[1:]):
    out = f'{OUT}/{seed}.wav'
    if os.path.exists(out): continue
    torch.manual_seed(seed); t = time.time(); w, sr = model.generate_voice_design(text='\n'.join(S['lines']), language='English', instruct=S['style'], temperature=0.8, max_new_tokens=S['tokens'])
    y = w[0]; sf.write(out + '.part.wav', y, sr); os.replace(out + '.part.wav', out); print(f'  take {seed}: {len(y) / sr:.0f} seconds of speech, made in {time.time() - t:.0f}', flush=True)
=====FILE tsconfig.json e8081e966d5c6a35=====
{
  "compilerOptions": {
    "target": "ES2022", "module": "ESNext", "moduleResolution": "Bundler", "jsx": "react-jsx", "strict": true, "skipLibCheck": true,
    "noEmit": true, "resolveJsonModule": true, "esModuleInterop": true, "allowImportingTsExtensions": true, "lib": ["DOM", "DOM.Iterable", "ES2022"], "types": ["node", "react"]
  },
  "include": ["src", "tools/*.ts"]
}
=====FILE tools/manifest.json 86478b0e790b8d8d=====
{
 ".gitignore": "1bece6ebb6a38f6f",
 ".npmrc": "1fcdedf84a965a31",
 "film.example.json": "fa62b3e04865c515",
 "package.json": "3a7b77a42da81ece",
 "sample/demo/stillup": "709a94ba3f60d646",
 "sample/stillup.mjs": "9934b2d03d9556f9",
 "shots.example.json": "b7251282b84b3dc2",
 "src/Canvas3D.tsx": "b950a6087a775e75",
 "src/Film.tsx": "a16f8d55f77c7e5a",
 "src/camera.ts": "f6d2b265861bb186",
 "src/cast.ts": "8998581ced904b5a",
 "src/chain.ts": "3313a6a87f4e9a90",
 "src/colour.ts": "80db3a70259a08e7",
 "src/ease.ts": "2108bb19574d7aac",
 "src/faces.ts": "29367feecef0a523",
 "src/floor.ts": "2ef90a8b5b5d26e9",
 "src/hook.ts": "b6081ce562d9ad8c",
 "src/index.tsx": "d8155965454acad7",
 "src/night.ts": "1362737fc2f661cc",
 "src/paint.ts": "2349432874d379b9",
 "src/plan.ts": "f7980133ec8b2ee5",
 "src/render3d.ts": "bcb4c860897aa3f0",
 "src/room.ts": "9ceec69bca408404",
 "src/stage/index.ts": "9c373d0b79b3d399",
 "src/stage/kit.ts": "81397b2f05cce8f3",
 "src/stage/layout.ts": "33aaaa96e05dbcd8",
 "src/stage/outline.ts": "4716483d84f3c465",
 "src/type.tsx": "da66e35eaf634ef0",
 "terminal.example.json": "b4c5cd86b65f8742",
 "tools/assets.mjs": "69d3d0f67ae448ed",
 "tools/colour.mjs": "ae51d31bcd6fbfb6",
 "tools/doctor.mjs": "0075b719ef07a048",
 "tools/draft.mjs": "945cfbe9862a0d41",
 "tools/effects.json": "0863581500dcca6c",
 "tools/example.mjs": "e5a2fb794f99a217",
 "tools/find.mjs": "daca6297816d0bf3",
 "tools/install.mjs": "9d9196043e8222ab",
 "tools/lib/answers.mjs": "accd9077630fecd3",
 "tools/lib/browser.mjs": "00813cea98b8a598",
 "tools/lib/commons.mjs": "e15a2a08ccf21184",
 "tools/lib/cues.ts": "cb81f29b114f744f",
 "tools/lib/fetch.mjs": "fde9d039bd6ad803",
 "tools/lib/film.ts": "60e4dcd31b845016",
 "tools/lib/form.mjs": "7dd46f20c5dae1e0",
 "tools/lib/idea.mjs": "b1ecf87724088e3a",
 "tools/lib/job.mjs": "6bd67dc4fe362126",
 "tools/lib/json.mjs": "740091f620bf9423",
 "tools/lib/key.mjs": "67fc4f4719b0f053",
 "tools/lib/kinds.mjs": "9f0a9d49971e8a30",
 "tools/lib/kit.mjs": "419eaed59f19ccf3",
 "tools/lib/machine.mjs": "9dd4a7ab76dcd806",
 "tools/lib/models.mjs": "ea918f0724c6daeb",
 "tools/lib/place.mjs": "d3f4a58c8fde06ee",
 "tools/lib/private.mjs": "358195ca969bcaac",
 "tools/lib/py.mjs": "0b99af100a74aa0d",
 "tools/lib/rows.mjs": "cfd4acdce11f1c25",
 "tools/lib/say.mjs": "3d2dae40a13607e9",
 "tools/lib/stage.ts": "64d709427aa0323f",
 "tools/lib/terminal.py": "7ceef0d43ac4a578",
 "tools/lib/text.ts": "484444adbcfb1bbd",
 "tools/lib/things.mjs": "9d0b5d01d7856e08",
 "tools/lib/voices.mjs": "3479a5f781b3f0b1",
 "tools/lib/web.mjs": "18dcbcc20c1a2bcc",
 "tools/lib/webpage.mjs": "22bb593371b60202",
 "tools/lib/where.mjs": "38b58338e8d3ed45",
 "tools/lib/wish.mjs": "268b1a0e6000de48",
 "tools/lib/words.ts": "13ca147f7fc62026",
 "tools/logo.mjs": "cffe1d1f31168f16",
 "tools/music.mjs": "3dd5db546d590179",
 "tools/music.py": "699c2dba8099e6fc",
 "tools/next.mjs": "b3fd68587db88d2c",
 "tools/photo.mjs": "5fd4d3bf9bc512b1",
 "tools/plan.mjs": "3720c650b6304637",
 "tools/plan.ts": "c3204985306754fe",
 "tools/read.mjs": "7db8cef6b89104ad",
 "tools/record.mjs": "5db14dae7618aeda",
 "tools/render.mjs": "3f2fdc7d01a63510",
 "tools/screen.mjs": "c15519dd479196c7",
 "tools/script.mjs": "df135235a80ed6f3",
 "tools/set.mjs": "795b86479a5fad3e",
 "tools/shots.mjs": "e86d746ce4bdf44e",
 "tools/sound.mjs": "dc3e03a1ca993df4",
 "tools/sound.py": "8c0300c0c8619e34",
 "tools/start.mjs": "acb8f8efbc21e1bc",
 "tools/things.mjs": "3996fcc765919799",
 "tools/tracks.json": "1afc1be2cc4194b1",
 "tools/verify.mjs": "5504859cc6765d71",
 "tools/verify.py": "411f22decf6ca4ac",
 "tools/voice.mjs": "7563c6f3595765e4",
 "tools/voice/kokoro.py": "cb7498ab9457f99f",
 "tools/voice/listen.py": "8ebf970d24845640",
 "tools/voice/qwen_mlx.py": "59c9559b4e78d632",
 "tools/voice/qwen_torch.py": "3f060fe6344a1b17",
 "tsconfig.json": "e8081e966d5c6a35",
 "references/changing-the-engine.md": "f43cb75781a3824e",
 "references/command.md": "4782e51f07a42709",
 "references/credits.md": "911cf409bf94e928",
 "references/film-json.md": "80ebe6473cfb34ea",
 "references/footage.md": "5d38694bc4b3fb98",
 "references/idea.md": "b9fdc7f2e7b303e7",
 "references/motion.md": "484ac72fd97dad22",
 "references/scenes.md": "2ecba8f6e4463bd5",
 "references/steps.md": "faebe3172d77c806",
 "references/story.md": "40e754f3ff752c12",
 "references/voice-and-sound.md": "43ec3a080279227e"
}
=====END OF 106 FILES=====
