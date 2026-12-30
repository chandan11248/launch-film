// The film: up to three scenes on one clock, one block of colour all the way through, one mixed soundtrack.
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/literata/opsz.css';
import '@fontsource-variable/outfit';
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion';
import { fly, hookShot, walk } from './camera';
import { Canvas3D } from './Canvas3D';
import { span } from './ease';
import { loadHook } from './hook';
import { loadNight } from './night';
import { font, FPS, plan } from './plan';
import { loadRoom } from './room';
import { Say } from './type';

const { hook, terminal, room, t2, t3, blocks } = plan, F = (s: number) => Math.round(s * FPS);
const shot1 = hook && hookShot(hook), shot2 = terminal && fly(terminal), shot3 = walk(room.camera);
const Words: React.FC<{ act: string }> = ({ act }) => <>{blocks.filter((b) => b.act === act).map((b, i) => <Say key={i} {...b} />)}</>;

/** `passes`: how many times each frame is drawn and averaged (shadows, focus, motion blur). Fewer for a quick look.
 *  `sound`: off while the picture is rendered on its own. `words`: off to look at what stands behind them. */
export const Film: React.FC<{ passes?: number; sound?: boolean; words?: boolean }> = ({ passes = 64, sound = true, words = true }) => {
  const f = useCurrentFrame(), t = f / FPS, [ready, setReady] = useState(false), [hold] = useState(() => delayRender('the font'));
  useEffect(() => { document.fonts.load(font(100)).then(() => setReady(true)); }, []);
  useEffect(() => { if (ready) continueRender(hold); }, [ready, hold]);
  if (!ready) return null; // words are measured and drawn as soon as they appear
  const act = hook && f < F(t2) ? 'hook' : terminal && f < F(t3) ? 'terminal' : 'room', push = Math.exp(Math.log(room.push.by) * (span(t, room.push.at, room.push.len, 'push') - 1));
  return (
    <AbsoluteFill>
      {act === 'hook' && hook && shot1 && <Canvas3D key="1" t={t} shot={shot1} load={loadHook(hook)} passes={passes} />}
      {act === 'terminal' && terminal && shot2 && <Canvas3D key="2" t={t} shot={shot2} load={loadNight(terminal, t2 - 0.2, t3 + 0.2)} passes={passes} steps={passes} />}
      {act === 'room' && <Canvas3D key="3" t={t} shot={shot3} load={loadRoom(room)} passes={passes} steps={16} />}
      {words && <Words act={act} />}
      {words && act === 'room' && <AbsoluteFill style={{ transform: `scale(${push})` }}><Words act="end" /></AbsoluteFill>}
      {sound && <Audio src={staticFile('audio/mix.wav')} />}
    </AbsoluteFill>
  );
};
