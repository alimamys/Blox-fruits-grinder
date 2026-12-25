// 8. STILL LOOKING - forty years later: Danny is the one in the grey suit. No cabinets now: every kid carries a screen.
// A free game, out last month: spinning shapes, a tunnel. Most will get headaches; some won't wake up. "If you're
// watching this... and you can read the words... don't worry. We're already on our way."
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Danny, Tyler} from '../components/characters/Cast';
import {AppUI, flashK, GreyCar, OurFlash, PhoneGame, PlateCut} from '../stick/polybius';
import {Person} from '../stick/goat';
import {INK, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {BOY, OFFICE} from './common';
import {InBed} from './Sick';

const OS = 1.6; // adult scale in the office
const BK = 2.28; // child scale in the boy's bedroom

export const StillScene: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const flt = at('flash_last') + 0.3;
	const shots: Shot[] = [
		shot(at('office'), 'office_night', 1.0, 1.06, [960, 540], [960, 560], {tag: 'office'}),
		shot(at('dn_039_suit'), 'office_night', 2.0, 2.1, [960, 470], [960, 460], {tag: 'office'}),
		ui(at('appstore'), (fl, d) => <AppUI f={fl} d={d} t={t} />),
		shot(at('dn_040_pocket'), 'office_night', 1.4, 1.5, [960, 520], [960, 520], {tag: 'office'}),
		ui(at('dn_041_free'), (fl, d) => <AppUI f={fl + 6} d={d + 6} t={t} />),
		shot(at('boy'), 'boy_bedroom', 1.0, 1.1, [960, 540], [1100, 520], {tag: 'boy'}),
		shot(T('dn_042_most', 0.35), 'boy_bedroom', 1.7, 1.85, [1300, 500], [1340, 500], {tag: 'boy'}),
		shot(at('dn_043_sorry'), 'office_night', 2.4, 2.6, [960, 470], [960, 460], {tag: 'office'}),
		shot(at('dn_044_watching'), 'boy_bedroom', 2.0, 2.3, [1420, 480], [1420, 470], {tag: 'boy'}),
		ui(at('flash_last'), () => <OurFlash k={flashK(t, [flt], 0.5)} msg="KEEP WATCHING" />),
		shot(at('dn_045_way'), 'boy_bedroom', 1.6, 1.25, [400, 380], [800, 480], {tag: 'window'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'office') {
			// Danny at fifty-five at the desk, a laptop open in front of him, its light on his face; he looks up at us
			const atUs = t > at('dn_043_sorry') - 0.3 || (t > at('dn_039_suit') && t < at('dn_040_pocket'));
			return (
				<g>
					<Person is={Danny} name="danny" x={960} y={830} s={OS} frame={f} pose="sit" turn={0} look={atUs ? [0, 0] : [0, 0.7]} eyes="dot" brows="flat" mouth="flat" arms="lap" wrinkles noqa />
					<PlateCut plate="office_night" r={[OFFICE.desk[0], OFFICE.desk[1] - 6, OFFICE.desk[2], OFFICE.desk[3]]} />
					<path d="M880,628 L1040,628 L1052,560 L868,560 Z" fill="#2a2c32" stroke={INK} strokeWidth={5} />
					<circle cx={960} cy={594} r={9} fill="#6a6e76" />
					<ellipse cx={960} cy={520} rx={150} ry={110} fill="#cfe0ff" opacity={0.1} />
				</g>
			);
		}
		const flash = flashK(t, [at('dn_044_watching') + 2.0, at('dn_044_watching') + 4.6], 0.25);
		const car = ramp(t, at('dn_045_way') + 0.3, at('dn_045_way') + 2.6);
		return (
			<g>
				{s.tag === 'window' || t > at('dn_045_way') ? (
					<g>
						<defs>
							<clipPath id="win">
								<rect x={BOY.window[0] + 20} y={400} width={BOY.window[2] - BOY.window[0] - 40} height={130} />
							</clipPath>
						</defs>
						<g clipPath="url(#win)">
							<GreyCar x={BOY.window[0] - 120 + 420 * car} y={526} s={0.26} frame={f} />
							{car > 0.95 ? <ellipse cx={BOY.window[0] + 320} cy={510} rx={60} ry={12} fill="#fff6d0" opacity={0.5} /> : null}
						</g>
					</g>
				) : null}
				<InBed who={Tyler} name="tyler" x={1440} y={BOY.bed[1] + 50} s={BK} f={f} blanket={[1110, 1915, '#2c3358']} face={{look: [0, 0.4], eyes: 'wide', brows: 'flat', mouth: 'faint', arms: 'hold'}} />
				<PhoneGame x={1385} y={BOY.bed[1] - 2} s={0.9} t={t} flash={flash} />
			</g>
		);
	};
	const fadeOut = ramp(t, at('last') + 1.2, at('last') + 3.6);
	return (
		<>
			<Shots shots={shots} world={(s) => world(s)} />
			{fadeOut > 0 ? <AbsoluteFill style={{background: '#000', opacity: fadeOut}} /> : null}
		</>
	);
};
