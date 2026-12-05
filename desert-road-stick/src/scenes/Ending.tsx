// 11. EVERY JANUARY - "That was two winters ago. I haven't gone to the police. Not yet. But every January, a little
// after midnight, I drive the old desert road. Slowly. And at the bend by the pylon, she's always there. Waiting for
// someone to stop. She forgave me on the road. Her mother hasn't. And I still don't know which one I deserve."
import React from 'react';
import {Mariam} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, lerp, ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {Car, Dark, Glow} from '../stick/props';
import {CarHeads, HeadlightPool, InCar} from './common';
import {STOP_X} from './Road';

const B = GEO.bend;

export const Ending: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tBend = at('bend_again');
	const tStop = tBend + 1.8;
	const tLast = at('last');
	const shots: Shot[] = [
		// two winters later: headlights on the old road
		shot(at('january'), 'desert_road_night', 1.0, 1.05, [960, 600], [980, 610], {tag: 'cross'}),
		// "That was two winters ago. I haven't gone to the police. Not yet."
		shot(T('faisal_037_police', 0.2), 'car_inside_night', 1.55, 1.62, [1250, 560], [1260, 560], {tag: 'in'}),
		// "But every January, a little after midnight, I drive the old desert road. Slowly."
		shot(T('faisal_038_every'), 'desert_road_night', 1.0, 1.06, [960, 600], [960, 600], {tag: 'cross'}),
		// "And at the bend by the pylon, she's always there. Waiting for someone to stop."
		shot(T('faisal_039_there'), 'bend_night', 1.6, 2.2, [1150, 640], [B.girl[0], 640], {tag: 'bend'}),
		// the car slows and stops beside her
		shot(tBend, 'bend_night', 1.2, 1.25, [1050, 680], [1100, 690], {tag: 'bend'}),
		// "She forgave me on the road. Her mother hasn't."
		shot(T('faisal_040_forgave'), 'car_inside_night', 2.3, 2.4, [1270, 520], [1270, 520], {tag: 'in'}),
		// "And I still don't know which one I deserve."
		shot(T('faisal_041_deserve'), 'bend_night', 2.6, 2.9, [B.girl[0], 620], [B.girl[0], 615], {tag: 'bend'}),
		// the back door opens; black
		shot(tLast, 'bend_night', 1.3, 1.35, [STOP_X, 690], [STOP_X, 690], {tag: 'bend'}),
	];
	const world = (s: Shot) => {
		const fd = talk('faisal');
		if (s.tag === 'in') return <InCar f={f} t={t} speed={0.6} back={null} jacketOn="driver" driver={{talk: fd.talk, viseme: fd.viseme, brows: 'sad', mouth: 'flat', look: t > T('faisal_040_forgave') ? [-1, 0] : [1, 0]}} />;
		if (s.tag === 'cross') {
			const x = lerp(-500, 2400, ramp(t, s.t, s.t + 9));
			return (
				<g>
					<HeadlightPool x={x} y={GEO.road.road - 10} s={0.85} />
					<Car x={x} y={GEO.road.road} s={0.85} frame={f} dist={x} lights inside={<CarHeads f={f} />} id="e1" />
				</g>
			);
		}
		// at the bend: she waits in the headlights; the car comes slowly and stops beside her; the back door opens
		const k = ramp(t, tBend, tStop);
		const x = t < tBend ? -900 : lerp(-600, STOP_X, 1 - Math.pow(1 - k, 2));
		const door = ramp(t, tLast + 0.9, tLast + 1.4);
		const toDoor = ramp(t, tLast + 1.2, tLast + 2.4);
		return (
			<g>
				<Glow cx={B.girl[0]} cy={B.girl[1] - 120} r={260} color="#fff4c8" k={0.5} />
				<Person is={Mariam} name="mariam" x={lerp(B.girl[0], STOP_X - 110, toDoor)} y={B.girl[1]} s={1.05} frame={f} look={[-1, 0.1]} eyes="dot" mouth="faint" arms="down" opacity={1 - ramp(t, tLast + 2.1, tLast + 2.5)} overlapOk />
				{x > -800 ? (
					<g>
						<HeadlightPool x={x} y={B.road - 10} s={0.78} k={1 - 0.6 * ramp(t, tStop, tStop + 0.6)} />
						<Car x={x} y={B.road} s={0.78} frame={f} dist={x} lights brake={t > tStop - 0.8} door={door} inside={<CarHeads f={f} driver={{look: [-0.4, 0]}} />} id="e2" />
					</g>
				) : null}
				<Dark k={ramp(t, tLast + 2.2, tLast + 3.0)} />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
