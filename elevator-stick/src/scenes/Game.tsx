// 4. THE GAME - one in the morning. Four. Two. Six. Two. Ten. Every time the doors open: nobody, the same grey corridor,
// the lights off, a TV far away, nothing. Five, his own floor: ding; someone steps in behind him - a long grey coat.
// Her breath on his neck. One: the lift goes up.
import React from 'react';
import {MumOld} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {lerp, pulse, ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {floorAt} from '../stick/lift';
import {BOY, boyHead, FrontWall, InLift} from './common';

const CORR = (light: 'night' | 'dim' | 'black' = 'night') => ({set: 'corridor_night' as const, rect: [656, 203, 1264, 904] as const, at: [1015, 600] as [number, number], z: 1.25, light});

export const Game: React.FC = () => {
	const {f, t, at, end, word} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const ws = ['four', 'two', 'six', 'two', 'ten'];
	const presses = ws.map((w, i) => (i === 3 ? T('mj_017_four', 0.72) : word('mj_017_four', w, 0.1 + i * 0.2)));
	const tRide = at('ride');
	const tFive = at('five');
	const tUp = at('mj_021_up');
	const tRise = at('rise');
	const shots: Shot[] = [
		shot(0, 'lift_inside', 1.0, 1.06, [960, 560], [960, 570], {light: 'lift', tag: 'in'}),
		shot(presses[0] - 0.3, 'lift_inside', 2.3, 2.4, [1630, 430], [1630, 430], {light: 'lift', tag: 'in'}),
		shot(tRide, 'lift_doors', 1.0, 1.05, [960, 540], [960, 545], {light: 'lift', tag: 'doors', insets: [CORR('night')]}),
		shot(at('mj_018b_floors'), 'lift_doors', 1.0, 1.05, [960, 540], [960, 545], {light: 'lift', tag: 'doors2', insets: [CORR('black')]}),
		shot(T('mj_018b_floors', 0.35), 'lift_doors', 1.0, 1.05, [960, 540], [960, 545], {light: 'lift', tag: 'doors3', insets: [CORR('dim')]}),
		shot(T('mj_018b_floors', 0.72), 'lift_inside', 1.6, 1.7, [880, 560], [880, 560], {light: 'lift', tag: 'in'}),
		shot(at('mj_019_five'), 'lift_inside', 2.3, 2.4, [1630, 430], [1630, 430], {light: 'lift', tag: 'in'}),
		shot(tFive, 'lift_doors', 1.0, 1.0, [960, 540], [960, 540], {light: 'lift', tag: 'five', insets: [CORR('night')]}),
		shot(tFive + 1.0, 'lift_doors', 2.0, 2.05, [957, 820], [957, 830], {light: 'lift', tag: 'five', insets: [CORR('night')]}),
		shot(at('mj_020_breathing'), 'lift_inside', 1.9, 2.1, [960, 520], [980, 510], {light: 'lift', tag: 'in'}),
		shot(tUp, 'lift_inside', 2.3, 2.4, [1630, 430], [1630, 430], {light: 'lift', tag: 'in'}),
		shot(tRise, 'lift_inside', 1.1, 1.18, [960, 560], [960, 550], {light: 'lift', tag: 'in'}),
	];
	const world = (s: Shot) => {
		// the floor: 1 -> 4 -> 2 -> 6 -> 2 -> 10 while the doors open on nothing; then 5; then up 6..10
		// he presses them all; the lift then stops at each in turn (the doors open on nothing), then at ten
		const pts: Array<[number, number]> = [[tRide, 4], [T('mj_018_nobody', 0.45), 2], [at('mj_018b_floors'), 4], [T('mj_018b_floors', 0.35), 6], [T('mj_018b_floors', 0.72), 10], [tFive, 5]];
		let floor: number = 1;
		for (const [tt, n] of pts) if (t >= tt) floor = n;
		if (t >= tRise) floor = floorAt(t, tRise, tRise + 2.2, [6, 7, 8, 9, 10]);
		const dir = t >= tUp + 0.4 ? 1 : 0;
		// presses on the panel
		const pressList: Array<[number, number]> = [...presses.map((p, i) => [p, [4, 2, 6, 2, 10][i]] as [number, number]), [word('mj_019_five', 'five', 0.4), 5], [word('mj_021_up', 'one', 0.3), 1]];
		let pressed = 0;
		let pt = -9;
		for (const [tt, n] of pressList) if (t >= tt) [pressed, pt] = [n, tt];
		const pressK = 1 - ramp(t, pt + 0.5, pt + 0.9);
		const herIn = t > tFive + 2.4;
		if (s.tag === 'doors' || s.tag === 'doors2' || s.tag === 'doors3') {
			const open = s.tag === 'doors' ? Math.max(pulse(t, tRide + 0.3, tRide + 1.2, 0.6, 0.6), pulse(t, T('mj_018_nobody', 0.45), T('mj_018_nobody', 0.45) + 0.9, 0.6, 0.6)) : pulse(t - s.t, 0.3, 1.2, 0.6, 0.6);
			return <FrontWall f={f} open={open} floor={floor} />;
		}
		if (s.tag === 'five') {
			const open = ramp(t, tFive + 0.3, tFive + 1.0) * (1 - ramp(t, tFive + 2.4, tFive + 3.0));
			const k = ramp(t, tFive + 1.0, tFive + 2.3);
			return (
				<FrontWall
					f={f}
					open={open}
					floor={5}
					inDoor={
						t > tFive + 0.9 && t < tFive + 2.4 ? (
							<Person is={MumOld} name="her" noqa x={lerp(1000, 940, k)} y={lerp(930, 1100, k)} s={lerp(1.9, 2.8, k)} frame={f} pose="walk" phase={k * 6} turn={0.1} eyes="none" />
						) : undefined
					}
				/>
			);
		}
		const scared = t > tFive + 2.4;
		const bh = boyHead();
		return (
			<g>
				<InLift f={f} t={t} floor={floor} dir={dir} pressed={pressed} pressK={pressK} her={herIn ? 'veiled' : 'none'} breath={t > at('mj_020_breathing') && t < tRise ? 1 : 0} boy={{eyes: scared ? 'wide' : 'dot', brows: scared ? 'worried' : 'flat', sweat: scared, look: [0, 0]}} />
				{void bh}
				{void BOY}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
