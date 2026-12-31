---
name: launch-film
description: Makes a finished, premium motion graphics film (35 to 80 seconds, 1920x1080, 60 fps, MP4) out of one sentence, about anything - a story or a tale, the launch of a product, the history of a company or an invention, an explainer, a comparison, a year in numbers, an invitation, a portrait, an idea - or about the person's own app or command line tool with real footage. Real 3D scenes, words that slide up one after another, a narrator, music and sound effects. Everything runs on the person's own computer and is driven by simple text files, so any AI can do it. Use this skill whenever someone wants a video, launch film, promo, trailer, teaser, explainer, demo, announcement clip or motion graphics, or says things like "make a video about the history of X", "a premium video for the launch of Y", "show my CLI in a video" or "I want a video like that launch film", even when they do not say the word "launch".
---

# Launch film

This kit makes a finished film out of one sentence: 35 to 80 seconds, 1920 x 1080, 60 frames a second, with 3D scenes, words that slide up one after another, a narrator, music and hundreds of placed sound effects. It can be about anything; about the person's own app or command line tool it shows the real terminal and the real screens. All the technical work is solved and tested. You write no animation code: you are the author and the director. You find the idea and write the story, and the program makes the film.

## Start here

**Do not write any file yet.** Set up first.

<!-- setup -->
`SKILL` is the folder in which this file is. These commands put a copy of the program into a new folder for this film, `my-film`:

```
cp -R "SKILL/engine" my-film
cp -R "SKILL/references" my-film/references
cd my-film
npm install
npm run doctor
```

From now on every command runs in `my-film`. (If your tool forgets the folder between two commands, write `cd my-film && ` in front of each one.)
<!-- /setup -->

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
| `engine/` | The program. `npm run` shows all commands. |
