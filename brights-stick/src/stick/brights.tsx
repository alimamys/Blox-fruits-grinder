// Pieces of "The Brights": the diner's sign, the rig (side-on) and its brights, Carol's little blue hatchback, the rain,
// the white flashes, the rear-view mirror (a mirrored copy of the car interior plate), the fog on the back window and
// the writing in it, the photo on the fridge, the phones, the deputy's lights, the tarp, the title card.
import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {Carol, Ray} from '../components/characters/Cast';
import {FONT} from '../utils/fonts';
import {wobLine, wobPoly} from '../utils/rough';
import {clamp01, INK, lerp, ramp} from './kit';

type R4 = readonly [number, number, number, number];

// ---------------------------------------------------------------------------------------------------- flashes
/** the brights: a pattern of flashes (1 = full white in the mirror) from t0 on; fast blinks with dark gaps */
export const flashAt = (t: number, t0: number, period = 0.9, on = 0.32): number => {
	if (t < t0) return 0;
	const p = ((t - t0) % period) / period;
	const w = on;
	if (p > w) return 0;
	const k = p / w;
	return Math.min(1, k * 6) * (1 - Math.max(0, (k - 0.6) / 0.4));
};

/** white light over the whole frame (a flash of the brights) */
export const WhiteFlash: React.FC<{k: number; color?: string}> = ({k, color = '#fffbea'}) => (k > 0 ? <AbsoluteFill style={{background: color, opacity: Math.min(0.9, k * 0.85), mixBlendMode: 'screen'}} /> : null);

