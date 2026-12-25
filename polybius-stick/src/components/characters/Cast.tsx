// The cast of "Polybius" as code-drawn stick figures (the look of the earlier stick films): round heads, dot eyes,
// thick hand-drawn outlines, flat colours. Portland, Oregon: the summer of 1981, and today.
import React from 'react';
import {StickPerson, type StickProps} from './StickPerson';

type P = Omit<StickProps, 'palette'> & {palette?: StickProps['palette']};
const mk = (base: Partial<StickProps> & {palette: StickProps['palette']}) => {
	const C: React.FC<P> = (p) => <StickPerson {...base} {...p} palette={p.palette ?? base.palette} />;
	return C;
};

export const PAL = {
	danny: {skin: '#e6c4a2', shirt: '#f2f2ee', pants: '#5a5e66', hair: '#9a948c', shoes: '#1c1c1e'},
	kid: {skin: '#e9c7a4', shirt: '#3a6fb0', pants: '#3a4a6a', hair: '#3a2a20', shoes: '#e8e4dc'},
	kev: {skin: '#efcfae', shirt: '#c0392b', pants: '#4a5a7a', hair: '#c8742c', shoes: '#e8e4dc'},
	marcy: {skin: '#8a5a3c', shirt: '#e8c040', pants: '#5a4a7a', hair: '#1e1a18', shoes: '#c04a6a'},
	pike: {skin: '#e3bd9a', shirt: '#d8d2c0', pants: '#4a4232', hair: '#c8c2b8', shoes: '#3a2e26'},
	suit: {skin: '#dcc0a4', shirt: '#f2f2ee', pants: '#5a5e66', hair: '#2a2826', shoes: '#151515'},
	mom: {skin: '#e9c7a4', shirt: '#d88a6a', pants: '#6a5a4a', hair: '#5a3a24', shoes: '#4a3428'},
	tyler: {skin: '#f0d0b0', shirt: '#2f3a4a', pants: '#2a2e36', hair: '#b08a5a', shoes: '#e8e4dc'},
};

/** Danny at fifty-five, today: a grey suit, grey hair, glasses */
export const Danny = mk({hair: 'grayShort', seed: 51, palette: PAL.danny, open: '#6b6e74', glasses: true});
/** Danny at twelve, 1981: a blue T-shirt with a stripe, jeans, sneakers, dark hair */
export const DannyKid = mk({child: true, hair: 'short', seed: 52, palette: PAL.kid, stripe: '#e8e4dc'});
/** Kev, twelve: a red T-shirt, ginger hair */
export const Kev = mk({child: true, hair: 'curly', seed: 53, palette: PAL.kev});
/** Marcy, twelve: a yellow top, her hair in a ponytail */
export const Marcy = mk({child: true, female: true, hair: 'ponytail', seed: 54, palette: PAL.marcy});
/** Mr Pike: old, a cardigan vest, white hair */
export const Pike = mk({hair: 'grayShort', seed: 55, palette: PAL.pike, vest: '#7a5a3a', wrinkles: true});
/** the man in the grey suit (and his partner, with glasses) */
export const Suit = mk({hair: 'short', seed: 56, palette: PAL.suit, open: '#6b6e74', idle: false});
export const Suit2 = mk({hair: 'buzz', seed: 57, palette: {...PAL.suit, hair: '#4a4440'}, open: '#6b6e74', glasses: true, idle: false});
/** Danny's mother, 1981: a coral blouse, curly permed hair */
export const Mom = mk({female: true, hair: 'curly', seed: 58, palette: PAL.mom});
/** a boy of twelve, today: a dark hoodie */
export const Tyler = mk({child: true, hair: 'short', seed: 59, palette: PAL.tyler});
