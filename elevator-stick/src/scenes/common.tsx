// Shared set-ups of "The Elevator Game": the lift seen from the doorway (him at the front, her behind him), the lift's
// front wall from his eyes (the doors, what is behind them, what is in them), the flat, the lobby, the corridor.
import React from 'react';
import {Guard, Minjun, MumOld} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {clamp01, GEO, lerp, plateFilter, type Light} from '../stick/kit';
import {Breath, Display, Panels, PlateCut, Press, Veil} from '../stick/lift';
import {Clock} from '../stick/eight';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type PP = Record<string, any>;

const L = GEO.lift;
/** where they stand in the lift (from the doorway): him in front, facing us; her a step behind, to his left */
export const BOY = {x: 870, y: L.front, s: 2.05};
export const HER = {x: 1095, y: L.back, s: 1.62};
export const herHead = () => ({x: HER.x, y: HER.y - 262 * HER.s - 4, r: 36 * HER.s});
export const boyHead = () => ({x: BOY.x, y: BOY.y - 262 * BOY.s, r: 36 * BOY.s});

/** the side-wall display is a parallelogram: skewed */
const LIFT_DISPLAY = [1584, 196, 1688, 300] as const;
/** the round buttons on the side panel: floor -> centre */
export const button = (n: number): [number, number] => {
	const r = Math.floor((n - 1) / 2);
	const c = (n - 1) % 2;
	return [1607 + c * 48, 610 - r * 56 - c * 8];
};

/** inside the lift, from the doorway. her: 'none' | 'veiled' (face in shadow) | 'clear' (now we know). */
export const InLift: React.FC<{f: number; t: number; floor?: number | string; dir?: number; pressed?: number; pressK?: number; her?: 'none' | 'veiled' | 'clear'; herK?: number; boy?: PP | null; herP?: PP; breath?: number; hand?: number}> = ({f, t, floor = 1, dir = 0, pressed = 0, pressK = 0, her = 'none', herK = 1, boy = {}, herP = {}, breath = 0, hand = 0}) => {
	const hh = herHead();
	return (
		<g>
			<Display r={LIFT_DISPLAY} n={floor} dir={dir} skew={-17} />
			{pressed ? <Press x={button(pressed)[0]} y={button(pressed)[1]} r={14} k={pressK} /> : null}
			{her !== 'none' ? (
				<g opacity={herK}>
					<Person is={MumOld} name="her" overlapOk edge x={HER.x} y={HER.y} s={HER.s} frame={f} eyes={her === 'veiled' ? 'none' : 'dot'} brows="sad" mouth="flat" arms="down" {...herP} />
					{her === 'veiled' ? <Veil x={hh.x} y={hh.y - 6} r={hh.r} /> : null}
				</g>
			) : null}
			{boy ? <Person is={Minjun} name="minjun" overlapOk x={BOY.x} y={BOY.y} s={BOY.s} frame={f} eyes="dot" brows="flat" mouth="flat" arms="down" {...boy} /> : null}
			{breath > 0 ? <Breath x={BOY.x + 50} y={BOY.y - 228 * BOY.s} t={t} k={breath} /> : null}
			{hand > 0 ? <HerHand k={hand} /> : null}
		</g>
	);
};

/** her hand on his shoulder: a grey sleeve from behind him, a pale hand */
const HerHand: React.FC<{k: number}> = ({k}) => {
	const sx = BOY.x + 44 * BOY.s;
	const sy = BOY.y - 214 * BOY.s;
	const x0 = lerp(HER.x - 10, sx + 6, clamp01(k));
	return (
		<g opacity={clamp01(k * 3)}>
			<path d={`M${HER.x - 20},${sy + 40} Q${(HER.x + sx) / 2},${sy + 6} ${x0 + 18},${sy - 4} L${x0 + 18},${sy + 22} Q${(HER.x + sx) / 2},${sy + 40} ${HER.x - 20},${sy + 70} Z`} fill="#8b8e95" stroke="#141414" strokeWidth={5} />
			<ellipse cx={x0} cy={sy + 6} rx={24} ry={15} fill="#d6b296" stroke="#141414" strokeWidth={5} />
		</g>
	);
};

