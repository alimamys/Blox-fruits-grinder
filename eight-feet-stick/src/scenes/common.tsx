// Shared set-ups of "The Girl on the Desert Road": the title card, the people inside the car (Faisal at the wheel, Mariam
// on the back seat, the desert sliding past the windows), Mariam's photograph in her mother's frame, the gravestone
// close-up, and the rear-view mirror close-up.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Faisal, JACKET, Mariam, YoungFaisal} from '../components/characters/Cast';
import type {ArmSpec} from '../components/characters/StickPerson';
import {Person} from '../stick/goat';
import {clamp01, GEO, plateFilter, type Light} from '../stick/kit';
import {Crack, FoldedJacket} from '../stick/props';
import {FONT} from '../utils/fonts';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PP = Record<string, any>;

/** the date on her stone (and of the night he hit her) */
export const DATE_AR = '١٤ يناير ١٩٩٩';
export const DATE_EN = '14 JANUARY 1999';

// ---------------------------------------------------------------------------------------------------- title
/** THE GIRL ON THE DESERT ROAD - white on black, a pair of headlights far away on the road */
export const TitleCard: React.FC<{f: number; d: number}> = ({f, d}) => {
	const o = clamp01((f - 3) / 10) * clamp01((d - f) / 10);
	const k = f / Math.max(1, d);
	return (
		<AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: o}}>
				<path d="M0,900 L1920,900" stroke="#1b1d22" strokeWidth={6} />
				{[0, 1].map((i) => (
					<circle key={i} cx={940 + i * 40 + k * 30} cy={890} r={5 + k * 4} fill="#fff4c8" opacity={0.85} />
				))}
				<ellipse cx={960 + k * 30} cy={890} rx={160 + k * 60} ry={18} fill="#fff4c8" opacity={0.08} />
			</svg>
			<div style={{opacity: o, textAlign: 'center', color: '#efe7d6'}}>
				<div style={{fontFamily: FONT.marker, fontSize: 118, letterSpacing: 6, textShadow: '0 8px 0 #000'}}>THE GIRL ON THE DESERT ROAD</div>
				<div style={{fontFamily: '"DejaVu Sans", "FreeSerif", sans-serif', fontSize: 62, marginTop: 8, color: '#cfd6e2', direction: 'rtl'}}>فتاة الطريق الصحراوي</div>
			</div>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------------------------------- in the car
const C = GEO.car;
/** the desert sliding past the car's side windows (clipped to them): a dark dune line and a pole now and then */
export const Passing: React.FC<{t: number; speed?: number}> = ({t, speed = 1}) => {
	const off = (t * 520 * speed) % 1920;
	// the window glass only - the headrests that stand in front of the windows are left out
	const wins: Array<readonly [number, number, number, number]> = [
		[60, 220, 630, 410],
		[330, 410, 630, 500],
		[700, 220, 945, 500],
		[945, 220, 1075, 365],
		[1075, 220, 1350, 500],
	];
	return (
		<g>
			<defs>
				<clipPath id="carwins">
					{wins.map(([x0, y0, x1, y1], i) => (
						<rect key={i} x={x0} y={y0} width={x1 - x0} height={y1 - y0} />
					))}
				</clipPath>
			</defs>
			<g clipPath="url(#carwins)">
				{[-1920, 0, 1920].map((dx) => {
					const x = dx + off;
					return (
						<g key={dx}>
							<path d={`M${x - 1920},470 Q${x - 1500},420 ${x - 1100},460 T${x - 300},450 T${x + 400},465 L${x + 400},520 L${x - 1920},520 Z`} fill="#0a0d18" opacity={0.85} />
							<rect x={x - 700} y={330} width={10} height={160} fill="#0a0d18" opacity={0.8} />
						</g>
					);
				})}
			</g>
		</g>
	);
};

/** a cut-out of a plate drawn OVER the characters (in world coordinates), with the plate's own light: the seat cushions
 *  and the door panels in front of the people sitting in the car */
