// The cast of "The Elevator Game" as code-drawn stick figures (the look of the earlier stick films): round heads, dot
// eyes, thick hand-drawn outlines, flat colours. An apartment tower in Seoul, one night six years ago, and every night since.
import React from 'react';
import {StickPerson, type StickProps} from './StickPerson';

type P = Omit<StickProps, 'palette'> & {palette?: StickProps['palette']};
const mk = (base: Partial<StickProps> & {palette: StickProps['palette']}) => {
	const C: React.FC<P> = (p) => <StickPerson {...base} {...p} palette={p.palette ?? base.palette} />;
	return C;
};

/** the grey coat: the one colour the whole film hangs on */
export const COAT = '#8b8e95';

export const PAL = {
	minjun: {skin: '#e2c09f', shirt: '#2d3a55', pants: '#2a2c33', hair: '#121010', shoes: '#e9e6de'},
	mumHome: {skin: '#ddb999', shirt: '#9fbfd6', pants: '#4a4c58', hair: '#151112', shoes: '#3a3434'},
	mumCoat: {skin: '#ddb999', shirt: COAT, pants: '#4a4c58', hair: '#151112', shoes: '#3a3434'},
	mumOld: {skin: '#d6b296', shirt: COAT, pants: '#4a4c58', hair: '#c9c6c1', shoes: '#3a3434'},
	jiho: {skin: '#dfba96', shirt: '#d9822b', pants: '#2f3e5c', hair: '#1b1512', shoes: '#f0eee8'},
	guard: {skin: '#d2a887', shirt: '#33415e', pants: '#2b3246', hair: '#cfcac2', shoes: '#1d1d1f'},
};

/** Min-jun, seventeen: a navy hoodie, dark trousers, white trainers, short black hair. He never gets older. */
export const Minjun = mk({hair: 'short', seed: 91, palette: PAL.minjun});
/** Mum at home, six years ago: her pale blue laundry uniform, black hair in a bun, tired */
export const MumHome = mk({female: true, hair: 'bun', seed: 92, palette: PAL.mumHome});
/** Mum in her long grey coat, six years ago (her shoes and coat are all he ever sees in the lift) */
export const MumCoat = mk({female: true, hair: 'bun', seed: 92, palette: PAL.mumCoat, longCoat: true});
/** Mum now: grey hair, the same grey coat, older and thinner */
export const MumOld = mk({female: true, hair: 'bun', seed: 93, palette: PAL.mumOld, longCoat: true, wrinkles: true});
/** Ji-ho: an orange jacket, messy hair, grinning */
export const Jiho = mk({hair: 'curly', seed: 94, palette: PAL.jiho});
/** Mr Park, the night guard: about sixty, grey hair, a navy guard's jacket and cap, glasses */
export const Guard = mk({hair: 'grayShort', seed: 95, palette: PAL.guard, glasses: true, hat: 'cap', hatColor: '#2b3246', wrinkles: true});
