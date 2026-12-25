// 5. FLOOR TEN - the doors open on his own building: silent, every door open, a red sky. No cars, no lights, no city.
// He shouts; nothing, not even an echo. Down the stairs to the fifth floor: their door open, the rice cooker on, Mum's
// note faded. His phone: 1:20, no signal, her text at the top. He types yes. It won't send.
import React from 'react';
import {Minjun} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {gait, lerp, ramp, shot, Shots, ui, useStick, walk, type Shot} from '../stick/kit';
import {FridgeNote, NoteUI, PhoneUI, Shoes} from '../stick/lift';
import {Glow} from '../stick/props';
import {corridorS, FL, FLAT, FrontWall, OpenDoor, stairY} from './common';

export const Ten: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const t10 = at('open10');
	const tShout = at('shout');
	const tStairs = at('stairs');
	const shots: Shot[] = [
		shot(0, 'lift_doors', 1.0, 1.12, [960, 540], [960, 560], {light: 'lift', tag: 'doors', insets: [{set: 'corridor_red', rect: [656, 203, 1264, 904], at: [1015, 600], z: 1.25}]}),
		shot(at('mj_022_building'), 'corridor_red', 1.15, 1.25, [880, 640], [860, 650], {tag: 'corr'}),
		shot(T('mj_022_building', 0.55), 'corridor_red', 2.4, 2.5, [560, 860], [580, 850], {tag: 'shoes'}),
		shot(at('mj_023_empty'), 'city_red', 1.06, 1.0, [900, 540], [1020, 540], {tag: 'city'}),
		shot(tShout, 'corridor_red', 1.7, 1.75, [860, 560], [860, 560], {tag: 'corr'}),
		shot(at('mj_024_shouted'), 'corridor_red', 1.0, 1.0, [960, 540], [960, 540], {tag: 'far'}),
		shot(tStairs, 'stairs_red', 1.0, 1.05, [960, 540], [1000, 560], {tag: 'stairs'}),
		shot(T('mj_025_home', 0.2), 'flat_kitchen', 1.0, 1.06, [1000, 560], [960, 560], {light: 'redlit', tag: 'flat'}),
		ui(at('faded'), (fl, d) => <NoteUI f={fl} d={d} faded={1} light="red" />),
		ui(at('mj_026_phone'), (fl, d) => <PhoneUI f={fl} d={d} time="1:20" signal={false} red msg={false} />),
		ui(at('phone10'), (fl, d) => <PhoneUI f={fl} d={d} time="1:20" signal={false} red />),
		ui(at('mj_026c_yes'), (fl, d) => <PhoneUI f={fl} d={d} time="1:20" signal={false} red typed={Math.min(1, fl / (d * 0.6))} />),
		ui(at('unsent'), (fl, d) => <PhoneUI f={fl} d={d} time="1:20" signal={false} red unsent={Math.min(1, fl / 10)} />),
	];
	const world = (s: Shot) => {
		if (s.tag === 'doors') return <FrontWall f={f} open={ramp(t, t10 + 0.3, t10 + 2.2)} floor={10} />;
		if (s.tag === 'city') return <rect x={0} y={0} width={1920} height={1080} fill="#3a0000" opacity={0.28} />;
		const shoes = (
			<g>
				<Shoes x={460} y={906} s={1.4} />
				<Shoes x={626} y={808} s={0.95} color="#5a3a2a" />
				<Shoes x={728} y={748} s={0.65} color="#2a3a5a" />
			</g>
		);
		if (s.tag === 'corr' || s.tag === 'shoes' || s.tag === 'far') {
			const y = s.tag === 'far' ? 760 : 1010;
			const shouting = t > tShout && t < tShout + 1.2;
			return (
				<g>
					{shoes}
					<Person is={Minjun} name="minjun" x={s.tag === 'far' ? 1010 : 860} y={y} s={corridorS(y)} frame={f} small={s.tag === 'far'} turn={shouting ? 0.5 : -0.1} look={t < at('mj_023_empty') ? [Math.sin(t * 0.9) * 0.8, 0] : [0.6, 0]} eyes={shouting ? 'wide' : 'dot'} brows="worried" mouth={shouting ? 'shout' : 'flat'} arms={shouting ? 'handsForward' : 'down'} />
				</g>
			);
		}
		if (s.tag === 'stairs') {
			const w = walk(t, tStairs + 0.2, T('mj_025_home', 0.2), 120, 1780, 1.34);
			return <Person is={Minjun} name="minjun" edge x={w.x} y={stairY(w.x)} s={1.34} frame={f} {...gait(w)} brows="worried" mouth="flat" arms="down" />;
		}
		// the flat under the red sky: the door open, the cooker light on, the note on the fridge
		return (
			<g>
				<OpenDoor r={FL.front} k={1} dark="#1a0303" />
				<Glow cx={1040} cy={520} r={40} color="#ff4a2a" k={0.9} />
				<FridgeNote x={300} y={370} s={0.9} faded={1} />
				<Person is={Minjun} name="minjun" x={lerp(1500, 1120, ramp(t, s.t, s.t + 2))} y={FLAT.floor + 20} s={FLAT.boyS} frame={f} turn={-0.4} look={[-0.9, -0.1]} brows="worried" mouth="flat" arms="down" />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
