// 7. SEVEN O'CLOCK - Grandma opens the door without looking at him and puts a blanket over his head. "Don't look at
// anything. And don't let anything look at you." The neighbours' cars; the back of Grandpa's van, an uncle on each
// side, everyone praying. At the stone statue: "po... po... po..." right outside his window. Behind them, the statue
// cracks in half.
import React from 'react';
import {Grandma} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, lerp, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {Jizo} from '../stick/eight';
import {Car} from '../stick/props';
import {BackRoom, BOY_ROOM, DoorOpening, InVan, Passing} from './common';
import {Blanket} from '../stick/eight';

const R = GEO.room;
const V = GEO.village;
const SH = R.shoji;
/** the convoy along the village road: [offset behind the lead car, colour]; the white van is the third */
const CARS: Array<[number, string]> = [[0, '#2a2d34'], [-620, '#7a1f1c'], [-1260, '#e6e3da'], [-1900, '#2f3d52'], [-2520, '#4a4a46']];
const VAN = 2;

export const Convoy: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tDawn = at('dawn');
	const tBlanket = T('kenta_029_seven', 0.7);
	const tCars = at('kenta_030_cars');
	const tStatue = at('statue');
	const tPo = at('her_002_po');
	const tCrack = T('kenta_034_cracked', 0.12);
	const shots: Shot[] = [
		// seven o'clock: the paper door slides open
		shot(tDawn, 'backroom_night', 1.0, 1.04, [960, 560], [960, 560], {tag: 'room', light: 'dawn'}),
		// "She didn't look at me. She put a blanket over my head."
		shot(T('kenta_029_seven', 0.5), 'backroom_night', 1.7, 1.8, [B0x(), 760], [B0x(), 760], {tag: 'room', light: 'dawn'}),
		// "Don't look at anything. And don't let anything look at you."
		shot(at('grandma_002_look'), 'backroom_night', 2.0, 2.1, [B0x() + 220, 600], [B0x() + 220, 600], {tag: 'room', light: 'dawn'}),
		// "The neighbours had come in their cars..."
		shot(tCars, 'village_day', 1.0, 1.04, [960, 600], [960, 600], {tag: 'road', light: 'dawn'}),
		// "...with an uncle on each side,"
		shot(T('kenta_030_cars', 0.6), 'van_inside', 1.05, 1.1, [900, 560], [900, 560], {tag: 'van', light: 'dawn'}),
		// "and we drove out in a line, cars in front, cars behind, everyone praying."
		shot(at('kenta_031_line'), 'village_day', 1.0, 1.0, [960, 600], [960, 600], {tag: 'road', light: 'dawn'}),
		// "As we passed the stone statue at the edge of the village, I heard it."
		shot(at('kenta_032_statue'), 'van_inside', 1.3, 1.4, [V0(), 520], [V0(), 520], {tag: 'van', light: 'dawn'}),
		shot(tStatue, 'village_day', 2.2, 2.3, [V.jizo[0], 720], [V.jizo[0], 720], {tag: 'road', light: 'dawn'}),
		// "Po... po... po..." - right outside the window
		shot(tPo, 'van_inside', 1.35, 1.5, [V0(), 480], [V0(), 470], {tag: 'van', light: 'dawn'}),
		// "Right outside my window. The uncles prayed louder. Nobody looked."
		shot(at('kenta_033_window'), 'van_inside', 1.0, 1.05, [900, 560], [900, 560], {tag: 'van', light: 'dawn'}),
		// "Behind us, somebody shouted that the statue had cracked in half."
		shot(T('kenta_034_cracked', 0.05), 'village_day', 2.6, 2.8, [V.jizo[0], 740], [V.jizo[0], 740], {tag: 'road', light: 'dawn'}),
		// "I kept my eyes shut all the way to the station."
		shot(T('kenta_034_cracked', 0.6), 'van_inside', 1.0, 1.0, [900, 560], [900, 560], {tag: 'van', light: 'dawn'}),
	];
	const world = (s: Shot) => {
		const md = talk('grandma');
		if (s.tag === 'room') {
			const open = ramp(t, tDawn + 0.2, tDawn + 1.2);
			const w = walk(t, tDawn + 1.0, T('kenta_029_seven', 0.6), (SH[0] + SH[2]) / 2, BOY_ROOM.x + 200, 1.5);
			return (
				<g>
					<DoorOpening k={open} />
					<BackRoom f={f} salt={1} clock={[7, 0]} buddha boy={{look: [0.6, -0.2]}} lampK={0.4} />
					{t > tBlanket ? <Blanket x={BOY_ROOM.x} y={BOY_ROOM.y - 20} s={BOY_ROOM.s * 0.9} frame={f} k={ramp(t, tBlanket, tBlanket + 0.4)} /> : null}
					{t > tDawn + 0.8 ? <Person is={Grandma} name="grandma" x={w.x} y={R.wall[3] + 120} s={1.65} frame={f} pose={w.moving ? 'walk' : 'stand'} phase={w.phase} turn={w.moving ? -0.7 : 0.5} look={[1, -0.3]} arms={t > tBlanket - 0.5 && t < tBlanket + 0.6 ? 'handsForward' : 'down'} talk={md.talk} viseme={md.viseme} brows="sad" mouth="flat" /> : null}
				</g>
			);
		}
		if (s.tag === 'van') {
			const her = ramp(t, tPo - 0.2, tPo + 0.4) * (1 - ramp(t, at('kenta_034_cracked'), at('kenta_034_cracked') + 0.6));
			return (
				<g>
					<Passing t={t} f={f} speed={0.8} her={her} />
					<InVan f={f} t={t} pray={1} blanket={1} />
				</g>
			);
		}
		// on the road: the line of cars drives along, the white van among them, past the statue
		const lead = lerp(-200, 3800, ramp(t, tCars - 0.5, end('kenta_034_cracked') + 1, ));
		const crack = ramp(t, tCrack, tCrack + 0.5);
		return (
			<g>
				<Jizo x={V.jizo[0]} y={V.jizo[1]} s={0.9} frame={f} crack={crack} />
				{CARS.map(([dx, col], i) => (
					<Car key={i} x={lead + dx} y={V.road} s={i === VAN ? 0.62 : 0.55} frame={f} dist={lead} color={col} id={`cv${i}`} lights />
				))}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
const B0x = () => BOY_ROOM.x;
const V0 = () => GEO.van.places[1];
