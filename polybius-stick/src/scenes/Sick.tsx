// 4. THE SICK KIDS - Kev's nightmares ("it keeps pulling"); Marcy blacked out at the bus stop on Foster Road and didn't
// know her name, or Danny; more kids sick, a boy from Lents rolled into traffic; Danny played every day and was fine.
import React from 'react';
import {DannyKid, Kev, Marcy, PAL, Tyler} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {INK, shot, Shots, useStick, walk, gait, type Shot} from '../stick/kit';
import {AtCabinet} from './Game';
import {BUS, Cabinet, FEET, KEV, KID} from './common';
import {PikeAtCounter} from './Arcade';

const KS = 2.39; // child scale in Kev's bedroom
const BS = 1.1; // child scale at the bus stop

/** sitting up in bed under a blanket (hips on the mattress at (x, y)) */
export const InBed: React.FC<{who: React.FC<any>; name: string; x: number; y: number; s: number; f: number; blanket: [number, number, string, string?]; face?: any}> = ({who, name, x, y, s, f, blanket, face}) => {
	const [bx0, bx1, col, stripe] = blanket;
	const feet = y + 72 * 0.62 * s;
	return (
		<g>
			<Person is={who} name={name} x={x} y={feet} s={s} frame={f} pose="sit" turn={0} eyes="wide" brows="worried" mouth="flat" arms="lap" {...face} noqa />
			<path d={`M${bx0},${y - 6} Q${(bx0 + bx1) / 2},${y - 22} ${bx1},${y - 8} L${bx1},${y + 150} L${bx0 - 10},${y + 150} Z`} fill={col} stroke={INK} strokeWidth={5} />
			{stripe ? [0.3, 0.6].map((k) => <line key={k} x1={bx0} y1={y + 150 * k} x2={bx1} y2={y + 150 * k - 8} stroke={stripe} strokeWidth={14} />) : null}
		</g>
	);
};

const Bike: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<g transform={`translate(${x} ${y}) scale(${s}) rotate(-8)`} fill="none" stroke={INK} strokeWidth={5}>
		<ellipse cx={-60} cy={0} rx={38} ry={12} />
		<ellipse cx={60} cy={0} rx={38} ry={12} />
		<path d="M-60,0 L-10,-8 L60,0 M-10,-8 L20,-10 L50,-4" stroke="#c0392b" strokeWidth={7} />
	</g>
);

export const SickScene: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(at('bed'), 'kev_bedroom', 1.0, 1.08, [1100, 540], [1200, 520], {tag: 'bed'}),
		shot(at('kv_003_pulling'), 'kev_bedroom', 2.2, 2.35, [1560, 470], [1560, 460], {tag: 'bed'}),
		shot(at('busstop'), 'bus_stop', 1.7, 1.8, [560, 600], [600, 600], {tag: 'bus'}),
		shot(at('dn_018_me'), 'bus_stop', 2.2, 2.3, [600, 600], [620, 600], {tag: 'bus'}),
		shot(at('mc_003_who'), 'bus_stop', 3.6, 3.8, [540, 560], [540, 555], {tag: 'bus'}),
		shot(at('dn_019_more'), 'arcade_day', 1.1, 1.15, [900, 540], [960, 540], {tag: 'sick'}),
		shot(at('dn_020_bike'), 'bus_stop', 1.6, 1.7, [1300, 880], [1250, 880], {tag: 'road'}),
		shot(at('danny'), 'arcade_day', 1.6, 1.75, [1600, 520], [1640, 510], {tag: 'danny'}),
		shot(T('dn_021_never', 0.4), 'arcade_day', 3.2, 3.4, [1580, 510], [1600, 500], {tag: 'danny'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'bed') {
			const kt = talk('kev');
			return <InBed who={Kev} name="kev" x={1580} y={KEV.bed[1] + 40} s={KS} f={f} blanket={[1380, 1915, '#3a5fa0', '#9fb6e0']} face={{look: kt.talk ? [0, 0] : [0, -0.9], mouth: kt.talk ? 'wobbly' : 'flat', talk: kt.talk, viseme: kt.viseme, tears: kt.talk ? 0.5 : 0}} />;
		}
		if (s.tag === 'bus') {
			// Marcy on the bench, lost; Danny walks up and stops
			const mt = talk('marcy');
			const dw = walk(t, at('dn_018_me') - 0.4, at('dn_018_me') + 2.2, 1060, 860, BS);
			const near = t > at('dn_018_me') - 0.4;
			return (
				<g>
					<Person is={Marcy} name="marcy" x={560} y={724} s={BS} frame={f} pose="sit" seatH={60} turn={0} look={mt.talk ? [0.7, -0.2] : [0, 0.2]} eyes="dot" brows="flat" mouth={mt.talk ? 'open' : 'flat'} arms="lap" talk={mt.talk} viseme={mt.viseme} pale={0.3} noqa />
					{near ? <Person is={DannyKid} name="danny" x={dw.x} y={800} s={BS} frame={f} {...gait(dw)} turn={dw.moving ? -0.8 : -0.5} look={[-1, 0.1]} eyes="dot" brows="worried" mouth="faint" arms="down" noqa /> : null}
				</g>
			);
		}
		if (s.tag === 'sick') {
			// more kids at the cabinets; one holds his head, one with a nosebleed
			return (
				<g>
					<Cabinet t={t} frame={f} />
					<PikeAtCounter f={f} />
					<Person is={Tyler} name="kid1" x={700} y={FEET} s={KID} frame={f} back turn={0} look={[0, -0.2]} eyes="dot" mouth="flat" arms="coverEars" palette={{...PAL.tyler, shirt: '#4a8a5a', hair: '#1e1a18'}} noqa />
					<Person is={Tyler} name="kid2" x={1000} y={FEET + 8} s={KID} frame={f} turn={-0.3} look={[-0.3, 0.3]} eyes="squint" brows="worried" mouth="frown" arms="down" palette={{...PAL.tyler, shirt: '#8a5ab0', hair: '#c8742c'}} noqa />
					<Person is={DannyKid} name="danny" x={1560} y={FEET + 14} s={KID} frame={f} turn={0.85} look={[1, -0.35]} eyes="wide" mouth="faint" arms="hold" noqa />
				</g>
			);
		}
		if (s.tag === 'road') {
			return <Bike x={1250} y={960} s={1.4} />;
		}
		return <AtCabinet f={f} t={t} alone />;
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
