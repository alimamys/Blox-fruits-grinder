// 9. THE LETTER - "Tonight, I read it." Grandpa's voice: the salt turned black all at once because she was in the
// middle of the room; the boy didn't answer about the carp; in the morning they carried HER out of the village, past
// the statues. "I don't know where Kenta is. Some evenings, I hear him at the hedge... Don't let it near the baby."
import React from 'react';
import {Boy, Grandpa} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {Carp} from '../stick/eight';
import {AtDesk, BackRoom, BOY_ROOM, DoorShadow, HatOverHedge, InVan, KX, LetterPage, Passing} from './common';

const Y = GEO.yardNight;
const GAP = (Y.gap[0] + Y.gap[1]) / 2;

export const Letter: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tUnfold = at('unfold');
	const tBlack = at('grandpa_013_black');
	const tCarp = at('grandpa_014_carp');
	const tBlanket = at('grandpa_015_blanket');
	const tHedge = at('grandpa_016_hedge');
	const tBaby = at('grandpa_017_baby');
	const shots: Shot[] = [
		// "Tonight, I read it."
		shot(0, 'apartment_night', 1.55, 1.6, [KX + 160, 570], [KX + 170, 570], {light: 'lamp', tag: 'desk'}),
		// the letter unfolds: Grandpa's brush writing
		ui(tUnfold, (fl, d) => <LetterPage f={fl} d={d + 400} unfold={Math.min(1, fl / 18)} k={0} />),
		ui(at('grandpa_012_son'), (fl, d) => <LetterPage f={fl + 30} d={d + 400} k={fl / (24 * 20)} />),
		// "The salt turned black at one o'clock, all four bowls at once... she was in the middle of the room."
		shot(tBlack, 'backroom_night', 1.0, 1.05, [960, 560], [960, 540], {light: 'memory', tag: 'room'}),
		shot(T('grandpa_013_black', 0.55), 'backroom_night', 1.6, 1.7, [BOY_ROOM.x - 140, 330], [BOY_ROOM.x - 120, 330], {light: 'memory', tag: 'room'}),
		// "I knocked at two. I asked him about the carp."
		shot(tCarp, 'backroom_night', 1.5, 1.55, [1240, 660], [1240, 655], {light: 'memory', tag: 'door'}),
		// "A boy doesn't forget the biggest fish of his life."
		shot(T('grandpa_014_carp', 0.42), 'river_day', 1.8, 1.9, [900, 700], [900, 700], {light: 'memory', tag: 'river'}),
		// "He didn't answer."
		shot(T('grandpa_014_carp', 0.8), 'backroom_night', 2.4, 2.5, [BOY_ROOM.x, 800], [BOY_ROOM.x, 800], {light: 'memory', tag: 'room'}),
		// "In the morning, we put a blanket over its head... We carried her out."
		shot(tBlanket, 'van_inside', 1.0, 1.08, [900, 560], [700, 520], {light: 'memory', tag: 'van'}),
		// "I don't know where Kenta is. Some evenings, I hear him at the hedge."
		shot(tHedge, 'yard_night', 1.0, 1.05, [960, 560], [1050, 540], {tag: 'hedge'}),
		shot(T('grandpa_016_hedge', 0.55), 'yard_night', 1.8, 1.9, [GAP - 100, 440], [GAP - 60, 430], {tag: 'hedge'}),
		// "Don't let it near the baby."
		shot(tBaby, 'apartment_night', 1.25, 1.45, [KX + 120, 560], [KX + 140, 540], {light: 'lamp', tag: 'desk'}),
	];
	const world = (s: Shot) => {
		const kd = talk('kenta');
		if (s.tag === 'desk') return <AtDesk f={f} t={t} letter={t < 1 ? 'envelope' : 'open'} open={1} drawer={1} p={{talk: kd.talk, viseme: kd.viseme, mouth: 'flat', look: [1, 0.35]}} />;
		if (s.tag === 'room' || s.tag === 'door') {
			// this time the shadow on the wall behind him grows, and wears a hat
			const grow = s.tag === 'room' ? ramp(t, T('grandpa_013_black', 0.5), T('grandpa_013_black', 0.95)) : 0;
			const hat = s.tag === 'room' ? ramp(t, T('grandpa_013_black', 0.7), T('grandpa_013_black', 1.0)) : 0;
			const quiet = t > T('grandpa_014_carp', 0.8);
			return (
				<g>
					<BackRoom f={f} salt={1} clock={t < tCarp ? [1, 5] : [2, 3]} boy={{look: quiet ? [0.8, 0] : [0, 0.4], mouth: 'flat', eyes: quiet ? 'gray' : 'dot', idle: !quiet}} shadowGrow={quiet ? 1 : grow} shadowHat={quiet ? 1 : hat} />
					<DoorShadow f={f} k={s.tag === 'door' || quiet ? 1 : 0} knock={s.tag === 'door' && t < tCarp + 1.4 ? Math.abs(Math.sin((t - tCarp) * 7)) : 0} />
				</g>
			);
		}
		if (s.tag === 'river')
			return (
				<g>
					<Person is={Grandpa} name="grandpa" x={640} y={GEO.river.bank} s={1.55} frame={f} turn={0.3} look={[1, 0]} arms="down" mouth="grin" />
					<Person is={Boy} name="boy" x={1040} y={GEO.river.bank} s={1.55} frame={f} turn={-0.1} look={[0.4, -0.2]} arms={{l: [160, 14], r: [160, 14]}} mouth="grin" child />
					<Carp x={1046} y={GEO.river.bank - 395} s={1.15} frame={f} flap={0.4} rot={-8} />
				</g>
			);
		if (s.tag === 'van')
			return (
				<g>
					<Passing t={t} f={f} speed={0.8} />
					<InVan f={f} t={t} pray={1} blanket={1} growBlanket={ramp(t, T('grandpa_015_blanket', 0.4), T('grandpa_015_blanket', 0.95))} />
				</g>
			);
		// the yard at night: old Grandpa alone, listening; the white hat going along the top of the hedge
		return (
			<g>
				<HatOverHedge f={f} t={t} t0={tHedge + 0.5} t1={tBaby} x0={900} x1={GAP - 30} night />
				<Person is={Grandpa} name="grandpa" x={560} y={960} s={1.4} frame={f} turn={0.4} look={[1, -0.7]} arms="down" brows="sad" mouth="flat" />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
