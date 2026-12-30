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
