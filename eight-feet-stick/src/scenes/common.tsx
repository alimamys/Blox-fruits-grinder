// Shared set-ups of "Eight Feet Tall": the title card, Kenta at his desk in the apartment (the lamp, his shadow on the
// wall - and, at the end, the stand), Grandpa's letter close-up, the back room (the salt, the clock, the boy, the paper
// door and the shadow on it), the van inside (the uncles, the blanket, the fields going past), the hat over the hedge.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Boy, Grandpa, Kenta, Uncle1, Uncle2} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {clamp01, GEO, lerp, ramp, Tint} from '../stick/kit';
import {AsShadow, Blanket, Buddha, Charm, Clock, Envelope, Hat, Her, OpenDrawer, PRAY, SaltBowl, Stretch} from '../stick/eight';
import {Glow} from '../stick/props';
import {FONT} from '../utils/fonts';
import {wobLine} from '../utils/rough';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PP = Record<string, any>;

// ---------------------------------------------------------------------------------------------------- title
/** EIGHT FEET TALL - white on black; under it a black hedge line and a white hat gliding slowly along the top */
export const TitleCard: React.FC<{f: number; d: number}> = ({f, d}) => {
	const o = clamp01((f - 3) / 10) * clamp01((d - f) / 10);
	const k = f / Math.max(1, d);
	return (
		<AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>
				<rect x={0} y={860} width={1920} height={220} fill="#0b120d" />
				<path d="M0,862 Q480,852 960,860 T1920,858" stroke="#1d2a20" strokeWidth={6} fill="none" />
				<Hat cx={600 + k * 260} cy={846} w={170} frame={f} color="#e9e6dd" />
			</svg>
			<div style={{opacity: o, textAlign: 'center', color: '#efe9dc', marginTop: -80}}>
				<div style={{fontFamily: FONT.marker, fontSize: 150, letterSpacing: 8, textShadow: '0 8px 0 #000'}}>EIGHT FEET TALL</div>
			</div>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------------------------------- the apartment
const A = GEO.apt;
export const KS = 1.85; // Kenta's scale in the apartment
export const KX = 600; // where he sits
const SEAT_H = (A.floor - A.seat) / KS;
const LAMP = A.lamp;
/** the wall the lamp throws his shadow on (clip) */
const WALL = [0, A.ceiling + 4, 1350, 858] as const;
/** the shadow of whatever `children` draws, thrown by the desk lamp onto the wall behind (m = how much bigger) */
export const LampShadow: React.FC<{m?: number; alpha?: number; children: React.ReactNode; id: string; ceiling?: boolean; dx?: number}> = ({m = 1.22, alpha = 0.42, children, id, ceiling = false, dx = 0}) => (
	<g>
		<defs>
			<clipPath id={`wall_${id}`}>
				<rect x={WALL[0]} y={ceiling ? 0 : WALL[1]} width={WALL[2] - WALL[0]} height={WALL[3] - (ceiling ? 0 : WALL[1])} />
			</clipPath>
		</defs>
		<g clipPath={`url(#wall_${id})`}>
			<AsShadow alpha={alpha} blur={5}>
				<g transform={`translate(${dx} 0) translate(${LAMP[0]} ${LAMP[1]}) scale(${m}) translate(${-LAMP[0]} ${-LAMP[1]})`}>{children}</g>
			</AsShadow>
		</g>
	</g>
);

/**
 * Kenta at his desk at night, side-on facing the desk, the lamp on. `letter`: none / the envelope / the open letter in
 * his hands. `drawer` 0..1 pulls the drawer out. `stand` (seconds since he began to stand; undefined = seated): he gets
 * up, then keeps getting taller until his head bends against the ceiling, and the shadow on the wall wears a wide hat.
 */
export const AtDesk: React.FC<{f: number; t: number; p?: PP; letter?: 'none' | 'envelope' | 'open' | 'down'; open?: number; drawer?: number; stand?: number; shadowHat?: number}> = ({f, t, p = {}, letter = 'none', open = 0, drawer = 0, stand, shadowHat = 0}) => {
	const standing = stand !== undefined && stand > 0.35;
	// the stand: up from the chair (0..0.6 s), then taller and taller (0.6..3.2 s), head bending at the ceiling
	const st = stand ?? 0;
	const rise = ramp(st, 0, 0.6);
	const grow = ramp(st, 0.7, 3.3);
	const x = lerp(KX, KX + 70, rise);
	const E = grow * 300;
	// head top would pass the ceiling: bend the neck and lean the body forward
	const over = Math.max(0, A.floor - 300 * KS - E - A.ceiling + 10);
	const bendK = clamp01((E - (A.floor - A.ceiling - 300 * KS - 6)) / 90);
	const lean = 18 * bendK;
	const tilt = 34 * bendK;
	void over;
	const hand: PP = letter === 'open' ? {arms: {l: [40, -78], r: [44, -70]}} : letter === 'envelope' ? {arms: {l: [62, -6], r: [58, 4]}} : {arms: 'lap'};
	const body = standing ? (
		<Stretch x={x} y={A.floor} s={KS} e={E} split={84}>
			<Kenta x={x} y={A.floor} s={KS} frame={f} turn={0.55} look={[0.6, 0.4]} arms="down" lean={lean} tilt={tilt} {...p} />
		</Stretch>
	) : (
		<Kenta x={KX} y={A.floor} s={KS} pose="sit" seatH={SEAT_H} frame={f} turn={0.75} look={[1, 0.25]} {...hand} {...p} />
	);
	// where the head is (for the shadow's hat)
	const headX = x + Math.sin((lean * Math.PI) / 180) * (140 * KS) + 20 * bendK;
	const headY = A.floor - 262 * KS - E + bendK * 40;
	return (
		<g>
			<Glow cx={LAMP[0]} cy={LAMP[1] + 30} r={520} color="#ffd59a" k={0.55} />
			<LampShadow id="desk" m={standing ? 1.0 : 1.22} dx={standing ? -300 * ramp(st, 0.3, 1.6) : 0} ceiling={standing}>
				{body}
				{shadowHat > 0 ? <g opacity={shadowHat}><Hat cx={headX - 6} cy={headY - 30 * (1 - bendK * 0.4)} w={260} frame={f} tilt={tilt * 0.7} /></g> : null}
			</LampShadow>
			<OpenDrawer r={[990, 703, 1130, 773]} k={drawer} frame={f} />
			{letter === 'envelope' ? <Envelope x={850} y={668} s={1.2} frame={f} open={open} /> : null}
			{letter === 'down' ? (
				<g>
					<Envelope x={940} y={670} s={1.1} frame={f} open={1} />
					<path d="M780,676 L900,672 L905,664 L784,668 Z" fill="#f2ecdc" stroke="#141414" strokeWidth={3} />
				</g>
			) : null}
			<Tint>{body}</Tint>
			{letter === 'open' ? <path d="M790,560 L880,548 L888,640 L800,650 Z" fill="#f2ecdc" stroke="#141414" strokeWidth={4} /> : null}
			{/* the lamp switched on */}
			<path d="M1005,588 L1095,588 L1112,604 L990,604 Z" fill="#ffe6a8" opacity={0.85} />
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the letter
/** Grandpa's letter, close: old paper filling the frame, written top to bottom in brush strokes (Japanese, right to
 *  left); k = how far the camera has drifted down the page; unfold 0..1 opens it out of its folds */
export const LetterPage: React.FC<{f: number; d: number; k?: number; unfold?: number}> = ({f, d, k = 0, unfold = 1}) => {
	const o = clamp01(f / 6) * clamp01((d - f) / 6);
	const cols = 15;
	const fold = 1 - unfold;
	return (
		<AbsoluteFill style={{background: '#1a120c', overflow: 'hidden', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<defs>
					<radialGradient id="lampOnPaper" cx="0.7" cy="0.2" r="0.9">
						<stop offset="0" stopColor="#ffe2a8" stopOpacity={0.35} />
						<stop offset="1" stopColor="#000" stopOpacity={0.35} />
					</radialGradient>
				</defs>
				<g transform={`translate(960 ${560 - k * 120}) scale(${1 - fold * 0.35} ${1 - fold * 0.7}) rotate(${-3 + fold * 6}) translate(-960 -560)`}>
					<path d="M300,40 L1620,60 L1640,1100 L280,1090 Z" fill="#efe4c8" stroke="#141414" strokeWidth={8} />
					<path d="M300,370 L1625,385 M290,730 L1632,742" stroke="#d6c8a4" strokeWidth={5} />
						{Array.from({length: cols}, (_, c) => {
							const x = 1540 - c * 84;
							const n = 13 - ((c * 5) % 4);
							return (
								<g key={c}>
									{Array.from({length: n}, (_, i) => {
										const y = 100 + i * 70;
										const sd = c * 97 + i * 13 + 7;
										// a brush-written character: three to five short strokes in a small square
										const k = 3 + (sd % 3);
										return (
											<g key={i}>
												{Array.from({length: k}, (_, m) => {
													const h = (q: number) => ((sd * (m + 3) * q) % 17) / 17;
													const kind = (sd + m * 3) % 4;
													const x0 = x - 24 + h(5) * 20;
													const y0 = y + h(7) * 26;
													const dd = kind === 0 ? [x0, y0, x0 + 32, y0 + 2] : kind === 1 ? [x0 + 10, y0 - 4, x0 + 12, y0 + 36] : kind === 2 ? [x0 + 24, y0, x0 + 2, y0 + 28] : [x0, y0 + 4, x0 + 26, y0 + 30];
													return <path key={m} d={wobLine(dd[0], dd[1], dd[2], dd[3], sd + m, 1.5, 2)} stroke="#1c1713" strokeWidth={6 + (m % 2) * 2} strokeLinecap="round" fill="none" opacity={0.88} />;
												})}
											</g>
										);
									})}
								</g>
							);
						})}
				</g>
				<rect x={0} y={0} width={1920} height={1080} fill="url(#lampOnPaper)" />
			</svg>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------------------------------- the back room
const R = GEO.room;
export const BOY_ROOM = {x: R.middle[0], y: R.middle[1], s: 2.0};
/**
 * The back room: the four bowls of salt (salt 0..1 = how black), the wall clock, the floor lamp, the paper charm on the
 * door, the boy in the middle with the Buddha (and his shadow on the back wall from the lamp; shadowHat 0..1 puts a
 * hat on it). Leave the boy out with boy={null}.
 */
export const BackRoom: React.FC<{f: number; salt?: number; bowls?: number; clock?: [number, number]; charm?: number; buddha?: boolean; boy?: PP | null; shadowHat?: number; shadowGrow?: number; lampK?: number; behind?: React.ReactNode}> = ({f, salt = 0, bowls = 4, clock, charm = 1, buddha = true, boy = {}, shadowHat = 0, shadowGrow = 0, lampK = 1, behind = null}) => {
	const B = BOY_ROOM;
	// his shadow from the floor lamp, on the bare back wall between the alcove and the paper door (never on the door)
	const SX = 905;
	const SY = R.wall[3] + 4;
	const SS = 1.9;
	const grow = shadowGrow * 300;
	return (
		<g>
			<Glow cx={R.lamp[0] + 40} cy={R.lamp[1] - 20} r={300} color="#ffcf88" k={0.5 * lampK} />
			{boy ? (
				<g>
					<defs>
						<clipPath id="backwall">
							<rect x={R.alcove[2] + 4} y={R.wall[1]} width={R.shoji[0] - R.alcove[2] - 10} height={R.wall[3] - R.wall[1]} />
							{shadowGrow > 0 ? <rect x={R.wall[0]} y={0} width={R.wall[2] - R.wall[0]} height={R.wall[1] + 2} /> : null}
						</clipPath>
					</defs>
					<g clipPath="url(#backwall)">
						<AsShadow alpha={0.42} blur={5}>
							<Stretch x={SX} y={SY} s={SS} e={grow} split={60} foot={10}>
								<Boy x={SX} y={SY} s={SS} pose="floor" frame={f} arms="hugKnees" idle={false} />
							</Stretch>
							{shadowHat > 0 ? <g opacity={shadowHat}><Hat cx={SX} cy={SY - (155 * 0.62 + 40) * SS - grow - 6} w={230} frame={f} /></g> : null}
						</AsShadow>
					</g>
				</g>
			) : null}
			{clock ? <Clock x={R.clock[0]} y={R.clock[1]} h={clock[0]} m={clock[1]} frame={f} r={46} /> : null}
			{charm > 0 ? <Charm x={1306} y={300} s={1.3} frame={f} k={charm} /> : null}
			{R.corners.slice(0, Math.min(2, bowls)).map(([x, y], i) => (
				<SaltBowl key={i} x={x} y={y} s={1.0} k={salt} frame={f} />
			))}
			{/* people standing further back than the boy */}
			{behind}
			{R.corners.slice(2, Math.max(2, bowls)).map(([x, y], i) => (
				<SaltBowl key={i + 2} x={x} y={y} s={1.55} k={salt} frame={f} />
			))}
			{boy ? (
				<g>
					<Person is={Boy} name="boy" x={B.x} y={B.y} s={B.s} pose="floor" frame={f} arms="hugKnees" look={[0, 0.2]} mouth="flat" child {...boy} />
					{buddha ? <Tint><Buddha x={B.x} y={B.y - 52} s={1.3} frame={f} /></Tint> : null}
				</g>
			) : null}
		</g>
	);
};

/** Grandpa's shadow on the paper door (he stands in the lit corridor behind it): knock 0..1 lifts the hand; bow 0..1 */
export const DoorShadow: React.FC<{f: number; k: number; knock?: number; bow?: number; x?: number}> = ({f, k, knock = 0, bow = 0, x}) => {
	const [x0, y0, x1, y1] = R.shoji;
	const gx = x ?? (x0 + x1) / 2 + 40;
	if (k <= 0) return null;
	return (
		<g>
			<defs>
				<clipPath id="shojiclip">
					<rect x={x0 + 10} y={y0 + 10} width={x1 - x0 - 20} height={y1 - y0 - 12} />
				</clipPath>
			</defs>
			<g clipPath="url(#shojiclip)" opacity={k}>
				<AsShadow alpha={0.7} blur={4} color="#2a1c10">
					<Grandpa x={gx} y={y1 + 8} s={1.32} frame={f} turn={-0.2} arms={knock > 0 ? {l: [8, 4], r: [lerp(10, 120, knock), lerp(0, -40, knock)]} : 'down'} tilt={bow * 18} lean={bow * 6} idle={false} />
				</AsShadow>
			</g>
		</g>
	);
};

/** the paper door sliding open (k 0..1): the panel slides right, the bright corridor shows */
export const DoorOpening: React.FC<{k: number}> = ({k}) => {
	if (k <= 0) return null;
	const [x0, y0, x1, y1] = R.shoji;
	const w = (x1 - x0) * 0.62 * k;
	return <rect x={x0 + 14} y={y0 + 14} width={w} height={y1 - y0 - 16} fill="#f6e7c0" opacity={0.95} />;
};

// ---------------------------------------------------------------------------------------------------- the van
const V = GEO.van;
/** fields, trees and poles going past the van's side windows (clipped to the glass) */
export const Passing: React.FC<{t: number; speed?: number; her?: number; f: number}> = ({t, speed = 1, her = 0, f}) => {
	const off = (t * 420 * speed) % 2400;
	return (
		<g>
			<defs>
				<clipPath id="vanwins">
					{V.windows.map(([x0, y0, x1, y1], i) => (
						<rect key={i} x={x0 + 6} y={y0 + 6} width={x1 - x0 - 12} height={y1 - y0 - 12} rx={18} />
					))}
				</clipPath>
			</defs>
			<g clipPath="url(#vanwins)">
				{[-2400, 0, 2400].map((dx) => {
					const x = dx - off;
					return (
						<g key={dx}>
							{[300, 1150, 1900].map((px, i) => (
								<g key={i}>
									<rect x={x + px} y={180} width={14} height={300} fill="#5a4a3a" stroke="#141414" strokeWidth={3} />
									<path d={`M${x + px - 60},${210} L${x + px + 74},${210}`} stroke="#141414" strokeWidth={4} />
								</g>
							))}
							{[620, 1500, 2150].map((tx, i) => (
								<g key={i}>
									<rect x={x + tx - 9} y={330} width={18} height={150} fill="#4a3a2a" stroke="#141414" strokeWidth={3} />
									<ellipse cx={x + tx} cy={318} rx={70} ry={52} fill="#4f7a4a" stroke="#141414" strokeWidth={4} />
								</g>
							))}
						</g>
					);
				})}
				{/* her, keeping pace outside the middle window: the white dress and long black hair, her head above the glass */}
				{her > 0 ? (
					<g opacity={her}>
						<Her x={V.places[1] + 40 + Math.sin(t * 1.3) * 18} y={1180} s={2.2} e={200} frame={f} pose="walk" phase={t * 7} turn={0.7} noqa />
					</g>
				) : null}
			</g>
		</g>
	);
};

/** the three on the back bench facing us (uncle, the boy under the blanket, uncle), praying; Grandpa at the wheel */
export const InVan: React.FC<{f: number; t: number; pray?: number; blanket?: number; driver?: boolean; boyP?: PP; growBlanket?: number}> = ({f, t, pray = 1, blanket = 1, driver = true, boyP = {}, growBlanket = 0}) => {
	const s = 2.0;
	const seatH = (V.floor - V.seat) / s;
	const arms = pray > 0.5 ? PRAY : 'lap';
	const shake = Math.sin(t * 9) * 1.2;
	return (
		<g>
			<Person is={Uncle1} name="uncle1" x={V.places[0]} y={V.floor + shake} s={s} pose="sit" seatH={seatH} frame={f} arms={arms} eyes="closed" brows="worried" mouth="flat" talk={pray > 0.5 ? 0.25 + 0.2 * Math.abs(Math.sin(t * 6)) : 0} viseme="o" />
			{blanket < 1 ? <Person is={Boy} name="boy" x={V.places[1]} y={V.floor + shake} s={s} pose="sit" seatH={seatH / 0.62} frame={f} arms="lap" child {...boyP} /> : null}
			{blanket > 0 ? <Blanket x={V.places[1]} y={V.seat + shake} s={s * (1 + growBlanket * 0.45)} frame={f} k={blanket} shiver={0.6} /> : null}
			<Person is={Uncle2} name="uncle2" x={V.places[2]} y={V.floor + shake} s={s} pose="sit" seatH={seatH} frame={f} arms={arms} eyes="closed" brows="worried" mouth="flat" talk={pray > 0.5 ? 0.25 + 0.2 * Math.abs(Math.sin(t * 6 + 1)) : 0} viseme="o" />
			{driver ? <Person is={Grandpa} name="grandpa" x={V.driver[0]} y={V.driver[1]} s={2.0} pose="sit" seatH={(V.floor - 727) / 2.0} reach={[70, 30]} frame={f} turn={0.75} look={[1, 0]} arms={{l: [70, 35], r: [78, 22]}} brows="worried" mouth="flat" edge /> : null}
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the hedge
/** the hat gliding along the top of the hedge from x0 to x1 between t0 and t1 (with her slow walking bob) */
export const HatOverHedge: React.FC<{f: number; t: number; t0: number; t1: number; x0: number; x1: number; night?: boolean}> = ({f, t, t0, t1, x0, x1, night = false}) => {
	const Y = night ? GEO.yardNight : GEO.yardDay;
	const k = clamp01((t - t0) / Math.max(0.01, t1 - t0));
	const x = lerp(x0, x1, k);
	const moving = t > t0 && t < t1;
	// the brim sits just behind the top of the hedge (its lower half hidden by the leaves)
	const e = Y.hedgeFoot - 262 * 1.2 - 0.55 * 36 * 1.2 - (Y.hedgeTop - 24);
	return <Her x={x} y={Y.hedgeFoot} s={1.2} e={e} frame={f} hatOnly clipY={Y.hedgeTop + 16} pose={moving ? 'walk' : 'stand'} phase={moving ? (x - x0) / 36 : 0} />;
};
