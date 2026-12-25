// 3. THE RIVER - fishing every morning with Grandpa. That Tuesday: a carp with a split tail, the biggest fish of his
// life. "A split tail! That one's been waiting for you, Kenta." On the far bank, above the reeds: a white hat.
import React from 'react';
import {Boy, Grandpa} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, lerp, ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {Carp, Hat, Ripples, Rod} from '../stick/eight';

const R = GEO.river;
const GX = 640;
const BX = 1040;

export const River: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tBite = at('splash');
	const tHold = at('grandpa_001_split');
	const shots: Shot[] = [
		shot(0, 'river_day', 1.0, 1.06, [960, 560], [980, 570], {tag: 'wide'}),
		// "That Tuesday, I caught a carp with a split tail."
		shot(T('kenta_008_fishing', 0.45), 'river_day', 1.45, 1.55, [1000, 720], [1020, 720], {tag: 'two'}),
		// the carp comes out of the water
		shot(tBite, 'river_day', 1.9, 2.1, [1240, 720], [1200, 700], {tag: 'bite'}),
		// "A split tail! That one's been waiting for you, Kenta."
		shot(tHold, 'river_day', 1.75, 1.8, [860, 700], [860, 700], {tag: 'two'}),
		// "On the far bank, above the reeds, there was a white hat."
		shot(T('kenta_009_hat', 0.15), 'river_day', 1.2, 1.2, [1000, 560], [1000, 560], {tag: 'look'}),
		shot(T('kenta_009_hat', 0.45), 'river_day', 2.8, 3.1, [R.hat[0], 470], [R.hat[0], 460], {tag: 'hat'}),
		shot(at('reeds'), 'river_day', 3.4, 3.9, [R.hat[0], 455], [R.hat[0], 440], {tag: 'hat'}),
	];
	const world = () => {
		const gd = talk('grandpa');
		const hooked = t > tBite;
		const up = ramp(t, tBite, tBite + 0.9);
		const held = t > tHold - 0.3;
		// the carp: on the line out of the water, then held up in his hands
		const fx = held ? BX + 6 : lerp(1300, BX + 160, up);
		const fy = held ? R.bank - 395 : lerp(760, 560, up);
		const bend = hooked && !held ? 0.6 + 0.2 * Math.sin(t * 9) : 0.1;
		return (
			<g>
				<Hat cx={R.hat[0]} cy={R.hat[1]} w={62} frame={f} />
				<Ripples x={1300} y={760} t={t} t0={tBite} s={1.1} />
				<Person is={Grandpa} name="grandpa" x={GX} y={R.bank} s={1.55} frame={f} turn={0.3} look={held ? [1, 0] : [0.6, 0.3]} arms={{l: [8, 4], r: [40, -60]}} talk={gd.talk} viseme={gd.viseme} mouth={held ? 'grin' : 'faint'} />
				<Rod x={GX + 50} y={R.bank - 280} a={-28} l={360} tx={GX + 420} ty={800} />
				<Person is={Boy} name="boy" x={BX} y={R.bank} s={1.55} frame={f} turn={held ? -0.1 : 0.3} look={held ? [0.4, -0.2] : [1, 0.2]} arms={held ? {l: [160, 14], r: [160, 14]} : {l: [40, -60], r: [44, -50]}} mouth={held ? 'grin' : 'flat'} child />
				{!held ? <Rod x={BX + 30} y={R.bank - 170} a={-30} l={300 - up * 40} tx={fx - 40} ty={fy} bend={bend} /> : null}
				{hooked ? <Carp x={fx} y={fy} s={held ? 1.15 : 1.0} frame={f} flap={held ? 0.4 : 1} rot={held ? -8 : -30 + 20 * Math.sin(t * 7)} /> : null}
			</g>
		);
	};
	return <Shots shots={shots} world={() => world()} />;
};