const D = GEO.doors;
/** the lift's front wall from his eyes: the doors open 0..1 onto the inset behind them; things in the doorway; reflections */
export const FrontWall: React.FC<{f: number; open: number; floor?: number | string; dir?: number; inDoor?: React.ReactNode; mirror?: React.ReactNode; glass?: number; dim?: number}> = ({f, open, floor = 1, dir = 0, inDoor, mirror, glass, dim}) => (
	<g>
		<Display r={D.display} n={floor} dir={dir} />
		{inDoor ? (
			<g>
				<defs>
					<clipPath id="fw_in">
						<rect x={D.open[0]} y={D.open[1]} width={D.open[2] - D.open[0]} height={1080 - D.open[1]} />
					</clipPath>
				</defs>
				<g clipPath="url(#fw_in)">{inDoor}</g>
			</g>
		) : null}
		<Panels id="front" r={D.open} open={open} split={D.split} mirror={mirror} glass={glass} dim={dim} />
		{void f}
	</g>
);

const FL = GEO.flat;
export const FLAT = {floor: 870, mumS: 1.42, boyS: 1.55};
/** the bedroom or front door standing open (a dark opening), k 0..1 */
export const OpenDoor: React.FC<{r: readonly [number, number, number, number]; k: number; dark?: string}> = ({r, k, dark = '#0b0b0e'}) => {
	if (k <= 0) return null;
	const [x0, y0, x1, y1] = r;
	const w = (x1 - x0) * k;
	return (
		<g>
			<rect x={x0 + 8} y={y0 + 8} width={x1 - x0 - 16} height={y1 - y0 - 8} fill={dark} />
			<path d={`M${x0 + 8},${y0 + 8} L${x0 + 8 + w * 0.35},${y0 - 10} L${x0 + 8 + w * 0.35},${y1 + 14} L${x0 + 8},${y1}`} fill="#d9d4c8" stroke="#141414" strokeWidth={5} opacity={k} />
		</g>
	);
};
/** the kitchen wall clock */
export const WallClock: React.FC<{f: number; h: number; m: number}> = ({f, h, m}) => <Clock x={1058} y={300} r={46} h={h} m={m} frame={f} />;
export {FL};

const LB = GEO.lobby;
export const LOBBY = {floor: 905, s: 1.35};
/** the guard at his desk (sitting behind it: the desk front is drawn again over him) */
export const AtDesk: React.FC<{f: number; light: Light; p?: PP}> = ({f, light, p = {}}) => (
	<g>
		<Person is={Guard} name="guard" x={470} y={LB.desk[3] - 4} s={1.3} pose="sit" frame={f} turn={-0.3} look={[-0.8, 0.2]} arms="lap" eyes="dot" brows="flat" mouth="flat" {...p} />
		<PlateCut plate="lobby" r={[LB.desk[0], LB.desk[1] + 18, LB.desk[2] + 4, LB.desk[3] + 4]} filter={plateFilter(light)} />
	</g>
);
/** the lobby's lift doors open 0..1 onto the inside of the lift (the inset), with him standing in it */
export const LobbyLift: React.FC<{f: number; open: number; boy?: boolean; boyP?: PP}> = ({f, open, boy = true, boyP = {}}) => (
	<g>
		{boy && open > 0.02 ? (
			<g>
				<defs>
					<clipPath id="ll_in">
						<rect x={LB.lift[0]} y={LB.lift[1]} width={LB.lift[2] - LB.lift[0]} height={LB.lift[3] - LB.lift[1]} />
					</clipPath>
				</defs>
				<g clipPath="url(#ll_in)">
					<Person is={Minjun} name="minjun" small x={911} y={800} s={1.13} frame={f} eyes="dot" brows="sad" mouth="flat" arms="down" {...boyP} />
				</g>
			</g>
		) : null}
		<Panels id="lobby" r={LB.lift} open={open} split={LB.split} />
	</g>
);
/** the inset that shows the lift's inside through the lobby doors */
export const LOBBY_LIFT_INSET = {set: 'lift_inside' as const, rect: LB.lift, at: [951, 587] as [number, number], z: 0.55};

/** corridor perspective: a person's scale from where their feet are */
export const corridorS = (y: number) => (y - GEO.corridor.horizon) * 0.0047;
/** stair position: x -> the step top under it */
export const stairY = (x: number) => {
	const S = GEO.stairs;
	if (x < S.topX) return S.topY;
	if (x >= S.bottomX) return S.bottomY;
	return S.topY + Math.floor((x - S.topX) / S.step[0]) * S.step[1];
};
