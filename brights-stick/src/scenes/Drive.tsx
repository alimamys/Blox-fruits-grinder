// 3. THE DRIVE - she got off at one; the truck was gone from the lot; Leon's apron on its hook - he always walked her out.
// Five miles down the highway, headlights behind her, fast, close; then the brights. What do you want? She sped up, it
// sped up. Every flash turned her mirror white. In one flash, a shape sitting up on the back seat. "Carol, wait!" - lost
// under the horn. She screamed the whole way home.
import React from 'react';
import {Carol, Leon} from '../components/characters/Cast';
import {Apron, flashAt, Hatch, MirrorUI, Rain, Truck} from '../stick/brights';
import {Person} from '../stick/goat';
import {gait, lerp, ramp, shot, Shots, ui, useStick, walk, type Shot} from '../stick/kit';
import {CAB, HW, OUT} from './common';
import {Outside} from './Diner';

/** the highway side-on: her car, and maybe the truck behind it with its brights */
export const Highway: React.FC<{f: number; t: number; carX: number; truckGap?: number | null; brights?: number; rain?: boolean; carColor?: string; shake?: number}> = ({f, t, carX, truckGap = null, brights = 0, rain = true, carColor}) => (
	<g>
		{truckGap !== null ? <Truck x={carX - 170 - truckGap} y={HW.bottom - 14} s={0.36} frame={f} brights={brights} /> : null}
		<Hatch x={carX} y={HW.bottom - 24} s={0.44} frame={f} color={carColor} driver="#c9a24a" />
		{rain ? <Rain t={t} n={70} /> : null}
	</g>
);

/** Leon on the back seat, in plate coordinates of car_back: head rising from hidden (k 0) to sitting up (k 1); dark */
export const BackSeatLeon: React.FC<{f: number; k: number; shout?: boolean; dark?: number; back?: boolean; arm?: boolean}> = ({f, k, shout = false, dark = 0.75, back = false, arm = false}) => {
	if (k <= 0) return null;
	const hy = lerp(720, 440, k);
	const s = 2.4;
	return (
		<g style={{filter: `brightness(${1 - dark})`}}>
			<Person is={Leon} name="leon" x={960} y={hy + 232 * s} s={s} pose="sit" seatH={90} frame={f} turn={0} back={back} look={[0, 0]} eyes="wide" brows="worried" mouth={shout ? 'shout' : 'flat'} arms={arm ? 'oneArmUp' : 'down'} noqa />
		</g>
	);
};

/** Carol driving, seen from the front (car_back plate, right-hand seat) */
export const CarolDriving: React.FC<{f: number; scream?: boolean; talk?: any; look?: [number, number]}> = ({f, scream = false, talk, look = [0.1, -0.1]}) => (
	<Person is={Carol} name="carol" x={CAB.hr[0]} y={CAB.hr[1] + 232 * 2.3} s={2.3} pose="sit" seatH={90} frame={f} turn={0} look={look} eyes="wide" brows="worried" mouth={scream ? 'scream' : talk?.talk ? 'open' : 'flat'} arms="handsForward" talk={talk?.talk} viseme={talk?.viseme} noqa />
);

export const DriveScene: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const F0 = at('am_013_brights') + 0.6;
	const fl = flashAt(t, F0, 0.85);
	// during the beat "shape": one long flash, and the shape sitting up in it; during Leon's line: white the whole time
	const longFlash = t >= at('shape') && t < end('le_002_carol') ? Math.max(ramp(t, at('shape') + 0.25, at('shape') + 0.45), fl) : fl;
	const leonK = t < at('shape') ? 0 : ramp(t, at('shape'), at('shape') + 0.9);
	const mirror = (fl2: number, k: number, shout = false) => (fln: number, d: number) => (
		<MirrorUI f={fln} d={d} frame={f} t={t} plate="car_back" focus={[960, 430]} zoom={1.25} flash={fl2} inside={<BackSeatLeon f={f} k={k} shout={shout} />} after={k > 0 && fl2 > 0.5 ? <g opacity={0.22}><BackSeatLeon f={f} k={k} dark={1} shout={shout} /></g> : null} />
	);
	const shots: Shot[] = [
		shot(0, 'diner_outside', 1.0, 1.06, [1100, 600], [1150, 600], {tag: 'lot'}),
		shot(at('am_011b_apron'), 'diner_night', 2.0, 2.1, [1250, 380], [1250, 370], {tag: 'apron', light: 'dim'}),
		shot(at('highway'), 'highway_night', 1.0, 1.04, [960, 640], [1000, 650], {tag: 'hw'}),
		shot(at('am_012_behind'), 'highway_night', 1.2, 1.3, [1000, 700], [1040, 720], {tag: 'hw'}),
		ui(at('flash'), mirror(fl, 0)),
		shot(at('ca_003_want'), 'car_back', 1.7, 1.8, [1540, 520], [1540, 520], {tag: 'cab'}),
		shot(at('am_014_sped'), 'highway_night', 1.25, 1.3, [1040, 720], [1080, 720], {tag: 'hw', shake: 3}),
		ui(at('am_015_white'), mirror(fl, 0)),
		ui(at('shape'), mirror(longFlash, leonK)),
		ui(at('le_002_carol'), mirror(1, 1, true)),
		shot(at('am_016_screamed'), 'car_back', 1.5, 1.6, [1540, 520], [1540, 520], {tag: 'cab', shake: 3}),
		shot(T('am_016_screamed', 0.55), 'highway_night', 1.0, 1.05, [960, 680], [1000, 680], {tag: 'hw', shake: 2}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'lot') {
			// she comes out of the door and gets into her little car; no truck in the lot now
			const w = walk(t, 0.2, 2.6, OUT.door[0] + 60, 1130);
			return (
				<g>
					<Outside f={f} t={t} truck={false} />
					<Hatch x={1060} y={790} s={0.42} face={1} frame={f} lights={t > 3.2 ? 1 : 0} door={t > 2.4 && t < 3.2 ? 1 : 0} driver={t > 3.0 ? '#c9a24a' : null} />
					{t < 3.0 ? <Person is={Carol} name="carol" x={w.x} y={790} s={0.62} {...gait(w)} frame={f} look={[-1, 0]} eyes="dot" brows="flat" mouth="flat" arms="down" noqa /> : null}
					<Rain t={t} n={60} />
				</g>
			);
		}
		if (s.tag === 'apron') return <Apron x={1250} y={250} s={1.1} />;
		if (s.tag === 'cab') {
			const ct = talk('carol');
			const scream = t > at('am_016_screamed');
			return (
				<g>
					<CarolDriving f={f} scream={scream} talk={ct} look={t > at('ca_003_want') && t < end('ca_003_want') ? [0.3, -0.6] : [0, -0.2]} />
					<rect x={0} y={0} width={1920} height={1080} fill="#fffbea" opacity={fl * 0.7} />
				</g>
			);
		}
		// the highway: alone, then the truck closes in and starts flashing
		const t0 = at('highway');
		const carX = lerp(500, 1320, ramp(t, t0, end('am_016_screamed') + 2));
		const gap = t < at('am_012_behind') ? null : lerp(900, 40, ramp(t, at('am_012_behind'), at('am_012_behind') + 3.2)) + Math.sin(t * 3) * 10;
		return <Highway f={f} t={t} carX={carX} truckGap={gap} brights={fl} />;
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
