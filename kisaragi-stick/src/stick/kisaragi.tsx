// Pieces of "Kisaragi Station": the flip phone and its messages (close-up), the station name board and its clock, the
// buzzing lamp, the late train seen from the platform, the small white car (side-on and head-on), headlights, the
// tunnel lights going over the car, the keys in his hand, the map and the lists, the title card.
import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {FONT} from '../utils/fonts';
import {h1, wobCircle, wobLine, wobPoly} from '../utils/rough';
import {clamp01, INK, lerp, ramp} from './kit';

type R4 = readonly [number, number, number, number];
export const JP = '"WenQuanYi Zen Hei", "Noto Sans CJK JP", sans-serif';

/** split a message into lines of at most n characters */
const wrap = (s: string, n: number) => {
	const out: string[] = [];
	let cur = '';
	for (const w of s.split(' ')) {
		if ((cur + ' ' + w).trim().length > n) {
			out.push(cur.trim());
			cur = w;
		} else cur += ' ' + w;
	}
	if (cur.trim()) out.push(cur.trim());
	return out;
};

// ---------------------------------------------------------------------------------------------------- the phone
export type Msg = {from: 'her' | 'me'; text: string};

/** close-up: a hand holding an open flip phone; the messages on its little screen. `typed` (0..1) types the last one;
 *  `dead` turns the screen black; `battery` 0..4 bars (the last bar blinks when it is 1). */
