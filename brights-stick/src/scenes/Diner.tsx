// 2. THE DINER - 1994: Dot's, a truck-stop diner on Route 33, raining, one customer: a trucker at the end of the counter.
// Coffee, black, and pie, sweetheart. A ten-dollar tip; what time do you get off? "My boyfriend picks me up." She didn't
// have one. Leon the cook kept looking out through the hatch - not at her. When the trucker went out to the payphone,
// Leon stood at the window and watched him the whole time. "You get on home tonight, Carol. Don't stop for anybody."
import React from 'react';
import {Carol, Leon, Ray} from '../components/characters/Cast';
import {DinerSign, Rain, Truck} from '../stick/brights';
import {Person} from '../stick/goat';
import {PlateCut} from '../stick/brights';
import {shot, Shots, useStick, type Shot} from '../stick/kit';
import {Counter, DIN, OUT} from './common';
import {Legend} from './Open';

/** outside Dot's in the rain: the lit sign, the rig in the lot, maybe Ray on the payphone */
export const Outside: React.FC<{f: number; t: number; truck?: boolean; ray?: boolean; leon?: boolean; dead?: boolean}> = ({f, t, truck = true, ray = false, leon = false}) => (
	<g>
		<DinerSign r={OUT.sign} frame={f} />
		{truck ? <Truck x={420} y={812} s={0.3} face={-1} frame={f} lights={0} driver={false} /> : null}
		{leon ? (
			<g>
				<clipPath id="dwin">
					<rect x={780} y={480} width={120} height={120} />
				</clipPath>
				<g clipPath="url(#dwin)">
					<Person is={Leon} name="leon" x={840} y={640} s={0.42} frame={f} turn={-0.6} look={[-1, 0]} eyes="dot" brows="worried" mouth="flat" arms="down" noqa />
				</g>
			</g>
		) : null}
		{ray ? <Person is={Ray} name="ray" x={318} y={790} s={0.8} frame={f} turn={-0.5} look={[-1, -0.1]} eyes="dot" brows="flat" mouth="grin" arms="holdOne" prop="handset" /> : null}
		<Rain t={t} n={110} />
	</g>
);

/** inside: Leon in the kitchen hatch (or by the window), Carol behind the counter, Ray on the end stool */
const Inside: React.FC<{f: number; t: number; leonAt: 'hatch' | 'window'; leonLook: [number, number]; ray: 'stool' | 'phone'; carolLook: [number, number]; carolTurn: number; talk: any}> = ({f, t, leonAt, leonLook, ray, carolLook, carolTurn, talk}) => {
	const lt = talk('leon');
	const ct = talk('carol');
	const rt = talk('ray');
	return (
		<g>
			<Rain t={t} r={DIN.window} n={40} />
			{ray === 'phone' ? <Person is={Ray} name="ray" x={DIN.phone[0] - 34} y={DIN.phone[2] + 150} s={0.3} frame={f} turn={-0.5} look={[-1, 0]} eyes="dot" brows="flat" mouth="flat" arms="holdOne" prop="handset" noqa /> : null}
			{leonAt === 'hatch' ? (
				<g>
					<Person is={Leon} name="leon" x={660} y={600} s={0.75} frame={f} turn={leonLook[0] * 0.5} look={leonLook} eyes="dot" brows="worried" mouth="flat" arms="down" talk={lt.talk} viseme={lt.viseme} noqa />
					<PlateCut plate="diner_night" r={[376, 512, 936, 600]} />
				</g>
			) : null}
			<Person is={Carol} name="carol" x={1080} y={800} s={1.4} frame={f} turn={carolTurn} look={carolLook} eyes="dot" brows="flat" mouth={ct.talk ? 'flat' : 'faint'} arms="hold" talk={ct.talk} viseme={ct.viseme} noqa />
			<Counter />
			<g>
				<path d="M1170,576 l0,-34 l36,0 l0,34 Z" fill="#f2efe6" stroke="#141414" strokeWidth={4} />
				<path d="M1206,552 q14,2 0,16" fill="none" stroke="#141414" strokeWidth={4} />
			</g>
			{ray === 'stool' ? <Person is={Ray} name="ray" x={DIN.stools[5]} y={DIN.floor} s={1.5} seatH={112} pose="sit" frame={f} turn={-0.55} look={[-1, -0.1]} eyes="dot" brows="raised" mouth="grin" arms="lap" talk={rt.talk} viseme={rt.viseme} noqa /> : null}
			{leonAt === 'window' ? <Person is={Leon} name="leon" x={1300} y={DIN.floor} s={1.5} frame={f} turn={leonLook[0] * 0.7} look={leonLook} eyes="dot" brows="worried" mouth="flat" arms="folded" talk={lt.talk} viseme={lt.viseme} noqa /> : null}
		</g>
	);
};

