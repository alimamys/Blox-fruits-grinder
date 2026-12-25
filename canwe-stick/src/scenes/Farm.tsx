// 2. THE FARMHOUSE - a lonely white farmhouse in the snow; Sarah, sixteen, babysitting for the Dales for the first time;
// Mrs Dale in her coat with baby Lily: the phone, the number on the fridge, "keep the kitchen door shut and you'll stay
// warm". Nobody for ten miles. Two doors: a plain one to the house, an old one with frosted glass - to the yard, she assumed.
import React from 'react';
import {Dale, Sarah} from '../components/characters/Cast';
import {Baby, OpenLeaf, Snow} from '../stick/canwe';
import {Person} from '../stick/goat';
import {gait, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {BackGlass, KD, KIT} from './common';

export const Farm: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tGo = T('sa_006_nobody', 0.05);
	const shots: Shot[] = [
		shot(0, 'farm_day', 1.0, 1.12, [960, 540], [960, 520], {tag: 'farm'}),
		shot(at('sa_004_sixteen'), 'kitchen_day', 1.25, 1.32, [760, 560], [780, 560], {tag: 'sixteen'}),
		shot(at('sa_005_cold'), 'farm_day', 1.35, 1.5, [1050, 600], [1050, 580], {tag: 'cold'}),
		shot(at('porch'), 'kitchen_day', 1.05, 1.1, [760, 560], [760, 560], {tag: 'dale'}),
		shot(at('sa_007_doors'), 'kitchen_day', 1.4, 1.4, [560, 540], [1450, 520], {tag: 'doors'}),
		shot(at('dusk'), 'farm_night', 1.0, 1.08, [960, 560], [980, 540], {tag: 'dusk'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'farm' || s.tag === 'cold') return null;
		if (s.tag === 'dusk') return null;
		const dd = talk('dale');
		const sd = talk('sarah');
		const glass = <BackGlass f={f} g={KD} id={`f_${s.tag}`} kids={false} />;
		if (s.tag === 'sixteen') {
			return (
				<g>
					{glass}
					<Person is={Sarah} name="sarah" x={780} y={KIT.y} s={KIT.sarah} frame={f} turn={0.1} look={[0, 0]} brows="raised" mouth="smile" arms="hipsHands" talk={0 * sd.talk} />
				</g>
			);
		}
		// Mrs Dale with the baby, telling her where everything is; then she hands Lily over and goes out through the house
		const handed = t > at('sa_006_nobody') - 0.4;
		const dw = walk(t, tGo, tGo + 2.0, 960, 250, KIT.dale);
		const doorK = s.tag === 'dale' ? ramp(t, tGo + 1.2, tGo + 1.6) * (1 - ramp(t, tGo + 2.3, tGo + 2.7)) : 0;
		const daleIn = s.tag === 'dale' && t < tGo + 2.1;
		const pointPhone = t > T('dale_001_lily', 0.3) && t < T('dale_001_lily', 0.6);
		const pointFridge = t > T('dale_001_lily', 0.65) && t < end('dale_001_lily');
		const pointDoor = t > T('dale_002_draughty', 0.25) && t < T('dale_002_draughty', 0.65);
		const sx = 600;
		return (
			<g>
				{glass}
				<OpenLeaf r={[KD.door[0] + 14, KD.door[1] + 14, KD.door[2] - 14, KD.door[3]]} k={doorK} />
				{daleIn ? (
					<g>
						<Person is={Dale} name="dale" overlapOk x={dw.moving ? dw.x : t >= tGo + 2.0 ? 250 : 960} y={KIT.y} s={KIT.dale} frame={f} {...gait(dw)} turn={dw.moving ? -0.8 : -0.25} look={pointFridge ? [1, 0] : [-0.8, 0]} brows="raised" mouth="smile" talk={dd.talk} viseme={dd.viseme} arms={pointPhone || pointDoor ? 'pointLeft' : pointFridge ? 'point' : handed ? 'relaxed' : 'hug'} />
						{!handed ? <Baby x={950} y={KIT.y - 175 * KIT.dale} s={1.05} frame={f} flip /> : null}
					</g>
				) : null}
				<Person is={Sarah} name="sarah" x={s.tag === 'doors' ? 800 : sx} y={KIT.y} s={KIT.sarah} frame={f} turn={s.tag === 'doors' ? 0.35 : 0.3} look={s.tag === 'doors' ? [lookPan(t, at('sa_007_doors'), end('sa_007_doors')), 0] : [0.7, 0]} brows={s.tag === 'doors' ? 'flat' : 'raised'} mouth={s.tag === 'doors' ? 'flat' : 'smile'} arms={handed ? 'hug' : 'down'} talk={0 * sd.talk} />
				{handed ? <Baby x={(s.tag === 'doors' ? 800 : sx) + 18} y={KIT.y - 175 * KIT.sarah} s={1.05} frame={f} /> : null}
			</g>
		);
	};
	const over = (s: Shot) => (s.tag === 'cold' ? <Snow t={t} n={70} wind={160} k={0.8} /> : s.tag === 'farm' ? <Snow t={t} n={30} wind={120} k={0.5} /> : s.tag === 'dusk' ? <Snow t={t} n={60} wind={50} k={0.8} /> : null);
	return <Shots shots={shots} world={(s) => world(s)} over={over} />;
};

/** her eyes follow the camera from the plain door on the left to the glass door on the right */
const lookPan = (t: number, a: number, b: number) => -0.9 + 1.9 * Math.max(0, Math.min(1, (t - a) / Math.max(0.1, b - a)));
