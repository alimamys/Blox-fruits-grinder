// 6. THE SAME NIGHT - 2024: the conductor walks through the sleeping carriage: "Next stop, Kisaragi." The platform, the
// light, the fields, the clock, the drums. And at the far end of the platform, Haruka: nineteen, typing. Still the same
// night for her. She looks up at a stranger of forty. Behind him, at the end of the platform: his white car, door open.
import React from 'react';
import {Conductor, Daichi, Haruka} from '../components/characters/Cast';
import {Train} from '../stick/kisaragi';
import {Person} from '../stick/goat';
import {clamp01, lerp, ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {alongS, longS, LongLamp, PL, PLAT_S, Station} from './common';
import {FarCar} from './Man';
import {trainIn, trainOut} from './Station';

export const DX = 900;

export const Same: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const shots: Shot[] = [
		shot(0, 'carriage_long', 1.0, 1.06, [960, 560], [960, 570], {tag: 'aisle'}),
		shot(at('arrive2'), 'platform_night', 1.0, 1.04, [960, 540], [960, 540], {tag: 'arrive'}),
		shot(at('dk_021_gotoff'), 'platform_night', 1.0, 1.06, [960, 540], [940, 540], {tag: 'leaves'}),
		shot(at('dk_022_exactly'), 'platform_night', 1.9, 2.0, [1180, 450], [1260, 440], {tag: 'look'}),
		shot(at('girl'), 'platform_long', 1.0, 1.06, [960, 560], [960, 560], {tag: 'girl'}),
		shot(at('dk_023_there'), 'platform_long', 2.4, 2.6, [960, 560], [960, 560], {tag: 'her'}),
		shot(at('dk_024_forty'), 'platform_long', 2.6, 2.7, [960, 560], [960, 560], {tag: 'her'}),
		shot(at('car2'), 'platform_long', 1.0, 1.15, [960, 560], [940, 580], {tag: 'car'}),
	];
	const world = (s: Shot) => {
		const ct = talk('conductor');
		if (s.tag === 'aisle') {
			// the conductor walks down the aisle towards us, past the sleepers we cannot see
			const k = clamp01((t - 0.1) / Math.max(1, end('co_001_kisaragi') + 0.4));
			const y = lerp(712, 850, k);
			return <Person is={Conductor} name="conductor" x={960} y={y} s={alongS(y)} frame={f} pose={k < 1 ? 'walk' : 'stand'} phase={t * 5} eyes="dot" brows="flat" mouth="flat" arms="down" talk={ct.talk} viseme={ct.viseme} />;
		}
		if (s.tag === 'girl' || s.tag === 'her' || s.tag === 'car') {
			// Haruka halfway along, under the lamp, typing; Daichi in the foreground, his back to us
			const looks = t > at('dk_024_forty');
			const hy = 700;
			return (
				<g>
					<LongLamp frame={f} />
					{s.tag === 'car' ? <FarCar k={1} frame={f} door={1} /> : null}
					<Person is={Haruka} name="haruka" x={1060} y={hy} s={longS(hy)} frame={f} turn={-0.1} look={looks ? [0, -0.1] : [0, 0.7]} eyes={looks ? 'wide' : 'dot'} brows={looks ? 'worried' : 'flat'} mouth="flat" arms="holdOne" prop="phone" propGlow="#bfe0ff" />
					{s.tag !== 'her' ? <Person is={Daichi} name="daichi" x={640} y={1010} s={longS(1010)} frame={f} back edge /> : null}
				</g>
			);
		}
		const arrive = s.tag === 'arrive';
		const tx = arrive ? trainIn((t - at('arrive2') + 0.9) / 3.0) : s.tag === 'leaves' ? trainOut((t - at('dk_021_gotoff') - 0.6) / 2.0) : -9999;
		return (
			<g>
				<Station frame={f} />
				{!arrive ? <Person is={Daichi} name="daichi" x={DX} y={PL.feet} s={PLAT_S} frame={f} turn={s.tag === 'look' ? 0.4 : 0.1} look={s.tag === 'look' ? [1, -0.4] : [0.3, 0]} eyes="wide" brows="flat" mouth="flat" arms="down" /> : null}
				{tx > -5300 ? <Train x={tx} lit={s.tag === 'leaves' ? 0 : 1} frame={f} open={arrive ? ramp(t, end('arrive2') - 0.6, end('arrive2')) : 0} /> : null}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
