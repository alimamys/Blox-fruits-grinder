// 6. THE WAY BACK - play again from floor ten; she gets in at five, every time; the lift goes up, every time. He counts
// the rides, then stops. Once, a sound like she is trying not to cry. Once, her hand on his shoulder, taken away fast.
import React from 'react';
import {MumOld} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {lerp, pulse, ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {FONT} from '../utils/fonts';
import {FrontWall, InLift} from './common';

const RED = {set: 'corridor_red' as const, rect: [656, 203, 1264, 904] as const, at: [1015, 600] as [number, number], z: 1.25};

export const Back: React.FC = () => {
	const {f, t, at, end, word} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tAgain = at('again');
	const tLoop = at('loop');
	const tHand = word('mj_031_hand', 'felt', 0.15);
	const tAway = word('mj_031_hand', 'away', 0.85);
	const shots: Shot[] = [
		shot(0, 'lift_inside', 1.0, 1.08, [960, 560], [960, 570], {light: 'lift', tag: 'in'}),
		shot(tAgain, 'lift_doors', 1.0, 1.0, [960, 540], [960, 540], {light: 'lift', tag: 'five', insets: [RED]}),
		shot(tAgain + 0.9, 'lift_doors', 2.0, 2.05, [957, 820], [957, 830], {light: 'lift', tag: 'five', insets: [RED]}),
		shot(at('mj_028_again'), 'lift_inside', 1.3, 1.4, [980, 580], [980, 570], {light: 'lift', tag: 'in'}),
		shot(tLoop, 'lift_inside', 2.6, 2.6, [1636, 240], [1636, 240], {light: 'lift', tag: 'in'}),
		shot(tLoop + 0.6, 'corridor_red', 1.1, 1.2, [960, 560], [960, 560], {tag: 'red'}),
		shot(tLoop + 1.2, 'lift_inside', 1.0, 1.05, [960, 560], [960, 560], {light: 'lift', tag: 'in'}),
		shot(tLoop + 1.8, 'lift_inside', 2.6, 2.6, [1636, 240], [1636, 240], {light: 'lift', tag: 'in'}),
		shot(at('mj_029_every'), 'lift_inside', 1.05, 1.3, [960, 560], [980, 540], {light: 'lift', tag: 'in'}),
		shot(at('mj_030_cry'), 'lift_inside', 1.9, 2.05, [990, 520], [995, 515], {light: 'lift', tag: 'in'}),
		shot(at('mj_031_hand'), 'lift_inside', 1.7, 1.8, [960, 560], [960, 555], {light: 'lift', tag: 'in'}),
		shot(at('mj_032_rule'), 'lift_inside', 2.4, 2.6, [870, 500], [870, 495], {light: 'lift', tag: 'in'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'red') return null;
		if (s.tag === 'five') {
			const open = ramp(t, tAgain + 0.3, tAgain + 1.0) * (1 - ramp(t, tAgain + 2.4, tAgain + 3.0));
			const k = ramp(t, tAgain + 1.0, tAgain + 2.3);
			return (
				<FrontWall f={f} open={open} floor={5} inDoor={t > tAgain + 0.9 && t < tAgain + 2.4 ? <Person is={MumOld} name="her" noqa x={lerp(1000, 940, k)} y={lerp(930, 1100, k)} s={lerp(1.9, 2.8, k)} frame={f} pose="walk" phase={k * 6} eyes="none" /> : undefined} />
			);
		}
		const herIn = t > tAgain + 2.4 || t < tAgain;
		// floors spinning through the montage and the "every time"
		const spin = t > tLoop && t < end('mj_029b_count') ? [10, 9, 8, 7, 6, 5, 6, 7, 8, 9][Math.floor(t * 4) % 10] : t < tAgain ? 10 : 5;
		const hand = pulse(t, tHand, tAway, 0.5, 0.18);
		const cry = t > T('mj_030_cry', 0.4) && t < end('mj_030_cry') + 0.8;
		return (
			<g>
				<InLift f={f} t={t} floor={spin} dir={t > tLoop ? 1 : 0} her={herIn && t > 1.2 ? 'veiled' : 'none'} herP={{shiver: cry ? 1 : 0}} hand={hand} boy={{eyes: t > at('mj_032_rule') ? 'closed' : 'wide', brows: 'worried', tears: t > at('mj_031_hand') ? 0.4 : 0}} />
			</g>
		);
	};
	const tally = (s: Shot, local: number) => {
		void local;
		if (s.tag !== 'in' || t < at('mj_029b_count') || t > end('mj_029b_count') + 0.3) return null;
		const n = t < word('mj_029b_count', 'hundred', 0.4) ? 40 : t < word('mj_029b_count', 'five', 0.7) ? 100 : 500;
		return (
			<div style={{position: 'absolute', left: 90, top: 70, fontFamily: FONT.mono, fontWeight: 700, fontSize: 96, color: '#ffb13b', textShadow: '0 0 18px #ff8a1e, 0 6px 0 #000'}}>
				{n}
			</div>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} overlay={tally} />;
};
