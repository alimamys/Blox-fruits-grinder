// Pieces of "Can We Come In?": the frosted glass of the back door (with whatever stands behind it, blurred, and the spot
// Sarah wipes clear), the baby, the kitchen clock, falling snow, the handprints, the tall thing, the pulled phone wire,
// the flashlight, the news alert on her phone, the title card.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Girl} from '../components/characters/Cast';
import {FONT} from '../utils/fonts';
import {h1, wobCircle, wobEllipse, wobLine, wobPoly} from '../utils/rough';
import {Clock} from './eight';
import {clamp01, INK, lerp, ramp} from './kit';

type R4 = readonly [number, number, number, number];

// ---------------------------------------------------------------------------------------------------- the glass
/** the four panes of a frosted door, from its glass rectangle and the centre of the cross between the panes */
export const panesOf = (g: R4, split: readonly [number, number], bar = 10): R4[] => {
	const [x0, y0, x1, y1] = g;
	const [sx, sy] = split;
	const b = bar / 2;
	return [
		[x0, y0, sx - b, sy - b],
		[sx + b, y0, x1, sy - b],
		[x0, sy + b, sx - b, y1],
		[sx + b, sy + b, x1, y1],
	];
};

/** Frosted glass over the painted panes: darkness beyond (no snow, no sky - the first clue), `behind` drawn blurred and
 *  greyed through it, a milky frost on top. `wipe` clears a round spot where `behind` shows sharp. `light` 0..1 how much
 *  warm kitchen light falls on the glass. */
