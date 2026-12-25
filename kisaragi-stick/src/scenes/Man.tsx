// 4. THE KIND MAN - headlights sweep the platform; a small white car pulls up at the far end; the driver stays inside.
// "He's really nice." Daichi types DON'T GET IN in capitals. A minute. "It's okay. A kind man is giving me a lift. He
// says he knows you." Her screen goes black. That's the last thing she ever sent.
import React from 'react';
import {Haruka} from '../components/characters/Cast';
import {CarFront, PhoneUI, Sweep} from '../stick/kisaragi';
import {Person} from '../stick/goat';
import {clamp01, lerp, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {LG, longS, LongLamp} from './common';
import {LAST} from './Open';
import {YoungOnBed} from './Train';

/** the car at the far end of the platform (head-on), coming up the road and stopping (k 0..1) */
export const FarCar: React.FC<{k: number; frame: number; door?: number}> = ({k, frame, door = 0}) => {
	const y = lerp(LG.road[1] - 6, LG.road[1] + 6, clamp01(k));
	const x = LG.road[0] + 6;
	const s = lerp(0.16, 0.26, clamp01(k));
	return (
		<g>
			<defs>
				<radialGradient id="farglow">
					<stop offset="0" stopColor="#fff8d8" stopOpacity={0.85} />
					<stop offset="0.35" stopColor="#fff2c0" stopOpacity={0.35} />
					<stop offset="1" stopColor="#fff2c0" stopOpacity={0} />
				</radialGradient>
			</defs>
			<path d={`M${x - 30},${y - 15} L${x - 420},${y + 520} L${x + 420},${y + 520} L${x + 30},${y - 15} Z`} fill="#fff4cc" opacity={0.07} />
			<CarFront x={x} y={y} s={s} lights={0} frame={frame} door={door} />
			<circle cx={x - 90 * s} cy={y - 70 * s} r={70} fill="url(#farglow)" style={{mixBlendMode: 'screen'}} />
			<circle cx={x + 90 * s} cy={y - 70 * s} r={70} fill="url(#farglow)" style={{mixBlendMode: 'screen'}} />
		</g>
	);
};

export const Man: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const caps = {from: 'me' as const, text: "DON'T GET IN"};
	const shots: Shot[] = [
		shot(0, 'platform_long', 1.0, 1.1, [960, 560], [940, 580], {tag: 'lights'}),
		shot(at('hr_013_car'), 'platform_long', 1.6, 1.7, [930, 620], [930, 630], {tag: 'near'}),
		ui(at('dk_012_capitals'), (fl, d) => <PhoneUI f={fl} d={d} frame={f} msgs={[{from: 'her', text: "A car just pulled up. A man. He's really nice. He says he'll drive me to a station that's on the map."}, caps]} typed={clamp01(fl / (d * 0.4))} battery={1} time="0:01" />),
		ui(at('hr_014_kind'), (fl, d) => <PhoneUI f={fl} d={d} frame={f} msgs={[caps, {from: 'her', text: LAST}]} battery={1} time="0:02" />),
		ui(at('dead'), (fl, d) => <PhoneUI f={fl} d={d} frame={f} msgs={[caps, {from: 'her', text: LAST}]} battery={1} time="0:02" dead={ramp(fl, 10, 13)} />),
		shot(at('dk_013_lastthing'), 'bedroom_2004', 2.0, 2.2, [1460, 560], [1460, 560], {tag: 'bed'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'bed') return <YoungOnBed f={f} eyes="wide" brows="sad" look={[-0.1, 0.5]} />;
		// she stands halfway along the platform; the headlights come up the road; she turns and walks a little towards them
		const k = ramp(t, at('lights') + 0.2, at('lights') + 2.2);
		const near = s.tag === 'near';
		const y = near ? lerp(720, 690, ramp(t, at('hr_013_car'), end('hr_013_car'))) : 740;
		return (
			<g>
				<LongLamp frame={f} />
				<FarCar k={k} frame={f} door={near ? ramp(t, T('hr_013_car', 0.2), T('hr_013_car', 0.5)) : 0} />
				<Person is={Haruka} name="haruka" x={near ? 790 : 800} y={y} s={longS(y)} frame={f} back={near || t > at('lights') + 0.8} pose={near && t < end('hr_013_car') ? 'walk' : 'stand'} phase={t * 6} turn={0} arms="holdOne" prop="phone" propGlow="#bfe0ff" />
				{!near ? <Sweep k={(t - at('lights')) / 2.6} y={760} from={1100} to={700} /> : null}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
