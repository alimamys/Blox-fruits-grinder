// 5. THE CAR - today: Mom never sold that car, never drove it again; under a tarp in Grandpa's barn. Dad's heart attack;
// time to get rid of it; Amy cleans it out. Nine degrees in the barn. The driver's seat, the mirror. Her breath fogs the
// windows - and in the mirror, on the back window, she sees it.
import React from 'react';
import {Amy} from '../components/characters/Cast';
import {Fog, Hatch, MirrorUI, Tarp} from '../stick/brights';
import {Person} from '../stick/goat';
import {clamp01, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {BARN, CAB2} from './common';

/** Amy in the driver's seat of the old car (car_back_day plate, right-hand seat), her breath clouding */
export const AmyInCar: React.FC<{f: number; t: number; breath?: boolean; arm?: boolean; look?: [number, number]; eyes?: any}> = ({f, t, breath = false, arm = false, look = [0, 0], eyes = 'dot'}) => {
	const s = 2.3;
	const hx = CAB2.hr[0];
	const hy = CAB2.hr[1] + 30;
	const p = (t % 2.6) / 2.6;
	return (
		<g>
			<Person is={Amy} name="amy" x={hx} y={hy + 232 * s} s={s} pose="sit" seatH={90} frame={f} turn={0} look={look} eyes={eyes} brows="worried" mouth="flat" arms={arm ? 'oneArmUp' : 'lap'} noqa />
			{breath && p < 0.6 ? <ellipse cx={hx - 40 - p * 120} cy={hy + 40 - p * 60} rx={30 + p * 110} ry={18 + p * 60} fill="#ffffff" opacity={0.42 * (1 - p / 0.6)} /> : null}
		</g>
	);
};

export const CarScene: React.FC = () => {
	const {f, t, at, end} = useStick();
	const fogK = ramp(t, at('breath') + 0.3, at('am_026_saw') + 1.5);
	const ink = ramp(t, at('am_026_saw') + 2.4, at('am_026_saw') + 4.4);
	const shots: Shot[] = [
		shot(0, 'barn_day', 1.0, 1.06, [960, 540], [1000, 560], {tag: 'barn'}),
		shot(at('tarp'), 'barn_day', 1.15, 1.2, [1000, 600], [1020, 600], {tag: 'barn'}),
		shot(at('am_024_heart'), 'barn_day', 1.45, 1.55, [950, 620], [980, 620], {tag: 'barn'}),
		shot(at('am_025_nine'), 'car_back_day', 1.0, 1.05, [960, 540], [1000, 540], {tag: 'in'}),
		shot(at('breath'), 'car_back_day', 1.45, 1.55, [1400, 500], [1380, 500], {tag: 'in'}),
		ui(at('am_026_saw') + 1.8, (fl, d) => (
			<MirrorUI f={fl} d={d} frame={f} t={t} plate="car_back_day" focus={[952, 360]} zoom={1.2} eyes="amy" rain={false} inside={<Fog r={CAB2.rear} fog={fogK} ink={ink} frame={f} />} />
		)),
	];
	const world = (s: Shot) => {
		if (s.tag === 'barn') {
			const off = ramp(t, at('tarp') + 0.1, at('tarp') + 1.3);
			const pulling = t > at('tarp') - 0.3 && off < 1;
			return (
				<g>
					<Hatch x={1180} y={BARN.floor} s={1.15} face={-1} frame={f} lights={0} color="#6f86a8" />
					<Tarp x={1180} y={BARN.floor} s={1.15} off={off} frame={f} />
					<Person is={Amy} name="amy" x={t < at('tarp') ? 720 : 760} y={BARN.floor + 8} s={1.0} frame={f} turn={0.6} look={[1, 0.2]} eyes="dot" brows={off >= 1 ? 'worried' : 'flat'} mouth="flat" arms={pulling ? 'grabLeft' : 'down'} noqa />
				</g>
			);
		}
		return (
			<g>
				<Fog r={CAB2.rear} fog={fogK} ink={0} frame={f} />
				<AmyInCar f={f} t={t} breath={t > at('breath')} arm={t > at('am_025_nine') + 1.5 && t < at('am_025_nine') + 3.5} look={t > at('am_025_nine') + 1.5 && t < at('am_025_nine') + 3.5 ? [-0.3, -1] : [0, -0.1]} />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
export const fogFull = (k: number) => clamp01(k);
