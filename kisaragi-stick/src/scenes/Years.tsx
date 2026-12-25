// 5. TWENTY YEARS - the police found nothing; her family moved away; the internet made her a ghost story. Who did she
// know with a white car? Who knew him? Lists. He stopped answering. Every Friday for twenty years, the last train,
// asleep on purpose. He bought a small white car. Tonight, twenty years on, at twenty to midnight, the train didn't stop.
import React from 'react';
import {Daichi, Daichi30, DaichiYoung} from '../components/characters/Cast';
import {FlipPhone, ListUI, MapUI, StationSign, Streaks, WhiteCar} from '../stick/kisaragi';
import {Person} from '../stick/goat';
import {lerp, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {BENCH, CAR, DAY, HOME, ROAD} from './common';
import {OldPhone} from './Open';
import {Sleepers} from './Train';

export const Years: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		ui(0, (fl, d) => <MapUI f={fl} d={d} frame={f} />),
		shot(at('dk_014_police'), 'bedroom_2004', 1.05, 1.1, [1000, 540], [1000, 540], {tag: 'room', light: 'dim'}),
		shot(at('dk_015_question'), 'bedroom_2004', 1.9, 2.0, [1460, 580], [1460, 580], {tag: 'room', light: 'dim'}),
		ui(at('dk_016_lists'), (fl, d) => <ListUI f={fl} d={d} frame={f} />),
		shot(at('dk_017_answering'), 'apt_night', 1.15, 1.2, [1250, 600], [1280, 600], {tag: 'apt', light: 'dim'}),
		shot(at('dk_018_rode'), 'station_day', 1.05, 1.1, [900, 560], [960, 560], {tag: 'day'}),
		shot(T('dk_018_rode', 0.5), 'carriage_night', 1.3, 1.35, [1300, 560], [1320, 560], {tag: 'asleep'}),
		shot(at('dk_019_whitecar'), 'road_night', 1.0, 1.05, [960, 560], [1000, 560], {tag: 'car'}),
		shot(at('dk_020_anniversary'), 'carriage_night', 1.25, 1.35, [1300, 560], [1320, 560], {tag: 'now'}),
		shot(at('nostop'), 'carriage_night', 1.05, 1.1, [960, 520], [960, 520], {tag: 'streak'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'room') {
			// nineteen, on the bed in the dark, the dead phone in his hands
			return (
				<g>
					<Person is={DaichiYoung} name="daichi" x={1500} y={885} s={1.55} seatH={128} pose="sit" frame={f} turn={0.72} tilt={8} look={[-0.1, 0.9]} eyes="dot" brows="sad" mouth="flat" arms="lap" />
					<FlipPhone x={1478} y={720} s={0.9} glow={0} frame={f} />
				</g>
			);
		}
		if (s.tag === 'apt') return (
			<g>
				<OldPhone frame={f} glow={0.4} />
				<Person is={Daichi30} name="daichi" x={HOME.x} y={HOME.y} s={HOME.s} pose="floor" frame={f} turn={-0.4} look={[-1, 0.2]} eyes="dot" brows="sad" mouth="flat" arms="lap" />
			</g>
		);
		if (s.tag === 'day') return (
			<g>
				<StationSign r={DAY.board} frame={f} jp="みなみの" en="MINAMINO" steady />
				<Person is={Daichi30} name="daichi" x={1000} y={DAY.feet} s={0.95} frame={f} turn={0.15} look={[0.8, 0]} eyes="dot" brows="flat" mouth="flat" arms="down" />
			</g>
		);
		if (s.tag === 'asleep') return (
			<g>
				<Sleepers f={f} />
				<Person is={Daichi30} name="daichi" x={1420} y={BENCH.y} s={BENCH.s} seatH={BENCH.seatH} pose="sit" frame={f} turn={-0.1} tilt={12} look={[0, 1]} eyes="closed" mouth="flat" arms="lap" />
			</g>
		);
		if (s.tag === 'car') {
			// his little white car, going along the dark road (not yet into the tunnel)
			const x = lerp(-250, 1250, ramp(t, at('dk_019_whitecar'), end('dk_019_whitecar') + 1));
			return <WhiteCar x={x} y={ROAD.mid + 12} s={0.62} frame={f} driver />;
		}
		// 2024: the carriage, everyone asleep but him; outside, the stations streak past and then stop coming
		const fade = s.tag === 'streak' ? 1 - ramp(t, at('nostop') + 0.4, at('nostop') + 1.6) : 1;
		return (
			<g>
				<Streaks t={t} k={fade} windows={CAR.windows} />
				<Sleepers f={f} />
				<Person is={Daichi} name="daichi" x={1420} y={BENCH.y} s={BENCH.s} seatH={BENCH.seatH} pose="sit" frame={f} turn={-0.1} look={s.tag === 'streak' ? [0.4, -0.8] : [-0.3, 0.1]} eyes="wide" brows="worried" mouth="flat" arms="lap" />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
