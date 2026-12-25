// The cast of "Kisaragi Station" as code-drawn stick figures (the look of the earlier stick films): round heads, dot
// eyes, thick hand-drawn outlines, flat colours. Shizuoka, Japan: a Friday night in 2004, and the same night in 2024.
import React from 'react';
import {StickPerson, type StickProps} from './StickPerson';

type P = Omit<StickProps, 'palette'> & {palette?: StickProps['palette']};
const mk = (base: Partial<StickProps> & {palette: StickProps['palette']}) => {
	const C: React.FC<P> = (p) => <StickPerson {...base} {...p} palette={p.palette ?? base.palette} />;
	return C;
};

export const PAL = {
	daichi: {skin: '#e9c9a8', shirt: '#3f4652', pants: '#2a2d34', hair: '#24211f', shoes: '#221f1c'},
	daichiYoung: {skin: '#efd0b0', shirt: '#4f7a5c', pants: '#34405a', hair: '#1f1c1a', shoes: '#e6e2da'},
	haruka: {skin: '#f2d6bb', shirt: '#b8875a', pants: '#3a3340', hair: '#221d1c', shoes: '#4a3428'},
	conductor: {skin: '#e3c3a2', shirt: '#2e3a56', pants: '#262c3c', hair: '#3a3634', shoes: '#151515'},
	sleeper: {skin: '#dcc0a4', shirt: '#5a5e66', pants: '#30333a', hair: '#2e2a28', shoes: '#1d1b18'},
};

/** Daichi at forty: a dark grey coat open over a dark shirt, short black hair, a few days of beard; tired */
export const Daichi = mk({hair: 'short', seed: 31, palette: PAL.daichi, open: '#30343c', beard: '#3a3532'});
/** Daichi at thirty: the same coat, no beard yet */
export const Daichi30 = mk({hair: 'short', seed: 31, palette: PAL.daichi, open: '#30343c'});
/** Daichi at nineteen, in 2004: a green hoodie, jeans, white trainers */
export const DaichiYoung = mk({hair: 'short', seed: 32, palette: PAL.daichiYoung});
/** Haruka, nineteen, in 2004: a long camel coat, black hair to her shoulders */
export const Haruka = mk({female: true, hair: 'medium', seed: 33, palette: PAL.haruka, longCoat: true});
/** the conductor: a navy uniform and a peaked cap; seen once */
export const Conductor = mk({hair: 'short', seed: 34, palette: PAL.conductor, hat: 'police', idle: false});
/** a passenger asleep in the 2004 carriage (they never wake up) */
export const Sleeper = mk({hair: 'short', seed: 35, palette: PAL.sleeper, idle: false});
/** a second sleeping passenger, a woman */
export const SleeperF = mk({female: true, hair: 'bun', seed: 36, palette: {...PAL.sleeper, shirt: '#7a5a64'}, idle: false});
