// 2. THE LAST TRAIN - 2004. Daichi at nineteen on his bed; Haruka on the last train home, texting him too many messages
// about nothing. Forty minutes in: the train hasn't stopped; black outside; an announcement in no language; everyone in
// her carriage asleep - she shakes a man's shoulder and he doesn't wake. She walks to the driver's door and knocks.
import React from 'react';
import {DaichiYoung, Haruka, Sleeper, SleeperF} from '../components/characters/Cast';
import {PhoneUI} from '../stick/kisaragi';
import {Person} from '../stick/goat';
import {clamp01, lerp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {alongS, BEDSIT, BENCH} from './common';

/** Daichi at nineteen, on his bed with his phone */
export const YoungOnBed: React.FC<{f: number; look?: [number, number]; eyes?: 'dot' | 'wide'; brows?: 'flat' | 'worried' | 'raised' | 'sad'; mouth?: 'flat' | 'smile' | 'o'}> = ({f, look = [-0.3, 0.6], eyes = 'dot', brows = 'flat', mouth = 'flat'}) => (
	<Person is={DaichiYoung} name="daichi" x={BEDSIT.x} y={BEDSIT.y} s={BEDSIT.s} seatH={BEDSIT.seatH} pose="sit" frame={f} turn={0.72} look={look} eyes={eyes} brows={brows} mouth={mouth} arms="holdOne" prop="phone" propGlow="#bfe0ff" />
);

/** the sleeping passengers on the bench (side-on): heads down, never moving */
export const Sleepers: React.FC<{f: number}> = ({f}) => (
	<g>
		<Person is={Sleeper} name="sleeper1" edge x={300} y={BENCH.y} s={BENCH.s} seatH={BENCH.seatH} pose="sit" frame={f} turn={0.1} tilt={16} look={[0, 1]} eyes="closed" mouth="flat" arms="lap" />
		<Person is={SleeperF} name="sleeper2" edge x={650} y={BENCH.y} s={BENCH.s} seatH={BENCH.seatH} pose="sit" frame={f} turn={-0.1} tilt={-14} look={[0, 1]} eyes="closed" mouth="flat" arms="lap" />
	</g>
);

export const TrainScene: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const msgs1 = [{from: 'her' as const, text: "Weird. The train hasn't stopped for ages. I don't know where we are."}];
	const shots: Shot[] = [
		shot(0, 'bedroom_2004', 1.05, 1.1, [1000, 540], [1040, 540], {tag: 'room'}),
		shot(at('dk_005_friday'), 'carriage_night', 1.1, 1.15, [1050, 560], [1100, 560], {tag: 'carr'}),
		shot(at('dk_006_forty'), 'bedroom_2004', 2.0, 2.15, [1460, 560], [1460, 560], {tag: 'room'}),
		shot(at('carriage'), 'carriage_night', 1.4, 1.5, [1300, 560], [1320, 560], {tag: 'carr'}),
		ui(at('hr_001_weird'), (fl, d) => <PhoneUI f={fl} d={d} frame={f} msgs={msgs1} time="23:46" />),
		shot(at('hr_002_black'), 'carriage_night', 1.9, 2.0, [1420, 470], [1420, 460], {tag: 'window'}),
		shot(at('hr_003_announce'), 'carriage_night', 1.0, 1.05, [960, 540], [960, 540], {tag: 'carr'}),
		shot(at('hr_004_asleep'), 'carriage_night', 1.5, 1.6, [720, 560], [720, 560], {tag: 'shake'}),
		ui(at('dk_007_conductor'), (fl, d) => <PhoneUI f={fl} d={d} frame={f} msgs={[{from: 'her', text: "Everyone else in my carriage is asleep. I shook a man's shoulder. He didn't wake up."}, {from: 'me', text: 'Ask the conductor!'}]} typed={clamp01(fl / (d * 0.7))} time="23:49" />),
		shot(at('walk'), 'carriage_long', 1.0, 1.08, [960, 560], [960, 560], {tag: 'aisle'}),
		shot(at('hr_005_door'), 'carriage_long', 1.5, 1.6, [960, 560], [960, 560], {tag: 'door'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'room') return <YoungOnBed f={f} look={s.z0 > 1.5 ? [-0.2, 0.7] : [-0.3, 0.6]} mouth={t < at('dk_006_forty') ? 'smile' : 'flat'} brows={t < at('dk_006_forty') ? 'raised' : 'flat'} />;
		if (s.tag === 'aisle' || s.tag === 'door') {
			// she walks up the aisle, away from us, to the cab door; then knocks on it
			const k = clamp01((t - at('walk') - 0.1) / Math.max(0.5, at('hr_005_door') - at('walk') + 0.6));
			const y = s.tag === 'aisle' ? lerp(790, 735, k) : 712;
			const sc = alongS(y);
			const knock = s.tag === 'door' && t < T('hr_005_door', 0.45) ? Math.sin(t * 18) : 0;
			return <Person is={Haruka} name="haruka" x={960} y={y} s={sc} frame={f} back pose={s.tag === 'aisle' && k < 1 ? 'walk' : 'stand'} phase={t * 7} arms={s.tag === 'door' && knock !== 0 ? 'point' : 'down'} tilt={knock * 3} />;
		}
		// in the carriage, side-on: Haruka on the bench at the right, the sleepers at the left
		const shake = s.tag === 'shake';
		const odd = t > at('carriage');
		return (
			<g>
				<Sleepers f={f} />
				{shake ? (
					<Person is={Haruka} name="haruka" x={800} y={BENCH.y + 30} s={BENCH.s} frame={f} turn={-0.6} look={[-1, 0.3]} eyes="wide" brows="worried" mouth="o" arms="point" prop="phone" />
				) : (
					<Person is={Haruka} name="haruka" x={1420} y={BENCH.y} s={BENCH.s} seatH={BENCH.seatH} pose="sit" frame={f} turn={-0.15} look={s.tag === 'window' ? [0.5, -0.9] : odd ? [-0.4, 0.4] : [-0.2, 0.7]} eyes={odd ? 'wide' : 'dot'} brows={odd ? 'worried' : 'raised'} mouth={odd ? 'flat' : 'smile'} arms="holdOne" prop="phone" propGlow="#bfe0ff" />
				)}
			</g>
		);
	};
	// the carriage lights flicker during the announcement
	const flick = t > at('hr_003_announce') && t < end('hr_003_announce') && Math.sin(t * 31) * Math.sin(t * 7) > 0.6 ? 0.35 : 0;
	return (
		<>
			<Shots shots={shots} world={(s) => world(s)} />
			{flick ? <div style={{position: 'absolute', inset: 0, background: '#000', opacity: flick}} /> : null}
		</>
	);
};
