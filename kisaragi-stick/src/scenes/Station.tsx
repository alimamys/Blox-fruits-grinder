// 3. THE STATION - the train stops at a tiny platform under one buzzing light: KISARAGI. No such station, on any line.
// The train leaves, every window dark. No gate, no staff, no taxi; fields, mountains, quiet. The clock says 11:40 and
// doesn't move. Drums, very far away, and a little bell. The police think it's a joke. Four per cent. "Don't worry."
import React from 'react';
import {DaichiYoung, Haruka} from '../components/characters/Cast';
import {PhoneUI, Train} from '../stick/kisaragi';
import {Person} from '../stick/goat';
import {clamp01, lerp, shot, Shots, smooth as ease, ui, useStick, type Shot} from '../stick/kit';
import {longS, LongLamp, PL, PLAT_S, Station} from './common';
import {YoungOnBed} from './Train';

/** the train pulling in from the right (k 0..1) and stopping with its front at x = 120 */
export const trainIn = (k: number) => lerp(2300, 120, 1 - Math.pow(1 - clamp01(k), 2.2));
/** the train pulling away to the left (k 0..1) */
export const trainOut = (k: number) => lerp(120, -5600, Math.pow(clamp01(k), 1.8));
/** where she stands on the platform (straight-on) */
export const HX = 1080;

/** the CRT on his desk: a search with nothing found */
const Search: React.FC = () => (
	<g>
		<rect x={120} y={395} width={200} height={120} fill="#e8eef4" />
		<rect x={132} y={410} width={140} height={14} rx={6} fill="#fff" stroke="#556" strokeWidth={2} />
		<rect x={276} y={410} width={34} height={14} rx={4} fill="#3a6fb0" />
		<rect x={132} y={440} width={120} height={8} fill="#c55" opacity={0.8} />
		<rect x={132} y={458} width={90} height={6} fill="#99a" />
	</g>
);

export const StationScene: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const batt = [{from: 'her' as const, text: "The police said there's no such station, and asked if I was playing a joke. My battery's on 4%."}];
	const save = {from: 'me' as const, text: 'Stop texting me. Save your battery.'};
	const shots: Shot[] = [
		shot(0, 'platform_night', 1.0, 1.04, [960, 540], [960, 540], {tag: 'arrive'}),
		shot(at('hr_006_stopped'), 'platform_night', 2.4, 2.5, [486, 520], [486, 520], {tag: 'sign'}),
		shot(at('dk_008_lookedup'), 'bedroom_2004', 1.7, 1.8, [380, 520], [360, 520], {tag: 'desk'}),
		shot(at('leaves'), 'platform_night', 1.0, 1.06, [960, 540], [980, 540], {tag: 'leaves'}),
		shot(at('hr_007_left'), 'platform_night', 1.35, 1.45, [1000, 560], [1050, 560], {tag: 'plat'}),
		shot(at('hr_008_clock'), 'platform_night', 3.4, 3.6, [1291, 380], [1291, 370], {tag: 'clock'}),
		shot(at('hr_009_drums'), 'platform_night', 2.3, 2.45, [HX, 600], [HX, 600], {tag: 'close'}),
		shot(at('listen'), 'platform_night', 1.15, 1.2, [720, 500], [1240, 500], {tag: 'plat'}),
		shot(at('dk_009_stay'), 'bedroom_2004', 1.3, 1.35, [1300, 560], [1330, 560], {tag: 'bed'}),
		shot(at('hr_010_tracks'), 'platform_long', 1.0, 1.08, [960, 560], [960, 540], {tag: 'long'}),
		shot(at('dk_010_begged'), 'bedroom_2004', 2.0, 2.1, [1460, 560], [1460, 560], {tag: 'bed'}),
		ui(at('hr_011_police'), (fl, d) => <PhoneUI f={fl} d={d} frame={f} msgs={batt} battery={1} time="23:58" />),
		ui(at('dk_011_save'), (fl, d) => <PhoneUI f={fl} d={d} frame={f} msgs={[...batt, save]} typed={clamp01(fl / (d * 0.7))} battery={1} time="23:59" />),
		ui(at('hr_012_worry'), (fl, d) => <PhoneUI f={fl} d={d} frame={f} msgs={[save, {from: 'her', text: "Don't worry. You always worry."}]} battery={1} time="23:59" />),
	];
	const world = (s: Shot) => {
		if (s.tag === 'desk') {
			return (
				<g>
					<Search />
					<Person is={DaichiYoung} name="daichi" x={470} y={900} s={1.5} frame={f} turn={-0.6} lean={8} look={[-1, -0.1]} eyes="wide" brows="worried" mouth="flat" arms="holdOne" prop="phone" propGlow="#bfe0ff" />
				</g>
			);
		}
		if (s.tag === 'bed') return <YoungOnBed f={f} eyes="wide" brows="worried" />;
		if (s.tag === 'long') {
			// she walks along the platform towards the far end, then stops and turns back
			const k = clamp01((t - at('hr_010_tracks') - 0.3) / 3.2);
			const y = lerp(990, 760, ease(k));
			const back = t < T('hr_010_tracks', 0.85);
			return (
				<g>
					<LongLamp frame={f} />
					<Person is={Haruka} name="haruka" x={lerp(820, 900, k)} y={y} s={longS(y)} frame={f} back={back} pose={k > 0 && k < 1 ? 'walk' : 'stand'} phase={t * 7} turn={back ? 0 : -0.2} arms="holdOne" prop="phone" propGlow="#bfe0ff" />
				</g>
			);
		}
		const arrive = s.tag === 'arrive' || s.tag === 'sign';
		const tx = arrive ? trainIn((t - at('arrive') + 1.0) / 3.2) : s.tag === 'leaves' ? trainOut((t - at('leaves') - 0.2) / 2.0) : -9999;
		const her = !arrive && s.tag !== 'clock';
		const close = s.tag === 'close';
		return (
			<g>
				<Station frame={f} />
				{her ? (
					<Person
						is={Haruka}
						name="haruka"
						x={HX}
						y={PL.feet}
						s={PLAT_S}
						frame={f}
						back={close && t > T('hr_009_drums', 0.2)}
						turn={s.tag === 'plat' ? Math.sin(t * 0.8) * 0.5 : -0.2}
						look={s.tag === 'plat' ? [Math.sin(t * 0.8), -0.1] : [-0.3, 0.5]}
						eyes="wide"
						brows="worried"
						mouth="flat"
						arms="holdOne"
						prop="phone"
						propGlow="#bfe0ff"
					/>
				) : null}
				{tx > -5300 ? <Train x={tx} lit={s.tag === 'leaves' ? 0 : 1} frame={f} open={s.tag === 'sign' ? clamp01((t - at('hr_006_stopped') + 0.4) / 0.6) : 0} /> : null}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
