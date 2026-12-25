// Shared staging for "Can We Come In?": where people stand in the farmhouse kitchen (night and day plates), the two
// children behind the frosted glass (in the wide kitchen and in the close-up of the door), Sarah today at her table.
import React from 'react';
import {Boy, Girl} from '../components/characters/Cast';
import {Frost, panesOf} from '../stick/canwe';
import {Person} from '../stick/goat';
import {GEO} from '../stick/kit';

export type PP = Record<string, any>;

const KN = GEO.kitchen;
const KD = GEO.kday;
export {KN, KD};

/** people in the kitchen: the floor line they stand on (a little in front of the wall) and their sizes */
export const KIT = {y: 935, sarah: 1.6, dale: 1.66, sheriff: 1.78, baby: 1.0};

/** the children behind the door, in the plate's own coordinates: standing on the hallway floor at the wall line */
export const KID_S = 1.42;
export const kidsWide = (g: typeof KN | typeof KD) => ({boy: {x: g.split[0] - 50, y: g.floor}, girl: {x: g.split[0] + 52, y: g.floor}});
/** the same two children in the close-up of the door (glass_close: the glass is the kitchen glass x ~2.95) */
export const CLOSE = {s: KID_S * 2.95, y: 1686, boy: 642, girl: 1280};
/** the children's head centres in the close-up (for the wiped spot) */
export const closeHead = (who: 'boy' | 'girl') => ({x: who === 'boy' ? CLOSE.boy : CLOSE.girl, y: CLOSE.y - 262 * CLOSE.s, r: 36 * CLOSE.s});

/** the two children as they stand behind the glass (drawn inside <Frost behind>), in the wide kitchen or close up */
export const Kids: React.FC<{f: number; mode: 'wide' | 'close'; g?: typeof KN | typeof KD; boy?: PP; girl?: PP; show?: {boy?: boolean; girl?: boolean}; dx?: number}> = ({f, mode, g = KN, boy = {}, girl = {}, show = {boy: true, girl: true}, dx = 0}) => {
	const w = kidsWide(g);
	const bx = mode === 'wide' ? w.boy.x : CLOSE.boy;
	const gx = mode === 'wide' ? w.girl.x : CLOSE.girl;
	const y = mode === 'wide' ? g.floor : CLOSE.y;
	const s = mode === 'wide' ? KID_S : CLOSE.s;
	return (
		<g>
			{show.boy !== false ? <Person is={Boy} name="boy" noqa x={bx + dx} y={y} s={s} frame={f} brows="flat" mouth="flat" arms="down" {...boy} /> : null}
			{show.girl !== false ? <Person is={Girl} name="girl" noqa x={gx + dx} y={y} s={s} frame={f} brows="sad" mouth="flat" arms="down" {...girl} /> : null}
		</g>
	);
};

/** the back door's frosted panes in the wide kitchen, with the children behind them (or nobody) */
export const BackGlass: React.FC<{f: number; g?: typeof KN | typeof KD; id: string; kids?: boolean; boy?: PP; girl?: PP; behind?: React.ReactNode; wipe?: {x: number; y: number; r: number; k: number}; dark?: string}> = ({f, g = KN, id, kids = true, boy, girl, behind, wipe, dark}) => (
	<Frost
		id={id}
		panes={panesOf(g.glass, g.split, 12)}
		blur={wipe && wipe.k > 0 ? 5 : 7}
		wipe={wipe}
		dark={dark ?? (g === KN ? '#0b0d12' : '#15171c')}
		behind={
			<g>
				{behind}
				{kids ? <Kids f={f} mode="wide" g={g} boy={boy} girl={girl} /> : null}
			</g>
		}
	/>
);

/** the close-up of the door: the panes, the children behind them, and a wiped spot */
export const CloseGlass: React.FC<{f: number; id: string; kids?: boolean; boy?: PP; girl?: PP; show?: {boy?: boolean; girl?: boolean}; behind?: React.ReactNode; wipe?: {x: number; y: number; r: number; k: number}; blur?: number; dark?: string; dx?: number}> = ({f, id, kids = true, boy, girl, show, behind, wipe, blur = 26, dark = '#0b0d12', dx = 0}) => (
	<Frost
		id={id}
		panes={GEO.close.panes as unknown as Array<readonly [number, number, number, number]>}
		blur={blur}
		wipe={wipe}
		dark={dark}
		frost={0.55}
		behind={
			<g>
				{behind}
				{kids ? <Kids f={f} mode="close" boy={boy} girl={girl} show={show} dx={dx} /> : null}
			</g>
		}
	/>
);

/** Sarah today: sitting at the right-hand chair of her little table, facing left, her phone in her hand */
export const NOW = {x: 1250, y: GEO.now.floor, s: 1.45, seatH: 118};
