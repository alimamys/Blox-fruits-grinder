// 5. THE PETROL STATION - "Fill it up, sir?" "And a hot tea for the girl in the back." He bends and looks in through the
// back window, then at Faisal, for a long time: "Sir... which girl?" In the mirror the back seat is empty, his jacket
// folded on it. He turns around: she is sitting right there, looking at him. "Please, uncle. She's waiting."
import React from 'react';
import {Attendant} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, lerp, ramp, shot, Shots, ui, useStick, walk, type Shot} from '../stick/kit';
import {Car, Glow} from '../stick/props';
import {CarHeads, InCar, MirrorClose} from './common';

const S = GEO.station;
const C = GEO.car;

export const Station: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tIn = at('pump');
	const shots: Shot[] = [
		// the only light for miles; the car pulls in under the canopy
		shot(tIn, 'station_night', 1.0, 1.05, [960, 560], [940, 580], {tag: 'out'}),
		// "Fill it up, sir?"
		shot(T('attendant_001_full'), 'station_night', 2.0, 2.1, [1060, 640], [1060, 640], {tag: 'out'}),
		// "Fill it up. And a hot tea for the girl in the back, please."
		shot(T('faisal_014_tea'), 'station_night', 2.3, 2.4, [S.car[0] + 60, 640], [S.car[0] + 60, 640], {tag: 'out'}),
		// he bends and looks in through the back window, then at Faisal, for a long time
		shot(T('faisal_015_looked'), 'station_night', 1.7, 1.8, [880, 660], [860, 660], {tag: 'out'}),
		// "Sir... which girl?"
		shot(T('attendant_002_which'), 'station_night', 2.7, 2.8, [S.car[0] - 70, 600], [S.car[0] - 70, 600], {tag: 'out'}),
		// "I looked in the mirror..."
		ui(T('faisal_016_mirror', 0.2), (fl, d) => <MirrorClose f={fl} d={d} kind="empty" />),
		// "I turned around. She was sitting right there, looking at me."
		shot(T('faisal_017_turned', 0.15), 'car_inside_night', 1.15, 1.2, [880, 560], [860, 560], {tag: 'in'}),
		shot(T('mariam_005_waiting'), 'car_inside_night', 2.6, 2.9, [C.back[0] + 40, 530], [C.back[0] + 40, 525], {tag: 'in'}),
		// "I didn't wait for the tea." - the car pulls away; the attendant left standing
		shot(T('faisal_018_tea'), 'station_night', 1.05, 1.1, [960, 580], [960, 580], {tag: 'out'}),
	];
	const world = (s: Shot) => {
		const ad = talk('attendant');
		const fd = talk('faisal');
		const md = talk('mariam');
		if (s.tag === 'in') return <InCar f={f} t={t} speed={0} driver={{look: [-1, 0], turn: -0.3, eyes: 'wide', brows: 'raised', mouth: 'o', arms: 'down', talk: fd.talk, viseme: fd.viseme}} back={{look: [1, 0], eyes: 'dot', mouth: 'flat', talk: md.talk, viseme: md.viseme}} />;
		// outside: the car rolls in and stops; the attendant walks over, talks at the window, bends to the back window;
		// at the end the car pulls away
		const kIn = ramp(t, tIn, tIn + 1.2);
		const tGo = T('faisal_018_tea', 0.2);
		const kGo = ramp(t, tGo, tGo + 1.6);
		const cx = lerp(-500, S.car[0], 1 - Math.pow(1 - kIn, 2)) + 2000 * kGo * kGo;
		const w = walk(t, T('faisal_013_petrol', 0.3), T('faisal_013_petrol', 0.95), 1500, S.attendant[0] - 140, 1.5);
		const toBack = walk(t, T('faisal_015_looked', 0.05), T('faisal_015_looked', 0.4), S.attendant[0] - 140, S.car[0] - 70, 1.5);
		const atBack = t > T('faisal_015_looked', 0.05);
		const ax = atBack ? toBack.x : w.x;
		const moving = atBack ? toBack.moving : w.moving;
		const bend = atBack && t < at('mirror') ? ramp(t, T('faisal_015_looked', 0.4), T('faisal_015_looked', 0.6)) * (1 - ramp(t, T('faisal_015_looked', 0.75), T('faisal_015_looked', 0.95))) : 0;
		const lookAtFaisal = t > T('faisal_015_looked', 0.75);
		return (
			<g>
				<Glow cx={840} cy={360} r={600} color="#e8f2ff" k={0.35} />
				<Car x={cx} y={S.car[1]} s={0.7} frame={f} dist={cx} lights brake={kIn > 0.6 && kGo === 0} inside={<CarHeads f={f} driver={{look: lookAtFaisal || t < T('faisal_015_looked') ? [-0.4, 0] : [1, 0], talk: fd.talk, viseme: fd.viseme}} back={null} />} id="s1" />
				{t > T('faisal_013_petrol', 0.25) ? (
					<Person
						is={Attendant}
						name="attendant"
						x={ax}
						y={S.attendant[1]}
						s={0.88}
						frame={f}
						pose={moving ? 'walk' : 'stand'}
						turn={moving ? -0.8 : lookAtFaisal ? 0.3 : -0.2}
						phase={atBack ? toBack.phase : w.phase}
						lean={-22 * bend}
						look={bend > 0.3 ? [-0.3, 0.4] : [-0.4, 0]}
						talk={ad.talk}
						viseme={ad.viseme}
						brows={t > at('attendant_002_which') ? 'worried' : 'flat'}
						mouth={t > at('attendant_002_which') ? 'flat' : 'smile'}
						arms="down"
						overlapOk
					/>
				) : null}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
