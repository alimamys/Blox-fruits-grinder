// "Eight Feet Tall" pieces in the stick look: a figure stretched taller than a person can be (the legs grow, the head
// and shoulders keep their size), her wide white hat, a person as a flat shadow, the little stone statue in its red bib
// (and cracked in half), the bowls of salt (white -> black), the paper charm, the wooden Buddha, the split-tailed carp,
// the low table, rice bowls, the blanket over a head, the dog's eyes under the porch, a wall clock.
import React, {useId} from 'react';
import {HerBody} from '../components/characters/Cast';
import {boilOf, wob, wobCircle, wobEllipse, wobLine, wobPoly, type Pt} from '../utils/rough';
import {INK, lerp, qaAdd, Tint, useStageCtx} from './kit';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyP = Record<string, any>;

const uid = () => useId().replace(/[^a-zA-Z0-9]/g, '');

const mixHex = (a: string, b: string, k: number) => {
	const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
	const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
	return `#${pa.map((v, i) => Math.round(lerp(v, pb[i], k)).toString(16).padStart(2, '0')).join('')}`;
};

// ---------------------------------------------------------------------------------------------------- stretch
/**
 * Draws `children` (a figure standing with its feet at (x, y)) `e` px taller: everything above the split line (split
 * units above the feet, scaled by s) moves up by e, everything below it is stretched to fill. The head, the arms and
 * the body keep their size; the legs (or the long dress) get impossibly long.
 */
export const Stretch: React.FC<{x: number; y: number; s: number; e: number; split?: number; foot?: number; children: React.ReactNode}> = ({x, y, s, e, split = 80, foot = 24, children}) => {
	const id = uid();
	if (e <= 0.5) return <>{children}</>;
	const hy = y - split * s;
	const fy = y - foot * s;
	const k = ((split - foot) * s + e) / ((split - foot) * s);
	return (
		<g>
			<defs>
				<clipPath id={`su${id}`}>
					<rect x={x - 3000} y={hy - 4000} width={6000} height={4000 + 1.5} />
				</clipPath>
				<clipPath id={`sm${id}`}>
					<rect x={x - 3000} y={hy} width={6000} height={fy - hy + 1.5} />
				</clipPath>
				<clipPath id={`sf${id}`}>
					<rect x={x - 3000} y={fy} width={6000} height={3000} />
				</clipPath>
			</defs>
			<g clipPath={`url(#sf${id})`}>{children}</g>
			<g transform={`translate(0 ${fy}) scale(1 ${k}) translate(0 ${-fy})`}>
				<g clipPath={`url(#sm${id})`}>{children}</g>
			</g>
			<g transform={`translate(0 ${-e})`}>
				<g clipPath={`url(#su${id})`}>{children}</g>
			</g>
		</g>
	);
};

