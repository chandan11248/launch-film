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
