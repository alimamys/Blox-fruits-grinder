// 2. STAR ALLEY - 1981: a hole in the wall on 82nd Avenue, ten cabinets, sticky carpet, Mr Pike making change. Kev,
// Marcy and Danny, twelve. "There's a new one!" An eleventh cabinet in the back corner, black; nobody saw it come in.
// Mr Pike didn't order it, doesn't remember plugging it in. "It's already got credits on it." Nobody left it alone.
import React from 'react';
import {DannyKid, Kev, Marcy, Pike} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {ramp, shot, Shots, useStick, walk, gait, type Shot} from '../stick/kit';
import {ADULT, Cabinet, Counter, FEET, KID} from './common';

/** Mr Pike behind the change counter */
export const PikeAtCounter: React.FC<{f: number; talk?: any; look?: [number, number]; brows?: any; plate?: string; arms?: any}> = ({f, talk, look = [0.6, 0.1], brows = 'flat', plate = 'arcade_day', arms = 'folded'}) => (
	<g>
		<Person is={Pike} name="pike" x={210} y={730} s={ADULT} frame={f} turn={0.3} look={look} eyes="dot" brows={brows} mouth="flat" arms={arms} talk={talk?.talk} viseme={talk?.viseme} noqa />
		<Counter plate={plate} />
	</g>
);

export const ArcadeScene: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(0, 'arcade_day', 1.0, 1.06, [960, 540], [980, 540], {tag: 'a'}),
		shot(at('dn_006_lived'), 'arcade_day', 1.55, 1.6, [860, 520], [880, 520], {tag: 'a'}),
		shot(at('kv_001_new'), 'arcade_day', 1.8, 1.85, [1300, 500], [1320, 500], {tag: 'a'}),
		shot(at('corner'), 'arcade_day', 1.6, 1.75, [1600, 520], [1680, 500], {tag: 'b'}),
		shot(at('dn_008_order'), 'arcade_day', 2.3, 2.4, [260, 440], [260, 440], {tag: 'b'}),
		shot(at('mc_001_credits'), 'arcade_day', 1.9, 2.0, [1600, 500], [1620, 500], {tag: 'b'}),
		shot(at('dn_009_alone'), 'arcade_day', 1.15, 1.2, [1300, 540], [1360, 540], {tag: 'c'}),
	];
	const world = (s: Shot) => {
		const kt = talk('kev');
		const mt = talk('marcy');
		const pt = talk('pike');
		if (s.tag === 'a') {
			// three kids at the cabinets, backs to us; Kev runs over to the corner and shouts
			const kw = walk(t, at('kv_001_new') - 1.2, at('kv_001_new') - 0.1, 1080, 1500);
			const shouting = t > at('kv_001_new') - 0.2;
			return (
				<g>
					<PikeAtCounter f={f} />
					<Person is={DannyKid} name="danny" x={760} y={FEET} s={KID} frame={f} back turn={0} look={[0, -0.2]} eyes="dot" mouth="flat" arms={shouting ? 'down' : 'hold'} noqa />
					<Person is={Marcy} name="marcy" x={940} y={FEET} s={KID} frame={f} back turn={0} look={[0, -0.2]} eyes="dot" mouth="flat" arms="hold" noqa />
					<Person is={Kev} name="kev" x={kw.x} y={FEET} s={KID} frame={f} {...gait(kw)} back={!shouting && !kw.moving} turn={shouting ? -0.6 : kw.moving ? 0.8 : 0} look={shouting ? [-1, -0.1] : [0, -0.2]} eyes={shouting ? 'wide' : 'dot'} brows={shouting ? 'raised' : 'flat'} mouth={shouting ? 'grin' : 'flat'} arms={shouting ? 'wave' : 'hold'} talk={kt.talk} viseme={kt.viseme} noqa />
				</g>
			);
		}
		// the black cabinet is in the corner now; the kids crowd round it; Mr Pike shrugs at the counter
		const crowd = s.tag === 'c' ? 1 : ramp(t, at('corner') + 0.3, at('corner') + 2.2);
		return (
			<g>
				<Cabinet t={t} frame={f} />
				<PikeAtCounter f={f} talk={pt} look={pt.talk ? [0.8, 0] : [1, -0.1]} brows={t > at('dn_008_order') ? 'worried' : 'flat'} arms={pt.talk ? 'shrug' : 'folded'} />
				<Person is={Kev} name="kev" x={1480} y={FEET} s={KID} frame={f} turn={0.6} look={[1, -0.3]} eyes="wide" brows="raised" mouth="o" arms="down" noqa />
				<Person is={Marcy} name="marcy" x={1300 + 260 * crowd} y={FEET + 6} s={KID} frame={f} turn={0.5} look={[1, -0.4]} eyes="dot" brows="raised" mouth={mt.talk ? 'open' : 'faint'} arms={mt.talk ? 'point' : 'down'} talk={mt.talk} viseme={mt.viseme} noqa />
				<Person is={DannyKid} name="danny" x={1120 + 240 * crowd} y={FEET + 12} s={KID} frame={f} turn={0.55} look={[1, -0.35]} eyes="wide" brows="raised" mouth="faint" arms="down" noqa />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
