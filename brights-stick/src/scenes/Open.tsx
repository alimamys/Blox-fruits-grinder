// 1. HOW THEY MET - a family kitchen, today; a photo on the fridge: a young woman and a smiling trucker by his rig, 1994.
// Every family has a story they tell at Thanksgiving: how Dad saved Mom's life. The woman, the truck, the brights, the
// man in the backseat. Except in our family it really happened. My dad was the man in the truck.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Amy, CarolNow, RayNow} from '../components/characters/Cast';
import {Hatch, PhotoArt, PhotoUI, Rain, TitleCard, Truck, WhiteFlash, flashAt} from '../stick/brights';
import {Person} from '../stick/goat';
import {lerp, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {HW, KIT, KIT_S} from './common';

/** the kitchen today: the photo on the fridge, Mom at the sink, Dad in his armchair next door, Amy by the fridge */
export const Kitchen: React.FC<{f: number; amy?: boolean; rayEyes?: 'closed' | 'dot' | 'wide'; rayLook?: [number, number]; carolTurn?: number; carolTalk?: {talk: number; viseme: any}; amyTalk?: {talk: number; viseme: any}; amyPhone?: boolean; carolLook?: [number, number]; carolBrows?: any; amyBrows?: any}> = ({
	f,
	amy = true,
	rayEyes = 'closed',
	rayLook = [-0.6, 0.2],
	carolTurn = -0.7,
	carolTalk,
	amyTalk,
	amyPhone = false,
	carolLook = [-0.6, 0.3],
	carolBrows = 'flat',
	amyBrows = 'worried',
}) => (
	<g>
		<g transform={`translate(${KIT.fridge[0] + 60} ${KIT.fridge[1] + 70}) scale(0.24) rotate(-3)`}>
			<PhotoArt frame={f} />
		</g>
		<circle cx={KIT.fridge[0] + 132} cy={KIT.fridge[1] + 66} r={7} fill="#d8322c" />
		<Person is={RayNow} name="ray" x={1450} y={786} s={1.15} seatH={118} pose="sit" frame={f} turn={-0.5} tilt={rayEyes === 'closed' ? 8 : 0} look={rayLook} eyes={rayEyes} brows="flat" mouth={rayEyes === 'closed' ? 'flat' : 'faint'} arms="lap" overlapOk />
		<Person is={CarolNow} name="carol" edge x={430} y={KIT.floor} s={KIT_S} frame={f} turn={carolTurn} look={carolLook} eyes="dot" brows={carolBrows} mouth="flat" arms={carolTalk?.talk ? 'relaxed' : 'hold'} talk={carolTalk?.talk} viseme={carolTalk?.viseme} />
		{amy ? <Person is={Amy} name="amy" edge x={1195} y={KIT.floor} s={KIT_S * 0.96} frame={f} turn={0.55} look={[-1, 0]} eyes="dot" brows={amyBrows} mouth="flat" arms={amyPhone ? 'holdOne' : 'down'} prop={amyPhone ? 'phone' : undefined} talk={amyTalk?.talk} viseme={amyTalk?.viseme} overlapOk /> : null}
	</g>
);

/** the legend as everybody tells it: a small car on the highway, a truck behind it flashing its brights */
export const Legend: React.FC<{f: number; t: number; t0: number; dur: number; light?: boolean; carColor?: string}> = ({f, t, t0, dur, carColor}) => {
	const k = ramp(t, t0, t0 + dur);
	const cx = lerp(820, 1260, k);
	const fl = flashAt(t, t0 + 1.2, 0.8);
	return (
		<g>
			<Truck x={cx - 520 + Math.sin(t * 2) * 12} y={HW.bottom - 18} s={0.34} frame={f} brights={fl} />
			<Hatch x={cx} y={HW.bottom - 26} s={0.42} frame={f} color={carColor} />
			<Rain t={t} n={60} />
		</g>
	);
};

export const Open: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(0, 'kitchen_today', 1.0, 1.08, [960, 540], [960, 520], {tag: 'kitchen'}),
		ui(T('am_001_story', 0.45), (fl, d) => <PhotoUI f={fl} d={d} frame={f} />),
		shot(at('am_002_heard'), 'highway_night', 1.05, 1.1, [1000, 700], [1060, 700], {tag: 'legend'}),
		shot(at('am_003_really'), 'kitchen_today', 1.3, 1.4, [1250, 560], [1300, 560], {tag: 'kitchen'}),
		shot(T('am_003_really', 0.55), 'kitchen_today', 2.6, 2.8, [1430, 520], [1430, 520], {tag: 'dad'}),
		ui(at('title'), (fl, d) => <TitleCard f={fl} d={d} frame={f} />),
	];
	const world = (s: Shot) => {
		if (s.tag === 'legend') return <Legend f={f} t={t} t0={at('am_002_heard')} dur={end('am_002_heard') - at('am_002_heard')} />;
		return <Kitchen f={f} rayEyes={s.tag === 'dad' ? 'dot' : 'closed'} rayLook={s.tag === 'dad' ? [0, 0] : [-0.6, 0.2]} />;
	};
	const fadeIn = 1 - ramp(t, 0.1, 1.3);
	const fl = (() => {
		const l0 = at('am_002_heard');
		return t > l0 && t < end('am_002_heard') ? flashAt(t, l0 + 1.2, 0.8) * 0.35 : 0;
	})();
	return (
		<>
			<Shots shots={shots} world={(s) => world(s)} />
			<WhiteFlash k={fl} />
			{fadeIn > 0 ? <AbsoluteFill style={{background: '#000', opacity: fadeIn}} /> : null}
		</>
	);
};
