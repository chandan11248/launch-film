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
