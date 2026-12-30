// The film's one text move: every word slides straight up into place behind a mask, one after another. No fade, no
// bounce, no letter-by-letter. Words land with the voice and leave upwards.
import React, { useLayoutEffect, useRef } from 'react';
import { useCurrentFrame } from 'remotion';
import { E } from './ease';
import { lower } from './faces';
import { font, FPS, TYPE, type Block } from './plan';

export const LEAD = 0.17; // the slide starts this much before the word is spoken, so it is read as it is heard
const RISE = 0.62, GO = 0.34, STAGGER = 0.025, LINE = 1.06;
const clamp = (x: number) => Math.min(1, Math.max(0, x));

/** A word as a picture, drawn once at twice its size. A picture slides by fractions of a pixel; live text is snapped to
 *  whole ones by the browser, and every slide would end in little ticks. The hidden text keeps the word's place. */
const Ink: React.FC<{ text: string; size: number; weight: number; tracking: number; color: string; y: number }> = ({ text, size, weight, tracking, color, y }) => {
  const word = useRef<HTMLSpanElement>(null), pic = useRef<HTMLCanvasElement>(null), pad = Math.ceil(size * 0.1);
  useLayoutEffect(() => {
    const c = pic.current as HTMLCanvasElement, g = c.getContext('2d') as CanvasRenderingContext2D, w = (word.current as HTMLSpanElement).offsetWidth + pad * 2, h = Math.ceil(size * LINE) + pad * 2;
    c.width = w * 2; c.height = h * 2; c.style.width = `${w}px`; c.style.height = `${h}px`;
    g.scale(2, 2); g.font = font(size, weight); g.letterSpacing = `${size * tracking}px`; g.fillStyle = color;
    const m = g.measureText(text); g.fillText(text, pad, pad + (size * LINE + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + lower(TYPE) * size);
  }, [text, size, weight, tracking, color, pad]);
  return <span ref={word} style={{ position: 'relative', display: 'inline-block', transform: `translateY(${y}px)` }}><span style={{ visibility: 'hidden' }}>{text}</span><canvas ref={pic} style={{ position: 'absolute', left: -pad, top: -pad }} /></span>;
};

export const Say: React.FC<Block> = ({ lines, size, color, x, y, width, align = 'left', weight = TYPE.weight, tracking = -0.035 + TYPE.track, out }) => {
  const t = useCurrentFrame() / FPS; let n = 0;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width, textAlign: align, fontFamily: `"${TYPE.family}", sans-serif`, fontSize: size, fontWeight: weight, fontStretch: TYPE.stretch.trim() || undefined, letterSpacing: `${tracking}em`, whiteSpace: 'nowrap' }}>
      {lines.map((l, i) => (
        <div key={i} style={{ height: size * LINE, lineHeight: `${size * LINE}px` }}>
          {l.map((w, k) => {
            const i0 = n++, a = E.arrive(clamp((t - w.at + LEAD) / RISE)), b = out === undefined ? 0 : E.leave(clamp((t - out - i0 * STAGGER) / GO));
            return (
              <span key={k} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', height: size * (LINE + 0.22), padding: `${size * 0.11}px ${size * 0.05}px`, margin: `${-size * 0.11}px ${-size * 0.05}px`, marginRight: k < l.length - 1 ? size * 0.175 : -size * 0.05, boxSizing: 'border-box' }}>
                <Ink text={w.w} size={size} weight={weight} tracking={tracking} color={w.color ?? color} y={(1 - a - b) * size * (LINE + 0.24)} />
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
