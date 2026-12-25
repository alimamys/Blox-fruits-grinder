// 4. THE HERO - she hit the mailbox turning in; the truck right behind. "Ma'am, get away from your car! There's a man in
// your backseat!" He pulled Leon out by the collar, still in his kitchen whites. "Carol, listen to me. He's the one
// who-" "Shut up! Get down on the ground!" He dragged him off into the dark; she ran inside and locked the door. The
// deputy: he had a knife, I seen it in the lights. Ran off into the fields. Next morning, a ditch a mile away. Fell in
// the dark, they said. Nobody ever found a knife. A year later, my parents were married.
import React from 'react';
import {Carol, Deputy, Leon, Ray} from '../components/characters/Cast';
import {Cap, CopLights, Hatch, PhotoUI, Rain, Truck} from '../stick/brights';
import {Person} from '../stick/goat';
import {lerp, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {DITCH, HOUSE} from './common';

const ROADY = 1046;
const CARX = 1150;

/** the driveway at night: her car stopped against the mailbox, the truck behind it, the porch light */
export const Driveway: React.FC<{f: number; t: number; carX?: number; truckX?: number | null; door?: number; brights?: number; rain?: boolean}> = ({f, t, carX = CARX, truckX = CARX - 210, door = 0, brights = 0, rain = true}) => (
	<g>
		<circle cx={HOUSE.porch[0]} cy={HOUSE.porch[1]} r={60} fill="#ffd98a" opacity={0.25} />
		{truckX !== null ? <Truck x={truckX} y={ROADY + 6} s={0.5} frame={f} brights={brights} lights={1} /> : null}
		<Hatch x={carX} y={ROADY} s={0.72} frame={f} door={door} lights={1} />
		{rain ? <Rain t={t} n={70} /> : null}
	</g>
);

export const Hero: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(0, 'driveway_night', 1.0, 1.04, [960, 620], [980, 640], {tag: 'in'}),
		shot(0.3, 'driveway_night', 1.04, 1.06, [980, 640], [990, 650], {tag: 'in', shake: 6}),
		shot(0.8, 'driveway_night', 1.06, 1.1, [990, 650], [1000, 660], {tag: 'in'}),
		shot(at('ry_002_maam'), 'driveway_night', 1.9, 1.95, [1120, 830], [1120, 830], {tag: 'yard'}),
		shot(at('am_018_collar'), 'driveway_night', 2.1, 2.2, [1100, 870], [1100, 870], {tag: 'yard'}),
		shot(at('le_003_listen'), 'driveway_night', 3.0, 3.1, [1120, 900], [1120, 900], {tag: 'yard'}),
		shot(at('ry_003_shut'), 'driveway_night', 2.6, 2.7, [1030, 900], [1030, 900], {tag: 'yard'}),
		shot(at('am_019_dark'), 'driveway_night', 1.2, 1.15, [1000, 760], [960, 760], {tag: 'drag'}),
		shot(at('lights'), 'driveway_night', 1.0, 1.05, [960, 640], [980, 640], {tag: 'cops'}),
		shot(at('am_020_deputy'), 'driveway_night', 2.0, 2.1, [1090, 860], [1090, 860], {tag: 'cops'}),
		shot(at('ry_004_knife'), 'driveway_night', 3.2, 3.3, [1000, 820], [1000, 820], {tag: 'cops'}),
		shot(at('de_001_where'), 'driveway_night', 3.2, 3.3, [1180, 820], [1180, 820], {tag: 'cops'}),
		shot(at('ry_005_ran'), 'driveway_night', 2.2, 2.3, [1060, 840], [1060, 840], {tag: 'cops'}),
		shot(at('am_021_ditch'), 'ditch_day', 1.0, 1.06, [960, 560], [960, 600], {tag: 'ditch'}),
		shot(at('ditch'), 'ditch_day', 1.9, 2.0, [900, 780], [900, 790], {tag: 'ditch'}),
		ui(at('am_022_married'), (fl, d) => <PhotoUI f={fl} d={d} frame={f} year="1995" />),
	];
	const world = (s: Shot) => {
		const rt = talk('ray');
		const lt = talk('leon');
		const dt = talk('deputy');
		if (s.tag === 'in') {
			// she comes fast along the road and hits the mailbox; the truck stops right behind her
			const carX = lerp(380, CARX, ramp(t, -0.4, 0.3));
			const truckX = lerp(-900, CARX - 210, ramp(t, 0.1, 1.2));
			const run = ramp(t, at('am_017_driveway') + 1.2, at('am_017_driveway') + 3.5);
			return (
				<g>
					<Driveway f={f} t={t} carX={carX} truckX={truckX} door={t > 1.4 ? 1 : 0} />
					{t > 1.5 ? <Person is={Carol} name="carol" x={lerp(CARX - 10, 1380, run)} y={lerp(1040, 930, run)} s={lerp(0.62, 0.56, run)} pose={run > 0 && run < 1 ? 'run' : 'stand'} phase={run * 14} frame={f} turn={0.7} look={[-1, 0]} eyes="wide" brows="worried" mouth="o" arms="down" noqa /> : null}
				</g>
			);
		}
		if (s.tag === 'yard') {
			// Ray at her back door, pulling Leon out; Carol on the lawn
			const out = t > at('am_018_collar');
			const pull = ramp(t, at('am_018_collar') + 0.4, at('am_018_collar') + 1.6);
			const down = t > at('ry_003_shut');
			return (
				<g>
					<Driveway f={f} t={t} door={out ? 1 : 0} />
					<Person is={Carol} name="carol" x={1380} y={930} s={0.56} frame={f} turn={-0.6} look={[-1, 0.1]} eyes="wide" brows="worried" mouth="o" arms="hold" noqa />
					{out ? <Person is={Leon} name="leon" x={lerp(1110, 1080, pull)} y={1070} s={0.66} pose={down ? 'floor' : 'stand'} frame={f} turn={0.5} look={[1, -0.2]} eyes="wide" brows="worried" mouth={lt.talk ? 'open' : 'flat'} arms="handsForward" talk={lt.talk} viseme={lt.viseme} noqa /> : null}
					<Person is={Ray} name="ray" x={out ? lerp(1060, 1000, pull) : 1010} y={1070} s={0.7} frame={f} turn={0.6} look={out ? [1, 0.3] : [1, 0]} eyes="dot" brows="angry" mouth={rt.talk ? 'shout' : 'flat'} arms={out && !down ? 'grabRight' : 'point'} talk={rt.talk} viseme={rt.viseme} noqa />
				</g>
			);
		}
		if (s.tag === 'drag') {
			// he drags him off left into the dark; she runs to the house
			const k = ramp(t, at('am_019_dark') + 0.2, end('am_019_dark') - 0.6);
			const r = ramp(t, at('am_019_dark') + 0.4, at('am_019_dark') + 3.4);
			return (
				<g>
					<Driveway f={f} t={t} door={1} />
					{r < 1 ? <Person is={Carol} name="carol" x={lerp(1380, 700, r)} y={lerp(930, 680, r)} s={lerp(0.56, 0.42, r)} pose="run" phase={r * 18} frame={f} turn={-0.8} look={[-1, 0]} eyes="wide" brows="worried" mouth="o" arms="down" noqa /> : null}
					<g opacity={1 - ramp(k, 0.7, 1)}>
						<Person is={Leon} name="leon" x={lerp(1060, 140, k)} y={1072} s={0.66} pose="floor" frame={f} turn={-0.5} look={[1, 0]} eyes="wide" brows="worried" mouth="flat" arms="handsForward" noqa />
						<Person is={Ray} name="ray" x={lerp(990, 80, k)} y={1070} s={0.7} pose="walk" phase={k * 20} frame={f} turn={-0.8} look={[-1, 0]} eyes="dot" brows="angry" mouth="flat" arms="grabRight" noqa />
					</g>
				</g>
			);
		}
		if (s.tag === 'ditch') return <Cap x={900} y={DITCH.grass[1] - 70} s={1.1} />;
		// later: the deputy's car, lights turning; Ray telling him everything
		return (
			<g>
				<Person is={Ray} name="ray" x={1000} y={980} s={0.66} frame={f} turn={0.5} look={[1, 0]} eyes="dot" brows={t > at('ry_004_knife') ? 'worried' : 'flat'} mouth="flat" arms={t > at('ry_005_ran') ? 'pointLeft' : 'relaxed'} talk={rt.talk} viseme={rt.viseme} noqa />
				<Person is={Deputy} name="deputy" x={1180} y={980} s={0.66} frame={f} turn={-0.5} look={[-1, 0]} eyes="dot" brows="flat" mouth="flat" arms="folded" talk={dt.talk} viseme={dt.viseme} noqa />
				<Driveway f={f} t={t} door={1} rain={false} />
				<Hatch x={420} y={ROADY} s={0.74} frame={f} color="#e8e6e0" lights={1} />
				<rect x={380} y={ROADY - 172} width={60} height={14} fill={(t * 1.6) % 1 < 0.5 ? '#ff3030' : '#3060ff'} />
				<CopLights t={t} k={0.8} />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
