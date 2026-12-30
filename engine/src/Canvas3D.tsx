import React, { useLayoutEffect, useRef, useState } from 'react';
import { continueRender, delayRender } from 'remotion';
import { Renderer3D, type Scene3D, type Shot } from './render3d';

/** Draws one instant of a 3D scene. `load` prepares fonts and pictures and builds the scene once. `steps`: instants the
 *  motion blur is made of. */
export const Canvas3D: React.FC<{ t: number; shot: (t: number) => Shot; load: () => Promise<Scene3D>; passes?: number; shutter?: number; steps?: number }> = ({ t, shot, load, passes = 64, shutter = 0.5 / 60, steps = 8 }) => {
  const ref = useRef<HTMLCanvasElement>(null), rend = useRef<Renderer3D | null>(null);
  const [world, setWorld] = useState<Scene3D | null>(null);
  const [handle] = useState(() => delayRender('3D scene', { timeoutInMilliseconds: 90000 }));
  useLayoutEffect(() => { let on = true; load().then((w) => { if (on) setWorld(w); }); return () => { on = false; rend.current?.r.dispose(); rend.current = null; }; /* once */ }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    if (!world || !ref.current) return;
    if (!rend.current) rend.current = new Renderer3D(ref.current, world);
    const d = window.devicePixelRatio || 1;
    rend.current.draw(t, shot, passes, shutter, steps, Math.round(1920 * d), Math.round(1080 * d));
    continueRender(handle);
  });
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: 1920, height: 1080 }} />;
};
