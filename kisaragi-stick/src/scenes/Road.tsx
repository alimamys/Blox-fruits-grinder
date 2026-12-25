// 8. THE ROAD - one road out of Kisaragi, through a tunnel. "Daichi will be so angry with me." He'd just be glad she was
// home. "What's your name?" In the tunnel lights she looks at him a long time, like she almost knows. The road comes out
// at the station. Again. Every time she's gone, the train brings her back, she types the same message, asks his name -
// and he can't tell her, or she wouldn't get in. It's always twenty to midnight.
import React from 'react';
import {Daichi, Haruka} from '../components/characters/Cast';
import {Sweep, Train, TunnelLights, WhiteCar} from '../stick/kisaragi';
import {Person} from '../stick/goat';
import {lerp, ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {CAB, CAB_S, CAB_SEAT, cabY, Dash, LongLamp, PL, PLAT_S, ROAD, Station} from './common';
import {FarCar} from './Man';
import {HX, trainOut} from './Station';

/** the car on the road, going right; hidden once it is inside the tunnel mouth */
const RoadCar: React.FC<{x: number; frame: number; passenger?: boolean}> = ({x, frame, passenger = true}) => (
	<g>
		<clipPath id="tunnelclip">
			<rect x={-2000} y={0} width={ROAD.mouth[0] + 2000} height={1080} />
		</clipPath>
		<g clipPath="url(#tunnelclip)">
			<WhiteCar x={x} y={ROAD.mid + 12} s={0.62} frame={frame} driver passenger={passenger} />
		</g>
	</g>
);

export const Road: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(0, 'road_night', 1.0, 1.05, [960, 560], [1000, 560], {tag: 'drive'}),
		shot(at('dk_030_oneroad'), 'car_inside', 1.0, 1.04, [960, 540], [960, 540], {tag: 'cab'}),
		shot(at('hr_018_angry'), 'car_inside', 1.7, 1.75, [600, 470], [600, 470], {tag: 'cab'}),
		shot(at('dk_031_glad'), 'car_inside', 1.7, 1.75, [1320, 470], [1320, 470], {tag: 'cab'}),
		shot(at('tunnel'), 'road_night', 1.0, 1.08, [1100, 560], [1250, 600], {tag: 'in'}),
		shot(at('hr_019_name'), 'car_inside', 1.15, 1.2, [960, 520], [960, 520], {tag: 'cabT'}),
		shot(at('dk_032_looked'), 'car_inside', 1.6, 1.7, [960, 470], [960, 470], {tag: 'cabT'}),
		shot(at('out'), 'platform_long', 1.0, 1.1, [960, 560], [940, 580], {tag: 'out'}),
		shot(at('dk_033_again'), 'road_night', 1.0, 1.02, [960, 560], [960, 560], {tag: 'loop'}),
		shot(at('dk_034_everytime'), 'car_inside', 1.0, 1.04, [960, 540], [960, 540], {tag: 'alone'}),
		shot(at('again'), 'platform_night', 1.0, 1.05, [960, 540], [980, 540], {tag: 'again'}),
		shot(at('dk_035_myname'), 'car_inside', 1.7, 1.8, [1320, 470], [1320, 470], {tag: 'alone'}),
		shot(at('dk_036_driving'), 'road_night', 1.15, 1.1, [1150, 600], [1150, 600], {tag: 'loop2'}),
	];
	const world = (s: Shot) => {
		const ht = talk('haruka');
		if (s.tag === 'drive') return <RoadCar x={lerp(-260, 900, ramp(t, 0, end('drive') + 0.3))} frame={f} />;
		if (s.tag === 'in') return <RoadCar x={lerp(900, 1720, ramp(t, at('tunnel'), at('tunnel') + 1.8))} frame={f} />;
		if (s.tag === 'loop' || s.tag === 'loop2') {
			// round and round: the car crosses again and again, into the tunnel
			const per = s.tag === 'loop' ? 2.4 : 3.2;
			const t0 = s.tag === 'loop' ? at('dk_033_again') : at('dk_036_driving');
			const k = ((t - t0) % per) / per;
			return <RoadCar x={lerp(-260, 1720, k)} frame={f} passenger={s.tag === 'loop'} />;
		}
		if (s.tag === 'out') {
			// out of the tunnel - and the road comes up to the station, exactly as she saw it
			const k = ramp(t, at('out') + 0.1, at('out') + 1.8);
			return (
				<g>
					<LongLamp frame={f} />
					<FarCar k={k} frame={f} />
					<Sweep k={(t - at('out')) / 2.4} y={760} from={1100} to={700} />
				</g>
			);
		}
		if (s.tag === 'again') {
			// the train pulls away from the platform - and she's standing there again, phone in hand
			const tx = trainOut((t - at('again') - 0.1) / 1.1);
			return (
				<g>
					<Station frame={f} />
					<Person is={Haruka} name="haruka" x={HX} y={PL.feet} s={PLAT_S} frame={f} turn={-0.2} look={[-0.3, 0.5]} eyes="wide" brows="worried" mouth="flat" arms="holdOne" prop="phone" propGlow="#bfe0ff" />
					{tx > -5300 ? <Train x={tx} lit={0} frame={f} /> : null}
				</g>
			);
		}
		// inside the car: Haruka on the left with her dead phone, Daichi driving on the right; later the seat is empty
		const tunnel = s.tag === 'cabT';
		const withHer = s.tag !== 'alone';
		const lookAtHim = tunnel || (t > at('hr_018_angry') && t < end('hr_018_angry'));
		return (
			<g>
				{withHer ? (
					<Person is={Haruka} name="haruka" x={CAB.left[0]} y={cabY(CAB.left[1])} s={CAB_S} pose="sit" seatH={CAB_SEAT} frame={f} turn={lookAtHim ? 0.3 : 0} look={lookAtHim ? [1, 0] : [0.1, 0.5]} eyes={tunnel && t > at('dk_032_looked') ? 'wide' : 'dot'} brows={tunnel ? 'raised' : 'sad'} mouth="flat" arms="holdOne" prop="phone" talk={ht.talk} viseme={ht.viseme} noqa />
				) : null}
				<Person is={Daichi} name="daichi" x={CAB.right[0]} y={cabY(CAB.right[1])} s={CAB_S} pose="sit" seatH={CAB_SEAT} frame={f} turn={0} look={withHer && t > T('dk_031_glad', 0.2) && t < end('dk_031_glad') ? [-0.8, 0] : [0, 0.1]} eyes="dot" brows="sad" mouth="flat" arms="down" noqa />
				<Dash />
				{tunnel ? <TunnelLights t={t} /> : null}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