/** children drawn as a flat soft shadow (a silhouette of `color` at `alpha`, slightly blurred) */
export const AsShadow: React.FC<{alpha?: number; blur?: number; color?: string; children: React.ReactNode}> = ({alpha = 0.5, blur = 3, color = '#0b0a10', children}) => {
	const id = uid();
	const c = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255);
	return (
		<g>
			<defs>
				<filter id={`sh${id}`} x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
					<feColorMatrix type="matrix" values={`0 0 0 0 ${c[0]}  0 0 0 0 ${c[1]}  0 0 0 0 ${c[2]}  0 0 0 ${alpha} 0`} />
					{blur > 0 ? <feGaussianBlur stdDeviation={blur} /> : null}
				</filter>
			</defs>
			<g filter={`url(#sh${id})`}>{children}</g>
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the hat
/** her wide white summer hat: brim centre (cx, cy), brim width w; a black band round the crown; tilt in degrees */
export const Hat: React.FC<{cx: number; cy: number; w: number; frame: number; tilt?: number; color?: string; band?: string; flat?: boolean}> = ({cx, cy, w, frame, tilt = 0, color = '#f6f4ee', band = '#1a1718', flat = false}) => {
	const sd = 940 + boilOf(frame, 4) * 7;
	const lw = Math.max(3, w * 0.025);
	const ry = w * (flat ? 0.06 : 0.1);
	const cw = w * 0.27;
	const ch = w * 0.24;
	const crown: Pt[] = [
		[cx - cw, cy],
		[cx - cw * 0.98, cy - ch * 0.6],
		[cx - cw * 0.75, cy - ch * 0.95],
		[cx, cy - ch * 1.05],
		[cx + cw * 0.75, cy - ch * 0.95],
		[cx + cw * 0.98, cy - ch * 0.6],
		[cx + cw, cy],
	];
	return (
		<g transform={`rotate(${tilt} ${cx} ${cy})`}>
			<path d={wobEllipse(cx, cy, w / 2, ry, sd + 1, w * 0.008)} fill={color} stroke={INK} strokeWidth={lw} />
			<path d={wobPoly(crown, sd + 2, w * 0.006)} fill={color} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
			<path d={wobPoly([[cx - cw * 1.0, cy - ch * 0.05], [cx + cw * 1.0, cy - ch * 0.05], [cx + cw * 0.99, cy - ch * 0.32], [cx - cw * 0.99, cy - ch * 0.32]], sd + 3, w * 0.004)} fill={band} stroke={INK} strokeWidth={lw * 0.7} />
			<path d={wobEllipse(cx, cy + ry * 0.15, w * 0.47, ry * 0.55, sd + 4, 0.5)} fill="none" stroke="#d8d4ca" strokeWidth={lw * 0.6} opacity={0.8} />
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- her
/** where her head is for a standing figure at scale s with feet at y, stretched by e: head centre y and radius */
export const headOf = (y: number, s: number, e: number) => ({cy: y - 262 * s - e, r: 36 * s});

/**
 * Her: eight feet tall, a long white dress to the ground, long black hair, the wide white hat; the face always in the
 * hat's shadow. `e` = how much taller than a tall woman (px). With `hatOnly` only the hat and the top of her head are
 * drawn (she is behind the hedge).
 */
export const Her: React.FC<AnyP & {x: number; y: number; s: number; e: number; frame: number; hatOnly?: boolean; clipY?: number; name?: string; noqa?: boolean; hatTilt?: number}> = ({x, y, s, e, frame, hatOnly = false, clipY, name = 'her', noqa = false, hatTilt = 0, ...p}) => {
	const cid = uid();
	const ctx = useStageCtx();
	const {cy, r} = headOf(y, s, e);
	const bob = p.pose === 'walk' ? -Math.abs(Math.sin((p.phase as number) ?? 0)) * 5 * s : 0;
	const hatY = cy - r * 0.55 + bob;
	const hat = <Hat cx={x + (p.turn ? (p.turn as number) * 6 * s : 0)} cy={hatY} w={r * 5.4} frame={frame} tilt={hatTilt + (p.turn ? (p.turn as number) * 4 : 0)} />;
	if (!noqa && !hatOnly) qaAdd(ctx, {name, x0: x - 60 * s, x1: x + 60 * s, y0: hatY - r * 1.4, y1: y, head: cy + r, overlapOk: true, edge: true});
	if (hatOnly) {
		return (
			<g>
				{clipY !== undefined ? (
					<defs>
						<clipPath id={`hc${cid}`}>
							<rect x={x - 1000} y={clipY - 2000} width={2000} height={2000} />
						</clipPath>
					</defs>
				) : null}
				<g clipPath={clipY !== undefined ? `url(#hc${cid})` : undefined}>
					<path d={wobEllipse(x, hatY + r * 0.45, r * 0.95, r * 0.6, 951, 1)} fill="#0c0a0a" stroke={INK} strokeWidth={4} />
					{hat}
				</g>
			</g>
		);
	}
	return (
		<g opacity={p.opacity ?? 1}>
			<Tint>
				<Stretch x={x} y={y} s={s} e={e} split={150}>
					<HerBody x={x} y={y} s={s} frame={frame} arms="down" {...p} opacity={1} />
				</Stretch>
			</Tint>
			{/* the face in the hat's shadow */}
			<path d={wobEllipse(x, cy - r * 0.15 + bob, r * 0.98, r * 0.72, 952, 1)} fill="#0b0a10" opacity={0.62} />
			<Tint>{hat}</Tint>
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the stone statue
/** the little stone statue (jizo) in a red bib on a stone base; (x, y) = the base's bottom; crack 0..1 splits it in two */
export const Jizo: React.FC<{x: number; y: number; s?: number; frame: number; crack?: number}> = ({x, y, s = 1, frame, crack = 0}) => {
	const sd = 960 + boilOf(frame, 4) * 7;
	const id = uid();
	const gap = crack * 14;
	const half = (side: -1 | 1) => (
		<g transform={`translate(${side * gap} ${crack * 4}) rotate(${side * crack * 6} 0 0)`} clipPath={`url(#jz${id}${side < 0 ? 'l' : 'r'})`}>
			<path d={wobPoly([[-34, 0], [34, 0], [30, -20], [-30, -20]], sd + 1, 1)} fill="#8d8a84" stroke={INK} strokeWidth={4} />
			<path d={wobPoly([[-24, -20], [24, -20], [26, -62], [16, -84], [-16, -84], [-26, -62]], sd + 2, 1)} fill="#a7a49c" stroke={INK} strokeWidth={4} />
			<path d={wobCircle(0, -100, 20, sd + 3, 1)} fill="#aeaba3" stroke={INK} strokeWidth={4} />
			<path d={wobPoly([[-22, -80], [22, -80], [0, -46]], sd + 4, 1)} fill="#c8301f" stroke={INK} strokeWidth={3.5} />
			<path d={wobLine(-7, -100, -3, -100, sd + 5, 0.3)} stroke={INK} strokeWidth={3} />
			<path d={wobLine(3, -100, 7, -100, sd + 6, 0.3)} stroke={INK} strokeWidth={3} />
			<path d={wobPoly([[-10, -56], [10, -56], [6, -34], [-6, -34]], sd + 7, 0.6)} fill="#9c998f" stroke={INK} strokeWidth={2.5} />
		</g>
	);
	const crackPath = 'M2,-124 L-4,-104 L5,-86 L-3,-62 L4,-40 L-2,-18 L3,4';
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<defs>
				<clipPath id={`jz${id}l`}>
					<path d={`M-80,-140 L2,-140 ${crackPath.replace('M2,-124', 'L2,-124')} L3,10 L-80,10 Z`} />
				</clipPath>
				<clipPath id={`jz${id}r`}>
					<path d={`M80,-140 L2,-140 ${crackPath.replace('M2,-124', 'L2,-124')} L3,10 L80,10 Z`} />
				</clipPath>
			</defs>
			<ellipse cx={0} cy={2} rx={44} ry={6} fill="#000" opacity={0.25} />
			{half(-1)}
			{half(1)}
			{crack > 0 && crack < 0.25 ? <path d={crackPath} stroke={INK} strokeWidth={3} fill="none" opacity={crack * 4} /> : null}
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the room
/** a small bowl heaped with salt; k 0..1 turns the salt black (from the top down, with a few grey grains left) */
export const SaltBowl: React.FC<{x: number; y: number; s?: number; k?: number; frame: number}> = ({x, y, s = 1, k = 0, frame}) => {
	const sd = 970 + boilOf(frame, 4) * 7 + Math.round(x);
	const salt = mixHex('#f4f2ec', '#141216', Math.min(1, k * 1.1));
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<ellipse cx={0} cy={4} rx={40} ry={7} fill="#000" opacity={0.25} />
			<path d={wobPoly([[-26, -22], [-18, -30], [0, -40], [18, -30], [26, -22]], sd + 1, 0.8, false) + ' Z'} fill={salt} stroke={INK} strokeWidth={3.5} />
			{k > 0.05 && k < 0.95 ? <path d={wobPoly([[-16, -27], [0, -36], [14, -28]], sd + 3, 0.8, false)} stroke="#8a8790" strokeWidth={3} fill="none" opacity={0.6} /> : null}
			<path d={wobPoly([[-34, -22], [34, -22], [24, 0], [-24, 0]], sd + 2, 0.8)} fill="#e6dfcf" stroke={INK} strokeWidth={4} />
			<path d={wobLine(-28, -14, 28, -14, sd + 4, 0.6)} stroke="#2f4f86" strokeWidth={3} />
		</g>
	);
};

/** the paper charm (ofuda): a long strip with a red seal and black brush strokes */
export const Charm: React.FC<{x: number; y: number; s?: number; frame: number; k?: number}> = ({x, y, s = 1, frame, k = 1}) => {
	const sd = 980 + boilOf(frame, 4) * 7;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`} opacity={k}>
			<path d={wobPoly([[-16, 0], [16, 0], [16, 110], [-16, 110]], sd + 1, 0.6)} fill="#f1ead6" stroke={INK} strokeWidth={3} />
			<path d={wobLine(0, 14, 0, 46, sd + 2, 1.2)} stroke="#1a1414" strokeWidth={6} strokeLinecap="round" />
			<path d={wobLine(-8, 28, 8, 26, sd + 3, 1)} stroke="#1a1414" strokeWidth={4} strokeLinecap="round" />
			<path d={wobLine(0, 58, 0, 96, sd + 4, 1.2)} stroke="#1a1414" strokeWidth={5} strokeLinecap="round" />
			<path d={wobCircle(0, 76, 8, sd + 5, 0.6)} fill="#c8301f" opacity={0.85} />
		</g>
	);
};

/** a little wooden Buddha, seated (x, y = its bottom) */
export const Buddha: React.FC<{x: number; y: number; s?: number; frame: number}> = ({x, y, s = 1, frame}) => {
	const sd = 990 + boilOf(frame, 4) * 7;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<path d={wobPoly([[-22, 0], [22, 0], [18, -12], [-18, -12]], sd + 1, 0.6)} fill="#8a5a32" stroke={INK} strokeWidth={3} />
			<path d={wobPoly([[-16, -10], [16, -10], [12, -34], [-12, -34]], sd + 2, 0.6)} fill="#a8723f" stroke={INK} strokeWidth={3} />
			<path d={wobCircle(0, -44, 10, sd + 3, 0.5)} fill="#b07a44" stroke={INK} strokeWidth={3} />
			<path d={wobLine(-4, -44, -1, -44, sd + 4, 0.2)} stroke={INK} strokeWidth={2} />
			<path d={wobLine(1, -44, 4, -44, sd + 5, 0.2)} stroke={INK} strokeWidth={2} />
		</g>
	);
};

/** a round wall clock showing h:m */
export const Clock: React.FC<{x: number; y: number; r?: number; h: number; m?: number; frame: number}> = ({x, y, r = 44, h, m = 0, frame}) => {
	const sd = 1000 + boilOf(frame, 4) * 7;
	const ah = ((h % 12) + m / 60) * 30 - 90;
	const am = m * 6 - 90;
	const hand = (a: number, l: number, w: number) => <path d={wobLine(x, y, x + Math.cos((a * Math.PI) / 180) * l, y + Math.sin((a * Math.PI) / 180) * l, sd + l, 0.4)} stroke={INK} strokeWidth={w} strokeLinecap="round" />;
	return (
		<g>
			<path d={wobCircle(x, y, r, sd + 1, 1)} fill="#e9e2d0" stroke={INK} strokeWidth={6} />
			{Array.from({length: 12}, (_, i) => {
				const a = (i * Math.PI) / 6;
				return <circle key={i} cx={x + Math.cos(a) * r * 0.78} cy={y + Math.sin(a) * r * 0.78} r={i % 3 === 0 ? 3.5 : 2} fill={INK} />;
			})}
			{hand(ah, r * 0.5, 6)}
			{hand(am, r * 0.75, 4)}
			<circle cx={x} cy={y} r={4} fill={INK} />
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the river
/** the carp with the split tail (x, y = its middle), facing right; flap swings the tail; tail split shown wide */
export const Carp: React.FC<{x: number; y: number; s?: number; frame: number; flap?: number; rot?: number}> = ({x, y, s = 1, frame, flap = 0, rot = 0}) => {
	const sd = 1010 + boilOf(frame, 4) * 7;
	const a = Math.sin(frame * 0.9) * 14 * flap;
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
			<g transform={`rotate(${a} -50 0)`}>
				{/* the split tail: two separate fins */}
				<path d={wobPoly([[-48, -4], [-82, -30], [-74, -6]], sd + 1, 0.8)} fill="#c9923a" stroke={INK} strokeWidth={3.5} />
				<path d={wobPoly([[-48, 4], [-80, 30], [-72, 8]], sd + 2, 0.8)} fill="#c9923a" stroke={INK} strokeWidth={3.5} />
			</g>
			<path d={wobEllipse(0, 0, 56, 22, sd + 3, 1)} fill="#d9a44a" stroke={INK} strokeWidth={4} />
			<path d={wobPoly([[-10, -20], [10, -34], [20, -20]], sd + 4, 0.6)} fill="#c9923a" stroke={INK} strokeWidth={3} />
			<path d={wobLine(-30, 4, 30, 4, sd + 5, 1)} stroke="#b07a2a" strokeWidth={3} />
			<circle cx={36} cy={-6} r={4} fill={INK} />
			<path d={wobLine(52, 4, 62, 10, sd + 6, 0.4)} stroke={INK} strokeWidth={3} />
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- dinner
/** the low round dining table (chabudai) seen from the front: (x, y) = the floor under its middle */
export const LowTable: React.FC<{x: number; y: number; w?: number; frame: number; children?: React.ReactNode}> = ({x, y, w = 520, frame, children}) => {
	const sd = 1020 + boilOf(frame, 4) * 7;
	const top = y - 70;
	return (
		<g>
			<path d={wobLine(x - w * 0.36, top + 10, x - w * 0.36, y, sd + 1, 0.6)} stroke={INK} strokeWidth={14} />
			<path d={wobLine(x + w * 0.36, top + 10, x + w * 0.36, y, sd + 2, 0.6)} stroke={INK} strokeWidth={14} />
			<path d={wobLine(x - w * 0.36, top + 10, x - w * 0.36, y, sd + 1, 0.6)} stroke="#5e3b22" strokeWidth={8} />
			<path d={wobLine(x + w * 0.36, top + 10, x + w * 0.36, y, sd + 2, 0.6)} stroke="#5e3b22" strokeWidth={8} />
			<path d={wobEllipse(x, top, w / 2, w * 0.09, sd + 3, 1.2)} fill="#7a4e2c" stroke={INK} strokeWidth={5} />
			<path d={wobPoly([[x - w / 2, top], [x + w / 2, top], [x + w / 2 - 4, top + 18], [x - w / 2 + 4, top + 18]], sd + 4, 0.8)} fill="#5e3b22" stroke={INK} strokeWidth={4} />
			{children}
		</g>
	);
};

/** a rice bowl (x, y = its bottom); full shows white rice; tipped rotates it as it falls */
export const RiceBowl: React.FC<{x: number; y: number; s?: number; frame: number; full?: boolean; rot?: number}> = ({x, y, s = 1, frame, full = true, rot = 0}) => {
	const sd = 1030 + boilOf(frame, 4) * 7 + Math.round(x);
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
			{full ? <path d={wobEllipse(0, -22, 20, 8, sd + 1, 0.5)} fill="#f6f4ee" stroke={INK} strokeWidth={2.5} /> : null}
			<path d={wobPoly([[-22, -20], [22, -20], [14, -2], [-14, -2]], sd + 2, 0.6)} fill="#e9e4da" stroke={INK} strokeWidth={3.5} />
			<path d={wobLine(-18, -12, 18, -12, sd + 3, 0.4)} stroke="#2f4f86" strokeWidth={2.5} />
		</g>
	);
};

/** two chopsticks lying (x, y = their middle) */
export const Chopsticks: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<path d="M-34,-3 L34,-5 M-34,3 L34,1" stroke={INK} strokeWidth={5} strokeLinecap="round" />
		<path d="M-34,-3 L34,-5 M-34,3 L34,1" stroke="#a5713d" strokeWidth={2.5} strokeLinecap="round" />
	</g>
);

/** the dog's eyes in the dark under the porch (blinking now and then) */
export const DogEyes: React.FC<{x: number; y: number; s?: number; frame: number; k?: number}> = ({x, y, s = 1, frame, k = 1}) => {
	const blink = frame % 70 < 3;
	return blink ? null : (
		<g opacity={k} transform={`translate(${x} ${y}) scale(${s})`}>
			<ellipse cx={-14} cy={0} rx={6} ry={4} fill="#e9e2b0" />
			<ellipse cx={14} cy={0} rx={6} ry={4} fill="#e9e2b0" />
			<circle cx={-13} cy={0} r={2} fill={INK} />
			<circle cx={15} cy={0} r={2} fill={INK} />
		</g>
	);
};

// ---------------------------------------------------------------------------------------------------- the van
/** a grey blanket over a seated figure's head and shoulders (x, y = the seat; s = the figure's scale), front-on */
export const Blanket: React.FC<{x: number; y: number; s: number; frame: number; k?: number; child?: boolean; shiver?: number}> = ({x, y, s, frame, k = 1, child = true, shiver = 0}) => {
	const sd = 1040 + boilOf(frame, 4) * 7;
	const c = child ? 0.62 : 1;
	const top = y - (137 + 36) * c * s - 8 * s;
	const sh = Math.sin(frame * 1.7) * shiver * s;
	const w = 70 * c * s;
	const hr = 40 * c * s;
	const pts: Pt[] = [
		[x - hr * 1.05 + sh, top + hr * 1.1],
		[x - hr * 0.9 + sh, top + hr * 0.35],
		[x - hr * 0.45 + sh, top - hr * 0.05],
		[x + sh, top - hr * 0.15],
		[x + hr * 0.45 + sh, top - hr * 0.05],
		[x + hr * 0.9 + sh, top + hr * 0.35],
		[x + hr * 1.05 + sh, top + hr * 1.1],
		[x + w * 0.85, top + hr * 1.7],
		[x + w * 1.0, y - 20 * s],
		[x + w * 1.1, y + 6 * s],
		[x - w * 1.1, y + 6 * s],
		[x - w * 1.0, y - 20 * s],
		[x - w * 0.85, top + hr * 1.7],
	];
	return (
		<g opacity={k}>
			<Tint>
				<path d={wob(pts, sd + 1, 1.5)} fill="#6f7378" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
				<path d={wobLine(x - w * 0.5, y - 60 * c * s, x - w * 0.7, y, sd + 2, 1)} stroke="#5a5e63" strokeWidth={4} />
				<path d={wobLine(x + w * 0.45, y - 70 * c * s, x + w * 0.65, y, sd + 3, 1)} stroke="#5a5e63" strokeWidth={4} />
				<path d={wobLine(x - w * 0.9, y - 6 * s, x + w * 0.9, y - 6 * s, sd + 4, 1.5)} stroke="#8a8e93" strokeWidth={4} strokeDasharray="10 8" />
			</Tint>
		</g>
	);
};

/** praying hands for a figure standing/sitting front-on: palms together in front of the chest */
export const PRAY = {l: [36, -128] as [number, number], r: [36, -128] as [number, number]};

/** the village bus (side view, facing right): cream and green, a row of windows; (x, y) = the road under its middle */
export const Bus: React.FC<{x: number; y: number; s?: number; frame: number; dist?: number}> = ({x, y, s = 1, frame, dist = 0}) => {
	const sd = 1050 + boilOf(frame, 4) * 7;
	const rot = (dist / 40) * (180 / Math.PI);
	const wheel = (wx: number, i: number) => (
		<g key={i}>
			<path d={wobCircle(wx, -40, 40, sd + i, 0.7, 12)} fill="#151515" stroke={INK} strokeWidth={5} />
			<g transform={`rotate(${-rot} ${wx} -40)`}>
				<circle cx={wx} cy={-40} r={16} fill="#a9aeb3" stroke={INK} strokeWidth={3} />
				<path d={`M${wx - 12},-40 H${wx + 12}`} stroke="#555" strokeWidth={3} />
			</g>
		</g>
	);
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<ellipse cx={0} cy={-2} rx={440} ry={14} fill="#000" opacity={0.3} />
			<path d={wobPoly([[-430, -50], [-430, -330], [400, -330], [430, -280], [440, -50]], sd + 10, 1)} fill="#efe6cc" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
			<path d={wobPoly([[-430, -120], [440, -120], [440, -50], [-430, -50]], sd + 11, 1)} fill="#3f7d52" stroke={INK} strokeWidth={5} />
			{[-390, -250, -110, 30, 170].map((wx, i) => (
				<path key={i} d={wobPoly([[wx, -300], [wx + 120, -300], [wx + 120, -200], [wx, -200]], sd + 20 + i, 0.6)} fill="#2a3242" stroke={INK} strokeWidth={5} />
			))}
			<path d={wobPoly([[320, -300], [395, -300], [425, -250], [425, -130], [320, -130]], sd + 30, 0.6)} fill="#2a3242" stroke={INK} strokeWidth={5} />
			{wheel(-300, 1)}
			{wheel(300, 2)}
		</g>
	);
};

/** the old envelope (x, y = its middle, lying on the desk, seen a little from above); open 0..1 lifts the flap and
 *  slides the letter out */
export const Envelope: React.FC<{x: number; y: number; s?: number; frame: number; open?: number}> = ({x, y, s = 1, frame, open = 0}) => {
	const sd = 1060 + boilOf(frame, 4) * 7;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			{open > 0.3 ? <path d={wobPoly([[-50, -14 - 40 * (open - 0.3)], [50, -14 - 40 * (open - 0.3)], [50, 6], [-50, 6]], sd + 1, 0.6)} fill="#f2ecdc" stroke={INK} strokeWidth={3} /> : null}
			<path d={wobPoly([[-60, -16], [60, -16], [60, 16], [-60, 16]], sd + 2, 0.6)} fill="#d8c79c" stroke={INK} strokeWidth={4} />
			<path d={wobPoly([[-60, -16], [0, open > 0.15 ? -16 - 24 * Math.min(1, open * 3) : 4], [60, -16]], sd + 3, 0.6, false)} fill="#cdb98a" stroke={INK} strokeWidth={3.5} />
			<path d={wobLine(-40, 4, -6, 4, sd + 4, 0.6)} stroke="#6a5a40" strokeWidth={2.5} />
		</g>
	);
};

/** the desk drawer pulled out (front panel lower and nearer, the dark inside on top); k 0..1 */
export const OpenDrawer: React.FC<{r: readonly [number, number, number, number]; k: number; frame: number}> = ({r, k, frame}) => {
	if (k <= 0) return null;
	const sd = 1070 + boilOf(frame, 4) * 7;
	const [x0, y0, x1, y1] = r;
	const d = 26 * k;
	return (
		<g>
			<path d={wobPoly([[x0 - d * 0.4, y0 + d * 0.2], [x1 + d * 0.4, y0 + d * 0.2], [x1 + d * 0.6, y0 + d], [x0 - d * 0.6, y0 + d]], sd + 1, 0.5)} fill="#1a120c" stroke={INK} strokeWidth={3} />
			<path d={wobPoly([[x0 - d * 0.6, y0 + d], [x1 + d * 0.6, y0 + d], [x1 + d * 0.6, y1 + d], [x0 - d * 0.6, y1 + d]], sd + 2, 0.6)} fill="#94643c" stroke={INK} strokeWidth={4} />
			<path d={wobLine((x0 + x1) / 2 - 14, (y0 + y1) / 2 + d, (x0 + x1) / 2 + 14, (y0 + y1) / 2 + d, sd + 3, 0.4)} stroke={INK} strokeWidth={5} strokeLinecap="round" />
		</g>
	);
};

/** a long thin fishing rod held at (x, y), pointing at angle a (degrees, 0 = right, -90 = up), length l; the line drops
 *  from the tip to (tx, ty); bend 0..1 curves the tip down */
export const Rod: React.FC<{x: number; y: number; a: number; l: number; tx: number; ty: number; bend?: number}> = ({x, y, a, l, tx, ty, bend = 0}) => {
	const r = (a * Math.PI) / 180;
	const ex = x + Math.cos(r) * l;
	const ey = y + Math.sin(r) * l + bend * l * 0.25;
	const mx = x + Math.cos(r) * l * 0.55;
	const my = y + Math.sin(r) * l * 0.55;
	return (
		<g>
			<path d={`M${x},${y} Q${mx},${my} ${ex},${ey}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
			<path d={`M${x},${y} Q${mx},${my} ${ex},${ey}`} stroke="#8a6a3a" strokeWidth={3} fill="none" strokeLinecap="round" />
			<path d={`M${ex},${ey} Q${(ex + tx) / 2},${Math.max(ey, ty) + 10} ${tx},${ty}`} stroke="#e8e8e8" strokeWidth={1.6} fill="none" opacity={0.85} />
		</g>
	);
};

/** ripples spreading on water at (x, y) from time t0 (s) */
export const Ripples: React.FC<{x: number; y: number; t: number; t0: number; s?: number}> = ({x, y, t, t0, s = 1}) => {
	if (t < t0) return null;
	return (
		<g>
			{[0, 0.35, 0.7].map((d, i) => {
				const k = (t - t0 - d) / 1.4;
				if (k <= 0 || k >= 1) return null;
				return <ellipse key={i} cx={x} cy={y} rx={(20 + 120 * k) * s} ry={(5 + 26 * k) * s} fill="none" stroke="#eef6ff" strokeWidth={3} opacity={0.8 * (1 - k)} />;
			})}
		</g>
	);
};
