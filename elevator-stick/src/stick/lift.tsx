// Pieces of "The Elevator Game": the steel doors (sliding over whatever is behind them, with a reflection in them), the
// floor display, the button panel glow, the fridge note, his phone, the missing posters, the CCTV picture, the shadow
// that hides her face, shoes outside the doors, the "7", the grey coat on its hook, the title card.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {COAT, Minjun, MumOld} from '../components/characters/Cast';
import {FONT} from '../utils/fonts';
import {wobCircle, wobLine, wobPoly} from '../utils/rough';
import {clamp01, INK, lerp, ramp} from './kit';

type R4 = readonly [number, number, number, number];
const STEEL_A = '#b9bec5';
const STEEL_B = '#8f959e';

// ---------------------------------------------------------------------------------------------------- doors
/** Two steel panels in a doorway, open 0..1 (each slides out to its side, hidden by the frame). `mirror` is drawn in
 *  the closed doors like a reflection (cropped to the panels, faint, a little soft); `glass` 0..1 how clear it is. */
export const Panels: React.FC<{id: string; r: R4; open: number; split?: number; mirror?: React.ReactNode; glass?: number; dim?: number}> = ({id, r, open, split, mirror, glass = 0.3, dim = 0}) => {
	const [x0, y0, x1, y1] = r;
	const mid = split ?? (x0 + x1) / 2;
	const k = clamp01(open);
	const lw = (mid - x0) * (1 - k);
	const rw = (x1 - mid) * (1 - k);
	return (
		<g>
			<defs>
				<clipPath id={`dc_${id}`}>
					<rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} />
				</clipPath>
				<clipPath id={`dp_${id}`}>
					<rect x={x0} y={y0} width={lw} height={y1 - y0} />
					<rect x={x1 - rw} y={y0} width={rw} height={y1 - y0} />
				</clipPath>
				<linearGradient id={`dg_${id}`} x1="0" y1="0" x2="1" y2="0.2">
					<stop offset="0" stopColor={STEEL_B} />
					<stop offset="0.45" stopColor={STEEL_A} />
					<stop offset="0.55" stopColor="#c9cdd2" />
					<stop offset="1" stopColor={STEEL_B} />
				</linearGradient>
				<filter id={`db_${id}`} x="-5%" y="-5%" width="110%" height="110%">
					<feGaussianBlur stdDeviation={lerp(7, 1.2, glass)} />
				</filter>
			</defs>
			<g clipPath={`url(#dc_${id})`}>
				{lw > 0.5 ? <rect x={x0} y={y0} width={lw} height={y1 - y0} fill={`url(#dg_${id})`} stroke={INK} strokeWidth={6} /> : null}
				{rw > 0.5 ? <rect x={x1 - rw} y={y0} width={rw} height={y1 - y0} fill={`url(#dg_${id})`} stroke={INK} strokeWidth={6} /> : null}
				{mirror && k < 0.98 ? (
					<g clipPath={`url(#dp_${id})`} opacity={lerp(0.22, 0.72, glass)} filter={`url(#db_${id})`}>
						{mirror}
					</g>
				) : null}
				{dim > 0 ? <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#000" opacity={dim * (1 - k)} /> : null}
				{/* brushed-steel streaks */}
				{[0.18, 0.42, 0.66].map((v, i) => (lw > 20 ? <line key={`l${i}`} x1={x0 + 14} x2={x0 + lw - 14} y1={lerp(y0, y1, v)} y2={lerp(y0, y1, v)} stroke="#fff" strokeOpacity={0.08} strokeWidth={10} /> : null))}
				{[0.2, 0.47, 0.7].map((v, i) => (rw > 20 ? <line key={`r${i}`} x1={x1 - rw + 14} x2={x1 - 14} y1={lerp(y0, y1, v)} y2={lerp(y0, y1, v)} stroke="#fff" strokeOpacity={0.08} strokeWidth={10} /> : null))}
			</g>
			<rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke={INK} strokeWidth={8} />
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- display
/** the floor display: amber digits, an arrow (1 up, -1 down, 0 none) */
export const Display: React.FC<{r: R4; n: number | string; dir?: number; glow?: number; skew?: number}> = ({r, n, dir = 0, glow = 1, skew = 0}) => {
	const [x0, y0, x1, y1] = r;
	const h = y1 - y0;
	const w = x1 - x0;
	return (
		<g transform={skew ? `translate(${x0} ${y0}) skewY(${skew}) translate(${-x0} ${-y0})` : undefined}>
			<rect x={x0 + 4} y={y0 + 4} width={w - 8} height={h - 8} fill="#120c08" rx={4} />
			<text x={x0 + w * (dir ? 0.6 : 0.5)} y={y0 + h * 0.76} fontFamily={FONT.mono} fontWeight={700} fontSize={h * 0.72} fill="#ffb13b" textAnchor="middle" opacity={glow} style={{filter: 'drop-shadow(0 0 6px #ff8a1e)'}}>
				{n}
			</text>
			{dir ? (
				<path d={dir > 0 ? `M${x0 + w * 0.2},${y0 + h * 0.7} l${h * 0.2},${-h * 0.4} l${h * 0.2},${h * 0.4} Z` : `M${x0 + w * 0.2},${y0 + h * 0.3} l${h * 0.2},${h * 0.4} l${h * 0.2},${-h * 0.4} Z`} fill="#ffb13b" opacity={glow} />
			) : null}
		</g>
	);
};

/** a floor number that steps through a list between t0 and t1 (one step per equal slice) */
export const floorAt = (t: number, t0: number, t1: number, list: number[]) => list[Math.max(0, Math.min(list.length - 1, Math.floor(((t - t0) / Math.max(0.01, t1 - t0)) * list.length)))];

/** a ring of light round a pressed button */
export const Press: React.FC<{x: number; y: number; r: number; k: number}> = ({x, y, r, k}) =>
	k > 0 ? (
		<g opacity={k}>
			<circle cx={x} cy={y} r={r * 1.6} fill="#ffcf7a" opacity={0.35} />
			<circle cx={x} cy={y} r={r} fill="#fff1c8" stroke="#ffb13b" strokeWidth={4} />
		</g>
	) : null;

// ---------------------------------------------------------------------------------------------------- her face
/** a soft dark shadow over a head (her face is never seen in the lift, until the doors) */
export const Veil: React.FC<{x: number; y: number; r: number; k?: number}> = ({x, y, r, k = 1}) => (
	<g opacity={k}>
		<defs>
			<radialGradient id="veil">
				<stop offset="0" stopColor="#050506" stopOpacity={0.97} />
				<stop offset="0.62" stopColor="#050506" stopOpacity={0.93} />
				<stop offset="1" stopColor="#050506" stopOpacity={0} />
			</radialGradient>
		</defs>
		<ellipse cx={x} cy={y} rx={r * 1.55} ry={r * 1.7} fill="url(#veil)" />
	</g>
);

// ---------------------------------------------------------------------------------------------------- the flat
/** the grey coat on its hook */
export const CoatOnHook: React.FC<{x: number; y: number; s?: number; frame: number}> = ({x, y, s = 1, frame}) => {
	const sd = 700 + Math.floor(frame / 4) % 3;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<path d={wobPoly([[-10, 0], [10, 0], [46, 26], [58, 250], [-58, 250], [-46, 26]], sd, 1.2)} fill={COAT} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
			<path d={wobLine(0, 8, 0, 248, sd + 1, 0.8)} stroke={INK} strokeWidth={3} />
			<path d={wobPoly([[-46, 26], [-64, 200], [-50, 204], [-36, 60]], sd + 2, 1)} fill="#7f828a" stroke={INK} strokeWidth={4} />
			<path d={wobPoly([[46, 26], [64, 200], [50, 204], [36, 60]], sd + 3, 1)} fill="#7f828a" stroke={INK} strokeWidth={4} />
			{[70, 130, 190].map((yy) => (
				<circle key={yy} cx={-6} cy={yy} r={4} fill={INK} />
			))}
		</g>
	);
};

/** a small yellow note on the fridge (in the shot) */
export const FridgeNote: React.FC<{x: number; y: number; s?: number; faded?: number}> = ({x, y, s = 1, faded = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s}) rotate(-4)`}>
		<rect x={-38} y={-34} width={76} height={70} fill={faded ? '#e9d99a' : '#ffe680'} stroke={INK} strokeWidth={3} />
		{[-14, 0, 14].map((yy) => (
			<line key={yy} x1={-26} x2={24} y1={yy} y2={yy} stroke="#3a3a7a" strokeOpacity={1 - faded * 0.7} strokeWidth={3} />
		))}
		<circle cx={0} cy={-34} r={7} fill="#d94b3d" stroke={INK} strokeWidth={2} />
	</g>
);

/** the note close up, full screen: "Rice in the cooker. Home by 2. Love you." - faded 0..1 (curled, yellowed, ink gone pale) */
export const NoteUI: React.FC<{f: number; d: number; faded?: number; light?: 'day' | 'red'}> = ({f, d, faded = 0, light = 'day'}) => {
	const o = clamp01(f / 8) * clamp01((d - f) / 8);
	const zoom = 1 + (f / Math.max(1, d)) * 0.05;
	const ink = faded ? `rgba(40, 40, 110, ${1 - faded * 0.6})` : '#28286e';
	return (
		<AbsoluteFill style={{background: light === 'red' ? '#3a0d0b' : '#d9dcdc', opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{transform: `scale(${zoom})`}}>
				<rect x={0} y={0} width={1920} height={1080} fill={light === 'red' ? '#4a1612' : '#eef0f0'} />
				<line x1={0} y1={980} x2={1920} y2={980} stroke={INK} strokeWidth={6} opacity={0.4} />
				<g transform={`translate(960 520) rotate(${-3 + faded * 4})`}>
					<path d={faded ? 'M-430,-330 L430,-330 L440,300 Q300,350 120,320 L-430,340 Z' : 'M-430,-330 L430,-330 L430,330 L-430,330 Z'} fill={faded ? '#dcc788' : '#ffe680'} stroke={INK} strokeWidth={8} />
					{faded ? <path d="M440,300 Q300,350 120,320 L250,250 Z" fill="#c7b072" stroke={INK} strokeWidth={5} /> : null}
					<circle cx={0} cy={-330} r={34} fill="#d94b3d" stroke={INK} strokeWidth={6} />
					<text x={-360} y={-140} fontFamily={FONT.hand} fontSize={96} fill={ink}>Rice in the cooker.</text>
					<text x={-360} y={-10} fontFamily={FONT.hand} fontSize={96} fill={ink}>Home by 2.</text>
					<text x={-360} y={120} fontFamily={FONT.hand} fontSize={96} fill={ink}>Love you.</text>
					<text x={180} y={250} fontFamily={FONT.hand} fontSize={80} fill={ink}>- Mum</text>
				</g>
				{light === 'red' ? <rect x={0} y={0} width={1920} height={1080} fill="#ff2a10" opacity={0.18} /> : null}
			</svg>
		</AbsoluteFill>
	);
};

/** his phone, full screen: the time, Mum's text; `typed` "yes" in the box; `unsent` the red "not delivered" */
export const PhoneUI: React.FC<{f: number; d: number; time?: string; signal?: boolean; typed?: number; unsent?: number; red?: boolean; read?: boolean; msg?: boolean}> = ({f, d, time = '1:20', signal = true, typed = 0, unsent = 0, red = false, read = false, msg = true}) => {
	const o = clamp01(f / 6) * clamp01((d - f) / 6);
	const k = f / Math.max(1, d);
	const yes = 'yes'.slice(0, Math.round(clamp01(typed) * 3));
	const bg = red ? '#2a0806' : '#0d0f16';
	return (
		<AbsoluteFill style={{background: bg, opacity: o}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<rect x={0} y={0} width={1920} height={1080} fill={bg} />
				<ellipse cx={960} cy={560} rx={520} ry={460} fill={red ? '#ff3a20' : '#7fa6ff'} opacity={0.12} />
				<g transform={`translate(960 ${560 - k * 10}) rotate(-2)`}>
					{/* the hand */}
					<path d="M-250,300 Q-300,420 -210,560 L120,560 Q190,420 250,330 Z" fill="#e2c09f" stroke={INK} strokeWidth={8} />
					<rect x={-260} y={-470} width={520} height={940} rx={60} fill="#16171c" stroke={INK} strokeWidth={10} />
					<rect x={-232} y={-440} width={464} height={880} rx={40} fill={red ? '#3b1410' : '#26314f'} />
					<path d="M-265,180 Q-310,200 -300,250 Q-290,290 -250,280 Z" fill="#e2c09f" stroke={INK} strokeWidth={7} />
					<text x={-200} y={-395} fontFamily={FONT.ui} fontWeight={600} fontSize={30} fill="#fff">{time}</text>
					<text x={200} y={-395} fontFamily={FONT.ui} fontWeight={600} fontSize={26} fill={signal ? '#fff' : '#ff6b5b'} textAnchor="end">{signal ? 'LTE ▮▮▮' : 'No signal'}</text>
					<text x={0} y={-230} fontFamily={FONT.ui} fontWeight={200} fontSize={150} fill="#fff" textAnchor="middle">{time}</text>
					<text x={0} y={-170} fontFamily={FONT.ui} fontSize={30} fill="#dfe6ff" textAnchor="middle" opacity={0.8}>AM</text>
					{msg ? (
						<g>
							<rect x={-205} y={-110} width={410} height={150} rx={28} fill="#ffffff" opacity={0.9} />
							<text x={-180} y={-62} fontFamily={FONT.ui} fontWeight={700} fontSize={30} fill="#222">Mum</text>
							<text x={180} y={-62} fontFamily={FONT.ui} fontSize={24} fill="#666" textAnchor="end">{read ? 'read' : 'now'}</text>
							<text x={-180} y={0} fontFamily={FONT.ui} fontSize={40} fill="#111">Did you eat?</text>
						</g>
					) : null}
					{typed > 0 ? (
						<g>
							<rect x={-205} y={250} width={410} height={84} rx={42} fill="#fff" />
							<text x={-175} y={305} fontFamily={FONT.ui} fontSize={40} fill="#111">{yes}{typed < 1 && Math.floor(f / 6) % 2 ? '|' : ''}</text>
						</g>
					) : null}
					{unsent > 0 ? (
						<g opacity={unsent}>
							<rect x={-60} y={130} width={240} height={78} rx={39} fill="#3478f6" />
							<text x={60} y={182} fontFamily={FONT.ui} fontSize={38} fill="#fff" textAnchor="middle">yes</text>
							<circle cx={210} cy={170} r={24} fill="#e53935" />
							<text x={210} y={182} fontFamily={FONT.ui} fontWeight={800} fontSize={34} fill="#fff" textAnchor="middle">!</text>
							<text x={180} y={240} fontFamily={FONT.ui} fontSize={24} fill="#ff8a80" textAnchor="end">Not delivered</text>
						</g>
					) : null}
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------------------------------- the lobby
/** missing posters on the notice board: `layers` 1..4 (each newer one pinned over the last, the old ones yellowed) */
export const Posters: React.FC<{r: R4; layers?: number; frame: number}> = ({r, layers = 4, frame}) => {
	const [x0, y0, x1, y1] = r;
	const w = (x1 - x0) * 0.36;
	const h = (y1 - y0) * 0.86;
	const spots = [
		[x0 + (x1 - x0) * 0.08, y0 + 16, -5, '#d8c99a'],
		[x0 + (x1 - x0) * 0.56, y0 + 22, 4, '#e3d6aa'],
		[x0 + (x1 - x0) * 0.2, y0 + 30, 2, '#ece4c8'],
		[x0 + (x1 - x0) * 0.4, y0 + 12, -2, '#f7f5ee'],
	] as const;
	return (
		<g>
			{spots.slice(0, layers).map(([px, py, rot, col], i) => (
				<g key={i} transform={`translate(${px} ${py}) rotate(${rot} ${w / 2} 0)`}>
					<rect x={0} y={0} width={w} height={h} fill={col} stroke={INK} strokeWidth={4} />
					<text x={w / 2} y={h * 0.17} fontFamily={FONT.marker} fontSize={h * 0.13} fill="#c62828" textAnchor="middle">MISSING</text>
					<rect x={w * 0.22} y={h * 0.24} width={w * 0.56} height={h * 0.42} fill="#cfd8dc" stroke={INK} strokeWidth={3} />
					<path d={wobCircle(w / 2, h * 0.4, h * 0.1, 900 + i, 1)} fill="#e2c09f" stroke={INK} strokeWidth={3} />
					<path d={`M${w / 2 - h * 0.1},${h * 0.38} C${w / 2 - h * 0.1},${h * 0.27} ${w / 2 + h * 0.1},${h * 0.27} ${w / 2 + h * 0.1},${h * 0.38} Z`} fill="#121010" />
					<circle cx={w / 2 - h * 0.035} cy={h * 0.41} r={2.5} fill={INK} />
					<circle cx={w / 2 + h * 0.035} cy={h * 0.41} r={2.5} fill={INK} />
					<path d={`M${w / 2 - h * 0.1},${h * 0.66} Q${w / 2},${h * 0.52} ${w / 2 + h * 0.1},${h * 0.66}`} fill="#2d3a55" />
					<text x={w / 2} y={h * 0.78} fontFamily={FONT.ui} fontWeight={800} fontSize={h * 0.075} fill="#222" textAnchor="middle">KIM MIN-JUN, 17</text>
					<text x={w / 2} y={h * 0.88} fontFamily={FONT.ui} fontSize={h * 0.055} fill="#333" textAnchor="middle">Building 7 · last seen 1 a.m.</text>
					<circle cx={w / 2} cy={6} r={6} fill="#d94b3d" stroke={INK} strokeWidth={2} />
				</g>
			))}
			{void frame}
		</g>
	);
};

/** the guard's CCTV picture, full screen: the lift from above the door, grey and grainy; only an old woman in it */
export const CctvUI: React.FC<{f: number; d: number; t0Clock: number; floor: number; press?: number; eyes?: 'dot' | 'closed'; lips?: number; tilt?: number}> = ({f, d, t0Clock, floor, press = 0, eyes = 'dot', lips = 0, tilt = 0}) => {
	const o = clamp01(f / 6) * clamp01((d - f) / 6);
	const secs = Math.floor(t0Clock + f / 24);
	const clock = `01:${String(Math.floor(secs / 60) % 60).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
	const grainY = (f * 37) % 1080;
	return (
		<AbsoluteFill style={{background: '#000', opacity: o}}>
			<div style={{position: 'absolute', inset: 0, overflow: 'hidden', filter: 'grayscale(1) contrast(1.15) brightness(0.85)'}}>
				<Img src={staticFile('plates/lift_inside.jpg')} style={{position: 'absolute', width: 1920 * 1.08, height: 1080 * 1.08, left: -80, top: -40}} />
				<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
					<g transform="translate(-80 -40) scale(1.08)">
						<MumOld x={1180} y={925} s={1.6} frame={f} eyes={eyes} brows="sad" mouth="flat" talk={lips} viseme="m" tilt={tilt} turn={0.25} arms={{l: [8, 4], r: [lerp(14, 78, press), lerp(-10, -62, press)]}} />
					</g>
				</svg>
			</div>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{Array.from({length: 54}, (_, i) => (
					<rect key={i} x={0} y={i * 20} width={1920} height={2} fill="#000" opacity={0.25} />
				))}
				<rect x={0} y={grainY} width={1920} height={40} fill="#fff" opacity={0.05} />
				<rect x={0} y={0} width={1920} height={1080} fill="none" stroke="#000" strokeWidth={60} opacity={0.5} />
				<text x={70} y={110} fontFamily={FONT.mono} fontSize={46} fill="#e8e8e8">CAM 02  LIFT B7</text>
				<text x={1850} y={110} fontFamily={FONT.mono} fontSize={46} fill="#e8e8e8" textAnchor="end">{clock}</text>
				<circle cx={90} cy={1000} r={14} fill="#e53935" opacity={Math.floor(f / 12) % 2 ? 1 : 0.2} />
				<text x={120} y={1015} fontFamily={FONT.mono} fontSize={40} fill="#e8e8e8">REC</text>
				<text x={1850} y={1015} fontFamily={FONT.mono} fontSize={40} fill="#e8e8e8" textAnchor="end">FLOOR {floor}</text>
			</svg>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------------------------------- outside
/** a pair of shoes outside a door (corridor, perspective scale s) */
export const Shoes: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#2b2b30'}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M-34,0 q0,-16 16,-16 l18,0 q6,0 6,8 l0,8 Z" fill={color} stroke={INK} strokeWidth={3} />
		<path d="M6,4 q0,-16 16,-16 l18,0 q6,0 6,8 l0,8 Z" fill={color} stroke={INK} strokeWidth={3} />
	</g>
);

/** the big "7" painted on the band of the tower */
export const Seven: React.FC<{r: R4}> = ({r}) => {
	const [x0, y0, x1, y1] = r;
	return (
		<text x={(x0 + x1) / 2} y={y1 - (y1 - y0) * 0.12} fontFamily={FONT.ui} fontWeight={900} fontSize={(y1 - y0) * 0.92} fill="#3b5a8a" textAnchor="middle" stroke={INK} strokeWidth={3}>
			7
		</text>
	);
};

/** breath on the back of his neck: a faint warm puff */
export const Breath: React.FC<{x: number; y: number; t: number; k?: number}> = ({x, y, t, k = 1}) => {
	const ph = (t * 0.55) % 1;
	return <ellipse cx={x + ph * 30} cy={y - ph * 10} rx={20 + ph * 40} ry={10 + ph * 14} fill="#ffffff" opacity={0.18 * k * (1 - ph)} />;
};

/** title card: THE ELEVATOR GAME, a floor display above it counting up to 10 */
export const TitleCard: React.FC<{f: number; d: number}> = ({f, d}) => {
	const o = clamp01((f - 3) / 10) * clamp01((d - f) / 10);
	const n = Math.min(10, 1 + Math.floor(f / 7));
	return (
		<AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>
				<Display r={[860, 250, 1060, 340]} n={n} dir={n < 10 ? 1 : 0} />
			</svg>
			<div style={{opacity: o, textAlign: 'center', color: '#efe9dc', marginTop: 120}}>
				<div style={{fontFamily: FONT.marker, fontSize: 150, letterSpacing: 8, textShadow: '0 8px 0 #000'}}>THE ELEVATOR GAME</div>
			</div>
		</AbsoluteFill>
	);
};

/** what the doors reflect: the lift seen from the front - him, and behind him, her (grey hair, his card in her hand) */
export const Reflection: React.FC<{frame: number; cx: number; floor: number; s: number; lips?: number; card?: number}> = ({frame, cx, floor, s, lips = 0, card = 1}) => (
	<g transform={`translate(${cx} 0) scale(-1 1) translate(${-cx} 0)`}>
		<rect x={cx - 900} y={0} width={1800} height={1080} fill="#9aa1aa" />
		<MumOld x={cx + 120 * s} y={floor - 70 * s} s={1.05 * s} frame={frame} eyes="dot" brows="sad" mouth="flat" talk={lips} viseme="m" tears={0.6} prop={card > 0.5 ? 'card' : 'none'} arms={card > 0.5 ? 'holdOne' : 'down'} />
		<Minjun x={cx - 40 * s} y={floor} s={1.25 * s} frame={frame} eyes="wide" brows="worried" mouth="flat" />
	</g>
);

/** a piece of the plate drawn again over the characters (the guard sits behind his desk) */
export const PlateCut: React.FC<{plate: string; r: R4; filter?: string}> = ({plate, r, filter}) => {
	const id = `pc_${plate}_${r[0]}_${r[1]}`;
	return (
		<g>
			<defs>
				<clipPath id={id}>
					<rect x={r[0]} y={r[1]} width={r[2] - r[0]} height={r[3] - r[1]} />
				</clipPath>
			</defs>
			<g clipPath={`url(#${id})`} filter={filter}>
				<image href={staticFile(`plates/${plate}.jpg`)} x={0} y={0} width={1920} height={1080} preserveAspectRatio="none" />
			</g>
		</g>
	);
};

export {ramp};