/** rain falling over a region (screen space of the plate), streaks moving down-left */
export const Rain: React.FC<{t: number; r?: R4; n?: number; k?: number; color?: string}> = ({t, r = [0, 0, 1920, 1080], n = 90, k = 1, color = '#b8c8e8'}) => {
	const [x0, y0, x1, y1] = r;
	const w = x1 - x0;
	const h = y1 - y0;
	const id = `rain_${x0}_${y0}`;
	return (
		<g opacity={k * 0.5}>
			<clipPath id={id}>
				<rect x={x0} y={y0} width={w} height={h} />
			</clipPath>
			<g clipPath={`url(#${id})`}>
				{Array.from({length: n}).map((_, i) => {
					const sp = 900 + ((i * 97) % 500);
					const x = x0 + ((i * 211 + t * 120) % (w + 80));
					const y = y0 + ((i * 137 + t * sp) % (h + 120)) - 60;
					return <line key={i} x1={x} y1={y} x2={x - 9} y2={y + 34} stroke={color} strokeWidth={2.2} strokeLinecap="round" />;
				})}
			</g>
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- vehicles
/** the rig side-on: a red cab with a long silver trailer behind it; `face` 1 = going right. Headlights; `brights` 0..1
 *  throws a long white beam ahead. x is the front bumper; wheels on y. */
export const Truck: React.FC<{x: number; y: number; s?: number; face?: 1 | -1; lights?: number; brights?: number; frame: number; driver?: boolean; trailer?: boolean}> = ({
	x,
	y,
	s = 1,
	face = 1,
	lights = 1,
	brights = 0,
	frame,
	driver = true,
	trailer = true,
}) => {
	const sd = 1100 + (frame >> 3);
	const bob = Math.sin(frame * 0.7) * 1.2;
	return (
		<g transform={`translate(${x} ${y + bob}) scale(${s * face} ${s})`}>
			{lights > 0 ? <path d="M0,-150 L520,-190 L520,-40 Z" fill="#fff4cc" opacity={0.16 * lights} /> : null}
			{brights > 0 ? <path d="M0,-170 L1500,-330 L1500,60 Z" fill="#fffbe6" opacity={0.55 * brights} /> : null}
			{trailer ? (
				<g>
					<path d={wobPoly([[-1580, -470], [-330, -470], [-330, -90], [-1580, -90]], sd, 0.8)} fill="#c9ced6" stroke={INK} strokeWidth={7} />
					{[-1500, -1380, -480].map((wx) => (
						<g key={wx}>
							<circle cx={wx} cy={-48} r={46} fill="#1f1f22" stroke={INK} strokeWidth={6} />
							<circle cx={wx} cy={-48} r={16} fill="#8a9098" />
						</g>
					))}
				</g>
			) : null}
			{/* the cab */}
			<path d={wobPoly([[-320, -90], [-320, -420], [-150, -420], [-110, -300], [-10, -270], [0, -200], [0, -90]], sd + 1, 0.8)} fill="#a8322c" stroke={INK} strokeWidth={7} />
			<path d={wobPoly([[-140, -395], [-105, -300], [-200, -300], [-200, -395]], sd + 2, 0.5)} fill="#1c2430" stroke={INK} strokeWidth={5} />
			{driver ? <circle cx={-160} cy={-340} r={26} fill="#3a2e24" /> : null}
			<rect x={-330} y={-460} width={14} height={240} fill="#9aa0a8" stroke={INK} strokeWidth={4} />
			<rect x={-14} y={-190} width={22} height={30} rx={6} fill={brights > 0 ? '#ffffff' : '#fff4c0'} stroke={INK} strokeWidth={4} />
			{brights > 0 ? <circle cx={0} cy={-175} r={90 * brights} fill="#fffbe6" opacity={0.6} /> : null}
			{[-250, -70].map((wx) => (
				<g key={wx}>
					<circle cx={wx} cy={-48} r={48} fill="#1f1f22" stroke={INK} strokeWidth={6} />
					<circle cx={wx} cy={-48} r={17} fill="#8a9098" />
				</g>
			))}
		</g>
	);
};

/** Carol's little hatchback side-on (blue; later dusty); `face` 1 = going right; wheels on y */
export const Hatch: React.FC<{x: number; y: number; s?: number; face?: 1 | -1; lights?: number; frame: number; color?: string; door?: number; driver?: string | null; tilt?: number}> = ({
	x,
	y,
	s = 1,
	face = 1,
	lights = 1,
	frame,
	color = '#4f78b0',
	door = 0,
	driver = null,
	tilt = 0,
}) => {
	const sd = 1200 + (frame >> 3);
	const bob = Math.sin(frame * 0.9) * 0.8;
	return (
		<g transform={`translate(${x} ${y + bob}) scale(${s * face} ${s}) rotate(${tilt})`}>
			{lights > 0 ? <path d="M175,-70 L640,-120 L640,30 Z" fill="#fff6cc" opacity={0.2 * lights} /> : null}
			<path d={wobPoly([[-180, -30], [-180, -150], [-130, -215], [70, -215], [130, -140], [180, -120], [180, -30]], sd, 0.6)} fill={color} stroke={INK} strokeWidth={6} />
			<path d={wobPoly([[-150, -148], [-118, -198], [-30, -198], [-30, -148]], sd + 1, 0.4)} fill="#1e2834" stroke={INK} strokeWidth={4} />
			<path d={wobPoly([[-10, -148], [-10, -198], [60, -198], [108, -148]], sd + 2, 0.4)} fill="#1e2834" stroke={INK} strokeWidth={4} />
			{driver ? <circle cx={40} cy={-172} r={20} fill={driver} /> : null}
			{door > 0 ? <path d={`M-10,-148 L${-20 - 70 * door},-140 L${-20 - 70 * door},-44 L-10,-44 Z`} fill={color} stroke={INK} strokeWidth={4} opacity={0.95} /> : null}
			<rect x={170} y={-96} width={14} height={20} rx={4} fill="#fff4c0" stroke={INK} strokeWidth={3} />
			<rect x={-184} y={-100} width={10} height={18} rx={3} fill="#c0392b" stroke={INK} strokeWidth={3} />
			{[-110, 110].map((wx) => (
				<g key={wx}>
					<circle cx={wx} cy={-28} r={32} fill="#1f1f22" stroke={INK} strokeWidth={5} />
					<circle cx={wx} cy={-28} r={12} fill="#9aa0a8" />
				</g>
			))}
		</g>
	);
};

/** the old car under its tarp (side-on, in the barn); `off` 0..1 pulls the tarp away to the left */
export const Tarp: React.FC<{x: number; y: number; s?: number; off: number; frame: number}> = ({x, y, s = 1, off, frame}) => {
	if (off >= 1) return null;
	const dx = -off * 700;
	const sag = off * 60;
	const sd = 1300 + (frame >> 4);
	return (
		<g transform={`translate(${x + dx * s} ${y}) scale(${s})`} opacity={1 - Math.max(0, off - 0.7) / 0.3}>
			<path d={wobPoly([[-215, 0], [-205, -150 + sag], [-150, -235 + sag], [80, -240 + sag], [150, -160 + sag], [215, -130 + sag], [225, 0]], sd, 3)} fill="#5f6b52" stroke={INK} strokeWidth={6} />
			{[-120, -20, 80].map((fx, i) => (
				<path key={i} d={wobLine(fx, -200 + sag, fx + 30, -10, sd + i, 3)} stroke="#4a5440" strokeWidth={5} fill="none" />
			))}
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the diner
/** the diner's sign: DOT'S EAT in red neon (lit), or dead and broken (closed) */
export const DinerSign: React.FC<{r: R4; frame: number; dead?: boolean}> = ({r, frame, dead = false}) => {
	const [x0, y0, x1, y1] = r;
	const w = x1 - x0;
	const h = y1 - y0;
	const buzz = dead ? 0 : frame % 53 < 2 ? 0.55 : 1;
	return (
		<g>
			<rect x={x0 + 8} y={y0 + 8} width={w - 16} height={h - 16} fill={dead ? '#5a5a5a' : '#f6f0e2'} opacity={dead ? 0.6 : 1} />
			<text x={x0 + w * 0.5} y={y0 + h * 0.62} fontFamily={FONT.marker} fontSize={h * 0.55} textAnchor="middle" fill={dead ? '#3a3434' : '#d8322c'} opacity={buzz} style={dead ? undefined : {filter: 'drop-shadow(0 0 10px #ff5a4a)'}}>
				{dead ? 'D  T\u2019S' : 'DOT\u2019S'}
			</text>
			<text x={x0 + w * 0.5} y={y0 + h * 0.9} fontFamily={FONT.ui} fontWeight={800} fontSize={h * 0.17} textAnchor="middle" fill={dead ? '#3a3434' : '#2a5a8a'} letterSpacing={h * 0.06}>
				{dead ? '' : 'EAT  •  OPEN 24 HRS'}
			</text>
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- fog + writing
export const WRITING = ["IT'S HIM", 'THE TRUCK', 'LEON'];

/** fog on the back window (a region of a plate), and the writing in it; `mirror` false = seen directly from inside
 *  (so the letters are backwards), true = in the mirror (reads the right way round) */
export const Fog: React.FC<{r: R4; fog: number; ink: number; mirror?: boolean; frame: number}> = ({r, fog, ink, mirror = false, frame}) => {
	const [x0, y0, x1, y1] = r;
	const w = x1 - x0;
	const h = y1 - y0;
	const cx = x0 + w / 2;
	const id = `fog_${x0}_${y0}`;
	const fs = Math.min(h * 0.26, w * 0.1);
	return (
		<g>
			<defs>
				<clipPath id={id}>
					<rect x={x0} y={y0} width={w} height={h} rx={18} />
				</clipPath>
				<filter id={`${id}_b`}>
					<feGaussianBlur stdDeviation={1.6} />
				</filter>
			</defs>
			<g clipPath={`url(#${id})`}>
				<rect x={x0} y={y0} width={w} height={h} fill="#e9eef2" opacity={0.78 * fog} />
				{Array.from({length: 14}).map((_, i) => (
					<circle key={i} cx={x0 + ((i * 173) % w)} cy={y0 + ((i * 97) % h)} r={20 + (i % 4) * 9} fill="#ffffff" opacity={0.16 * fog} />
				))}
				{ink > 0 ? (
					<g transform={mirror ? undefined : `translate(${2 * cx} 0) scale(-1 1)`} opacity={ink * fog} filter={`url(#${id}_b)`}>
						{WRITING.map((l, i) => (
							<text key={i} x={cx + (i - 1) * fs * 0.15} y={y0 + h * 0.3 + i * fs * 1.05} fontFamily={FONT.hand} fontSize={fs} textAnchor="middle" fill="#2a2420" opacity={0.85} transform={`rotate(${(i - 1) * -3 + Math.sin(frame / 90) * 0.2} ${cx} ${y0 + h * 0.3 + i * fs})`}>
								{l}
							</text>
						))}
					</g>
				) : null}
			</g>
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the mirror
/** close-up: the rear-view mirror against the windshield; inside it the car interior plate, flipped (a reflection),
 *  with whatever is drawn in `inside` (in that plate's coordinates), and a white flash; her eyes at the bottom edge */
export const MirrorUI: React.FC<{f: number; d: number; frame: number; plate: string; focus?: [number, number]; zoom?: number; flash?: number; inside?: React.ReactNode; after?: React.ReactNode; eyes?: 'carol' | 'amy' | null; rain?: boolean; t?: number}> = ({
	f,
	d,
	frame,
	plate,
	focus = [960, 420],
	zoom = 1.25,
	flash = 0,
	inside = null,
	after = null,
	eyes = 'carol',
	rain = true,
	t = 0,
}) => {
	const o = clamp01(f / 4) * clamp01((d - f) / 4);
	const MW = 1300;
	const MH = 420;
	const shake = Math.sin(frame * 1.3) * 2;
	return (
		<AbsoluteFill style={{background: '#06070a', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				{/* the windshield behind the mirror: night, rain */}
				<rect width={1920} height={1080} fill={plate === 'car_back_day' ? '#5a5048' : '#0a0e18'} />
				{rain ? <Rain t={t} n={70} /> : null}
				<rect x={940} y={0} width={40} height={300} fill="#1a1c20" stroke={INK} strokeWidth={6} />
				<g transform={`translate(${960 - MW / 2} ${330 + shake})`}>
					<rect x={-26} y={-26} width={MW + 52} height={MH + 52} rx={70} fill="#1c1e22" stroke={INK} strokeWidth={10} />
					<clipPath id="mirclip">
						<rect x={0} y={0} width={MW} height={MH} rx={50} />
					</clipPath>
					<g clipPath="url(#mirclip)">
						{/* reflection: the plate flipped left-right, scaled about the focus */}
						<g transform={`translate(${MW / 2} ${MH / 2}) scale(${-zoom} ${zoom}) translate(${-focus[0]} ${-focus[1]})`}>
							<image href={staticFile(`plates/${plate}.jpg`)} x={0} y={0} width={1920} height={1080} preserveAspectRatio="none" />
							{inside}
						</g>
						{flash > 0 ? <rect x={0} y={0} width={MW} height={MH} fill="#fffdf0" opacity={Math.min(1, flash)} /> : null}
						{after ? <g transform={`translate(${MW / 2} ${MH / 2}) scale(${-zoom} ${zoom}) translate(${-focus[0]} ${-focus[1]})`}>{after}</g> : null}
						{/* her eyes at the bottom of the mirror */}
						{eyes ? (
							<g transform={`translate(${MW * 0.28} ${MH + 10})`}>
								<ellipse cx={0} cy={0} rx={260} ry={120} fill={eyes === 'amy' ? '#f1d3b6' : '#f2d4b8'} stroke={INK} strokeWidth={8} />
								<path d="M-260,-40 Q-120,-130 0,-118 Q130,-130 260,-40" fill={eyes === 'amy' ? '#6b4a32' : '#c9a24a'} stroke={INK} strokeWidth={6} />
								{[-80, 80].map((ex) => (
									<g key={ex}>
										<ellipse cx={ex} cy={-46} rx={32} ry={flash > 0.3 ? 8 : 26} fill="#fff" stroke={INK} strokeWidth={6} />
										{flash > 0.3 ? null : <circle cx={ex + 4} cy={-46} r={11} fill={INK} />}
									</g>
								))}
							</g>
						) : null}
						<rect x={0} y={0} width={MW} height={MH * 0.45} fill="#ffffff" opacity={0.05} />
					</g>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------------------------------- the photo
/** the photo: young Carol and Ray, smiling, in front of his red rig, 1994 (drawn in its own 600x440 box) */
export const PhotoArt: React.FC<{frame: number; year?: string}> = ({frame, year = '1994'}) => (
	<g>
		<rect x={0} y={0} width={600} height={440} fill="#f3eee2" stroke={INK} strokeWidth={8} />
		<rect x={24} y={24} width={552} height={340} fill="#b9d3e6" />
		<rect x={24} y={280} width={552} height={84} fill="#9a9a8e" />
		<clipPath id="photoclip">
			<rect x={24} y={24} width={552} height={340} />
		</clipPath>
		<g clipPath="url(#photoclip)">
		<g transform="translate(24 24) scale(0.36)">
			<Truck x={1080} y={760} s={0.9} face={-1} frame={0} lights={0} trailer={false} driver={false} />
			<Ray x={720} y={900} s={1.6} frame={frame} turn={0.2} look={[0.2, 0]} eyes="dot" brows="raised" mouth="grin" arms="hug" idle={false} />
			<Carol x={480} y={900} s={1.42} frame={frame} turn={0.3} look={[0.3, 0]} eyes="dot" brows="raised" mouth="smile" arms="down" idle={false} />
		</g>
		</g>
		<text x={560} y={420} fontFamily={FONT.hand} fontSize={36} fill="#5a5048" textAnchor="end">
			{year}
		</text>
	</g>
);

/** close-up of the photo on the fridge door */
export const PhotoUI: React.FC<{f: number; d: number; frame: number; year?: string}> = ({f, d, frame, year}) => {
	const o = clamp01(f / 6) * clamp01((d - f) / 6);
	const z = lerp(1.0, 1.08, clamp01(f / Math.max(1, d)));
	return (
		<AbsoluteFill style={{background: '#efeae0', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<rect width={1920} height={1080} fill="#e9e6de" />
				<g transform={`translate(960 540) scale(${1.65 * z}) rotate(-2) translate(-300 -220)`}>
					<rect x={8} y={12} width={600} height={440} fill="#000" opacity={0.18} />
					<PhotoArt frame={frame} year={year} />
				</g>
				<circle cx={960} cy={196} r={22} fill="#d8322c" stroke={INK} strokeWidth={6} />
			</svg>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------------------------------- phones
/** close-up: a modern phone in a dashboard holder at night, ringing: DAD */
export const CallUI: React.FC<{f: number; d: number; frame: number; flash?: number; answered?: boolean}> = ({f, d, frame, flash = 0, answered = false}) => {
	const o = clamp01(f / 4) * clamp01((d - f) / 4);
	const buzz = answered ? 0 : Math.sin(frame * 2.2) * 3;
	return (
		<AbsoluteFill style={{background: '#05060a', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<rect width={1920} height={1080} fill="#07080c" />
				<rect x={0} y={760} width={1920} height={320} fill="#15171c" stroke={INK} strokeWidth={8} />
				<ellipse cx={960} cy={470} rx={420} ry={420} fill="#7fe0a0" opacity={0.07} />
				<g transform={`translate(${960 + buzz} 470)`}>
					<rect x={-40} y={330} width={80} height={120} fill="#222" stroke={INK} strokeWidth={6} />
					<rect x={-230} y={-410} width={460} height={800} rx={60} fill="#15161a" stroke={INK} strokeWidth={10} />
					<rect x={-205} y={-380} width={410} height={740} rx={40} fill="#1b2a24" />
					<circle cx={0} cy={-170} r={90} fill="#3a4a44" stroke="#c8d8d0" strokeWidth={4} />
					<text x={0} y={-140} fontFamily={FONT.ui} fontWeight={700} fontSize={80} fill="#c8d8d0" textAnchor="middle">
						D
					</text>
					<text x={0} y={-20} fontFamily={FONT.ui} fontWeight={700} fontSize={84} fill="#fff" textAnchor="middle">
						DAD
					</text>
					<text x={0} y={36} fontFamily={FONT.ui} fontSize={32} fill="#a8b8b0" textAnchor="middle">
						{answered ? 'connected  0:04' : 'mobile'}
					</text>
					{answered ? (
						<circle cx={0} cy={250} r={56} fill="#d8443a" />
					) : (
						<g>
							<circle cx={-110} cy={250} r={56} fill="#d8443a" />
							<circle cx={110} cy={250} r={56} fill="#3aa860" />
						</g>
					)}
				</g>
				{flash > 0 ? <rect width={1920} height={1080} fill="#fffbea" opacity={Math.min(0.85, flash)} /> : null}
			</svg>
		</AbsoluteFill>
	);
};

/** close-up: Amy's phone showing the photo she took of the fogged back window (the letters backwards) */
export const WindowPhotoUI: React.FC<{f: number; d: number; frame: number}> = ({f, d, frame}) => {
	const o = clamp01(f / 6) * clamp01((d - f) / 6);
	return (
		<AbsoluteFill style={{background: '#2a2420', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<rect width={1920} height={1080} fill="#3a3028" />
				<g transform="translate(960 560) rotate(-3)">
					<path d="M-260,320 Q-330,460 -260,700 L140,700 Q210,480 260,360 Z" fill="#f1d3b6" stroke={INK} strokeWidth={8} />
					<rect x={-250} y={-450} width={500} height={900} rx={56} fill="#15161a" stroke={INK} strokeWidth={10} />
					<rect x={-225} y={-420} width={450} height={840} rx={36} fill="#000" />
					<svg x={-225} y={-260} width={450} height={520} viewBox="435 204 1035 231" preserveAspectRatio="xMidYMid slice">
						<image href={staticFile('plates/car_back_day.jpg')} x={0} y={0} width={1920} height={1080} preserveAspectRatio="none" />
						<Fog r={[435, 204, 1470, 435]} fog={1} ink={1} frame={frame} />
					</svg>
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------------------------------- the rest
/** the deputy's lights turning: red and blue washes */
export const CopLights: React.FC<{t: number; k?: number}> = ({t, k = 1}) => {
	const p = (t * 1.6) % 1;
	return (
		<g style={{mixBlendMode: 'screen'}} opacity={k}>
			<rect width={1920} height={1080} fill="#ff2a2a" opacity={p < 0.5 ? 0.16 : 0.03} />
			<rect width={1920} height={1080} fill="#2a5aff" opacity={p >= 0.5 ? 0.18 : 0.03} />
		</g>
	);
};

/** the white kitchen cap, lying in the wet grass */
export const Cap: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s}) rotate(-12)`}>
		<path d="M-60,0 Q-64,-50 0,-56 Q64,-50 60,0 Z" fill="#f4f2ec" stroke={INK} strokeWidth={5} />
		<rect x={-66} y={-6} width={132} height={16} rx={6} fill="#e8e6e0" stroke={INK} strokeWidth={4} />
		{[-30, 0, 30].map((gx) => (
			<path key={gx} d={`M${gx - 10},12 L${gx},-14 L${gx + 10},12`} stroke="#5f7a40" strokeWidth={6} fill="none" />
		))}
	</g>
);

/** an apron on a hook (Leon's) */
export const Apron: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle cx={0} cy={0} r={8} fill="#888" stroke={INK} strokeWidth={4} />
		<path d="M-6,4 L-40,40 M6,4 L40,40" stroke="#ddd" strokeWidth={5} />
		<path d={wobPoly([[-44, 40], [44, 40], [52, 190], [-52, 190]], 1401, 2)} fill="#f4f2ec" stroke={INK} strokeWidth={5} />
		<rect x={-30} y={110} width={60} height={34} fill="none" stroke="#bbb" strokeWidth={4} />
	</g>
);

/** title card: THE BRIGHTS, two headlights flaring out of the dark */
export const TitleCard: React.FC<{f: number; d: number; frame: number}> = ({f, d, frame}) => {
	const o = clamp01((f - 3) / 10) * clamp01((d - f) / 10);
	const fl = ramp(f, 4, 10) * (1 - ramp(f, 14, 30)) + 0.35;
	return (
		<AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>
				<defs>
					<radialGradient id="hl">
						<stop offset="0" stopColor="#ffffff" stopOpacity={1} />
						<stop offset="0.25" stopColor="#fff6d8" stopOpacity={0.6} />
						<stop offset="1" stopColor="#fff6d8" stopOpacity={0} />
					</radialGradient>
				</defs>
				<circle cx={700} cy={420} r={320 * fl} fill="url(#hl)" />
				<circle cx={1220} cy={420} r={320 * fl} fill="url(#hl)" />
				<rect x={0} y={0} width={1920} height={1080} fill="#fff" opacity={Math.max(0, fl - 0.9) * 2} />
			</svg>
			<div style={{opacity: o, textAlign: 'center', color: '#efe9dc', marginTop: 560}}>
				<div style={{fontFamily: FONT.marker, fontSize: 170, letterSpacing: 8, textShadow: '0 8px 0 #000'}}>THE BRIGHTS</div>
			</div>
		</AbsoluteFill>
	);
};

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
