// 2. THE OLD ROAD - midnight; the empty road; the bend by the broken pylon; a girl standing at the side of the road,
// barefoot, in a thin white dress, in January. "I should have kept driving. I stopped."
import React from 'react';
import {Mariam} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, lerp, ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {Car, Glow} from '../stick/props';
import {CarHeads, HeadlightPool, InCar} from './common';

const B = GEO.bend;
/** the car comes in from the left and stops beside her at the bend */
export const STOP_X = 1120;

export const Road: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tCar = T('faisal_007_stopped', 0.1);
	const tStop = at('brake') + 0.6;
	const shots: Shot[] = [
		// headlights on the empty road
		shot(0, 'desert_road_night', 1.0, 1.05, [960, 600], [980, 610], {tag: 'cross'}),
		// "Last night, the new highway was closed..." - Faisal at the wheel, alone
		shot(T('faisal_002_highway', 0.15), 'car_inside_night', 1.55, 1.62, [1250, 560], [1260, 560], {tag: 'inside'}),
		// "It was a little after midnight. No lights. No other cars..."
		shot(T('faisal_004_dark'), 'desert_road_night', 1.0, 1.08, [960, 600], [1000, 620], {tag: 'cross'}),
		// the bend by the broken pylon comes out of the dark - and someone standing by it
		shot(at('pylon'), 'bend_night', 1.0, 1.1, [900, 560], [1100, 600], {tag: 'bend'}),
		shot(T('faisal_005_someone', 0.35), 'bend_night', 1.5, 2.0, [1200, 640], [B.girl[0], 640], {tag: 'bend'}),
		// "A girl. Sixteen, maybe. Barefoot, in a thin white dress..."
		shot(T('faisal_006_white'), 'bend_night', 2.7, 2.9, [B.girl[0], 660], [B.girl[0], 690], {tag: 'bend'}),
		// "I should have kept driving. I stopped."
		shot(tCar - 0.1, 'bend_night', 1.25, 1.3, [1100, 700], [1120, 700], {tag: 'bend'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'inside') return <InCar f={f} t={t} back={null} driver={{eyes: 'dot', brows: 'flat', mouth: 'flat'}} jacketOn="driver" />;
		if (s.tag === 'cross') {
			const t0 = s.t;
			const x = lerp(-500, 2400, ramp(t, t0, t0 + (t0 > 5 ? 12 : 6.5)));
			return (
				<g>
					<HeadlightPool x={x} y={GEO.road.road - 10} s={0.85} />
					<Car x={x} y={GEO.road.road} s={0.85} frame={f} dist={x} lights inside={<CarHeads f={f} />} id="r1" />
				</g>
			);
		}
		// the bend: headlights sweep in from the left; she stands by the pylon, lit up; the car stops beside her
		const k = ramp(t, tCar, tStop);
		const x = lerp(-600, STOP_X, 1 - Math.pow(1 - k, 2.2));
		const lit = ramp(t, at('pylon') + 0.4, T('faisal_005_someone', 0.5));
		const carIn = t > tCar - 0.05;
		return (
			<g>
				<Glow cx={B.girl[0]} cy={B.girl[1] - 120} r={260} color="#fff4c8" k={0.55 * lit} />
				<Person is={Mariam} name="mariam" x={B.girl[0]} y={B.girl[1]} s={1.05} frame={f} look={[-1, 0]} eyes="dot" mouth="flat" arms="down" idle overlapOk />
				{carIn ? (
					<g>
						<HeadlightPool x={x} y={B.road - 10} s={0.78} k={1 - 0.6 * ramp(t, tStop, tStop + 0.6)} />
						<Car x={x} y={B.road} s={0.78} frame={f} dist={x} lights brake={t > tStop - 0.8} inside={<CarHeads f={f} />} id="r2" />
					</g>
				) : (
					<ellipse cx={lerp(-300, 200, lit)} cy={B.road - 30} rx={420} ry={30} fill="#fff4c8" opacity={0.12 * lit} />
				)}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
