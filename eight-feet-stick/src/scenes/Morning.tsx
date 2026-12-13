// 7. THE MORNING - the house older by day; an old woman in a black abaya opens the door; "Your daughter Mariam borrowed
// my jacket last night." She points at the wall: the photograph - the same girl, the same white dress. "My daughter
// died twenty years ago. Last night was twenty years exactly."
import React from 'react';
import {Faisal, Mother} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {Photo} from './common';

const H = GEO.house;
const M = GEO.majlis;
const DOOR_X = (H.door[0] + H.door[2]) / 2;

export const Morning: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tKnock = at('knock');
	const tOpen = tKnock + 0.9;
	const tIn = T('faisal_023_wall', 0.45);
	const [fx0, fy0, fx1, fy1] = M.frame;
	const shots: Shot[] = [
		// "This morning, the house looked older..."
		shot(at('day'), 'house_day', 1.0, 1.06, [960, 560], [960, 580], {tag: 'out'}),
		// he knocks; the door opens; an old woman
		shot(tKnock, 'house_day', 1.9, 2.0, [DOOR_X + 60, 660], [DOOR_X + 60, 660], {tag: 'out'}),
		// "Good morning, mother. Your daughter Mariam borrowed my jacket last night."
		shot(T('faisal_022_jacket'), 'house_day', 2.6, 2.7, [DOOR_X + 110, 660], [DOOR_X + 110, 660], {tag: 'out'}),
		// "She didn't answer. She stepped aside, and pointed at the wall."
		shot(T('faisal_023_wall'), 'house_day', 2.4, 2.5, [DOOR_X + 20, 665], [DOOR_X + 20, 665], {tag: 'out'}),
		shot(tIn, 'majlis_old', 1.2, 1.3, [960, 520], [960, 480], {tag: 'in', light: 'warm'}),
		// "There was a photograph. The same girl. The same white dress."
		shot(T('faisal_024_photo', 0.2), 'majlis_old', 2.6, 3.6, [(fx0 + fx1) / 2, (fy0 + fy1) / 2], [(fx0 + fx1) / 2, (fy0 + fy1) / 2 - 10], {tag: 'photo', light: 'warm'}),
		// "My daughter died twenty years ago..."
		shot(T('mother_001_died'), 'majlis_old', 2.6, 2.7, [1320, 520], [1320, 515], {tag: 'in', light: 'warm'}),
		shot(T('mother_002_bend', 0.5), 'majlis_old', 1.3, 1.35, [960, 540], [960, 540], {tag: 'in', light: 'warm'}),
		shot(T('mother_003_light'), 'majlis_old', 2.8, 3.0, [1320, 520], [1320, 515], {tag: 'in', light: 'warm'}),
	];
	const world = (s: Shot) => {
		const fd = talk('faisal');
		const md = talk('mother');
		if (s.tag === 'photo') return <Photo f={f} />;
		if (s.tag === 'in')
			return (
				<g>
					<Photo f={f} />
					<Person is={Faisal} name="faisal" x={640} y={M.floor + 60} s={1.55} frame={f} turn={0.3} look={t > T('mother_001_died') ? [1, 0] : [0.5, -0.6]} brows={t > at('photo') ? 'worried' : 'flat'} eyes={t > at('photo') ? 'wide' : 'dot'} mouth="flat" arms="down" overlapOk />
					<Person is={Mother} name="mother" x={1320} y={M.floor + 60} s={1.5} frame={f} turn={-0.3} look={[-1, 0]} talk={md.talk} viseme={md.viseme} brows="sad" mouth="frown" arms={t < T('mother_001_died') ? 'pointLeft' : 'down'} overlapOk />
				</g>
			);
		// outside: he walks up the track to the door, knocks; she opens it and stands in the doorway; she steps aside
		const w = walk(t, at('day') + 0.3, tKnock - 0.1, 1500, DOOR_X + 130, 1.2);
		const open = ramp(t, tOpen, tOpen + 0.4);
		const aside = ramp(t, T('faisal_023_wall', 0.1), T('faisal_023_wall', 0.4));
		const [dx0, dy0, dx1, dy1] = H.door;
		return (
			<g>
				{open > 0 ? (
					<g>
						<rect x={dx0} y={dy0} width={dx1 - dx0} height={dy1 - dy0} fill="#1a1410" />
						<rect x={dx0} y={dy0} width={(dx1 - dx0) * (1 - 0.82 * open)} height={dy1 - dy0} fill="#6d6356" stroke="#141414" strokeWidth={5} />
						<Person is={Mother} name="mother" x={DOOR_X + 8 - 50 * aside} y={dy1} s={0.66} frame={f} look={[1, 0]} talk={md.talk} viseme={md.viseme} brows="flat" mouth="flat" arms={aside > 0.5 ? 'pointLeft' : 'down'} overlapOk />
					</g>
				) : null}
				<Person is={Faisal} name="faisal" x={w.x} y={H.ground + 30} s={0.72} frame={f} pose={w.moving ? 'walk' : 'stand'} turn={w.moving ? -0.8 : -0.4} phase={w.phase} look={[-1, -0.1]} talk={fd.talk} viseme={fd.viseme} arms={t > tKnock && t < tKnock + 0.8 ? {l: [10, 0], r: [100, -60]} : 'down'} mouth="flat" overlapOk />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
