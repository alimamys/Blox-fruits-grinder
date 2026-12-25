// Pieces of "Polybius": the black cabinet and its game (spinning black-and-white shapes in a tunnel), the flash in
// between the pictures, the printout, the grey car, the laptop's app page, the phone in bed, the title card.
//
// Flash safety: every flash here is a single soft event (about 0.1 s up, 0.3 s hold, 0.3 s down), never closer than
// 1.5 s to the next one, so the film stays far under the 3-flashes-a-second limit for photosensitive viewers. No
// strobing, no flicker, no fast alternating stripes; the shapes turn slowly.
import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {FONT} from '../utils/fonts';
import {wobPoly} from '../utils/rough';
import {clamp01, INK, lerp} from './kit';

type R4 = readonly [number, number, number, number];

/** a flash at each time in `at` (seconds): 0..1, soft up, hold, soft down; spaced at least 1.5 s apart */
export const flashK = (t: number, at: number[], hold = 0.3): number => {
	let k = 0;
	for (const a of at) {
		const d = t - a;
		if (d < 0 || d > 0.1 + hold + 0.3) continue;
		k = Math.max(k, d < 0.1 ? d / 0.1 : d < 0.1 + hold ? 1 : 1 - (d - 0.1 - hold) / 0.3);
	}
	return k;
};
/** regular flashes every `every` seconds from t0 (every >= 1.5) */
export const everyFlash = (t: number, t0: number, every = 2.4, hold = 0.2) => {
	if (t < t0) return 0;
	const n = Math.floor((t - t0) / every);
	return flashK(t, [t0 + n * every], hold);
};

// ---------------------------------------------------------------------------------------------------- the game
/** the game itself, drawn in a w x h box at (0,0): a tunnel of turning squares, a white star spinning in the middle,
 *  little shapes going round; `msg` shows on a flash (white letters on black, readable) */
export const Game: React.FC<{w: number; h: number; t: number; flash?: number; msg?: string; id: string}> = ({w, h, t, flash = 0, msg = 'KEEP PLAYING', id}) => {
	const cx = w / 2;
	const cy = h / 2;
	const R = Math.max(w, h) * 0.75;
	const rings = 9;
	const ph = (t * 0.45) % 1;
	return (
		<g>
			<defs>
				<clipPath id={`g_${id}`}>
					<rect x={0} y={0} width={w} height={h} />
				</clipPath>
			</defs>
			<g clipPath={`url(#g_${id})`}>
				<rect width={w} height={h} fill="#050505" />
				{Array.from({length: rings}).map((_, i) => {
					const k = (i + ph) / rings;
					const r = R * k * k;
					const rot = t * 18 + i * 9;
					return <rect key={i} x={cx - r} y={cy - r} width={2 * r} height={2 * r} fill="none" stroke="#f2f2f2" strokeWidth={Math.max(1.5, 7 * k)} opacity={0.25 + 0.6 * k} transform={`rotate(${rot} ${cx} ${cy})`} />;
				})}
				{[0, 1, 2, 3, 4].map((i) => {
					const a = t * 0.9 + (i * Math.PI * 2) / 5;
					const rr = Math.min(w, h) * 0.32;
					const x = cx + Math.cos(a) * rr;
					const y = cy + Math.sin(a) * rr * 0.8;
					const sz = Math.min(w, h) * 0.04;
					return i % 2 ? <rect key={i} x={x - sz} y={y - sz} width={2 * sz} height={2 * sz} fill="#f2f2f2" transform={`rotate(${t * 90} ${x} ${y})`} /> : <polygon key={i} points={`${x},${y - sz * 1.3} ${x + sz * 1.2},${y + sz} ${x - sz * 1.2},${y + sz}`} fill="#f2f2f2" />;
				})}
				<g transform={`translate(${cx} ${cy}) rotate(${t * 40})`}>
					<polygon points={Array.from({length: 10}).map((_, i) => {
						const r = (i % 2 ? 0.45 : 1) * Math.min(w, h) * 0.12;
						const a = (i * Math.PI) / 5;
						return `${Math.cos(a) * r},${Math.sin(a) * r}`;
					}).join(' ')} fill="#ffffff" />
				</g>
				{flash > 0 ? (
					<g opacity={flash}>
						<rect width={w} height={h} fill="#000" />
						<text x={cx} y={cy + Math.min(w, h) * 0.06} fontFamily={FONT.mono} fontWeight={700} fontSize={Math.min(w / (msg.length * 0.62), h * 0.2)} fill="#fff" textAnchor="middle">
							{msg}
						</text>
					</g>
				) : null}
			</g>
		</g>
	);
};

