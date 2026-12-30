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
