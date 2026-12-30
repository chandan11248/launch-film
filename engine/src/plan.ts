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