export const PlateCut: React.FC<{set: string; light: Light; rects: Array<[number, number, number, number]>; id: string}> = ({set, light, rects, id}) => (
	<g>
		<defs>
			<clipPath id={`pc_${id}`}>
				{rects.map(([x0, y0, x1, y1], i) => (
					<rect key={i} x={x0} y={y0} width={x1 - x0} height={y1 - y0} />
				))}
			</clipPath>
		</defs>
		<image href={staticFile(`plates/${set}.jpg`)} x={0} y={0} width={1920} height={1080} clipPath={`url(#pc_${id})`} filter={plateFilter(light)} />
	</g>
);

/** Faisal (or young Faisal) at the wheel, side-on facing the windscreen: on the seat cushion, legs down into the footwell,
 *  hands on the wheel. A `turn` in `p` turns only his face (looking back at Mariam); the body stays facing the road. */
export const Driver: React.FC<{f: number; young?: boolean; p?: PP; jacket?: boolean}> = ({f, young = false, p = {}, jacket = true}) => {
	const Is = young ? YoungFaisal : Faisal;
	const wheel: ArmSpec = {l: [70, 35], r: [78, 22]};
	const {turn, ...rest} = p;
	const headTurn = turn === undefined ? undefined : turn < 0.5 ? -0.7 : turn;
	return (
		<Person is={Is} name={young ? 'young' : 'faisal'} x={C.front[0]} y={C.front[1]} s={2.6} pose="sit" seatH={67} reach={[75, 60]} frame={f} turn={0.75} headTurn={headTurn} look={[1, 0]} arms={wheel} open={!young && jacket ? JACKET : undefined} edge overlapOk {...rest} />
	);
};

/** Mariam on the back seat, side-on facing forward, feet on the floor, hands in her lap (in his jacket once he has given it) */
export const BackSeat: React.FC<{f: number; p?: PP; jacket?: boolean}> = ({f, p = {}, jacket = true}) => {
	const {turn, ...rest} = p;
	return <Person is={Mariam} name="mariam" x={C.back[0]} y={C.back[1]} s={2.15} pose="sit" seatH={72} reach={[72, 63]} frame={f} turn={0.75} headTurn={turn} look={[0.6, -0.1]} arms="lap" open={jacket ? JACKET : undefined} edge overlapOk {...rest} />;
};

/** both of them in the car (either can be left out) and the desert sliding past the windows */
export const InCar: React.FC<{f: number; t: number; light?: Light; driver?: PP | null; back?: PP | null; young?: boolean; speed?: number; jacketOn?: 'driver' | 'mariam' | 'none'}> = ({f, t, driver = {}, back = {}, young = false, speed = 1, jacketOn = 'mariam'}) => (
	<g>
		{speed > 0 ? <Passing t={t} speed={speed} /> : null}
		{back ? <BackSeat f={f} p={back} jacket={jacketOn === 'mariam'} /> : null}
		{driver ? <Driver f={f} young={young} p={driver} jacket={jacketOn === 'driver'} /> : null}
	</g>
);

/** the crack across the windscreen of the old car (flashback), k 0..1 */
export const WindscreenCrack: React.FC<{k: number}> = ({k}) => (k > 0 ? <Crack x={1760} y={330} s={1.1} k={k} /> : null);