export const DinerScene: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(0, 'diner_outside', 1.0, 1.06, [1000, 560], [1050, 540], {tag: 'out', light: 'memory'}),
		shot(at('am_005_one'), 'diner_night', 1.0, 1.06, [900, 540], [960, 540], {tag: 'in', light: 'memory'}),
		shot(at('ry_001_coffee'), 'diner_night', 2.0, 2.1, [1210, 470], [1210, 470], {tag: 'in', light: 'memory'}),
		shot(at('am_006_tip'), 'diner_night', 1.45, 1.5, [1150, 500], [1150, 500], {tag: 'in', light: 'memory'}),
		shot(at('ca_001_boyfriend'), 'diner_night', 2.2, 2.3, [1080, 430], [1080, 430], {tag: 'in', light: 'memory'}),
		shot(at('am_007_didnt'), 'highway_night', 1.0, 1.05, [1000, 700], [1050, 700], {tag: 'alone', light: 'memory'}),
		shot(at('am_008_leon'), 'diner_night', 1.9, 2.0, [650, 430], [660, 420], {tag: 'in', light: 'memory'}),
		shot(at('am_009_hatch'), 'diner_night', 1.25, 1.3, [900, 480], [920, 480], {tag: 'in', light: 'memory'}),
		shot(at('am_010_payphone'), 'diner_night', 1.0, 1.08, [1100, 540], [1300, 520], {tag: 'win', light: 'memory'}),
		shot(at('payphone'), 'diner_outside', 1.7, 1.8, [520, 600], [540, 600], {tag: 'phone', light: 'memory'}),
		shot(at('ca_002_okay'), 'diner_night', 1.35, 1.4, [1200, 500], [1200, 500], {tag: 'win', light: 'memory'}),
		shot(at('le_001_home'), 'diner_night', 2.1, 2.2, [1300, 470], [1300, 470], {tag: 'win', light: 'memory'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'out') return <Outside f={f} t={t} />;
		if (s.tag === 'phone') return <Outside f={f} t={t} ray leon />;
		if (s.tag === 'alone') return <Legend f={f} t={t} t0={at('am_007_didnt')} dur={99} />;
		const onPhone = s.tag === 'win';
		const lookRay = t > T('am_009_hatch', 0.4) && t < end('am_009_hatch');
		const leonLook: [number, number] = onPhone ? (t > at('ca_002_okay') ? [-1, 0] : [1, 0.1]) : lookRay ? [1, 0] : [0.2, 0.3];
		const carolLook: [number, number] = onPhone ? [0.8, 0] : t > at('am_009_hatch') && t < T('am_009_hatch', 0.4) ? [-1, -0.2] : [0.7, 0.1];
		return <Inside f={f} t={t} leonAt={onPhone ? 'window' : 'hatch'} leonLook={leonLook} ray={onPhone ? 'phone' : 'stool'} carolLook={carolLook} carolTurn={onPhone ? 0.5 : 0.35} talk={talk} />;
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
