// 1. THE CONFESSION - a dim room; an old woman's hands pour coffee, a man's hands round the cup; we don't see who he
// is talking to. "I have to tell you something. And when I've finished, you can decide what to do with me."
import React from 'react';
import {Faisal, JACKET, Mother} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {Dark, Glow} from '../stick/props';
import {TitleCard} from './common';

export const SEAT = {mother: 640, faisal: 1270};

export const Open: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		// out of the dark: the tray, an old woman's hand pours from the dallah (her face out of the frame)
		shot(0, 'majlis_old', 2.5, 2.6, [900, 900], [900, 905], {light: 'dim', tag: 'pour'}),
		// "I have to tell you something..." - his face, half in shadow
		shot(T('faisal_001_tell', 0.2), 'majlis_old', 2.7, 2.9, [SEAT.faisal, 560], [SEAT.faisal, 555], {light: 'dim', tag: 'him'}),
		ui(at('title'), (fl, d) => <TitleCard f={fl} d={d} />),
	];
	const world = (s: Shot) => {
		const fd = talk('faisal');
		return (
			<g>
				<Glow cx={170} cy={300} r={420} color="#ffcf8a" k={0.3} />
				<Person is={Mother} name="mother" x={SEAT.mother} y={GEO.majlis.floor} s={1.7} pose="sit" frame={f} look={[1, 0.2]} arms="lap" noqa />
				<Person is={Faisal} name="faisal" x={SEAT.faisal} y={GEO.majlis.floor} s={1.7} pose="sit" frame={f} look={[-1, 0.15]} open={JACKET} talk={fd.talk} viseme={fd.viseme} brows="sad" mouth="flat" eyes={s.tag === 'him' ? 'dot' : 'dot'} prop="finjan" arms={{l: [10, 0], r: [30, -90]}} noqa={s.tag === 'pour'} edge />
				<Dark k={1 - ramp(t, 0.2, 1.6)} />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