// ---------------------------------------------------------------------------------------------------- the photograph
/** Mariam's photograph in her mother's frame: head and shoulders, white dress, faded to sepia */
export const Photo: React.FC<{f: number; k?: number}> = ({f, k = 1}) => {
	const [x0, y0, x1, y1] = GEO.majlis.frame;
	const w = x1 - x0;
	const h = y1 - y0;
	return (
		<g opacity={k}>
			<defs>
				<clipPath id="photoclip">
					<rect x={x0} y={y0} width={w} height={h} />
				</clipPath>
				<filter id="sepia" x="0" y="0" width="1" height="1">
					<feColorMatrix type="matrix" values="0.39 0.77 0.19 0 0  0.35 0.69 0.17 0 0  0.27 0.53 0.13 0 0  0 0 0 1 0" />
				</filter>
			</defs>
			<rect x={x0} y={y0} width={w} height={h} fill="#c9b79a" />
			<g clipPath="url(#photoclip)">
				<g filter="url(#sepia)">
					<rect x={x0} y={y0} width={w} height={h} fill="#b8b2a6" />
					<Person is={Mariam} name="photo" x={(x0 + x1) / 2} y={y0 + 500} s={1.6} frame={f} idle={false} arms="down" mouth="faint" noqa />
				</g>
			</g>
			<rect x={x0} y={y0} width={w} height={h} fill="#e8d9b8" opacity={0.18} />
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the stone
/** her gravestone, close: a plain stone in the sand, "مريم" and the date cut into it; his jacket folded on the grave;
 *  `zoom` 0..1 pushes in on the date; an English strip translates it */
export const GraveClose: React.FC<{f: number; d: number; zoom?: number; jacket?: boolean}> = ({f, d, zoom = 0, jacket = true}) => {
	const z = 1 + 0.9 * zoom;
	const tr = clamp01((f - 20) / 10) * clamp01((d - f) / 8);
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #d9c9a4 0%, #d2bf96 60%, #c8b38a 100%)', overflow: 'hidden'}}>
			<div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 58%'}}>
				<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
					{Array.from({length: 40}, (_, i) => (
						<path key={i} d={`M${(i * 233) % 1920},${(i * 131) % 1080} q40,-8 80,0`} stroke="#bba67c" strokeWidth={3} fill="none" opacity={0.55} />
					))}
					<ellipse cx={960} cy={1000} rx={700} ry={60} fill="#b9a47a" opacity={0.6} />
					<path d="M720,980 L720,300 Q720,250 770,250 L1150,250 Q1200,250 1200,300 L1200,980 Z" fill="#cbc3b4" stroke="#141414" strokeWidth={8} />
					<path d="M740,960 L740,310 Q740,272 776,272 L1144,272 Q1180,272 1180,310 L1180,960" fill="none" stroke="#b5ac9c" strokeWidth={6} />
					<text x={960} y={520} textAnchor="middle" style={{fontFamily: FONT.arBody, fontSize: 150, fill: '#6b6356'}} direction="rtl">
						مريم
					</text>
					<text x={960} y={700} textAnchor="middle" style={{fontFamily: FONT.arBody, fontSize: 74, fill: '#6b6356'}} direction="rtl">
						{DATE_AR}
					</text>
					{jacket ? <FoldedJacket x={960} y={1040} s={2.2} /> : null}
				</svg>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center', opacity: tr}}>
				<div style={{background: 'rgba(10,9,8,0.78)', padding: '10px 24px', borderRadius: 6, borderLeft: '6px solid #d9b24a'}}>
					<div style={{fontFamily: FONT.ui, fontSize: 36, color: '#f4efe4', fontWeight: 700, letterSpacing: 4}}>MARIAM · {DATE_EN}</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------------------------------- the mirror
/** the rear-view mirror, close: 'empty' - the back seat with his jacket folded on it and nobody there; 'road' - the
 *  dark road behind the speeding car, and something white lying on it, getting smaller */
export const MirrorClose: React.FC<{f: number; d: number; kind: 'empty' | 'road'}> = ({f, d, kind}) => {
	const k = f / Math.max(1, d);
	return (
		<AbsoluteFill style={{background: '#06070c', overflow: 'hidden'}}>
			<Img src={staticFile('plates/car_inside_night.jpg')} style={{position: 'absolute', left: -1700, top: -300, width: 3840, height: 2160, filter: 'blur(8px) brightness(0.45)'}} />
			<svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<defs>
					<clipPath id="mirrorclip">
						<rect x={410} y={300} width={1100} height={420} rx={70} />
					</clipPath>
				</defs>
				<rect x={940} y={0} width={40} height={310} fill="#26282e" stroke="#141414" strokeWidth={6} />
				<rect x={390} y={280} width={1140} height={460} rx={86} fill="#1c1d22" stroke="#141414" strokeWidth={10} />
				<g clipPath="url(#mirrorclip)">
					{kind === 'empty' ? (
						<g>
							{/* the back seat, mirrored: plate region around (380, 665) scaled 0.9 into the middle of the mirror */}
							<g transform="translate(960 510) scale(-0.9 0.9) translate(-380 -665)">
								<image href={staticFile('plates/car_inside_night.jpg')} x={0} y={0} width={1920} height={1080} />
							</g>
							<FoldedJacket x={924} y={640} s={1.15} />
							<rect x={410} y={300} width={1100} height={420} fill="#9fb2d0" opacity={0.08} />
						</g>
					) : (
						<g>
							<rect x={410} y={300} width={1100} height={420} fill="#05060a" />
							<path d={`M960,${520 - 20 * k} L560,720 L1360,720 Z`} fill="#15161b" />
							<ellipse cx={960} cy={700} rx={480} ry={60} fill="#ff2a1a" opacity={0.18} />
							<ellipse cx={960 - 6 * k} cy={540 + 40 * (1 - k)} rx={36 * (1 - 0.6 * k)} ry={10 * (1 - 0.6 * k)} fill="#efeae0" opacity={0.85 - 0.3 * k} />
						</g>
					)}
					<path d="M420,310 L640,310 L520,720 L420,720 Z" fill="#ffffff" opacity={0.05} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------------------------------- the car, outside
/** what shows in the car's side windows from outside (car-local coordinates of props.Car): Faisal's head at the wheel,
 *  Mariam's pale face on the back seat, and her hand pressed flat on the glass */
export const CarHeads: React.FC<{f: number; driver?: PP | null; back?: PP | null; young?: boolean; hand?: number}> = ({f, driver = {}, back = null, young = false, hand = 0}) => {
	const D = young ? YoungFaisal : Faisal;
	return (
		<g>
			<rect x={-250} y={-280} width={430} height={140} fill="#0b0d14" />
			{/* head and shoulders through the side windows, at the same scale as the people standing outside (the window
			    clips the rest): Faisal at the wheel, Mariam a little smaller in the back */}
			{driver ? <D x={70} y={62} s={1.05} frame={f} turn={0.6} look={[1, 0]} arms="down" {...driver} /> : null}
			{back ? <Mariam x={-135} y={36} s={0.92} frame={f} turn={0.2} look={[0.3, 0]} arms="down" {...back} /> : null}
			{hand > 0 ? (
				<g opacity={hand} transform="translate(-175 -200) scale(1.3)">
					<path d="M-14,14 L-14,-4 L-16,-22 M-6,10 L-6,-14 L-6,-30 M2,10 L2,-14 L3,-32 M10,10 L10,-10 L12,-26 M14,16 L20,4 L26,-6" stroke="#141414" strokeWidth={9} strokeLinecap="round" fill="none" />
					<path d="M-14,14 L-14,-4 L-16,-22 M-6,10 L-6,-14 L-6,-30 M2,10 L2,-14 L3,-32 M10,10 L10,-10 L12,-26 M14,16 L20,4 L26,-6" stroke="#e3cdb8" strokeWidth={5} strokeLinecap="round" fill="none" />
					<ellipse cx={-1} cy={18} rx={17} ry={14} fill="#e3cdb8" stroke="#141414" strokeWidth={3} />
				</g>
			) : null}
		</g>
	);
};

/** headlight light on the ground ahead of a car facing right at (x, y): a long pale wedge and a pool */
export const HeadlightPool: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 1}) => (
	<g opacity={k} transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M290,-100 L1250,-40 L1250,40 L290,-60 Z" fill="#fff4c8" opacity={0.12} />
		<ellipse cx={760} cy={10} rx={520} ry={40} fill="#fff4c8" opacity={0.14} />
	</g>
);
