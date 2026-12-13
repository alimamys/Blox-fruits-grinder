// The cast of "The Girl on the Desert Road" as code-drawn stick figures (the look of the stick Mr. Widemouth, Goatman,
// 3:06, The Rake and The Jinn Wedding): round heads, dot eyes, thick hand-drawn outlines, flat colours - dressed for the
// Gulf: dishdasha and ghutra for the men, abaya and shayla for her mother, a thin white dress for Mariam.
import React from 'react';
import {StickPerson, type StickProps} from './StickPerson';

type P = Omit<StickProps, 'palette'> & {palette?: StickProps['palette']};
const mk = (base: Partial<StickProps> & {palette: StickProps['palette']}) => {
	const C: React.FC<P> = (p) => <StickPerson {...base} {...p} palette={p.palette ?? base.palette} />;
	return C;
};

export const PAL = {
	faisal: {skin: '#b98462', shirt: '#f1efe8', pants: '#f1efe8', hair: '#1c1612', shoes: '#4a3a2c'},
	young: {skin: '#c08b66', shirt: '#f1efe8', pants: '#f1efe8', hair: '#120e0c', shoes: '#3a2c22'},
	mariam: {skin: '#d9b99c', shirt: '#f4f2ec', pants: '#f4f2ec', hair: '#100c0a', shoes: '#d9b99c'},
	mother: {skin: '#c79a7a', shirt: '#151418', pants: '#151418', hair: '#4a4448', shoes: '#151418'},
	attendant: {skin: '#9c6a48', shirt: '#2f5f8f', pants: '#2f5f8f', hair: '#14100c', shoes: '#2a2a2a'},
};

/** his jacket: dark grey wool over the white dishdasha (he gives it to Mariam) */
export const JACKET = '#3a3f4a';

/** Faisal, around forty: white dishdasha and ghutra, a short beard and moustache, his dark jacket on */
export const Faisal = mk({hair: 'short', seed: 71, palette: PAL.faisal, headwear: 'ghutra', headwearColor: '#f6f4ee', robe: {color: '#f1efe8', to: 'ankle', flare: 8}, beard: '#2a221c', mustache: '#1c1612'});
/** Faisal at nineteen, twenty years ago: no ghutra, short black hair, clean-shaven */
export const YoungFaisal = mk({hair: 'short', seed: 72, palette: PAL.young, robe: {color: '#f1efe8', to: 'ankle', flare: 8}});
/** Mariam, sixteen: a thin white dress, barefoot, long black hair loose, a little too pale */
export const Mariam = mk({female: true, hair: 'long', seed: 73, palette: PAL.mariam, robe: {color: '#f4f2ec', trim: '#e2ddd2', to: 'ankle', flare: 14}, pale: 0.35});
/** her mother, around sixty: black abaya and shayla, tired eyes */
export const Mother = mk({female: true, hair: 'bun', seed: 74, palette: PAL.mother, headwear: 'shayla', headwearColor: '#121114', robe: {color: '#151418', to: 'floor', flare: 20}, wrinkles: true});
/** the night attendant at the petrol station: a blue work coverall and cap, a moustache */
export const Attendant = mk({hair: 'short', seed: 75, palette: PAL.attendant, mustache: '#14100c'});
