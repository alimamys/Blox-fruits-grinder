// 8. AFTER - his father meets him at the station. Grandpa doesn't hug him goodbye; doesn't look at him at all. He never
// went back. That winter Grandpa died and left the letter. After Dad read it, he never once let him hold his baby sister.
import React from 'react';
import {Boy, Dad, Grandpa} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, gait, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {Dark} from '../stick/props';

const S = GEO.station;

export const After: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tGo = T('kenta_036_never', 0.0);
	const tSis = at('kenta_037_sister');
	const shots: Shot[] = [
		// the little station: his father waiting; Grandpa standing back
		shot(0, 'station_day', 1.0, 1.04, [960, 600], [960, 600], {tag: 'st'}),
		// "Grandpa didn't hug me goodbye. He didn't look at me at all."
		shot(T('kenta_035_station', 0.45), 'station_day', 2.0, 2.1, [440, 700], [440, 700], {tag: 'st'}),
		// "I never went back. That winter, Grandpa died, and left this letter."
		shot(tGo, 'station_day', 1.0, 1.08, [960, 600], [700, 620], {tag: 'st', light: 'grey'}),
		// "After Dad read it, he never once let me hold my baby sister." - in the city: Dad holds the baby, turns away
		shot(tSis, 'apartment_night', 1.4, 1.5, [800, 560], [820, 560], {tag: 'sis', light: 'dim'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'sis') {
			const turn = ramp(t, tSis + 1.4, tSis + 2.0);
			return (
				<g>
					<Person is={Boy} name="boy" x={620} y={GEO.apt.floor} s={1.75} frame={f} look={[1, -0.3]} arms={turn < 0.5 ? 'handsForward' : 'down'} mouth="flat" child />
					<Person is={Dad} name="dad" x={980} y={GEO.apt.floor} s={1.8} frame={f} turn={turn > 0.5 ? 0.7 : -0.2} back={turn > 0.5} look={[-1, 0.3]} arms="hold" brows="worried" mouth="flat" />
					{turn < 0.5 ? <g><ellipse cx={985} cy={GEO.apt.floor - 345} rx={46} ry={30} fill="#f0ece4" stroke="#141414" strokeWidth={4} /><circle cx={962} cy={GEO.apt.floor - 352} r={16} fill="#efcdb0" stroke="#141414" strokeWidth={3} /></g> : null}
					<Dark k={ramp(t, end('kenta_037_sister') - 0.3, end('kenta_037_sister') + 0.4)} />
				</g>
			);
		}
		const w = walk(t, tGo + 0.4, tGo + 4.5, 0, 1300, 1.5);
		const g = gait(w);
		return (
			<g>
				<Person is={Grandpa} name="grandpa" x={380} y={S.platform - 10} s={1.55} frame={f} turn={-0.6} look={[-1, 0.3]} arms="down" brows="sad" mouth="flat" />
				<Person is={Boy} name="boy" x={980 + w.x} y={S.platform} s={1.5} frame={f} look={t < tGo ? [-1, 0] : [1, 0]} arms="down" mouth="flat" child {...g} edge />
				<Person is={Dad} name="dad" x={1260 + w.x} y={S.platform} s={1.6} frame={f} look={[-1, 0]} arms="down" brows="worried" mouth="flat" {...g} edge />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
