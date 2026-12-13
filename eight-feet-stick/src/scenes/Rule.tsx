// 10. THE RULE - "My grandfather was wrong about one thing. I knew about the carp. A split tail. I watched him catch it,
// from the reeds. I just didn't want to talk. A good boy doesn't answer the door. That's the rule." He stands up - and
// keeps standing up; his head bends against the ceiling; on the wall, his shadow wears a wide hat. The village at night:
// above the hedge, a white hat moving slowly. A boy's voice: "po... po... po..."
import React from 'react';
import {Boy, Grandpa} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, lerp, ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {Carp} from '../stick/eight';
import {Dark} from '../stick/props';
import {AtDesk, HatOverHedge, KX} from './common';

const Y = GEO.yardNight;
const GAP = (Y.gap[0] + Y.gap[1]) / 2;
const RV = GEO.river;

export const Rule: React.FC = () => {
	const {f, t, at, end, talk, word} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tReeds = word('kenta_039_wrong', 'watched', 0.6);
	const tStand = at('stand');
	const tNight = at('hedge_night');
	const tLast = at('last');
	const shots: Shot[] = [
		// "My grandfather was wrong about one thing. I knew about the carp. A split tail."
		shot(0, 'apartment_night', 2.0, 2.2, [KX + 90, 520], [KX + 90, 515], {light: 'lamp', tag: 'desk'}),
		// "I watched him catch it, from the reeds." - through the reeds on the far bank
		shot(tReeds, 'river_day', 1.6, 1.7, [860, 760], [860, 760], {tag: 'reeds'}),
		// "I just didn't want to talk."
		shot(T('kenta_039_wrong', 0.86), 'apartment_night', 2.2, 2.4, [KX + 90, 520], [KX + 90, 515], {light: 'lamp', tag: 'desk'}),
		// "A good boy doesn't answer the door. That's the rule."
		shot(at('kenta_040_rule'), 'apartment_night', 2.5, 2.7, [KX + 60, 500], [KX + 60, 495], {light: 'lamp', tag: 'desk'}),
		// he stands up - and keeps standing up
		shot(tStand, 'apartment_night', 1.25, 1.0, [760, 560], [900, 540], {light: 'lamp', tag: 'stand'}),
		// the village at night: the hat above the hedge
		shot(tNight, 'yard_night', 1.0, 1.04, [960, 560], [1000, 550], {tag: 'hedge'}),
		// "po... po... po..." in a boy's voice
		shot(at('boy_003_po'), 'yard_night', 1.7, 1.9, [GAP - 140, 440], [GAP - 80, 430], {tag: 'hedge'}),
		shot(tLast, 'yard_night', 1.9, 2.0, [GAP, 440], [GAP, 440], {tag: 'hedge'}),
	];
	const world = (s: Shot) => {
		const kd = talk('kenta');
		if (s.tag === 'reeds') {
			// the reeds in front, swaying; Grandpa and the boy small on the far side, holding up the carp
			return (
				<g>
					<g transform="translate(0 -230)">
						<Person is={Grandpa} name="grandpa" x={640} y={RV.bank} s={1.55} frame={f} turn={0.3} look={[1, 0]} arms="down" mouth="grin" noqa />
						<Person is={Boy} name="boy" x={1040} y={RV.bank} s={1.55} frame={f} look={[0.4, -0.2]} arms={{l: [160, 14], r: [160, 14]}} mouth="grin" child noqa />
						<Carp x={1046} y={RV.bank - 395} s={1.15} frame={f} flap={0.4} rot={-8} />
					</g>
					{Array.from({length: 34}, (_, i) => {
						const x = i * 60 - 20;
						const sway = Math.sin(t * 1.4 + i) * 14;
						return <path key={i} d={`M${x},1100 Q${x + 10},${820} ${x + 18 + sway},${560 + (i % 5) * 40}`} stroke={i % 3 ? '#4f7a3a' : '#6b8f45'} strokeWidth={22} fill="none" strokeLinecap="round" />;
					})}
				</g>
			);
		}
		if (s.tag === 'hedge') {
			const stop = tLast + 0.4;
			return (
				<g>
					<HatOverHedge f={f} t={t} t0={tNight - 0.4} t1={stop} x0={880} x1={GAP} night />
					<Dark k={ramp(t, tLast + 1.0, tLast + 2.0)} />
				</g>
			);
		}
		const st = s.tag === 'stand' ? t - tStand : undefined;
		const smile = t > T('kenta_040_rule', 0.75);
		return <AtDesk f={f} t={t} letter="down" drawer={1} stand={st} shadowHat={s.tag === 'stand' ? ramp(t, tStand + 1.6, tStand + 3.2) : 0} p={{talk: s.tag === 'stand' ? 0 : kd.talk, viseme: kd.viseme, mouth: smile ? 'faint' : 'flat', look: s.tag === 'stand' ? [0.2, 0.6] : [-0.6, 0.1], eyes: 'dot', idle: s.tag !== 'stand'}} />;
		void lerp;
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