/** the black cabinet, front-on, a little turned so its left side panel shows (with POLYBIUS down it); r = the box it
 *  fills (x0, top, x1, floor). `open` swings the back panel... seen as a hatch on the front lower panel. */
export const BlackCabinet: React.FC<{r: R4; t: number; frame: number; flash?: number; glow?: number; open?: number; paper?: number}> = ({r, t, frame, flash = 0, glow = 1, open = 0, paper = 0}) => {
	const [x0, y0, x1, y1] = r;
	const w = x1 - x0;
	const h = y1 - y0;
	const side = w * 0.16;
	const sd = 5100 + (frame >> 3);
	const sx = x0 + side + w * 0.1;
	const sy = y0 + h * 0.16;
	const sw = w - side - w * 0.2;
	const shh = h * 0.27;
	return (
		<g>
			{glow > 0 ? <ellipse cx={x0 + w * 0.55} cy={sy + shh / 2} rx={w * 1.1} ry={h * 0.6} fill="#cfd8ff" opacity={0.07 * glow} /> : null}
			{/* the side panel */}
			<path d={wobPoly([[x0, y0 + 10], [x0 + side, y0], [x0 + side, y1], [x0, y1 - 6]], sd, 0.6)} fill="#101012" stroke={INK} strokeWidth={5} />
			<text x={0} y={0} transform={`translate(${x0 + side * 0.62} ${y0 + h * 0.14}) rotate(90)`} fontFamily={FONT.mono} fontWeight={700} fontSize={side * 0.62} fill="#e8e8e8" letterSpacing={side * 0.18}>
				POLYBIUS
			</text>
			{/* the front */}
			<path d={wobPoly([[x0 + side, y0], [x1, y0], [x1, y1], [x0 + side, y1]], sd + 1, 0.6)} fill="#18181b" stroke={INK} strokeWidth={6} />
			<rect x={x0 + side + 8} y={y0 + 8} width={w - side - 16} height={h * 0.1} fill="#0b0b0c" stroke="#333" strokeWidth={3} />
			<rect x={sx - 8} y={sy - 8} width={sw + 16} height={shh + 16} fill="#000" stroke="#333" strokeWidth={4} />
			<g transform={`translate(${sx} ${sy})`}>
				<Game w={sw} h={shh} t={t} flash={flash} id={`cab${Math.round(x0)}`} />
				<rect width={sw} height={shh} fill="#ffffff" opacity={0.06} />
			</g>
			<rect x={x0 + side} y={sy + shh + 18} width={w - side} height={h * 0.08} fill="#222226" stroke={INK} strokeWidth={4} />
			<circle cx={x0 + side + w * 0.25} cy={sy + shh + 18 + h * 0.04} r={w * 0.035} fill="#e8e8e8" stroke={INK} strokeWidth={3} />
			{[0.5, 0.62, 0.74].map((k) => (
				<circle key={k} cx={x0 + side + w * k} cy={sy + shh + 18 + h * 0.04} r={w * 0.022} fill="#888" stroke={INK} strokeWidth={2} />
			))}
			{/* the lower panel: a plain hatch (no coin door); open, it shows the paper inside */}
			<rect x={x0 + side + w * 0.2} y={y0 + h * 0.62} width={w * 0.45} height={h * 0.22} fill={open > 0 ? '#050505' : '#141416'} stroke="#333" strokeWidth={3} />
			{open > 0 ? <rect x={x0 + side + w * 0.2} y={y0 + h * 0.62} width={w * 0.45 * (1 - open)} height={h * 0.22} fill="#141416" stroke="#444" strokeWidth={3} /> : null}
			{paper > 0 ? <path d={`M${x0 + side + w * 0.28},${y0 + h * 0.66} l${w * 0.3},0 l0,${h * 0.25 * paper} l${-w * 0.3},0 Z`} fill="#f2efe6" stroke={INK} strokeWidth={3} /> : null}
		</g>
	);
};

