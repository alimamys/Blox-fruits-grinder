// 6. THE WINDOW - writing on the inside of the glass, somebody's finger, long ago; it only shows when the glass fogs. In
// the mirror: IT'S HIM. THE TRUCK. LEON. He'd heard Dad on the payphone. He couldn't stop a man that size, so he climbed
// into her backseat to warn her. Every time he sat up, Dad hit the brights. So he wrote it on the window instead - and
// Dad pulled him out in front of her and told her he was the dangerous one. Thirty years the writing waited.
import React from 'react';
import {Leon, Ray} from '../components/characters/Cast';
import {flashAt, Fog, Hatch, MirrorUI} from '../stick/brights';
import {Person} from '../stick/goat';
import {lerp, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {CAB, CAB2} from './common';
import {Outside} from './Diner';
import {BackSeatLeon} from './Drive';
import {Driveway} from './Hero';

export const WindowScene: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const ink = ramp(t, 0.6, 2.4);
	const fl = flashAt(t, at('am_031_every') + 0.5, 1.1, 0.4);
	const sitUp = (x: number) => Math.max(0, Math.sin(((x - at('am_031_every')) / 1.1) * Math.PI * 2 - 0.9));
	const shots: Shot[] = [
		shot(0, 'car_back_day', 1.9, 2.0, [952, 330], [952, 320], {tag: 'glass'}),
		ui(at('mirror'), (fln, d) => <MirrorUI f={fln} d={d} frame={f} t={t} plate="car_back_day" focus={[952, 320]} zoom={1.55} eyes="amy" rain={false} inside={<Fog r={CAB2.rear} fog={1} ink={1} frame={f} />} />),
		shot(at('am_029_warn'), 'diner_outside', 1.6, 1.7, [520, 600], [560, 600], {tag: 'phone', light: 'memory'}),
		shot(T('am_029_warn', 0.5), 'diner_outside', 3.0, 3.1, [840, 545], [840, 545], {tag: 'phone', light: 'memory'}),
		shot(at('am_030_size'), 'diner_outside', 1.5, 1.6, [1100, 640], [1100, 640], {tag: 'climb', light: 'memory'}),
		ui(at('am_031_every'), (fln, d) => (
			<MirrorUI f={fln} d={d} frame={f} t={t} plate="car_back" focus={[960, 430]} zoom={1.25} flash={fl} inside={<BackSeatLeon f={f} k={Math.min(1, sitUp(t) * 1.6)} shout={sitUp(t) > 0.4} />} />
		)),
		shot(at('am_032_wrote'), 'car_back', 1.8, 1.9, [952, 400], [952, 390], {tag: 'write', light: 'memory'}),
		shot(T('am_032_wrote', 0.5), 'driveway_night', 2.1, 2.2, [1100, 870], [1100, 870], {tag: 'pull', light: 'memory'}),
		shot(at('am_032b_waited'), 'car_back_day', 1.7, 1.85, [952, 330], [952, 330], {tag: 'glass'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'glass') return <Fog r={CAB2.rear} fog={1} ink={s.t === 0 ? ink : 1} frame={f} />;
		if (s.tag === 'phone') return <Outside f={f} t={t} ray leon />;
		if (s.tag === 'climb') {
			// the lot after the truck has gone: Leon slips into the back of her car
			const k = ramp(t, at('am_030_size') + 1.6, at('am_030_size') + 3.6);
			return (
				<g>
					<Outside f={f} t={t} truck={false} />
					<Hatch x={1060} y={790} s={0.42} face={1} frame={f} lights={0} door={k > 0.2 && k < 0.95 ? 1 : 0} />
					{k < 0.9 ? <Person is={Leon} name="leon" x={lerp(1250, 1050, k)} y={790} s={0.6} pose={k > 0 && k < 0.9 ? 'walk' : 'stand'} phase={k * 10} frame={f} turn={-0.7} look={[-1, 0.2]} eyes="dot" brows="worried" mouth="flat" arms="down" noqa /> : null}
				</g>
			);
		}
		if (s.tag === 'write') {
			// in the dark, on the back seat, his finger on the fogged glass
			const k = ramp(t, at('am_032_wrote') + 0.2, T('am_032_wrote', 0.5));
			return (
				<g>
					<Fog r={CAB.rear} fog={0.8} ink={k} frame={f} />
					<BackSeatLeon f={f} k={0.85} back arm dark={0.4} />
				</g>
			);
		}
		// pulled out in front of her
		return (
			<g>
				<Driveway f={f} t={t} door={1} />
				<Person is={Leon} name="leon" x={1080} y={1070} s={0.66} frame={f} turn={0.5} look={[1, -0.2]} eyes="wide" brows="worried" mouth="open" arms="handsForward" noqa />
				<Person is={Ray} name="ray" x={1000} y={1070} s={0.7} frame={f} turn={0.6} look={[1, 0.3]} eyes="dot" brows="angry" mouth="shout" arms="grabRight" noqa />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
