// 1. THE RULES - black; the inside of a lift fades in: a boy alone in the middle of it. He tells you the rules:
// 4, 2, 6, 2, 10, then 5 - a woman gets in, don't look, don't speak - then 1. Down: you lost. Up: you won.
import React from 'react';
import {lerp, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {TitleCard} from '../stick/lift';
import {Dark} from '../stick/props';
import {InLift} from './common';

export const Open: React.FC = () => {
	const {f, t, at, end, word} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const four = word('mj_003_press', 'four', 0.2);
	const two1 = word('mj_003_press', 'two', 0.38);
	const six = word('mj_003_press', 'six', 0.55);
	const ten = word('mj_003_press', 'ten', 0.95);
	const two2 = lerp(six, ten, 0.55);
	const tWoman = at('mj_005_woman');
	const tDown = word('mj_006_one', 'down', 0.45);
	const tUp = word('mj_006_one', 'up', 0.85);
	const shots: Shot[] = [
		shot(0, 'lift_inside', 1.0, 1.08, [960, 560], [960, 580], {light: 'lift', tag: 'wide'}),
		shot(at('mj_002_rules'), 'lift_inside', 1.5, 1.62, [900, 560], [900, 555], {light: 'lift', tag: 'boy'}),
		shot(four - 0.4, 'lift_inside', 2.3, 2.45, [1630, 440], [1630, 435], {light: 'lift', tag: 'panel'}),
		shot(at('mj_004_stop'), 'lift_inside', 1.15, 1.2, [960, 580], [960, 575], {light: 'lift', tag: 'wide'}),
		shot(tWoman, 'lift_inside', 1.3, 1.42, [990, 600], [990, 585], {light: 'lift', tag: 'her'}),
		shot(T('mj_005_woman', 0.55), 'lift_inside', 1.9, 2.05, [960, 520], [960, 515], {light: 'lift', tag: 'her'}),
		shot(at('mj_006_one'), 'lift_inside', 2.3, 2.4, [1630, 400], [1630, 400], {light: 'lift', tag: 'panel'}),
		shot(tUp - 0.2, 'lift_inside', 1.05, 1.15, [960, 560], [960, 560], {light: 'lift', tag: 'wide'}),
		ui(at('title'), (fl, d) => <TitleCard f={fl} d={d} />),
	];
	const world = () => {
		// the presses while he says the numbers; then 5; then 1 (down... up)
		const seq: Array<[number, number]> = [[four, 4], [two1, 2], [six, 6], [two2, 2], [ten, 10], [word('mj_004_stop', 'five', 0.85), 5], [at('mj_006_one'), 1]];
		let pressed = 0;
		let pt = -9;
		for (const [tt, n] of seq) if (t >= tt) [pressed, pt] = [n, tt];
		const pressK = pressed ? 1 - ramp(t, pt + 0.5, pt + 0.9) : 0;
		const floor = t < four ? 1 : t < at('mj_005_woman') ? pressed || 1 : t < tDown ? 5 : t < tUp ? 1 : Math.min(10, 1 + Math.floor((t - tUp) * 3));
		const dir = t > tDown && t < tUp ? -1 : t >= tUp ? 1 : 0;
		const herK = ramp(t, tWoman + 0.4, tWoman + 1.4);
		return (
			<g>
				<InLift f={f} t={t} floor={floor} dir={dir} pressed={pressed} pressK={pressK} her={herK > 0 ? 'veiled' : 'none'} herK={herK} boy={{eyes: t > tWoman + 0.8 && t < tUp ? 'wide' : 'dot', look: t > tWoman + 1 && t < tUp ? [0.25, 0.1] : [0, 0]}} />
				<Dark k={1 - ramp(t, 0.4, 1.6)} />
			</g>
		);
	};
	return <Shots shots={shots} world={() => world()} />;
};
