// 3. MARIAM - "Please, uncle. My mother is waiting for me. It isn't far." She gets in the back; he gives her his
// jacket. "What's your name?" "Mariam." "What are you doing out here alone, Mariam?" "Waiting for someone to stop."
import React from 'react';
import {JACKET, Mariam} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {Car, Glow} from '../stick/props';
import {CarHeads, InCar} from './common';
import {STOP_X} from './Road';

const B = GEO.bend;
const C = GEO.car;

export const Girl: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tGive = T('faisal_008_back', 0.55);
	const shots: Shot[] = [
		// "Please, uncle. My mother is waiting for me." - at his window, over the roof of the car
		shot(T('mariam_001_please'), 'bend_night', 2.4, 2.5, [B.girl[0], 640], [B.girl[0], 635], {tag: 'out'}),
		// she gets into the back
		shot(at('door'), 'bend_night', 1.4, 1.4, [STOP_X, 690], [STOP_X, 690], {tag: 'out'}),
		// "She got into the back seat. She was shaking with cold, so I gave her my jacket."
		shot(T('faisal_008_back'), 'car_inside_night', 1.05, 1.1, [900, 560], [920, 560], {tag: 'in'}),
		// "What's your name?" / "Mariam."
		shot(T('faisal_009_name'), 'car_inside_night', 2.3, 2.4, [C.front[0] - 20, 490], [C.front[0] - 20, 490], {tag: 'in'}),
		shot(T('mariam_002_mariam'), 'car_inside_night', 2.4, 2.5, [C.back[0] + 40, 540], [C.back[0] + 40, 540], {tag: 'in'}),
		shot(T('faisal_010_alone'), 'car_inside_night', 2.3, 2.4, [C.front[0] - 20, 490], [C.front[0] - 20, 490], {tag: 'in'}),
		// "Waiting for someone to stop."
		shot(T('mariam_003_waiting'), 'car_inside_night', 2.6, 2.9, [C.back[0] + 40, 530], [C.back[0] + 40, 525], {tag: 'in'}),
	];
	const world = (s: Shot) => {
		const md = talk('mariam');
		const fd = talk('faisal');
		if (s.tag === 'out') {
			// she steps from the pylon to the back door and is gone into the car
			const k = ramp(t, at('door'), at('door') + 0.9);
			const gx = B.girl[0] + (STOP_X - 110 - B.girl[0]) * k;
			const door = ramp(t, at('door') + 0.05, at('door') + 0.4) * (1 - ramp(t, at('door') + 0.95, at('door') + 1.2));
			return (
				<g>
					<Glow cx={B.girl[0]} cy={B.girl[1] - 120} r={260} color="#fff4c8" k={0.3} />
					{k < 0.98 ? <Person is={Mariam} name="mariam" x={gx} y={B.girl[1]} s={0.77} frame={f} look={[-1, 0.2]} talk={md.talk} viseme={md.viseme} eyes="dot" mouth="flat" arms="down" overlapOk opacity={1 - ramp(t, at('door') + 0.6, at('door') + 0.95)} /> : null}
					<Car x={STOP_X} y={B.road} s={0.78} frame={f} lights brake door={door} inside={<CarHeads f={f} driver={{look: [-0.4, -0.2], talk: fd.talk, viseme: fd.viseme}} />} id="g1" />
				</g>
			);
		}
		// inside: he turns, holds his jacket back to her; then she is wearing it
		const turned = t < end('faisal_010_alone') + 0.3 ? 1 : 0;
		const given = t > tGive;
		return (
			<InCar
				f={f}
				t={t}
				speed={0}
				jacketOn={given ? 'mariam' : 'driver'}
				driver={{look: turned ? [-1, 0] : [1, 0], turn: turned ? -0.3 : 0.25, talk: fd.talk, viseme: fd.viseme, brows: 'flat', mouth: 'flat', arms: !given && t > T('faisal_008_back', 0.25) ? {l: [-105, 10], r: [70, 35]} : undefined}}
				back={{look: [1, -0.05], talk: md.talk, viseme: md.viseme, eyes: 'dot', mouth: 'flat', brows: 'flat'}}
			/>
		);
	};
	void JACKET;
	return <Shots shots={shots} world={(s) => world(s)} />;
};
