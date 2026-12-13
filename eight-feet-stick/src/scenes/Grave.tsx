// 8. THE GRAVE - stones in the sand; hers has a name and a date; on top of it, folded neatly, his jacket. "I read the
// date. Then I read it again."
import React from 'react';
import {Faisal} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {FoldedJacket} from '../stick/props';
import {GraveClose} from './common';

const G = GEO.cemetery;

export const Grave: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const t28 = T('faisal_028_date');
	const shots: Shot[] = [
		// "She told me where Mariam was buried. I don't know why I went."
		shot(T('faisal_025_buried'), 'cemetery_day', 1.0, 1.05, [960, 560], [960, 580], {tag: 'g'}),
		// "The graves there are just stones in the sand. Hers had a name, and a date."
		shot(T('faisal_026_stones'), 'cemetery_day', 1.5, 1.7, [1060, 740], [1020, 760], {tag: 'g'}),
		// "On top of it, folded neatly, was my jacket."
		shot(T('faisal_027_folded'), 'cemetery_day', 3.2, 3.5, [960, 930], [960, 935], {tag: 'g'}),
		// "I read the date. Then I read it again."
		ui(t28, (fl, d) => <GraveClose f={fl} d={d} zoom={ramp(fl / 24, 0.3, d / 24)} />),
	];
	const world = () => (
		<g>
			<FoldedJacket x={960} y={978} s={1.15} />
			<Person is={Faisal} name="faisal" x={1290} y={G.ground} s={1.25} frame={f} turn={-0.3} look={[-1, 0.5]} brows="worried" mouth="flat" arms="down" overlapOk edge />
		</g>
	);
	void t;
	return <Shots shots={shots} world={() => world()} />;
};
