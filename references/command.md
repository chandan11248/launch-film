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
