// 6. THE HOUSE - off the road, down a sand track, to a small old house with one light on. "Thank you for stopping."
// She runs inside, still wearing his jacket.
import React from 'react';
import {JACKET, Mariam} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, lerp, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {Car, Glow} from '../stick/props';
import {CarHeads, HeadlightPool} from './common';

const H = GEO.house;
const CAR_X = 560;
const CAR_Y = 905;

export const House: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tArr = at('arrive');
	const tRun = T('faisal_020_ran', 0.05);
	const shots: Shot[] = [
		// "She showed me the way. Off the road, down a sand track, to a small old house with one light on."
		shot(T('faisal_019_track'), 'house_night', 1.0, 1.08, [960, 560], [900, 600], {tag: 'h'}),
		// "Thank you for stopping."
		shot(T('mariam_006_thank'), 'house_night', 2.5, 2.6, [CAR_X + 170, 755], [CAR_X + 170, 755], {tag: 'h'}),
		// she runs inside, still wearing his jacket
		shot(tRun, 'house_night', 1.3, 1.35, [860, 680], [900, 670], {tag: 'h'}),
		shot(at('night_door'), 'house_night', 1.1, 1.15, [960, 600], [960, 600], {tag: 'h'}),
	];
	const world = () => {
		const md = talk('mariam');
		const k = ramp(t, T('faisal_019_track', 0.3), tArr + 0.6);
		const cx = lerp(-500, CAR_X, 1 - Math.pow(1 - k, 2));
		const out = t > tArr + 0.8;
		const w = walk(t, tRun, tRun + 1.6, CAR_X + 190, (H.door[0] + H.door[2]) / 2, 1.2);
		const gone = ramp(t, tRun + 1.5, tRun + 1.9);
		const doorOpen = ramp(t, tRun + 1.2, tRun + 1.5) * (1 - ramp(t, at('night_door'), at('night_door') + 0.3));
		const [dx0, dy0, dx1, dy1] = H.door;
		return (
			<g>
				<Glow cx={(H.winL[0] + H.winL[2]) / 2} cy={(H.winL[1] + H.winL[3]) / 2} r={240} color="#ffd27a" k={0.4} />
				{doorOpen > 0 ? (
					<g>
						<rect x={dx0} y={dy0} width={dx1 - dx0} height={dy1 - dy0} fill="#ffcf7a" opacity={0.85} />
						<rect x={dx0} y={dy0} width={(dx1 - dx0) * (1 - 0.8 * doorOpen)} height={dy1 - dy0} fill="#5a3e28" stroke="#141414" strokeWidth={5} />
					</g>
				) : null}
				<HeadlightPool x={cx} y={CAR_Y - 10} s={0.62} k={out ? 0.5 : 1} />
				<Car x={cx} y={CAR_Y} s={0.62} frame={f} dist={cx} lights door={out && t < tRun ? 0 : 0} inside={<CarHeads f={f} back={out ? null : {look: [1, -0.1]}} />} id="h1" />
				{out && gone < 1 ? (
					<Person is={Mariam} name="mariam" x={w.x} y={CAR_Y + 10} s={0.62} frame={f} pose={w.moving ? 'walk' : 'stand'} turn={w.moving ? 0.8 : -0.3} phase={w.phase} look={w.moving ? [1, 0] : [-1, 0]} open={JACKET} talk={md.talk} viseme={md.viseme} mouth="faint" arms="down" opacity={1 - gone} overlapOk />
				) : null}
			</g>
		);
	};
	return <Shots shots={shots} world={() => world()} />;
};