/** close-up of the game screen, filling the frame (a curved CRT with a bezel); `flash` + `msg` show the words */
export const ScreenUI: React.FC<{f: number; d: number; t: number; flash?: number; msg?: string; zoom?: number}> = ({f, d, t, flash = 0, msg, zoom = 1}) => {
	const o = clamp01(f / 4) * clamp01((d - f) / 4);
	const W = 1500 * zoom;
	const H = 960 * zoom;
	return (
		<AbsoluteFill style={{background: '#000', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<rect width={1920} height={1080} fill="#0a0a0b" />
				<g transform={`translate(${960 - W / 2} ${540 - H / 2})`}>
					<Game w={W} h={H} t={t} flash={flash} msg={msg} id="screenui" />
				</g>
				{/* glass: scanlines (static, faint), vignette */}
				<defs>
					<radialGradient id="vig">
						<stop offset="0.6" stopColor="#000" stopOpacity={0} />
						<stop offset="1" stopColor="#000" stopOpacity={0.85} />
					</radialGradient>
					<pattern id="scan" width={4} height={4} patternUnits="userSpaceOnUse">
						<rect width={4} height={2} fill="#000" opacity={0.18} />
					</pattern>
				</defs>
				<rect width={1920} height={1080} fill="url(#scan)" />
				<rect width={1920} height={1080} fill="url(#vig)" />
				<path d="M0,0 L1920,0 L1920,1080 L0,1080 Z M120,90 Q960,30 1800,90 Q1860,540 1800,990 Q960,1050 120,990 Q60,540 120,90 Z" fill="#111" fillRule="evenodd" />
			</svg>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------------------------------- the printout
export const ROWS: Array<[string, string, string, boolean]> = [
	['K.M.', '48,210', '06/29', true],
	['M.O.', '12,050', '06/29', true],
	['T.B.', '31,800', '06/30', true],
	['J.S.', '09,440', '06/30', true],
	['D.R.', '999,990', '07/01', false],
	['L.W.', '22,615', '07/01', true],
	['A.P.', '05,120', '07/02', true],
	['R.C.', '40,030', '07/02', true],
];

/** close-up of the long folded printout in a man's hands: rows of initials, scores, dates; crossed out; D.R. circled */
export const PrintoutUI: React.FC<{f: number; d: number; frame: number; circle?: number; zoom?: number}> = ({f, d, frame, circle = 0, zoom = 1}) => {
	const o = clamp01(f / 5) * clamp01((d - f) / 5);
	const z = zoom * lerp(1, 1.06, clamp01(f / Math.max(1, d)));
	const strike = clamp01(f / 12);
	return (
		<AbsoluteFill style={{background: '#0d0e12', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<rect width={1920} height={1080} fill="#14151a" />
				<g transform={`translate(960 560) scale(${z}) rotate(-2) translate(-520 -520)`}>
					<rect x={0} y={0} width={1040} height={1040} fill="#f3f0e4" stroke={INK} strokeWidth={6} />
					{Array.from({length: 13}).map((_, i) => (
						<circle key={i} cx={34} cy={40 + i * 76} r={10} fill="#14151a" />
					))}
					{Array.from({length: 13}).map((_, i) => (
						<circle key={`r${i}`} cx={1006} cy={40 + i * 76} r={10} fill="#14151a" />
					))}
					<line x1={0} y1={520} x2={1040} y2={520} stroke="#d8d2c0" strokeWidth={3} strokeDasharray="10 8" />
					<text x={90} y={90} fontFamily={FONT.mono} fontWeight={700} fontSize={40} fill="#3a3a3a">
						UNIT 11    RUN 0703    P.D.X.
					</text>
					{ROWS.map(([a, sc, dt, x], i) => {
						const y = 190 + i * 104;
						return (
							<g key={i}>
								<text x={110} y={y} fontFamily={FONT.mono} fontSize={52} fill="#2a2a2a">
									{`${a.padEnd(6)} ${sc.padStart(8)}   ${dt}   ${x ? 'FAIL' : 'NULL'}`}
								</text>
								{x ? <line x1={100} y1={y - 16} x2={100 + 820 * strike} y2={y - 20} stroke="#2a2a2a" strokeWidth={6} /> : null}
								{!x && circle > 0 ? <ellipse cx={180} cy={y - 16} rx={110} ry={50} fill="none" stroke="#c0281c" strokeWidth={8} strokeDasharray={`${700 * circle} 700`} transform={`rotate(-4 180 ${y - 16})`} /> : null}
							</g>
						);
					})}
				</g>
				<path d="M140,1080 Q170,860 330,820 Q420,800 430,860 L400,1080 Z" fill="#dcc0a4" stroke={INK} strokeWidth={8} />
				<path d="M1780,1080 Q1750,860 1590,820 Q1500,800 1490,860 L1520,1080 Z" fill="#dcc0a4" stroke={INK} strokeWidth={8} />
				<path d="M100,1080 L180,940 L440,940 L470,1080 Z" fill="#6b6e74" stroke={INK} strokeWidth={8} />
				<path d="M1820,1080 L1740,940 L1480,940 L1450,1080 Z" fill="#6b6e74" stroke={INK} strokeWidth={8} />
			</svg>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------------------------------- the grey car
/** a long grey 1981 sedan, side-on; `face` 1 = facing right; wheels on y; `door` opens the rear door */
export const GreyCar: React.FC<{x: number; y: number; s?: number; face?: 1 | -1; frame: number; door?: number; driver?: boolean}> = ({x, y, s = 1, face = 1, frame, door = 0, driver = true}) => {
	const sd = 5200 + (frame >> 3);
	return (
		<g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
			<path d={wobPoly([[-300, -30], [-300, -120], [-200, -130], [-130, -210], [110, -210], [170, -130], [300, -115], [300, -30]], sd, 0.6)} fill="#8a8e96" stroke={INK} strokeWidth={6} />
			<path d={wobPoly([[-118, -136], [-70, -196], [-10, -196], [-10, -136]], sd + 1, 0.4)} fill="#2a3038" stroke={INK} strokeWidth={4} />
			<path d={wobPoly([[10, -136], [10, -196], [100, -196], [148, -136]], sd + 2, 0.4)} fill="#2a3038" stroke={INK} strokeWidth={4} />
			{driver ? <circle cx={70} cy={-166} r={20} fill="#2a2826" /> : null}
			{door > 0 ? <path d={`M-10,-136 L${-20 - 100 * door},-128 L${-20 - 100 * door},-40 L-10,-40 Z`} fill="#8a8e96" stroke={INK} strokeWidth={4} /> : null}
			<line x1={-300} y1={-78} x2={300} y2={-78} stroke="#c8ccd2" strokeWidth={4} />
			{[-190, 190].map((wx) => (
				<g key={wx}>
					<circle cx={wx} cy={-28} r={36} fill="#1f1f22" stroke={INK} strokeWidth={5} />
					<circle cx={wx} cy={-28} r={14} fill="#b0b4ba" />
				</g>
			))}
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- screens today
/** close-up: the laptop's app page: POLYBIUS - free - GET, the spinning icon, screenshots */
export const AppUI: React.FC<{f: number; d: number; t: number}> = ({f, d, t}) => {
	const o = clamp01(f / 5) * clamp01((d - f) / 5);
	return (
		<AbsoluteFill style={{background: '#0c0d10', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<rect width={1920} height={1080} fill="#16181d" />
				<rect x={200} y={90} width={1520} height={880} rx={26} fill="#0b0c0f" stroke={INK} strokeWidth={10} />
				<rect x={230} y={120} width={1460} height={820} fill="#f4f5f7" />
				<g transform="translate(300 190)">
					<rect width={240} height={240} rx={50} fill="#000" />
					<svg width={240} height={240} viewBox="0 0 240 240">
						<Game w={240} h={240} t={t} id="appicon" />
					</svg>
				</g>
				<text x={600} y={270} fontFamily={FONT.ui} fontWeight={800} fontSize={84} fill="#111">
					POLYBIUS
				</text>
				<text x={604} y={330} fontFamily={FONT.ui} fontSize={36} fill="#6a6e76">
					Arcade  •  Free  •  Ages 9+
				</text>
				<rect x={604} y={360} width={200} height={66} rx={33} fill="#2f6fe0" />
				<text x={704} y={404} fontFamily={FONT.ui} fontWeight={700} fontSize={34} fill="#fff" textAnchor="middle">
					GET
				</text>
				<text x={1620} y={300} fontFamily={FONT.ui} fontWeight={700} fontSize={44} fill="#111" textAnchor="end">
					4.9 ★
				</text>
				<text x={1620} y={346} fontFamily={FONT.ui} fontSize={30} fill="#6a6e76" textAnchor="end">
					1M+ downloads
				</text>
				{[0, 1, 2].map((i) => (
					<g key={i} transform={`translate(${300 + i * 460} 500)`}>
						<rect width={420} height={400} rx={20} fill="#000" />
						<svg width={420} height={400} viewBox="0 0 420 400">
							<Game w={420} h={400} t={t + i * 1.3} id={`shot${i}`} />
						</svg>
					</g>
				))}
			</svg>
		</AbsoluteFill>
	);
};

/** a phone held up in bed in the dark, the game on it; the light on the face is drawn by the scene */
export const PhoneGame: React.FC<{x: number; y: number; s?: number; t: number; flash?: number}> = ({x, y, s = 1, t, flash = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<ellipse cx={0} cy={0} rx={260} ry={200} fill="#d8e0ff" opacity={0.12} />
		<rect x={-46} y={-84} width={92} height={168} rx={14} fill="#111" stroke={INK} strokeWidth={4} />
		<g transform="translate(-40 -76)">
			<Game w={80} h={152} t={t} flash={flash} msg="KEEP" id={`ph${Math.round(x)}`} />
		</g>
	</g>
);

/** title card: POLYBIUS in white block letters, a small white star turning above it */
export const TitleCard: React.FC<{f: number; d: number; frame: number}> = ({f, d, frame}) => {
	const o = clamp01((f - 3) / 10) * clamp01((d - f) / 10);
	return (
		<AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>
				<g transform={`translate(960 380) rotate(${frame * 1.2})`}>
					<polygon points={Array.from({length: 10}).map((_, i) => {
						const r = (i % 2 ? 0.45 : 1) * 90;
						const a = (i * Math.PI) / 5;
						return `${Math.cos(a) * r},${Math.sin(a) * r}`;
					}).join(' ')} fill="#fff" />
				</g>
			</svg>
			<div style={{opacity: o, textAlign: 'center', color: '#f2f2f2', marginTop: 260, fontFamily: FONT.mono, fontWeight: 700, fontSize: 170, letterSpacing: 30}}>POLYBIUS</div>
		</AbsoluteFill>
	);
};

/** words on our own screen (white on black), for the last flash */
export const OurFlash: React.FC<{k: number; msg: string}> = ({k, msg}) =>
	k > 0 ? (
		<AbsoluteFill style={{background: '#000', opacity: k, alignItems: 'center', justifyContent: 'center'}}>
			<div style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 180, color: '#fff', letterSpacing: 12}}>{msg}</div>
		</AbsoluteFill>
	) : null;

/** a piece of a plate drawn again over everything (the counter in front of Carol, the car seat in front of Leon) */
export const PlateCut: React.FC<{plate: string; r: R4; opacity?: number}> = ({plate, r, opacity = 1}) => {
	const id = `pc_${plate}_${r[0]}_${r[1]}_${r[2]}`;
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
