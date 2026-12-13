// 4. THE BEND - she watches the road like she knows every stone of it; "There's a bend coming. Slow down, please.
// People always drive too fast here." Round the bend, slowly; her hand flat against the glass.
import React from 'react';
import {GEO, lerp, ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {Car} from '../stick/props';
import {CarHeads, HeadlightPool, InCar} from './common';

const C = GEO.car;
const B = GEO.bend;

export const Drive: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tBend = at('bend');
	const shots: Shot[] = [
		// "She didn't talk much. She watched the road through the window..."
		shot(T('faisal_011_quiet'), 'car_inside_night', 1.05, 1.1, [880, 560], [920, 560], {tag: 'in'}),
		// "There's a bend coming. Slow down, please."
		shot(T('mariam_004_bend'), 'car_inside_night', 2.4, 2.6, [C.back[0] + 40, 530], [C.back[0] + 40, 525], {tag: 'in'}),
		// round the bend, slowly - from outside: her pale face and her hand flat on the back window
		shot(tBend, 'bend_night', 1.15, 1.2, [1000, 640], [1250, 640], {tag: 'out'}),
		shot(T('faisal_012_slowed', 0.35), 'bend_night', 2.6, 2.6, [1350, 700], [1450, 700], {tag: 'out', track: undefined}),
	];
	const world = (s: Shot) => {
		const md = talk('mariam');
		if (s.tag === 'in') return <InCar f={f} t={t} speed={t > T('mariam_004_bend', 0.6) ? 0.5 : 1} back={{talk: md.talk, viseme: md.viseme, look: [0.8, -0.1], eyes: 'dot', mouth: 'flat'}} driver={{look: [1, 0], brows: 'flat'}} />;
		// the car rolls slowly past the pylon
		const k = ramp(t, tBend, end('faisal_012_slowed') + 0.4);
		const x = lerp(400, 1700, k);
		const hand = ramp(t, tBend + 0.8, tBend + 1.3);
		return (
			<g>
				<HeadlightPool x={x} y={B.road - 10} s={0.78} />
				<Car x={x} y={B.road} s={0.78} frame={f} dist={x} lights inside={<CarHeads f={f} back={{look: [-0.2, 0.1], eyes: 'dot', mouth: 'flat'}} hand={hand} />} id="d1" />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
