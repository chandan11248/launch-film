# /film

**One sentence in, a finished film out.** With 3D scenes, a narrator, music and sound, made on your own computer by the AI tool you already use. It does not need a top model: a free one made the film below, all by itself ([benchmark](#benchmark-how-good-must-the-model-be)).

```
/film the history of the bicycle
```

![Moments of the film that came out of this sentence](docs/film.webp)

<sub>Moments of the film that a free AI model made out of this sentence. Photographs: ...some guy and Karen Roe (<a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>) and others, <a href="docs/example/credits.txt">all named here</a>.</sub>

You write one sentence. Your AI looks the subject up, finds a thought, proves every fact, fetches the real symbol, real pages and real photographs, writes the text and directs the film. You get an MP4: 1920 x 1080, 60 frames a second, 35 to 80 seconds, with voice, music and effects placed on every move.

**[Watch the example films](../../releases/latest)** (with sound)

It can tell a story as well. This one is made up, and the block of colour plays the hero:

```
/film a story about a little fox who has never seen the sea
```

![Six moments of the story of the little fox](docs/story.jpg)

<sub>Written and directed by Claude Opus 5.6 in Claude Code. Photographs: Alexis Lours (<a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>), Andrew 3457 and Michael Seeley (<a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a>) and others, <a href="docs/story-credits.txt">all named here</a>.</sub>

## Why it does not need a top model

Most video kits ask the AI to write animation code, so the film is only as good as the model is at that. Here the AI never writes code. It answers questions in small text files, and one command leads it:

```
npm run next
```

It names one single next step, prints everything one has to know for it, checks what came out, and names each mistake together with its repair. All the difficult things (3D, light, camera, typography, timing, sound) are done by the program. The film at the top of this page was directed by a free model, DeepSeek V4.1 Flash in OpenCode: one sentence from a person, 61 small steps by the AI, 22 minutes, no costs.

This is all the AI writes for one scene, and the program refuses it when the sentence is too long, the number has no source or the picture does not exist:

```json
{ "do": "timeline", "say": "First the draisine: no pedals, only feet. Then the boneshaker: pedals on the front wheel.", "items": [
  { "date": "June 1817", "name": "The draisine", "text": "Wood, and no pedals", "image": "photos/draisine1817.jpg" },
  { "date": "1864", "name": "The boneshaker", "text": "Pedals on the front wheel", "image": "photos/boneshaker-european-circa-1868.jpg" } ] }
```

Everything the AI wrote for the film at the top of this page is in [`docs/example`](docs/example): four small text files.

## Benchmark: how good must the model be?

Two models were tested, on a Mac with M4 Pro and 24 GB of memory.

| | DeepSeek V4.1 Flash | Qwen3 8B |
|---|---|---|
| Size | 552 billion parameters, 16 billion of them active | 8 billion parameters, a file of 4.6 GB |
| Runs on | a server; free in OpenCode, for a limited time | a laptop |
| [Artificial Analysis Intelligence Index](https://artificialanalysis.ai/models/deepseek-v4-1-flash) (the best model has 65) | 37 at its normal setting, 40 at most | no score |
| `/film`, from one sentence | **works, all by itself** | not tested yet |
| [A film about your own product](SKILL.md) | not tested yet | works, with a little help at the end |

So the free model is not a small one: it is a big model of medium strength. The small one is Qwen3 8B.

Every film DeepSeek was asked for:

| The wish | Steps by the AI | Minutes | Finished alone | Final check |
|---|---|---|---|---|
| `/film the history of the bicycle` | 61 | 22 | yes | 12 of 12 |
| `/film launch of google gemini` | 61 | 19 | yes | 11 of 11 |
| `/film history of claude models` | 188 | 47 | yes | 11 of 11 |
| `/film make the gemini film darker, with a deep cinema voice and other music` | 45 | 10 | yes | 11 of 11 |
| `/film hey make me a cool video for my cafe opening on friday …` | 51 | 12 | no, the free limit was reached | not done |
| a small change to the film about Claude | 3 | 1 | no, the free limit was reached | not done |

The final check measures technique: sound, speech, empty pictures, jumps, sources. It does not measure taste. Every wish was tried only once, so this is a first look and not a proof. [All numbers, and how they were measured](docs/benchmark.md).

**Tried another model?** [Tell us](../../issues/new/choose), and it gets its place in the table.

## Install

You need a Mac, Linux, or Windows with WSL; [Node.js](https://nodejs.org) 20 or newer; about 8 GB of free disk space; and an AI tool that may run commands (see the table below). The model should be able to look at pictures; if it cannot, it asks you to look.

```
git clone https://github.com/chandan11248/launch-film
node launch-film/engine/tools/install.mjs
```

This puts the program into `~/.film` and the skill `film` into the folders in which AI tools look for skills, so it is there in every project. It checks your computer as well, fetches what is missing (`ffmpeg`, `uv`, a browser that draws), and says plainly what it cannot get by itself. The narrator is fetched with the first film: about 3 GB on a Mac with an Apple chip, much less elsewhere.

Then start your AI tool again and write for example:

- `/film the history of the bicycle`
- `/film a story about a little fox who has never seen the sea`
- `/film explain how a lighthouse works`
- `/film we open our bakery on 5 March, 12 Mill Lane, make something nice`
- `/film compare Python and Rust, 30 seconds`
- `/film a portrait of Marie Curie`

You can also leave the command out and just say it: "make a film about the history of the bicycle".

Want something changed? Say it the same way: `/film darker`, `/film other music`, `/film the third scene is boring`.

The films are made in the folder in which your AI tool is open.

| AI tool | How to call it | Where the skill lies | Tried? |
|---|---|---|---|
| OpenCode | `/film ...` | `~/.config/opencode/commands` and the shared folder | yes, with DeepSeek V4.1 Flash |
| Claude Code | `/film ...` | `~/.claude/skills` | yes, with Claude Opus 5.6 |
| Codex | `$film ...` | the shared folder `~/.agents/skills` | not yet |
| Cursor | `/film ...` | the shared folder | not yet |
| Cline | `/film ...` | `~/.cline/skills` | not yet |
| Antigravity | `/film ...` | `~/.gemini/config/skills` | not yet |
| Gemini CLI, GitHub Copilot, Windsurf, Zed, Kilo Code, Roo Code, Goose, Amp and [many more](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) | say it | the shared folder | not yet |

"Not yet" means: the skill lies where this tool looks for skills, as its own documentation or that list says, but nobody has made a whole film with it so far. [Tell us](../../issues/new/choose) when you did.

**To update:** `git pull` in the folder `launch-film`, then the second line from above once more. **To remove it:** delete `~/.film`, `~/.cache/launch-film` and the files the installer named.

**An AI tool with a skill folder of its own?** Copy `~/.agents/skills/film` into it. **One that knows no skills?** Give it the file `~/.agents/skills/film/SKILL.md` to read. Can it only read one text? Give it [`MEGAPROMPT.md`](MEGAPROMPT.md): it holds the whole program and unpacks itself.

**What leaves your computer?** The kit has no account, no key and no server of its own. It searches Wikipedia and Wikimedia for pictures, opens the official pages of your subject and the pages your film quotes, and downloads its tools, music and voices. Your film and your files stay with you. What you write to your AI goes to that AI, as always.

## What you get

- **A film about the real thing.** The symbol of the subject is cut out of thick board in 3D. A page of the web stands there as a sheet, and a marker runs over the words that count. Photographs hang there as prints. Only pictures that may be used are offered, and `photos/credits.txt` says whom to thank.
- **Any kind of film**: a story or a tale, a history, a launch, an explainer, a comparison, a year in numbers, an invitation, a portrait, a poem or a greeting. Each kind has its own way of telling.
- **Facts that are true.** Every number, date and name needs a page that says it. The program opens the page and looks. What does not stand there does not get into the film. (Only a made-up story may make things up.)
- **18 scenes that say something**: a gate that opens, a maze whose walls fall, one in a crowd who is different, a sea of pins out of which a name rises, flip cards, a road through the years. In 12 looks and 27 storyboards, or in one that your AI thinks up itself, so that two films do not look alike. They are all shown below.
- **Words that slide up, one after another**, exactly when the narrator says them. No bouncing, no fading letters.
- **A narrator, music and sound** that belong together: four voices, five pieces of music, effects made for every move, mixed to -14 LUFS. No key, no account, no costs.
- **Films about your own product, too.** For an app, a website or a command line tool it records the real screens and the real terminal.
- **A check at the end.** The finished file is measured: length, loudness, whether every line can be understood through the music, empty pictures, jumps, flicker, sources.

![The 18 scenes](docs/scenes.jpg)

<sub>Photographs: public domain, via Wikimedia Commons. The page of "The Wheel Room" is made up.</sub>

## How a film is made

| Step | Who |
|---|---|
| The idea in eight short answers | your AI |
| The facts, each with its page | your AI, checked by the program |
| Symbol, pages, photographs | found by the program, chosen by your AI |
| One of three storyboards for this kind of film, or its own | chosen by your AI |
| The text | your AI, checked by the program |
| Voice, camera, light, sound, picture | the program |
| Pictures of every moment to look at, a preview, the film, the final check | the program |

From the sentence to the finished film, DeepSeek V4.1 Flash took between 19 and 47 minutes. Drawing the film is a part of that: 3 to 6 minutes on the Mac it was made on (M4 Pro), but several hours on a computer without a graphics chip. You can go away; it goes on where it stopped.

## What it cannot do

Upright films for phones (16:9 only), narrators in other languages than English, real people on camera, cartoons, films much longer than 95 seconds.

It was made and tested on a Mac with an Apple chip, and run on a fresh Ubuntu. Windows with WSL is an Ubuntu too, so it should work there, but **nobody has tried it yet**, and neither has anybody on a Mac with an Intel chip. Did it work on yours, or did it stop? Please [tell us](../../issues/new/choose) and paste the last lines; every `STOP` names its reason.

## Where to look

| | |
|---|---|
| [`references/scenes.md`](references/scenes.md) | every scene, what it says and how it is written |
| [`references/steps.md`](references/steps.md) | every step in detail, and how to change a film |
| [`references/film-json.md`](references/film-json.md) | every field of the text file a film is made of |
| [`references/voice-and-sound.md`](references/voice-and-sound.md) | narrator, music, effects, mix |
| [`references/changing-the-engine.md`](references/changing-the-engine.md) | how the program is built, for everybody who wants to add something |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | how to help |

## Licences, in short

- **This kit: [MIT](LICENSE).** Your films belong to you.
- **[Remotion](https://remotion.dev/license), which draws the frames, has its own licence:** free for private persons, non-profits and companies with up to three people. Larger companies need a licence from them.
- **The music and nine of the effects** come from [Mixkit](https://mixkit.co/license/). They are free inside a film on the web, but not for TV, radio, DVDs or games, and they must not be passed on as files. That is why they are not in here: the kit fetches them on your computer.
- **Symbols and pages of others** still belong to their owners. A film about somebody else's product says on its last picture that it was not made by them.

Everything in detail: [`references/credits.md`](references/credits.md).

Two projects shaped the way of working, thank you: [cinetic](https://github.com/Leonxlnx/cinetic) by Leonxlnx and [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) by Vincentwei1021.
