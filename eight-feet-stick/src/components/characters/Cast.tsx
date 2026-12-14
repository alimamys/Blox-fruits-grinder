// The cast of "Eight Feet Tall" as code-drawn stick figures (the look of the earlier stick films): round heads, dot
// eyes, thick hand-drawn outlines, flat colours. A mountain village in Japan, summer 2006, and a city apartment today.
import React from 'react';
import {StickPerson, type StickProps} from './StickPerson';

type P = Omit<StickProps, 'palette'> & {palette?: StickProps['palette']};
const mk = (base: Partial<StickProps> & {palette: StickProps['palette']}) => {
	const C: React.FC<P> = (p) => <StickPerson {...base} {...p} palette={p.palette ?? base.palette} />;
	return C;
};

export const PAL = {
	kenta: {skin: '#dcbc9e', shirt: '#2f3748', pants: '#34343a', hair: '#141010', shoes: '#26262a'},
	boy: {skin: '#e4c2a0', shirt: '#7fb0dc', pants: '#3b4c68', hair: '#141010', shoes: '#ece8de'},
	grandpa: {skin: '#d3a988', shirt: '#cfc6ae', pants: '#5a5048', hair: '#cfcac2', shoes: '#4a3a2c'},
	grandma: {skin: '#d9b393', shirt: '#7a5f86', pants: '#4a4048', hair: '#d6d2cc', shoes: '#3a3034'},
	uncle1: {skin: '#cfa383', shirt: '#2b2d33', pants: '#2b2d33', hair: '#1a1612', shoes: '#1a1a1a'},
	uncle2: {skin: '#d6ae8c', shirt: '#3a3530', pants: '#3a3530', hair: '#7d7872', shoes: '#1a1a1a'},
	dad: {skin: '#d8b494', shirt: '#e6e8ee', pants: '#3a3e48', hair: '#18130f', shoes: '#2a2420'},
	her: {skin: '#ebe6de', shirt: '#f3f1ea', pants: '#f3f1ea', hair: '#0c0a0a', shoes: '#ebe6de'},
};

/** Kenta today, about thirty-two: a dark jumper, short black hair, a little too pale. Only ever seen sitting down. */
export const Kenta = mk({hair: 'short', seed: 81, palette: PAL.kenta, pale: 0.25});
/** Kenta at twelve, summer 2006: a light blue T-shirt, dark shorts, white trainers */
export const Boy = mk({hair: 'short', seed: 82, palette: PAL.boy, child: true});
/** Grandpa: short grey hair, glasses, a pale summer work shirt, old */
export const Grandpa = mk({hair: 'grayShort', seed: 83, palette: PAL.grandpa, glasses: true, wrinkles: true});
/** Grandma: grey hair in a bun, a plum-coloured blouse under a white apron */
export const Grandma = mk({female: true, hair: 'bun', seed: 84, palette: PAL.grandma, vest: '#efe9dc', wrinkles: true});
/** the two uncles in the van: dark clothes, eyes shut tight */
export const Uncle1 = mk({hair: 'short', seed: 85, palette: PAL.uncle1});
export const Uncle2 = mk({hair: 'grayShort', seed: 86, palette: PAL.uncle2, mustache: '#5a5550', wrinkles: true});
/** Kenta's father at the station: a white short-sleeved shirt, glasses */
export const Dad = mk({hair: 'short', seed: 87, palette: PAL.dad, glasses: true});
/** her body (drawn stretched, with the hat, by stick/eight.tsx): a long white dress to the ground, long black hair */
export const HerBody = mk({female: true, hair: 'long', seed: 88, palette: PAL.her, robe: {color: '#f3f1ea', trim: '#dcd8ce', to: 'floor', flare: 18}, eyes: 'none', mouth: 'flat', pale: 0.3});