export const PhoneUI: React.FC<{f: number; d: number; frame: number; msgs: Msg[]; typed?: number; dead?: number; battery?: number; time?: string; title?: string; hand?: 'her' | 'him' | 'old' | 'none'; caps?: boolean}> = ({
	f,
	d,
	frame,
	msgs,
	typed = 1,
	dead = 0,
	battery = 3,
	time = '23:41',
	title = 'Haruka',
	hand = 'him',
	caps = false,
}) => {
	const o = clamp01(f / 5) * clamp01((d - f) / 5);
	const skin = hand === 'her' ? '#f2d6bb' : hand === 'old' ? '#e9c9a8' : '#efd0b0';
	const sleeve = hand === 'her' ? '#b8875a' : hand === 'old' ? '#3f4652' : '#4f7a5c';
	const drift = Math.sin(frame / 37) * 4;
	// lay the bubbles out from the bottom of the screen up
	const W = 330;
	const lines = msgs.map((m, i) => {
		const full = caps ? m.text.toUpperCase() : m.text;
		const shown = i === msgs.length - 1 ? full.slice(0, Math.round(full.length * clamp01(typed))) : full;
		return {m, ls: wrap(shown, 17), full: wrap(full, 17)};
	});
	let y = 250;
	const placed: Array<{m: Msg; ls: string[]; y: number; h: number}> = [];
	for (let i = lines.length - 1; i >= 0; i--) {
		const h = lines[i].full.length * 40 + 26;
		y -= h;
		placed.unshift({m: lines[i].m, ls: lines[i].ls, y, h});
		y -= 16;
	}
	const blink = battery <= 1 ? (Math.floor(frame / 8) % 2 === 0 ? 1 : 0.25) : 1;
	return (
		<AbsoluteFill style={{background: '#06070b', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<rect width={1920} height={1080} fill="#06070b" />
				<ellipse cx={960} cy={420} rx={560} ry={420} fill="#9fc6ff" opacity={0.09 * (1 - dead)} />
				<g transform={`translate(960 ${205 + drift}) rotate(-4) scale(0.86)`}>
					{/* the arm and the hand under the phone (or the table it lies on) */}
					{hand === 'none' ? <rect x={-900} y={760} width={1800} height={400} fill="#5a4630" stroke={INK} strokeWidth={8} /> : null}
					{hand !== 'none' ? <path d="M-200,900 Q-280,1000 -320,1200 L120,1200 Q130,1050 160,940 Z" fill={sleeve} stroke={INK} strokeWidth={8} /> : null}
					{/* the bottom half: keypad */}
					<rect x={-205} y={420} width={410} height={420} rx={40} fill="#b9bec8" stroke={INK} strokeWidth={9} />
					{Array.from({length: 12}).map((_, i) => (
						<rect key={i} x={-150 + (i % 3) * 105} y={520 + Math.floor(i / 3) * 70} width={86} height={48} rx={18} fill="#e7e9ee" stroke={INK} strokeWidth={4} />
					))}
					<rect x={-80} y={448} width={160} height={52} rx={22} fill="#e7e9ee" stroke={INK} strokeWidth={4} />
					{hand !== 'none' ? (
						<g>
							<path d={wobPoly([[-250, 720], [-205, 640], [-180, 700], [-200, 860], [-120, 900], [150, 900], [215, 820], [240, 900], [180, 1000], [-240, 1000]], 7 + (frame >> 3), 2)} fill={skin} stroke={INK} strokeWidth={8} />
							{[600, 660, 720].map((fy, i) => (
								<rect key={i} x={186} y={fy} width={56} height={46} rx={22} fill={skin} stroke={INK} strokeWidth={6} />
							))}
						</g>
					) : null}
					{/* the hinge and the top half: the screen */}
					<rect x={-215} y={396} width={430} height={34} rx={14} fill="#9097a4" stroke={INK} strokeWidth={7} />
					<rect x={-215} y={-150} width={430} height={560} rx={44} fill="#c7ccd6" stroke={INK} strokeWidth={9} />
					<rect x={-180} y={-100} width={360} height={470} rx={14} fill={dead > 0.5 ? '#050506' : '#dfe9f2'} stroke={INK} strokeWidth={6} />
					{dead < 1 ? (
						<g opacity={1 - dead}>
							<rect x={-180} y={-100} width={360} height={44} fill="#2f5f9e" />
							<text x={-165} y={-69} fontFamily={FONT.ui} fontWeight={700} fontSize={24} fill="#fff">
								{title}
							</text>
							<text x={165} y={-69} fontFamily={FONT.ui} fontWeight={600} fontSize={22} fill="#fff" textAnchor="end">
								{time}
							</text>
							{/* battery */}
							<g transform="translate(40 -88)" opacity={blink}>
								<rect x={0} y={0} width={44} height={20} rx={3} fill="none" stroke="#fff" strokeWidth={3} />
								<rect x={44} y={6} width={4} height={8} fill="#fff" />
								{Array.from({length: Math.max(0, Math.min(4, battery))}).map((_, i) => (
									<rect key={i} x={4 + i * 10} y={4} width={8} height={12} fill={battery <= 1 ? '#ff5a4e' : '#fff'} />
								))}
							</g>
							<g transform="translate(0 110)">
								{placed.map((p, i) => {
									const mine = p.m.from === 'me';
									const bw = Math.min(336, Math.max(...(lines[i].full.map((l) => l.length) || [1])) * 17.2 + 34);
									const x0 = mine ? 168 - bw : -168;
									return (
										<g key={i}>
											<rect x={x0} y={p.y} width={bw} height={p.h} rx={16} fill={mine ? '#2f7d4f' : '#ffffff'} stroke="#8a96a6" strokeWidth={2} />
											{p.ls.map((l, j) => (
												<text key={j} x={x0 + 14} y={p.y + 38 + j * 40} fontFamily={FONT.ui} fontWeight={600} fontSize={30} fill={mine ? '#fff' : '#16202c'}>
													{l}
												</text>
											))}
										</g>
									);
								})}
							</g>
						</g>
					) : null}
					{/* the thumb over the keys while typing */}
					{typed < 1 && hand !== 'none' ? <ellipse cx={-40 + Math.sin(frame * 1.7) * 60} cy={600 + Math.cos(frame * 1.3) * 40} rx={46} ry={34} fill={skin} stroke={INK} strokeWidth={7} /> : null}
				</g>
			</svg>
		</AbsoluteFill>
	);
};

/** the flip phone as a small prop in the world: open, its screen glowing (or dead); with a charging cable if `cable` */
export const FlipPhone: React.FC<{x: number; y: number; s?: number; glow?: number; cable?: boolean; frame: number}> = ({x, y, s = 1, glow = 1, cable = false, frame}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{glow > 0 ? <ellipse cx={0} cy={-30} rx={120} ry={70} fill="#bfe0ff" opacity={0.25 * glow} /> : null}
		{cable ? <path d="M30,0 C80,10 120,40 180,30 S260,0 320,20" fill="none" stroke="#e8e8e8" strokeWidth={4} /> : null}
		<rect x={-34} y={-8} width={68} height={10} rx={4} fill="#b9bec8" stroke={INK} strokeWidth={3} />
		<path d={wobPoly([[-30, -8], [30, -8], [26, -78], [-26, -78]], 400 + (frame >> 4), 0.5)} fill="#c7ccd6" stroke={INK} strokeWidth={3.5} />
		<rect x={-21} y={-70} width={42} height={52} rx={4} fill={glow > 0 ? '#dfe9f2' : '#0a0b0e'} opacity={glow > 0 ? 0.4 + 0.6 * glow : 1} stroke={INK} strokeWidth={2} />
	</g>
);

// ---------------------------------------------------------------------------------------------------- the station
/** the station name board: きさらぎ big, KISARAGI under it, and the two neighbouring stations, blank */
export const StationSign: React.FC<{r: R4; frame: number; k?: number; jp?: string; en?: string; steady?: boolean}> = ({r, frame, k = 1, jp = 'きさらぎ', en = 'KISARAGI', steady = false}) => {
	const [x0, y0, x1, y1] = r;
	const w = x1 - x0;
	const h = y1 - y0;
	const flick = steady ? 1 : 0.92 + 0.08 * Math.sin(frame * 2.3) * Math.sin(frame * 0.7);
	return (
		<g opacity={k * flick}>
			<rect x={x0 + 4} y={y0 + 4} width={w - 8} height={h - 8} fill="#f4f1e8" />
			<text x={x0 + w / 2} y={y0 + h * 0.56} fontFamily={JP} fontWeight={700} fontSize={h * 0.5} fill="#151515" textAnchor="middle">
				{jp}
			</text>
			<text x={x0 + w / 2} y={y0 + h * 0.86} fontFamily={FONT.ui} fontWeight={700} fontSize={h * 0.2} fill="#151515" textAnchor="middle" letterSpacing={h * 0.04}>
				{en}
			</text>
			<line x1={x0 + 10} y1={y0 + h * 0.66} x2={x1 - 10} y2={y0 + h * 0.66} stroke="#2f6f4f" strokeWidth={h * 0.05} />
		</g>
	);
};

/** the platform clock: its hands at twenty to midnight, always */
export const StationClock: React.FC<{c: readonly [number, number, number]}> = ({c}) => {
	const [x, y, r] = c;
	const hand = (deg: number, len: number, w: number) => {
		const a = ((deg - 90) * Math.PI) / 180;
		return <line x1={x} y1={y} x2={x + Math.cos(a) * len} y2={y + Math.sin(a) * len} stroke="#111" strokeWidth={w} strokeLinecap="round" />;
	};
	return (
		<g>
			{Array.from({length: 12}).map((_, i) => {
				const a = (i * 30 * Math.PI) / 180;
				return <line key={i} x1={x + Math.sin(a) * r * 0.78} y1={y - Math.cos(a) * r * 0.78} x2={x + Math.sin(a) * r * 0.9} y2={y - Math.cos(a) * r * 0.9} stroke="#222" strokeWidth={r * 0.06} />;
			})}
			{hand(11 * 30 + 20, r * 0.48, r * 0.11)}
			{hand(240, r * 0.72, r * 0.07)}
			<circle cx={x} cy={y} r={r * 0.07} fill="#111" />
		</g>
	);
};

/** the one platform lamp: a pool of light that buzzes and dips now and then */
export const LampGlow: React.FC<{x: number; y: number; frame: number; r?: number; floorY?: number}> = ({x, y, frame, r = 260, floorY}) => {
	const n = Math.sin(frame * 1.9) * Math.sin(frame * 0.37 + 1) * Math.sin(frame * 0.11);
	const dip = n > 0.82 ? 0.45 : 1;
	return (
		<g opacity={dip} style={{mixBlendMode: 'screen'}}>
			<defs>
				<radialGradient id="lampg">
					<stop offset="0" stopColor="#fff6d8" stopOpacity={0.55} />
					<stop offset="1" stopColor="#fff6d8" stopOpacity={0} />
				</radialGradient>
			</defs>
			<circle cx={x} cy={y + 10} r={r * 0.4} fill="url(#lampg)" />
			{floorY ? <ellipse cx={x} cy={floorY} rx={r} ry={r * 0.18} fill="url(#lampg)" /> : null}
		</g>
	);
};

/** the late train seen side-on from across the tracks: silver cars with a green stripe, lit windows (or dark), doors,
 *  bogies on the rails. `x` is the front of the first car; the train runs to the right of it (it arrives going left). */
export const Train: React.FC<{x: number; top?: number; rail?: number; lit?: number; frame: number; cars?: number; open?: number}> = ({x, top = 560, rail = 1010, lit = 1, frame, cars = 3, open = 0}) => {
	const L = 1700;
	const sd = 600 + (frame >> 3);
	return (
		<g>
			{Array.from({length: cars}).map((_, c) => {
				const x0 = x + c * (L + 24);
				const y0 = top;
				const y1 = rail - 34;
				return (
					<g key={c}>
						<path d={wobPoly([[x0 + (c === 0 ? 60 : 0), y0], [x0 + L, y0], [x0 + L, y1], [x0, y1], [x0, y0 + (c === 0 ? 90 : 0)]], sd + c, 0.6)} fill="#c9ced4" stroke={INK} strokeWidth={6} />
						<rect x={x0} y={y0 + 250} width={L} height={26} fill="#2f8a5a" />
						{Array.from({length: 6}).map((_, i) => {
							const wx = x0 + 120 + i * 260;
							return (
								<g key={i}>
									<rect x={wx} y={y0 + 70} width={170} height={140} rx={10} fill={lit > 0.5 ? '#f3f0d8' : '#0c0e14'} opacity={lit > 0.5 ? 0.92 : 1} stroke={INK} strokeWidth={4} />
									{lit > 0.5 && (i + c) % 3 === 1 ? <circle cx={wx + 85} cy={y0 + 170} r={30} fill="#6d6f74" opacity={0.6} /> : null}
								</g>
							);
						})}
						{[0.27, 0.73].map((p, i) => {
							const dx = x0 + L * p;
							const g = open * 44;
							return (
								<g key={i}>
									<rect x={dx - 70 - g} y={y0 + 40} width={70} height={y1 - y0 - 40} fill="#bfc4ca" stroke={INK} strokeWidth={4} />
									<rect x={dx + g} y={y0 + 40} width={70} height={y1 - y0 - 40} fill="#bfc4ca" stroke={INK} strokeWidth={4} />
									{open > 0 ? <rect x={dx - g} y={y0 + 40} width={2 * g} height={y1 - y0 - 40} fill={lit > 0.5 ? '#f3f0d8' : '#0c0e14'} /> : null}
								</g>
							);
						})}
						{[0.16, 0.84].map((p, i) => (
							<g key={i}>
								<rect x={x0 + L * p - 140} y={y1} width={280} height={26} fill="#2b2b2e" stroke={INK} strokeWidth={4} />
								<circle cx={x0 + L * p - 80} cy={rail - 14} r={18} fill="#1e1e20" stroke={INK} strokeWidth={4} />
								<circle cx={x0 + L * p + 80} cy={rail - 14} r={18} fill="#1e1e20" stroke={INK} strokeWidth={4} />
							</g>
						))}
						{c === 0 ? <circle cx={x0 + 40} cy={y0 + 330} r={16} fill="#fff4c0" stroke={INK} strokeWidth={4} /> : null}
					</g>
				);
			})}
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the car
/** the small white car side-on (a boxy little kei car), wheels on y; `face` 1 = going right; headlight beam if `lights` */
export const WhiteCar: React.FC<{x: number; y: number; s?: number; face?: 1 | -1; lights?: number; frame: number; door?: number; driver?: boolean; passenger?: boolean}> = ({
	x,
	y,
	s = 1,
	face = 1,
	lights = 1,
	frame,
	door = 0,
	driver = false,
	passenger = false,
}) => {
	const sd = 700 + (frame >> 3);
	const bob = Math.sin(frame * 0.9) * 0.8;
	return (
		<g transform={`translate(${x} ${y + bob}) scale(${s * face} ${s})`}>
			{lights > 0 ? (
				<path d="M150,-58 L620,-110 L620,40 Z" fill="#fff6cc" opacity={0.22 * lights} />
			) : null}
			<path d={wobPoly([[-150, -30], [-150, -120], [-110, -190], [60, -190], [110, -120], [150, -100], [150, -30]], sd, 0.6)} fill="#eef0f2" stroke={INK} strokeWidth={6} />
			<path d={wobPoly([[-118, -125], [-92, -175], [-20, -175], [-20, -125]], sd + 1, 0.4)} fill="#22303e" stroke={INK} strokeWidth={4} />
			<path d={wobPoly([[0, -125], [0, -175], [52, -175], [92, -125]], sd + 2, 0.4)} fill="#22303e" stroke={INK} strokeWidth={4} />
			{driver ? <circle cx={40} cy={-148} r={18} fill="#3a3532" /> : null}
			{passenger ? <circle cx={-56} cy={-148} r={18} fill="#221d1c" /> : null}
			{door > 0 ? <path d={`M0,-125 L${-10 - 60 * door},-118 L${-10 - 60 * door},-40 L0,-40 Z`} fill="#dfe2e6" stroke={INK} strokeWidth={4} /> : null}
			<rect x={140} y={-80} width={14} height={18} rx={4} fill="#fff4c0" stroke={INK} strokeWidth={3} />
			<rect x={-154} y={-80} width={10} height={16} rx={3} fill="#c0392b" stroke={INK} strokeWidth={3} />
			{[-90, 90].map((wx) => (
				<g key={wx}>
					<circle cx={wx} cy={-26} r={30} fill="#1f1f22" stroke={INK} strokeWidth={5} />
					<circle cx={wx} cy={-26} r={12} fill="#9aa0a8" />
				</g>
			))}
		</g>
	);
};

/** the same car head-on (far down the platform): two headlights and their glare */
export const CarFront: React.FC<{x: number; y: number; s?: number; lights?: number; frame: number; door?: number}> = ({x, y, s = 1, lights = 1, frame, door = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{lights > 0 ? (
			<g opacity={lights}>
				<circle cx={-80} cy={-70} r={120} fill="#fff6cc" opacity={0.25} />
				<circle cx={80} cy={-70} r={120} fill="#fff6cc" opacity={0.25} />
				<path d="M-100,-60 L-900,300 L900,300 L100,-60 Z" fill="#fff6cc" opacity={0.08} />
			</g>
		) : null}
		<path d={wobPoly([[-140, -20], [-140, -120], [-100, -200], [100, -200], [140, -120], [140, -20]], 800 + (frame >> 3), 0.5)} fill="#eef0f2" stroke={INK} strokeWidth={6} />
		<path d="M-100,-128 L-80,-188 L80,-188 L100,-128 Z" fill="#22303e" stroke={INK} strokeWidth={4} />
		<circle cx={-90} cy={-70} r={22} fill="#fff8d0" stroke={INK} strokeWidth={4} />
		<circle cx={90} cy={-70} r={22} fill="#fff8d0" stroke={INK} strokeWidth={4} />
		{door > 0 ? <path d={`M140,-120 L${140 + 70 * door},-110 L${140 + 70 * door},-30 L140,-24 Z`} fill="#dfe2e6" stroke={INK} strokeWidth={4} /> : null}
		<rect x={-130} y={-20} width={50} height={22} fill="#1f1f22" />
		<rect x={80} y={-20} width={50} height={22} fill="#1f1f22" />
	</g>
);

/** headlights sweeping across a plate: a moving cone of light (0..1 progress) */
export const Sweep: React.FC<{k: number; y?: number; from?: number; to?: number}> = ({k, y = 600, from = 1900, to = 200}) => {
	const cx = lerp(from, to, clamp01(k));
	const o = Math.sin(clamp01(k) * Math.PI);
	return (
		<g opacity={o} style={{mixBlendMode: 'screen'}}>
			<defs>
				<radialGradient id="sweepg">
					<stop offset="0" stopColor="#fff4cc" stopOpacity={0.5} />
					<stop offset="1" stopColor="#fff4cc" stopOpacity={0} />
				</radialGradient>
			</defs>
			<ellipse cx={cx} cy={y} rx={520} ry={260} fill="url(#sweepg)" />
		</g>
	);
};

/** the tunnel lights going over everything inside the car: warm orange bars sliding past, dark between */
export const TunnelLights: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
	const sp = 1.6; // lights per second
	const ph = (t * sp) % 1;
	const x = lerp(-900, 2800, ph);
	return (
		<g opacity={k}>
			<rect width={1920} height={1080} fill="#000" opacity={0.35} />
			<g style={{mixBlendMode: 'screen'}}>
				<defs>
					<linearGradient id="tunnelg" x1="0" x2="1">
						<stop offset="0" stopColor="#ffb040" stopOpacity={0} />
						<stop offset="0.5" stopColor="#ffb040" stopOpacity={0.5} />
						<stop offset="1" stopColor="#ffb040" stopOpacity={0} />
					</linearGradient>
				</defs>
				<rect x={x - 450} y={0} width={900} height={1080} fill="url(#tunnelg)" />
			</g>
		</g>
	);
};

/** stations rushing past outside the train windows (lights streaking), fading to nothing */
export const Streaks: React.FC<{t: number; k?: number; windows: ReadonlyArray<R4>}> = ({t, k = 1, windows}) => (
	<g opacity={k}>
		{windows.map((w, i) => (
			<g key={i}>
				<clipPath id={`str${i}`}>
					<rect x={w[0]} y={w[1]} width={w[2] - w[0]} height={w[3] - w[1]} />
				</clipPath>
				<g clipPath={`url(#str${i})`}>
					{[0, 1, 2].map((j) => {
						const x = w[2] - (((t * 2600 + j * 900 + i * 300) % 2400) - 200);
						return <rect key={j} x={x} y={w[1] + 60 + j * 60} width={420} height={10} rx={5} fill="#fff1c0" opacity={0.7} />;
					})}
				</g>
			</g>
		))}
	</g>
);

// ---------------------------------------------------------------------------------------------------- close-ups
/** close-up: his hand, open, the car keys in it (a white key fob) */
export const KeysUI: React.FC<{f: number; d: number; frame: number}> = ({f, d, frame}) => {
	const o = clamp01(f / 6) * clamp01((d - f) / 6);
	const sd = 900 + (frame >> 3);
	return (
		<AbsoluteFill style={{background: '#090b10', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<ellipse cx={960} cy={620} rx={620} ry={360} fill="#fff6cc" opacity={0.06} />
				<g transform={`translate(960 ${640 + Math.sin(frame / 20) * 3})`}>
					<path d="M-520,420 Q-460,200 -260,120 L-200,300 Q-300,380 -340,460 Z" fill="#30343c" stroke={INK} strokeWidth={8} />
					<path d={wobPoly([[-300, 120], [-120, 40], [180, 30], [330, 90], [330, 170], [120, 230], [-200, 260], [-310, 230]], sd, 3)} fill="#e9c9a8" stroke={INK} strokeWidth={9} />
					{[0, 1, 2, 3].map((i) => (
						<path key={i} d={wobLine(120 + i * 0, 40 + i * 48, 330, 60 + i * 40, sd + i, 2)} stroke={INK} strokeWidth={6} fill="none" opacity={0.6} />
					))}
					<circle cx={-20} cy={60} r={56} fill="none" stroke="#b9bec6" strokeWidth={12} />
					<rect x={-60} y={-110} width={90} height={150} rx={30} fill="#f2f3f5" stroke={INK} strokeWidth={7} transform="rotate(-14)" />
					<circle cx={-26} cy={-60} r={14} fill="#c0392b" transform="rotate(-14)" />
					<path d="M40,60 L240,20 L250,46 L224,52 L230,72 L200,76 L50,92 Z" fill="#c9ced4" stroke={INK} strokeWidth={6} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

/** close-up: a big map spread on a floor; one railway line in black, red circles along it, a red question mark */
export const MapUI: React.FC<{f: number; d: number; frame: number}> = ({f, d, frame}) => {
	const o = clamp01(f / 6) * clamp01((d - f) / 6);
	const sd = 950 + (frame >> 4);
	const k = ramp(f, 6, 40);
	return (
		<AbsoluteFill style={{background: '#2a2420', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<g transform="rotate(-3 960 540)">
					<rect x={260} y={120} width={1400} height={860} fill="#efe6cf" stroke={INK} strokeWidth={8} />
					{[300, 520, 760, 900].map((y, i) => (
						<path key={i} d={wobLine(280, y, 1640, y + 40, sd + i, 6)} stroke="#c9b98f" strokeWidth={4} fill="none" />
					))}
					<path d="M300,820 C600,700 760,640 980,560 S1380,320 1620,240" fill="none" stroke="#222" strokeWidth={10} strokeDasharray="34 14" />
					{[[460, 752], [700, 660], [980, 560], [1240, 420], [1480, 290]].map(([x, y], i) => (
						<circle key={i} cx={x} cy={y} r={20} fill="#fff" stroke="#222" strokeWidth={5} />
					))}
					<path d={wobCircle(1110, 500, 78 * k + 1, sd + 9, 4)} fill="none" stroke="#d0342c" strokeWidth={8} />
					<text x={1200} y={440} fontFamily={FONT.marker} fontSize={120} fill="#d0342c" opacity={k}>
						?
					</text>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

/** close-up: a notebook page of names, one after another crossed out (the names are just scribbles) */
export const ListUI: React.FC<{f: number; d: number; frame: number}> = ({f, d, frame}) => {
	const o = clamp01(f / 6) * clamp01((d - f) / 6);
	const sd = 990 + (frame >> 4);
	return (
		<AbsoluteFill style={{background: '#1f1c1a', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<g transform="rotate(2 960 540)">
					<rect x={560} y={60} width={800} height={980} fill="#f6f3ea" stroke={INK} strokeWidth={8} />
					{Array.from({length: 12}).map((_, i) => {
						const y = 150 + i * 72;
						const w = 260 + ((i * 97) % 220);
						const struck = f > 8 + i * 5;
						return (
							<g key={i}>
								<line x1={600} y1={y + 18} x2={1320} y2={y + 18} stroke="#b9c7d9" strokeWidth={2} />
								<path d={`M640,${y} q20,-18 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0`} transform={`scale(${w / 300} 1) translate(${(640 * 300) / w - 640} 0)`} fill="none" stroke="#2a3a5a" strokeWidth={5} />
								{struck ? <path d={wobLine(620, y - 4, 660 + w, y - 8, sd + i, 2)} stroke="#c0392b" strokeWidth={6} fill="none" /> : null}
							</g>
						);
					})}
				</g>
			</svg>
		</AbsoluteFill>
	);
};

/** title card: the station name board in the dark, buzzing; KISARAGI STATION */
export const TitleCard: React.FC<{f: number; d: number; frame: number}> = ({f, d, frame}) => {
	const o = clamp01((f - 3) / 10) * clamp01((d - f) / 10);
	const flick = frame % 37 < 2 ? 0.4 : 1;
	return (
		<AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o * flick}}>
				<ellipse cx={960} cy={420} rx={520} ry={260} fill="#fff6d8" opacity={0.06} />
				<StationSign r={[640, 250, 1280, 520]} frame={frame} />
				<rect x={640} y={250} width={640} height={270} fill="none" stroke={INK} strokeWidth={10} />
				<line x1={700} y1={520} x2={700} y2={700} stroke="#30333a" strokeWidth={16} />
				<line x1={1220} y1={520} x2={1220} y2={700} stroke="#30333a" strokeWidth={16} />
			</svg>
			<div style={{opacity: o, textAlign: 'center', color: '#efe9dc', marginTop: 640}}>
				<div style={{fontFamily: FONT.marker, fontSize: 130, letterSpacing: 6, textShadow: '0 8px 0 #000'}}>KISARAGI STATION</div>
			</div>
		</AbsoluteFill>
	);
};

/** a piece of a plate drawn again over everything (the car's dashboard edge in front of the people) */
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

export {h1};
