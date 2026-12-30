import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { Film } from './Film';
import { FPS, plan } from './plan';

registerRoot(() => <Composition id="film" component={Film} durationInFrames={plan.frames} fps={FPS} width={1920} height={1080} defaultProps={{ passes: 64, sound: true, words: true }} />);
