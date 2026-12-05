// 9. TWENTY YEARS AGO - nineteen, a new car, driving the way nineteen-year-olds drive; the bend by the pylon, too fast;
// a thump, a crack across the windscreen; "I told myself it was a dog. I didn't stop. I didn't look in the mirror."
// "It was the same date."
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Mariam} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, lerp, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {Car} from '../stick/props';
import {CarHeads, GraveClose, HeadlightPool, InCar, MirrorClose, WindscreenCrack} from './common';

const B = GEO.bend;
const OLD_CAR = '#d6d0c2';

export const Memory: React.FC = () => {
	const {f, t, at, end, word} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tThump = at('thump');
	const tMirror = word('faisal_032_dog', 'look', 0.55);
	const shots: Shot[] = [
		// "Twenty years ago, I was nineteen. I had a new car..."
		shot(T('faisal_029_nineteen'), 'car_inside_night', 1.4, 1.5, [1300, 560], [1320, 560], {tag: 'in', light: 'dusk'}),
		// "One night in January... I took the bend by the pylon too fast." - a small white figure walking at the bend
		shot(T('faisal_030_january'), 'bend_night', 1.0, 1.1, [900, 600], [1100, 620], {tag: 'out', light: 'dusk'}),
		// the thump
		shot(tThump, 'car_inside_night', 1.5, 1.55, [1450, 480], [1450, 480], {tag: 'in', light: 'dusk', shake: 1}),
		// "Something hit the windscreen. A thump. A crack across the glass."
		shot(T('faisal_031_thump'), 'car_inside_night', 1.7, 1.8, [1500, 430], [1500, 430], {tag: 'in', light: 'dusk'}),
		// "I told myself it was a dog. I didn't stop."
		shot(T('faisal_032_dog'), 'car_inside_night', 2.3, 2.4, [1300, 520], [1300, 520], {tag: 'in', light: 'dusk'}),
		// "I didn't look in the mirror." - the mirror: something white on the road behind, getting smaller
		ui(tMirror, (fl, d) => <MirrorClose f={fl} d={d} kind="road" />),
		// "It was the same date."
		ui(T('faisal_033_same'), (fl, d) => <GraveClose f={fl} d={d} zoom={1} />),
	];
	const world = (s: Shot) => {
		const hit = t >= tThump;
		const crack = ramp(t, tThump + 0.05, tThump + 0.5);
		if (s.tag === 'in') {
			const flash = Math.max(0, 1 - (t - tThump) / 0.25) * (hit ? 1 : 0);
			return (
				<g>
					<InCar f={f} t={t} light="dusk" young speed={hit ? 1.6 : 2.6} back={null} jacketOn="none" driver={{eyes: hit ? 'wide' : 'dot', mouth: hit ? (t > T('faisal_032_dog') ? 'flat' : 'o') : 'grin', brows: hit ? 'raised' : 'flat', look: [1, 0]}} />
					<WindscreenCrack k={crack} />
					{flash > 0 ? <rect x={-400} y={-400} width={2720} height={1880} fill="#ffffff" opacity={0.8 * flash} /> : null}
				</g>
			);
		}
		// outside, twenty years ago: the old car comes fast; she is walking along the far edge of the road by the pylon
		const x = lerp(-700, 1060, ramp(t, T('faisal_030_january', 0.35), tThump));
		return (
			<g>
				<Person is={Mariam} name="mariam" x={lerp(1180, 1240, ramp(t, s.t, tThump))} y={B.girl[1]} s={0.85} frame={f} pose="walk" turn={0.8} phase={t * 3} look={[1, 0]} eyes="dot" mouth="flat" arms="down" small overlapOk />
				<HeadlightPool x={x} y={B.road - 10} s={0.78} />
				<Car x={x} y={B.road} s={0.78} frame={f} dist={x} lights color={OLD_CAR} inside={<CarHeads f={f} young driver={{mouth: 'grin'}} />} id="m1" />
			</g>
		);
	};
	// old film: warm, grainy, a dark vignette
	const overlay = () => (
		<AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(20,10,0,0.55) 100%)', mixBlendMode: 'multiply'}} />
	);
	return <Shots shots={shots} world={(s) => world(s)} overlay={overlay} />;
};
