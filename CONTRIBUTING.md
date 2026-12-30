# How to help

Every kind of help is welcome: a film you made, a mistake you found, a new scene, a better sentence in a guide.

## Without writing code

- **Show your film.** Open an issue "A film I made" with the wish, the AI model and a link. That helps most of all: one sees which wishes work and which do not.
- **Report where it stopped.** Paste the last lines. Every `STOP` names its reason, and that is usually enough.
- **Try another model, best of all a small one,** and tell which step it did not understand. The aim is that every sentence of the kit is clear to the smallest model. How to do it so that the numbers can be compared: [`docs/benchmark.md`](docs/benchmark.md#add-your-model).

## With code

```
git clone https://github.com/chandan11248/launch-film
cd launch-film/engine && npm install && npm run doctor && cd ..
node scripts/check.mjs         # plans three films with all 18 scenes and checks the types, in a few seconds
node scripts/check.mjs look    # draws their moments as well, onto sheets to look at
```

To work on a real film, copy `engine` and `references` into a new folder, write one sentence into `wish.txt` there, and run `npm run next`. `npm run studio` shows a film in the browser while you change the code.

Read [`references/changing-the-engine.md`](references/changing-the-engine.md) first: how the program is built, and the mistakes that were made already.

**A new scene** touches five places: its form in `src/plan.ts`, how it is drawn in `src/stage/index.ts`, how camera, block and timing are planned in `tools/lib/stage.ts`, its name and rules in `tools/lib/film.ts`, and its row in `references/scenes.md`. It should say something by itself (look at the column "It says"), and it needs a sound for everything that moves.

**Rules that hold everywhere**

- Words slide up one after another. No bouncing, no letters that fade in.
- Every message to the AI says what is wrong **and** what to do, in plain words.
- Nothing is invented: what the film claims needs a page that proves it.
- No accounts, no keys, no costs.
- Polite to other servers: one honest name, few requests, and a "no" is a "no".

After every change:

```
node scripts/check.mjs   # is everything still right?
node scripts/build.mjs   # renews the list of files and MEGAPROMPT.md
```

Then open a pull request, with a picture or a short clip of what changed.
