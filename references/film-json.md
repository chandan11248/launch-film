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