export const Frost: React.FC<{id: string; panes: R4[]; behind?: React.ReactNode; blur?: number; wipe?: {x: number; y: number; r: number; k: number}; dark?: string; frost?: number}> = ({
	id,
	panes,
	behind,
	blur = 4,
	wipe,
	dark = '#0d1016',
	frost = 0.5,
}) => {
	const clip = `fg_${id}`;
	const wc = `fw_${id}`;
	const bx = Math.min(...panes.map((p) => p[0]));
	const by = Math.min(...panes.map((p) => p[1]));
	const bw = Math.max(...panes.map((p) => p[2])) - bx;
	const bh = Math.max(...panes.map((p) => p[3])) - by;
	return (
		<g>
			<defs>
				<clipPath id={clip}>
					{panes.map((p, i) => (
						<rect key={i} x={p[0]} y={p[1]} width={p[2] - p[0]} height={p[3] - p[1]} />
					))}
				</clipPath>
				<filter id={`fb_${id}`} x="-20%" y="-20%" width="140%" height="140%">
					<feGaussianBlur stdDeviation={blur} />
					<feColorMatrix type="matrix" values="0.45 0.3 0.1 0 0.04  0.3 0.45 0.1 0 0.05  0.3 0.3 0.3 0 0.07  0 0 0 1 0" />
				</filter>
				<linearGradient id={`fl_${id}`} x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" stopColor="#dfe6ec" stopOpacity={frost * 0.9} />
					<stop offset="0.5" stopColor="#b8c4cf" stopOpacity={frost * 0.6} />
					<stop offset="1" stopColor="#dfe6ec" stopOpacity={frost * 0.85} />
				</linearGradient>
				{wipe && wipe.k > 0 ? (
					<clipPath id={wc}>
						<path d={wobEllipse(wipe.x, wipe.y, wipe.r * wipe.k, wipe.r * 0.8 * wipe.k, 77, 0.06 * wipe.r)} />
					</clipPath>
				) : null}
			</defs>
			<g clipPath={`url(#${clip})`}>
				<rect x={bx} y={by} width={bw} height={bh} fill={dark} />
				{behind ? <g filter={`url(#fb_${id})`}>{behind}</g> : null}
				<rect x={bx} y={by} width={bw} height={bh} fill={`url(#fl_${id})`} />
				{/* the crackle of the frost */}
				{Array.from({length: 14}, (_, i) => {
					const x = bx + h1(i, 3) * bw;
					const y = by + h1(i, 5) * bh;
					return <path key={i} d={wobLine(x, y, x + (h1(i, 7) - 0.5) * 60, y + (h1(i, 9) - 0.5) * 60, i, 0.4)} stroke="#ffffff" strokeWidth={1.5} opacity={0.18} />;
				})}
				{wipe && wipe.k > 0 ? (
					<g clipPath={`url(#${wc})`}>
						<rect x={bx} y={by} width={bw} height={bh} fill={dark} />
						{behind}
						<rect x={bx} y={by} width={bw} height={bh} fill="#ffffff" opacity={0.06} />
					</g>
				) : null}
			</g>
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the baby
/** Lily: a baby in a pink blanket, about 70 x 56 at s 1, centred on (x, y). `cry` 0..1, `reach` 0..1 (her arms up). */
export const Baby: React.FC<{x: number; y: number; s?: number; frame: number; cry?: number; reach?: number; eyes?: 'closed' | 'open'; flip?: boolean}> = ({x, y, s = 1, frame, cry = 0, reach = 0, eyes = 'closed', flip = false}) => {
	const sd = 300 + Math.floor(frame / 4) * 7;
	const wob = cry > 0 ? Math.sin(frame * 0.9) * 2 * cry : 0;
	return (
		<g transform={`translate(${x} ${y + wob}) scale(${flip ? -s : s} ${s})`}>
			{reach > 0 ? (
				<g>
					<path d={wobLine(10, -8, 10 + 26 * reach, -8 - 30 * reach, sd + 1, 0.6)} stroke={INK} strokeWidth={5} strokeLinecap="round" />
					<path d={wobLine(22, -2, 22 + 32 * reach, -4 - 22 * reach, sd + 2, 0.6)} stroke={INK} strokeWidth={5} strokeLinecap="round" />
					<circle cx={10 + 26 * reach} cy={-8 - 30 * reach} r={5} fill="#f2d6c2" stroke={INK} strokeWidth={2.5} />
					<circle cx={22 + 32 * reach} cy={-4 - 22 * reach} r={5} fill="#f2d6c2" stroke={INK} strokeWidth={2.5} />
				</g>
			) : null}
			<path d={wobEllipse(-6, 6, 42, 24, sd + 3, 0.8)} fill="#f3b8c8" stroke={INK} strokeWidth={4} />
			<path d={wobLine(-30, 0, 14, 16, sd + 4, 0.6)} stroke="#d78ea3" strokeWidth={3} />
			<path d={wobCircle(22, -8, 20, sd + 5, 0.6)} fill="#f2d6c2" stroke={INK} strokeWidth={4} />
			<path d={`M10,-24 Q22,-34 34,-22`} fill="#f3b8c8" stroke={INK} strokeWidth={3} />
			{eyes === 'closed' || cry > 0.3 ? (
				<g>
					<path d="M14,-9 Q17,-6 20,-9" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
					<path d="M25,-9 Q28,-6 31,-9" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
				</g>
			) : (
				<g>
					<circle cx={17} cy={-9} r={2.6} fill={INK} />
					<circle cx={28} cy={-9} r={2.6} fill={INK} />
				</g>
			)}
			{cry > 0.3 ? <ellipse cx={22} cy={2} rx={5} ry={4 + 2 * Math.abs(Math.sin(frame * 0.5))} fill="#7a2e2e" /> : <path d="M19,1 Q22,3 25,1" fill="none" stroke={INK} strokeWidth={2} />}
		</g>
	);
};

/** Lily in her bouncer seat on the floor: a little fabric seat on a wire frame, the baby in it */
export const Bouncer: React.FC<{x: number; y: number; s?: number; frame: number; cry?: number; reach?: number}> = ({x, y, s = 1, frame, cry = 0, reach = 0}) => {
	const sd = 340 + Math.floor(frame / 4) * 7;
	return (
		<g>
			<g transform={`translate(${x} ${y}) scale(${s})`}>
				<path d={wobLine(-70, 0, 60, 0, sd, 0.8)} stroke="#b8bcc2" strokeWidth={6} strokeLinecap="round" />
				<path d={wobLine(-60, 0, -30, -40, sd + 1, 0.8)} stroke="#b8bcc2" strokeWidth={5} />
				<path d={wobLine(50, 0, 30, -34, sd + 2, 0.8)} stroke="#b8bcc2" strokeWidth={5} />
				<path d={wobPoly([[-80, -40], [50, -34], [72, -70], [-40, -66]], sd + 3, 1.2)} fill="#7fa3c4" stroke={INK} strokeWidth={4} />
			</g>
			<Baby x={x + 6 * s} y={y - 62 * s} s={s} frame={frame} cry={cry} reach={reach} eyes={cry > 0 || reach > 0 ? 'open' : 'closed'} />
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the kitchen
/** the kitchen wall clock, at minutes past midnight-ish: `mins` minutes on the clock face from 12:00 */
export const KitchenClock: React.FC<{x: number; y: number; r?: number; mins: number; frame: number}> = ({x, y, r = 44, mins, frame}) => (
	<Clock x={x} y={y} r={r} h={Math.floor(mins / 60) % 12} m={mins % 60} frame={frame} />
);

/** the plain door to the house standing open: a dark gap and the door leaf swung in toward us, k 0..1 */
export const OpenLeaf: React.FC<{r: R4; k: number; dark?: string; hinge?: 'left' | 'right'; leaf?: string}> = ({r, k, dark = '#0a0a0d', hinge = 'left', leaf = '#8a5a34'}) => {
	if (k <= 0) return null;
	const [x0, y0, x1, y1] = r;
	const w = (x1 - x0) * k;
	const hx = hinge === 'left' ? x0 : x1;
	const sg = hinge === 'left' ? 1 : -1;
	return (
		<g>
			<rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={dark} />
			<path d={`M${hx},${y0} L${hx + sg * w * 0.32},${y0 - 18 * k} L${hx + sg * w * 0.32},${y1 + 22 * k} L${hx},${y1} Z`} fill={leaf} stroke={INK} strokeWidth={5} />
		</g>
	);
};

/** a little dust shaken down from the ceiling when something heavy steps upstairs */
export const Dust: React.FC<{x: number; t: number; t0: number}> = ({x, t, t0}) => {
	const k = t - t0;
	if (k < 0 || k > 1.6) return null;
	return (
		<g opacity={1 - k / 1.6}>
			{Array.from({length: 9}, (_, i) => (
				<circle key={i} cx={x + (h1(i, 1) - 0.5) * 160 + Math.sin(k * 3 + i) * 6} cy={30 + k * (120 + h1(i, 2) * 160)} r={1.5 + h1(i, 3) * 2} fill="#e9dcc0" />
			))}
		</g>
	);
};

/** falling snow over a whole frame (screen space), drifting with the wind */
export const Snow: React.FC<{t: number; n?: number; k?: number; wind?: number}> = ({t, n = 90, k = 1, wind = 40}) => (
	<g opacity={k}>
		{Array.from({length: n}, (_, i) => {
			const sp = 60 + h1(i, 1) * 90;
			const y = (h1(i, 2) * 1180 + t * sp) % 1180 - 50;
			const x = (h1(i, 3) * 2100 + t * wind + Math.sin(t * 0.8 + i) * 14) % 2100 - 90;
			const r = 2 + h1(i, 4) * 4;
			return <circle key={i} cx={x} cy={y} r={r} fill="#ffffff" opacity={0.55 + h1(i, 5) * 0.4} />;
		})}
	</g>
);

/** two small handprints on the glass, low down (as if pressed from the other side) */
export const Handprints: React.FC<{pts: Array<[number, number]>; s?: number; k?: number}> = ({pts, s = 1, k = 1}) => (
	<g opacity={k}>
		{pts.map(([x, y], i) => (
			<g key={i} transform={`translate(${x} ${y}) scale(${(i % 2 ? -1 : 1) * s} ${s}) rotate(${i % 2 ? 8 : -6})`}>
				<path d={wobEllipse(0, 0, 30, 36, 40 + i, 1.5)} fill="#f4f7fa" opacity={0.5} />
				{[-26, -12, 2, 16].map((dx, j) => (
					<path key={j} d={wobEllipse(dx * 0.9, -48 - (j === 1 || j === 2 ? 10 : 0), 7, 15, 50 + i * 4 + j, 0.8)} fill="#f4f7fa" opacity={0.5} />
				))}
				<path d={wobEllipse(32, -6, 7, 14, 60 + i, 0.8)} fill="#f4f7fa" opacity={0.5} transform="rotate(-30 32 -6)" />
			</g>
		))}
	</g>
);

/** something very tall and thin in the dark behind the children, bending down over them (only ever seen through the
 *  frosted glass). (x, y) its feet; `bend` 0..1 */
export const Tall: React.FC<{x: number; y: number; s?: number; bend?: number; frame: number}> = ({x, y, s = 1, bend = 0.6, frame}) => {
	const sd = 900 + Math.floor(frame / 4) * 7;
	const top = -900;
	const hx = -220 * bend;
	const hy = top + 260 * bend;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<path d={wobPoly([[-40, 0], [-30, -420], [-60, top + 120 + 200 * bend], [hx - 40, hy + 40], [hx + 50, hy + 30], [40, top + 160 + 220 * bend], [30, -420], [40, 0]], sd, 4)} fill="#020203" />
			<path d={wobEllipse(hx, hy, 52, 66, sd + 1, 2)} fill="#020203" />
			<path d={wobLine(-50, top + 200 + 200 * bend, -180, -360, sd + 2, 3)} stroke="#020203" strokeWidth={20} strokeLinecap="round" />
			<path d={wobLine(40, top + 220 + 200 * bend, 120, -330, sd + 3, 3)} stroke="#020203" strokeWidth={20} strokeLinecap="round" />
		</g>
	);
};

/** the phone wire along the hallway skirting, pulled out of the wall: its torn end lying on the boards */
export const PulledWire: React.FC<{frame: number}> = ({frame}) => {
	const sd = 500 + Math.floor(frame / 4) * 7;
	return (
		<g>
			<path d={`M330,905 C380,960 460,985 520,960 S600,900 640,930`} fill="none" stroke="#d9d0bc" strokeWidth={6} />
			<path d={wobLine(640, 930, 652, 920, sd, 0.5)} stroke="#c47a3a" strokeWidth={3} />
			<path d={wobLine(640, 930, 656, 936, sd + 1, 0.5)} stroke="#4a7ab8" strokeWidth={3} />
			<rect x={318} y={888} width={22} height={16} fill="#cfc6b2" stroke={INK} strokeWidth={3} transform="rotate(-20 329 896)" />
		</g>
	);
};

/** a torch beam from (x, y) toward (tx, ty) */
export const Beam: React.FC<{x: number; y: number; tx: number; ty: number; w?: number; k?: number}> = ({x, y, tx, ty, w = 160, k = 1}) => {
	const a = Math.atan2(ty - y, tx - x);
	const nx = -Math.sin(a) * w;
	const ny = Math.cos(a) * w;
	return (
		<g opacity={0.3 * k}>
			<path d={`M${x},${y} L${tx + nx},${ty + ny} L${tx - nx},${ty - ny} Z`} fill="#fff4c8" />
			<ellipse cx={tx} cy={ty} rx={w * 0.9} ry={w * 0.6} fill="#fff4c8" />
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- screens
/** her phone today: a news alert, then the article with its photo (the kitchen, two little girls by the glass door) */
export const NewsUI: React.FC<{f: number; d: number; open?: number; frame: number}> = ({f, d, open = 0, frame}) => {
	const o = clamp01(f / 6) * clamp01((d - f) / 6);
	return (
		<AbsoluteFill style={{background: '#07080c', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<rect x={0} y={0} width={1920} height={1080} fill="#07080c" />
				<ellipse cx={960} cy={560} rx={520} ry={460} fill="#9fb8ff" opacity={0.1} />
				<g transform={`translate(960 ${560 - (f / Math.max(1, d)) * 8}) rotate(2)`}>
					<path d="M-250,300 Q-300,420 -210,560 L120,560 Q190,420 250,330 Z" fill="#e8c6aa" stroke={INK} strokeWidth={8} />
					<rect x={-260} y={-470} width={520} height={940} rx={60} fill="#16171c" stroke={INK} strokeWidth={10} />
					<rect x={-232} y={-440} width={464} height={880} rx={40} fill={open > 0.5 ? '#f4f2ee' : '#1d2436'} />
					<text x={-200} y={-395} fontFamily={FONT.ui} fontWeight={600} fontSize={30} fill={open > 0.5 ? '#111' : '#fff'}>
						11:52
					</text>
					{open <= 0.5 ? (
						<g>
							<text x={0} y={-230} fontFamily={FONT.ui} fontWeight={200} fontSize={150} fill="#fff" textAnchor="middle">
								11:52
							</text>
							<g opacity={ramp(f, 4, 10)}>
								<rect x={-215} y={-120} width={430} height={190} rx={28} fill="#ffffff" opacity={0.92} />
								<text x={-190} y={-74} fontFamily={FONT.ui} fontWeight={700} fontSize={24} fill="#c0392b">
									LOCAL NEWS
								</text>
								<text x={190} y={-74} fontFamily={FONT.ui} fontSize={22} fill="#666" textAnchor="end">
									now
								</text>
								<text x={-190} y={-30} fontFamily={FONT.ui} fontWeight={700} fontSize={30} fill="#111">
									Family moves into restored
								</text>
								<text x={-190} y={12} fontFamily={FONT.ui} fontWeight={700} fontSize={30} fill="#111">
									Harlan farmhouse
								</text>
								<text x={-190} y={50} fontFamily={FONT.ui} fontSize={22} fill="#555">
									"It's like it was waiting for us"
								</text>
							</g>
						</g>
					) : (
						<g>
							<text x={-200} y={-330} fontFamily={FONT.ui} fontWeight={800} fontSize={34} fill="#111">
								Family moves into
							</text>
							<text x={-200} y={-288} fontFamily={FONT.ui} fontWeight={800} fontSize={34} fill="#111">
								restored Harlan farmhouse
							</text>
							<clipPath id="newsPic">
								<rect x={-205} y={-250} width={410} height={300} rx={10} />
							</clipPath>
							<g clipPath="url(#newsPic)">
								<image href={staticFile('plates/kitchen_day.jpg')} x={-205 - 1350 * 0.32} y={-250 - 250 * 0.32} width={1920 * 0.32} height={1080 * 0.32} preserveAspectRatio="none" />
								{/* the two new girls, smiling, by the glass door */}
								<g transform={`translate(${-205 - 1350 * 0.32} ${-250 - 250 * 0.32}) scale(0.32)`}>
									<Girl x={1470} y={930} s={1.25} frame={frame} eyes="dot" brows="raised" mouth="smile" arms="down" idle={false} palette={{skin: '#f0d0b6', shirt: '#e58aa0', pants: '#555', hair: '#d8b468', shoes: '#333'}} robe={{color: '#e58aa0', to: 'ankle'}} />
									<Girl x={1330} y={930} s={1.05} frame={frame} eyes="dot" brows="raised" mouth="grin" arms="tinyWave" idle={false} palette={{skin: '#f0d0b6', shirt: '#7ec0e8', pants: '#555', hair: '#d8b468', shoes: '#333'}} robe={{color: '#7ec0e8', to: 'ankle'}} />
								</g>
							</g>
							<rect x={-205} y={-250} width={410} height={300} rx={10} fill="none" stroke="#999" strokeWidth={2} />
							{[80, 118, 156, 194, 232].map((y, i) => (
								<rect key={i} x={-205} y={y} width={i === 4 ? 240 : 410} height={14} rx={7} fill="#c9c6bf" />
							))}
						</g>
					)}
				</g>
			</svg>
		</AbsoluteFill>
	);
};

/** title card: CAN WE COME IN? over a frosted pane, two small shapes behind it */
export const TitleCard: React.FC<{f: number; d: number; frame: number; shapes?: boolean}> = ({f, d, frame, shapes = true}) => {
	const o = clamp01((f - 3) / 10) * clamp01((d - f) / 10);
	return (
		<AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o * 0.55}}>
				<Frost
					id="title"
					panes={[[660, 190, 1260, 640]]}
					blur={10}
					frost={0.35}
					dark="#06070a"
					behind={
						shapes ? (
							<g>
								<circle cx={860} cy={560} r={70} fill="#2a2c30" />
								<circle cx={1060} cy={570} r={66} fill="#2a2c30" />
							</g>
						) : null
					}
				/>
			</svg>
			<div style={{opacity: o, textAlign: 'center', color: '#efe9dc', marginTop: 520}}>
				<div style={{fontFamily: FONT.marker, fontSize: 150, letterSpacing: 6, textShadow: '0 8px 0 #000'}}>CAN WE COME IN?</div>
			</div>
		</AbsoluteFill>
	);
};

/** a piece of a plate drawn again over everything (the closed door, before it opens) */
export const PlateCut: React.FC<{plate: string; r: R4; opacity?: number}> = ({plate, r, opacity = 1}) => {
	const id = `pc_${plate}_${r[0]}_${r[1]}`;
	if (opacity <= 0) return null;
	return (
		<g opacity={opacity}>
			<defs>
				<clipPath id={id}>
					<rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} />
				</clipPath>
			</defs>
			<g clipPath={`url(#${id})`}>
				<image href={staticFile(`plates/${plate}.jpg`)} x={0} y={0} width={1920} height={1080} preserveAspectRatio="none" />
			</g>
		</g>
	);
};

export {Img, lerp};
