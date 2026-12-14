// 2. THE VILLAGE - summer 2006: rice fields, the mountains; the one bus a day pulls away and leaves a boy of twelve
// with his grandparents. On every road into the village, one huge old pine tree.
import React from 'react';
import {Boy, Grandma, Grandpa} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {gait, GEO, lerp, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {Bus, Pine} from '../stick/eight';

const V = GEO.village;

export const Village: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tWalk = T('kenta_007_safe', 0.0);
	const shots: Shot[] = [
		// the village in summer; the bus pulls away
		shot(0, 'village_day', 1.0, 1.06, [960, 560], [930, 560], {tag: 'wide'}),
		// "I was twelve. Every summer..." - the boy and his grandparents by the road
		shot(T('kenta_005_twelve', 0.35), 'village_day', 1.6, 1.7, [640, 700], [660, 700], {tag: 'them'}),
		// "...and on every road into the village, one huge old pine tree."
		shot(T('kenta_006_pines', 0.45), 'village_day', 1.6, 1.8, [1400, 640], [V.pine[0], 600], {tag: 'pine'}),
		// a slow tilt up the old trunk to the crown
		shot(at('pine'), 'village_day', 2.0, 2.1, [V.pine[0], 700], [V.pine[0], 500], {tag: 'pine'}),
		// "Grandma said they kept the village safe. I never asked from what." - they walk past it; it stays
		shot(tWalk, 'village_day', 1.5, 1.55, [1250, 700], [1350, 700], {tag: 'walk'}),
	];
	const world = (s: Shot) => {
		const bx = lerp(820, 2600, ramp(t, 0.4, 6.5));
		const w = walk(t, tWalk + 0.3, tWalk + 6, 700, 1720, 1.3);
		const g = gait(w);
		const x0 = s.tag === 'walk' ? w.x : 700;
		return (
			<g>
				<Pine x={V.pine[0]} y={V.pine[1]} s={0.9} frame={f} />
				<Person is={Grandpa} name="grandpa" edge={s.tag === 'walk' || s.tag === 'pine'} x={x0 - 150} y={V.road + 10} s={1.25} frame={f} look={[1, 0]} arms="down" {...(s.tag === 'walk' ? g : {})} />
				<Person is={Grandma} name="grandma" edge={s.tag === 'walk' || s.tag === 'pine'} x={x0 - 290} y={V.road + 10} s={1.2} frame={f} look={[1, 0]} arms={s.tag === 'walk' ? 'down' : 'folded'} {...(s.tag === 'walk' ? g : {})} />
				<Person is={Boy} name="boy" edge={s.tag === 'walk' || s.tag === 'pine'} x={x0} y={V.road + 10} s={1.3} frame={f} look={s.tag === 'walk' ? [1, 0] : [0.6, -0.2]} arms="down" child {...(s.tag === 'walk' ? g : {})} />
				{bx < 2500 ? <Bus x={bx} y={V.road + 4} s={0.95} frame={f} dist={bx} /> : null}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
