// 3. THE DARE - the lift lobby by day; Ji-ho, his phone, the rules on a forum: "Ten thousand won says you won't do it."
// Night: the flat, dark, the clock at one. Mum at work, the coat hook empty. He goes out.
import React from 'react';
import {Jiho, Minjun} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {gait, GEO, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {FridgeNote} from '../stick/lift';
import {FL, FLAT, LOBBY, OpenDoor, WallClock} from './common';

export const Dare: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tClock = at('clock');
	const tOut = T('mj_016_waited', 0.35);
	const JX = 1250;
	const MX = 1490;
	const shots: Shot[] = [
		shot(0, 'lobby', 1.0, 1.06, [1100, 560], [1110, 560], {tag: 'lobby'}),
		shot(at('jiho_001_bet'), 'lobby', 1.8, 1.9, [JX + 60, 560], [JX + 60, 555], {tag: 'lobby'}),
		shot(at('mj_013_story'), 'lobby', 1.8, 1.9, [MX - 40, 560], [MX - 40, 555], {tag: 'lobby'}),
		shot(at('jiho_002_cousin'), 'lobby', 1.45, 1.6, [1370, 580], [1370, 570], {tag: 'lobby'}),
		shot(at('mj_014_then'), 'lobby', 2.0, 2.05, [MX - 40, 540], [MX - 40, 540], {tag: 'lobby'}),
		shot(at('jiho_003_nobody'), 'lobby', 2.0, 2.1, [JX + 40, 540], [JX + 40, 540], {tag: 'lobby'}),
		shot(at('mj_015_free'), 'lobby', 1.4, 1.45, [1370, 580], [1370, 580], {tag: 'lobby'}),
		shot(tClock, 'flat_kitchen', 3.2, 3.4, [1058, 300], [1058, 300], {light: 'dark', tag: 'night'}),
		shot(at('mj_016_waited'), 'flat_kitchen', 1.0, 1.08, [1100, 560], [1200, 560], {light: 'dark', tag: 'night'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'night') {
			const bw = walk(t, tOut, tOut + 2.0, 1180, 1680, FLAT.boyS);
			const door = ramp(t, tOut + 1.0, tOut + 1.4);
			return (
				<g>
					<FridgeNote x={300} y={370} s={0.9} />
					<WallClock f={f} h={1} m={Math.min(2, Math.max(0, (t - tClock) * 0.4))} />
					<OpenDoor r={FL.front} k={door} />
					{t > at('mj_016_waited') && t < tOut + 1.9 ? <Person is={Minjun} name="minjun" x={bw.moving ? bw.x : t > tOut ? 1680 : 1180} y={FLAT.floor + 20} s={FLAT.boyS} frame={f} {...gait(bw)} look={[0.6, 0]} brows="flat" mouth="flat" arms="down" /> : null}
				</g>
			);
		}
		const jd = talk('jiho');
		const md = talk('minjun');
		return (
			<g>
				<Person is={Jiho} name="jiho" x={JX} y={LOBBY.floor} s={LOBBY.s} frame={f} turn={0.35} look={[0.9, 0]} brows="raised" mouth={jd.talk ? 'grin' : 'grin'} talk={jd.talk} viseme={jd.viseme} prop="phone" propGlow="#bcd4ff" arms={t < end('jiho_001_bet') ? 'holdOne' : 'relaxed'} />
				<Person is={Minjun} name="minjun" x={MX} y={LOBBY.floor + 10} s={LOBBY.s * 1.02} frame={f} turn={-0.35} look={[-0.9, 0]} brows={t > at('jiho_003_nobody') && t < end('jiho_003_nobody') + 0.5 ? 'worried' : 'flat'} mouth={md.talk ? 'faint' : 'faint'} talk={md.talk} viseme={md.viseme} arms={t > at('mj_015_free') ? 'folded' : 'down'} />
				{void GEO}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
