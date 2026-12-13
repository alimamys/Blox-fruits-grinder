// 6. THE ROOM - a bowl of salt in each corner, a paper charm on the door, a little wooden Buddha in his hands. "Don't
// open it until seven. Not for anyone. Not even for me." One o'clock: all four bowls turn black at the same time. Two
// o'clock: someone knocks. Grandpa's voice, Grandpa's shadow on the paper - Grandpa's height. "What did we catch at the
// river on Tuesday?" He doesn't answer. "...Please, Kenta."
import React from 'react';
import {Grandma, Grandpa} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {GEO, lerp, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {Charm, SaltBowl} from '../stick/eight';
import {BackRoom, BOY_ROOM, DoorShadow} from './common';

const R = GEO.room;
const B = BOY_ROOM;
const SH = R.shoji;

export const Room: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tCharm = T('kenta_021_salt', 0.55);
	const tBuddha = T('kenta_021_salt', 0.8);
	const tNight = at('night');
	const tOne = at('kenta_023_one');
	const tSalt = at('salt');
	const tKnock = at('knock');
	const tSil = at('silence');
	const tPlease = at('grandpa_011_please');
	const tGone = T('kenta_028_crying', 0.15);
	const shots: Shot[] = [
		// "Grandma put a bowl of salt in each corner of the room."
		shot(0, 'backroom_night', 1.0, 1.04, [960, 560], [960, 560], {tag: 'set'}),
		// "Grandpa pasted a paper charm on the door"
		shot(tCharm - 0.3, 'backroom_night', 1.8, 1.9, [SH[0] + 200, 480], [SH[0] + 200, 470], {tag: 'set'}),
		// "...and put a little wooden Buddha in my hands."
		shot(tBuddha, 'backroom_night', 2.2, 2.3, [B.x, 820], [B.x, 820], {tag: 'set'}),
		// "Bar the door from the inside. Don't open it until seven..."
		shot(at('grandpa_007_bar'), 'backroom_night', 1.5, 1.6, [1080, 680], [1080, 670], {tag: 'set'}),
		// "She can use our voices..."
		shot(at('grandpa_008_voices'), 'backroom_night', 1.7, 1.78, [1080, 650], [1080, 645], {tag: 'set'}),
		// night: the boy alone in the middle, four white bowls
		shot(tNight, 'backroom_night', 1.0, 1.06, [960, 560], [960, 600], {tag: 'night'}),
		// "...and I watched the salt."
		shot(T('kenta_022_watched', 0.5), 'backroom_night', 2.4, 2.6, [R.corners[3][0] - 140, 960], [R.corners[3][0] - 140, 960], {tag: 'night'}),
		// "At one o'clock..."
		shot(tOne, 'backroom_night', 3.6, 3.8, [R.clock[0], R.clock[1]], [R.clock[0], R.clock[1]], {tag: 'night'}),
		// "...the salt started to turn black. All four bowls. At the same time."
		shot(T('kenta_023_one', 0.3), 'backroom_night', 1.0, 1.0, [960, 560], [960, 560], {tag: 'night'}),
		shot(tSalt, 'backroom_night', 1.0, 1.05, [960, 560], [960, 570], {tag: 'night'}),
		// "I knew what it meant. She was very close."
		shot(at('kenta_024_close'), 'backroom_night', 2.3, 2.7, [B.x, 800], [B.x, 790], {tag: 'night'}),
		// "At two o'clock, someone knocked."
		shot(at('kenta_025_two'), 'backroom_night', 3.6, 3.8, [R.clock[0], R.clock[1]], [R.clock[0], R.clock[1]], {tag: 'night'}),
		shot(tKnock, 'backroom_night', 1.6, 1.7, [(SH[0] + SH[2]) / 2, 520], [(SH[0] + SH[2]) / 2, 520], {tag: 'night'}),
		// "Kenta. It's Grandpa. Open the door..."
		shot(T('grandpa_009_open', 0.5), 'backroom_night', 2.4, 2.5, [B.x, 810], [B.x, 810], {tag: 'night'}),
		// "It sounded exactly like him. That's how I knew it wasn't."
		shot(at('kenta_026_exactly'), 'backroom_night', 1.25, 1.35, [1100, 640], [1100, 640], {tag: 'night'}),
		// "...What did we catch at the river on Tuesday?"
		shot(at('grandpa_010_river'), 'backroom_night', 1.6, 1.9, [(SH[0] + SH[2]) / 2, 520], [(SH[0] + SH[2]) / 2, 500], {tag: 'night'}),
		// "I didn't answer. You don't talk to her. That's the rule."
		shot(at('kenta_027_rule'), 'backroom_night', 2.6, 2.8, [B.x, 810], [B.x, 810], {tag: 'night'}),
		// the long silence at the door
		shot(tSil, 'backroom_night', 1.1, 1.15, [1060, 600], [1060, 600], {tag: 'night'}),
		// "...Please, Kenta."
		shot(tPlease, 'backroom_night', 1.8, 1.9, [(SH[0] + SH[2]) / 2, 500], [(SH[0] + SH[2]) / 2, 500], {tag: 'night'}),
		// "Then the footsteps went away..."
		shot(at('kenta_028_crying'), 'backroom_night', 1.0, 1.1, [960, 560], [B.x, 640], {tag: 'night'}),
	];
	const world = (s: Shot) => {
		const gd = talk('grandpa');
		const md = talk('grandma');
		const setUp = s.tag === 'set';
		const salt = ramp(t, tSalt - 0.1, tSalt + 1.6);
		// the clock: 11 at night, 12:30, 1:00, 2:00
		const clock: [number, number] = t < tOne - 2 ? [11, 40] : t < tOne + 6 ? [1, Math.min(4, (t - tOne) * 0.6)] : t < at('kenta_025_two') ? [1, 40] : [2, Math.min(5, (t - at('kenta_025_two')) * 0.5)];
		// setting up: Grandma puts down the bowls one by one; Grandpa at the door, then with the boy
		const nBowls = setUp ? Math.min(4, Math.floor(1 + ramp(t, 0.2, T('kenta_021_salt', 0.45)) * 3.99)) : 4;
		const charm = ramp(t, tCharm, tCharm + 0.5);
		const gpx = t < tBuddha - 0.4 ? SH[0] + 160 : t < at('grandpa_008_voices') + 1.5 ? B.x + 230 : lerp(B.x + 230, SH[0] + 200, ramp(t, at('grandpa_008_voices') + 1.5, tNight - 0.2));
		const gw = walk(t, tBuddha - 0.7, tBuddha - 0.1, SH[0] + 160, B.x + 230, 1.6);
		const knock = t > tKnock && t < tKnock + 1.3 ? Math.abs(Math.sin((t - tKnock) * 7.2)) : 0;
		const shadowK = ramp(t, tKnock - 0.5, tKnock) * (1 - ramp(t, tGone, tGone + 1.4));
		const bow = ramp(t, tSil + 0.8, tPlease + 0.4);
		const grip = t > tKnock ? {arms: 'hugKnees', brows: 'worried' as const} : {};
		const mx = lerp(R.corners[0][0] + 60, R.corners[1][0] - 60, ramp(t, 0.2, T('kenta_021_salt', 0.45)));
		return (
			<g>
				<BackRoom f={f} salt={salt} bowls={nBowls} clock={setUp ? undefined : clock} charm={setUp ? charm : 1} buddha={!setUp || t > tBuddha + 0.3} boy={{look: t > tKnock ? [0.7, -0.1] : [0, 0.35], eyes: t > tSalt && t < tSalt + 3 ? 'wide' : 'dot', ...grip}} />
				<DoorShadow f={f} k={shadowK} knock={knock} bow={bow} />
				{setUp ? (
					<g>
						{t < T('kenta_021_salt', 0.5) ? <Person is={Grandma} name="grandma" x={mx} y={R.wall[3] + 40} s={1.5} frame={f} turn={0.6} look={[1, 0.6]} lean={18} arms="handsForward" talk={md.talk} viseme={md.viseme} mouth="flat" /> : null}
						<Person is={Grandpa} name="grandpa" x={gw.moving ? gw.x : gpx} y={R.wall[3] + 150} s={1.7} frame={f} turn={t < tBuddha - 0.4 ? 0.2 : -0.3} back={t < tCharm + 0.6 && t > tCharm - 0.4} look={[-0.8, 0.4]} arms={t > tCharm - 0.2 && t < tCharm + 0.6 ? 'oneArmUp' : t > tBuddha - 0.3 && t < tBuddha + 0.6 ? {l: [8, 4], r: [60, -20]} : 'down'} talk={gd.talk} viseme={gd.viseme} brows="worried" mouth="flat" pose={gw.moving ? 'walk' : 'stand'} phase={gw.phase} />
					</g>
				) : null}
				{void Charm}
				{void SaltBowl}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
