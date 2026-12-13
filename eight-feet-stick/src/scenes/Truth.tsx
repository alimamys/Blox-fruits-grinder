// 10. THE TRUTH - "She asked me for one thing. To stop, and take her home." The picture pulls back: the dim room is her
// mother's majlis; she has heard everything. "Last night, she came home and sat with me until morning... She said a
// kind man stopped for her." "Twenty years I prayed to see your face..." "But you will drive her home. Every year."
import React from 'react';
import {Faisal, JACKET, Mother} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, shot, Shots, useStick, type Shot} from '../stick/kit';
import {Glow} from '../stick/props';
import {Photo} from './common';
import {SEAT} from './Open';

export const Truth: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		// "She didn't scream at me. She didn't hurt me..."
		shot(T('faisal_034_asked'), 'majlis_old', 2.7, 2.8, [SEAT.faisal, 560], [SEAT.faisal, 555], {light: 'dim'}),
		// "Twenty years ago, I didn't stop. Last night, she made sure I did."
		shot(T('faisal_035_made'), 'majlis_old', 3.0, 3.2, [SEAT.faisal, 550], [SEAT.faisal, 545], {light: 'dim'}),
		// the pull-back: her mother has been sitting across from him all along
		shot(at('reveal'), 'majlis_old', 3.0, 1.05, [SEAT.faisal, 550], [950, 560], {light: 'dim'}),
		// "So that's why I came back to your house..."
		shot(T('faisal_036_here'), 'majlis_old', 1.6, 1.7, [960, 600], [960, 600], {light: 'dim'}),
		shot(at('silence'), 'majlis_old', 1.05, 1.05, [950, 560], [950, 560], {light: 'dim'}),
		// her answer
		shot(T('mother_004_sat'), 'majlis_old', 2.7, 2.8, [SEAT.mother, 560], [SEAT.mother, 555], {light: 'dim'}),
		shot(T('mother_006_face'), 'majlis_old', 2.6, 2.7, [SEAT.faisal, 560], [SEAT.faisal, 560], {light: 'dim', tag: 'react'}),
		shot(T('mother_006_face', 0.55), 'majlis_old', 2.8, 2.9, [SEAT.mother, 555], [SEAT.mother, 555], {light: 'dim'}),
		shot(T('mother_007_police'), 'majlis_old', 2.8, 3.3, [SEAT.mother, 550], [SEAT.mother, 545], {light: 'dim'}),
	];
	const world = () => {
		const fd = talk('faisal');
		const md = talk('mother');
		return (
			<g>
				<Glow cx={170} cy={300} r={420} color="#ffcf8a" k={0.3} />
				<Photo f={f} />
				<Person is={Mother} name="mother" x={SEAT.mother} y={GEO.majlis.floor} s={1.7} pose="sit" frame={f} look={[1, 0.05]} talk={md.talk} viseme={md.viseme} brows={t > at('mother_006_face') ? 'sad' : 'flat'} mouth="flat" eyes={t > T('mother_007_police') ? 'squint' : 'dot'} arms="lap" edge />
				<Person is={Faisal} name="faisal" x={SEAT.faisal} y={GEO.majlis.floor} s={1.7} pose="sit" frame={f} look={[-1, 0.1]} talk={fd.talk} viseme={fd.viseme} brows="sad" mouth="flat" eyes={t > at('reveal') && t < T('faisal_036_here') ? 'dot' : 'dot'} open={JACKET} arms="lap" tears={t > T('mother_005_kind') ? 0.6 : 0} edge />
			</g>
		);
	};
	return <Shots shots={shots} world={() => world()} />;
};
