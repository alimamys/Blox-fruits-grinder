// 2. BUILDING 7 - the tower by day; the flat; Mum leaves for work at nine; the note on the fridge; her text at 1:20
// every night, never answered; the fight at the door: "Why don't you just live at the hospital?" - the last thing.
import React from 'react';
import {Minjun, MumCoat, MumHome} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {gait, GEO, ramp, shot, Shots, ui, useStick, walk, type Shot} from '../stick/kit';
import {CoatOnHook, FridgeNote, NoteUI, PhoneUI, Seven} from '../stick/lift';
import {Glow} from '../stick/props';
import {FL, FLAT, OpenDoor, WallClock} from './common';

export const Tower: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tFlat = at('flat');
	const tLeave = T('mj_008_nights', 0.35);
	const tSlam = at('slam');
	const shots: Shot[] = [
		shot(0, 'tower_day', 1.0, 1.25, [745, 520], [745, 430], {tag: 'tower'}),
		shot(tFlat, 'flat_kitchen', 1.0, 1.05, [960, 540], [960, 545], {tag: 'flat'}),
		shot(at('mj_009_notes'), 'flat_kitchen', 2.6, 2.75, [270, 380], [270, 380], {tag: 'fridge'}),
		shot(at('mj_009b_text'), 'flat_kitchen', 1.35, 1.45, [900, 560], [880, 560], {light: 'dark', tag: 'night'}),
		ui(at('text'), (fl, d) => <PhoneUI f={fl} d={d} time="1:20" />),
		shot(at('mj_009c_read'), 'flat_kitchen', 1.9, 2.0, [880, 520], [880, 520], {light: 'dark', tag: 'night'}),
		ui(at('note'), (fl, d) => <NoteUI f={fl} d={d} />),
		shot(at('mj_010_fight'), 'flat_kitchen', 1.15, 1.2, [1150, 560], [1160, 560], {light: 'warm', tag: 'fight'}),
		shot(at('mum_001_sorry'), 'flat_kitchen', 2.0, 2.05, [1480, 500], [1480, 495], {light: 'warm', tag: 'fight'}),
		shot(at('mj_011_never'), 'flat_kitchen', 2.0, 2.15, [1220, 500], [1215, 495], {light: 'warm', tag: 'fight'}),
		shot(tSlam, 'flat_kitchen', 1.2, 1.2, [1250, 560], [1250, 560], {light: 'warm', tag: 'fight'}),
		shot(at('mj_012_last'), 'flat_kitchen', 1.6, 1.9, [1450, 520], [1460, 500], {light: 'warm', tag: 'fight'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'tower') return <Seven r={GEO.tower.band} />;
		const md = talk('mum');
		const bd = talk('minjun');
		const day = s.tag === 'flat' || s.tag === 'fridge';
		// day: Mum at the counter, takes the coat, goes out at nine
		const mw = walk(t, tLeave, tLeave + 2.2, 820, 1680, FLAT.mumS);
		const tookCoat = t > tLeave - 0.2;
		const frontOpen = day ? ramp(t, tLeave + 1.4, tLeave + 1.8) * (1 - ramp(t, tLeave + 2.6, tLeave + 3.0)) : 0;
		// the fight: Mum in her coat by the front door; him by his bedroom door; he goes in and slams it
		const bw = walk(t, tSlam - 0.1, tSlam + 0.5, 1240, 1275, FLAT.boyS);
		const bedOpen = s.tag === 'fight' ? ramp(t, tSlam - 0.3, tSlam) * (1 - ramp(t, tSlam + 0.55, tSlam + 0.7)) : 0;
		const boyIn = t < tSlam + 0.55;
		return (
			<g>
				<FridgeNote x={300} y={370} s={day ? 1 : 0.9} />
				<WallClock f={f} h={s.tag === 'night' ? 1 : s.tag === 'fight' ? 8 : 8} m={s.tag === 'night' ? 20 : 50} />
				{(s.tag === 'flat' && !tookCoat) ? <CoatOnHook x={FL.hook[0]} y={FL.hook[1] + 6} s={0.95} frame={f} /> : null}
				<OpenDoor r={FL.front} k={frontOpen} />
				<OpenDoor r={FL.bedroom} k={bedOpen} />
				{s.tag === 'night' ? <Glow cx={880} cy={600} r={140} color="#9fc4ff" k={0.8} /> : null}
				{day && (!mw.moving ? t < tLeave : true) && t < tLeave + 2.2 ? (
					<Person is={tookCoat ? MumCoat : MumHome} name="mum" x={mw.moving ? mw.x : 820} y={FLAT.floor} s={FLAT.mumS} frame={f} {...gait(mw)} arms={mw.moving ? 'relaxed' : 'down'} brows="flat" mouth="faint" turn={mw.moving ? 0.8 : -0.2} />
				) : null}
				{s.tag === 'flat' ? <Person is={Minjun} name="minjun" x={520} y={FLAT.floor + 20} s={FLAT.boyS} frame={f} turn={0.3} look={[0.8, 0]} brows="flat" mouth="flat" arms="down" /> : null}
				{s.tag === 'night' ? <Person is={Minjun} name="minjun" x={880} y={FLAT.floor + 20} s={FLAT.boyS} frame={f} prop="phone" propGlow="#9fc4ff" arms="holdOne" look={[0.3, 0.6]} tilt={8} brows="flat" mouth="flat" /> : null}
				{s.tag === 'fight' ? (
					<g>
						<Person is={MumCoat} name="mum" x={1490} y={FLAT.floor} s={FLAT.mumS} frame={f} turn={-0.35} look={[-0.9, 0]} brows="sad" mouth="flat" arms={t > at('mum_001_sorry') && t < end('mum_001_sorry') ? 'handsForward' : 'down'} talk={md.talk} viseme={md.viseme} tears={t > at('mj_012_last') ? 0.5 : 0} />
						{boyIn ? <Person is={Minjun} name="minjun" overlapOk x={bw.moving ? bw.x : t > tSlam ? 1275 : 1240} y={FLAT.floor + 20} s={FLAT.boyS} frame={f} turn={t > tSlam - 0.2 ? -0.1 : 0.4} back={t > tSlam - 0.15} look={[0.9, 0]} brows={t > at('mj_011_never') ? 'angry' : 'flat'} mouth={bd.talk > 0 ? 'shout' : 'frown'} talk={bd.talk} viseme={bd.viseme} arms={t > at('mj_011_never') && t < end('mj_011_never') ? 'point' : 'down'} /> : null}
					</g>
				) : null}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
