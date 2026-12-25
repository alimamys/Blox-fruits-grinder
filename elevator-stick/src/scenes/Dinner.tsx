// 5. DINNER - he ducks under the kitchen door (which is far taller than him). The dog won't come out from under the
// porch. At dinner he tells them about the lady in the hat; Grandpa puts his chopsticks down; Grandma drops her bowl.
// "Did she see you?" - "No, Grandpa." He doesn't know why he lied. "There is a woman who walks the edge of this village."
import React from 'react';
import {Boy, Grandma, Grandpa} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, lerp, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {Chopsticks, DogEyes, LowTable, RiceBowl} from '../stick/eight';

const K = GEO.kitchen;
const TX = 960; // the table
const TY = 1010; // the floor under it
const GX = 610; // Grandpa (left, facing right)
const MX = 1310; // Grandma (right, facing left)
const BY = 935; // the boy, behind the table

export const Dinner: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tDuck = at('kenta_016_duck');
	const tDog = at('kenta_017_dog');
	const tTold = at('kenta_018_told');
	const tBowl = at('kenta_019_bowl');
	const sticksDown = T('kenta_018_told', 0.75);
	const shots: Shot[] = [
		// dusk: he comes in through the low kitchen door - and ducks
		shot(0, 'kitchen_evening', 1.45, 1.55, [360, 600], [380, 600], {tag: 'door', light: 'warm'}),
		// "The dog wouldn't come out from under the porch."
		shot(tDog, 'yard_day', 2.3, 2.4, [330, 760], [330, 770], {tag: 'dog', light: 'dusk'}),
		// "At dinner, I told them about the lady in the hat. Grandpa put his chopsticks down."
		shot(tTold, 'kitchen_evening', 1.12, 1.2, [960, 640], [960, 650], {tag: 'table', light: 'warm'}),
		// "How tall was she?"
		shot(at('grandpa_002_how'), 'kitchen_evening', 2.2, 2.3, [GX + 70, 760], [GX + 70, 760], {tag: 'table', light: 'warm'}),
		// "Taller than the hedge. She kept saying po, po, po."
		shot(at('boy_001_taller'), 'kitchen_evening', 2.4, 2.5, [TX, 790], [TX, 790], {tag: 'table', light: 'warm'}),
		// "Grandma dropped her bowl."
		shot(tBowl, 'kitchen_evening', 2.0, 2.1, [MX - 80, 790], [MX - 80, 800], {tag: 'table', light: 'warm'}),
		// "Did she see you? Did you go near her?"
		shot(at('grandpa_003_see'), 'kitchen_evening', 2.4, 2.6, [GX + 80, 750], [GX + 90, 750], {tag: 'table', light: 'warm'}),
		// "No, Grandpa." / "I don't know why I lied."
		shot(at('boy_002_no'), 'kitchen_evening', 2.6, 2.6, [TX, 790], [TX, 790], {tag: 'table', light: 'warm'}),
		shot(at('kenta_020_lied'), 'kitchen_evening', 2.7, 3.1, [TX, 790], [TX, 795], {tag: 'table', light: 'warm'}),
		// "There is a woman who walks the edge of this village. Eight feet tall..."
		shot(at('grandpa_004_woman'), 'kitchen_evening', 2.1, 2.3, [GX + 70, 760], [GX + 80, 760], {tag: 'table', light: 'warm'}),
		// "The old pines keep her inside..."
		shot(at('grandpa_005_pines'), 'kitchen_evening', 1.3, 1.35, [960, 700], [960, 700], {tag: 'table', light: 'warm'}),
		// "Tonight, you sleep in the back room, and you do exactly what I say."
		shot(at('grandpa_006_tonight'), 'kitchen_evening', 2.2, 2.4, [GX + 70, 760], [GX + 70, 760], {tag: 'table', light: 'warm'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'dog') return <DogEyes x={330} y={808} s={1.4} frame={f} />;
		if (s.tag === 'door') {
			// he walks in through the door, bending his head down under the lintel as if he would hit it
			const w = walk(t, 0.3, tDog - 0.2, 220, 560, 1.3);
			const duck = ramp(t, tDuck - 0.2, tDuck + 0.4) * (1 - ramp(t, tDuck + 2.0, tDuck + 2.8));
			return <Person is={Boy} name="boy" x={w.x} y={K.floor + 4} s={1.3} frame={f} pose={w.moving ? 'walk' : 'stand'} phase={w.phase} turn={w.moving ? 0.8 : 0.4} look={[1, 0.5]} lean={22 * duck} tilt={28 * duck} mouth="flat" child />;
		}
		const gd = talk('grandpa');
		const bd = talk('boy');
		const drop = ramp(t, tBowl, tBowl + 0.45);
		const down = t > sticksDown;
		// a close-up on the boy between them: the grandparents are framed off at the sides on purpose
		const close = s.f0[0] === TX && s.z0 >= 2.3;
		const lean = ramp(t, at('grandpa_003_see'), at('grandpa_003_see') + 0.6) * (1 - ramp(t, at('grandpa_004_woman') + 1, at('grandpa_004_woman') + 2));
		return (
			<g>
				<Person is={Boy} name="boy" x={TX} y={BY} s={1.6} pose="sit" seatH={30} frame={f} look={t > at('kenta_020_lied') ? [-0.7, 0.4] : t > at('grandpa_003_see') ? [-0.8, 0] : [0, 0]} arms="lap" talk={bd.talk} viseme={bd.viseme} mouth="flat" child overlapOk />
				<Person is={Grandpa} name="grandpa" edge={close} x={GX} y={TY} s={1.6} pose="sit" seatH={28} reach={[60, 26]} frame={f} turn={0.75} look={[1, -0.1]} lean={10 * lean} arms={down ? 'lap' : {l: [8, 4], r: [55, -50]}} talk={gd.talk} viseme={gd.viseme} brows={t > tTold + 2 ? 'worried' : 'flat'} mouth="flat" glasses />
				<Person is={Grandma} name="grandma" edge={close} x={MX} y={TY} s={1.55} pose="sit" seatH={28} reach={[60, 26]} frame={f} turn={-0.75} look={[-1, -0.1]} arms={drop < 1 ? {l: [8, 4], r: [lerp(60, 20, drop), lerp(-60, 0, drop)]} : 'lap'} brows={t > tBowl ? 'worried' : 'flat'} mouth={t > tBowl ? 'o' : 'faint'} />
				<LowTable x={TX} y={TY} w={560} frame={f}>
					<RiceBowl x={TX - 150} y={TY - 72} s={1.1} frame={f} />
					<RiceBowl x={TX} y={TY - 74} s={1.1} frame={f} />
					{down ? <Chopsticks x={TX - 200} y={TY - 72} s={1.0} rot={-4} /> : null}
					<Chopsticks x={TX + 40} y={TY - 74} s={0.9} rot={3} />
					{/* Grandma's bowl: in her hand, then falling, then on its side on the table */}
					<RiceBowl x={lerp(MX - 105, TX + 170, drop)} y={lerp(TY - 210, TY - 70, drop * drop)} s={1.0} frame={f} full={drop < 0.5} rot={lerp(0, 105, drop)} />
				</LowTable>
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
