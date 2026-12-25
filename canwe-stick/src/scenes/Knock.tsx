// 3. THE KNOCK - night: slow, careful footsteps upstairs ("old houses settle"); she brings Lily down to the kitchen;
// 11:40; somebody knocks on the back door. Two small shapes behind the frosted glass. "Can we come in? We just need to
// use the phone." She wipes a clear spot on the glass - two children's faces, and their eyes are completely black.
import React from 'react';
import {Sarah} from '../components/characters/Cast';
import {Baby, Dust, KitchenClock, OpenLeaf} from '../stick/canwe';
import {Person} from '../stick/goat';
import {gait, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {BackGlass, CloseGlass, closeHead, KIT, KN} from './common';

export const Knock: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const creaks = [at('sa_008_upstairs') + 1.8, at('sa_008_upstairs') + 4.2, at('sa_009_settle') + 0.4];
	const tIn = at('sa_010_kitchen');
	const tKnock = end('sa_011_knock') - 0.6;
	const tWipe = T('sa_013_wiped', 0.45);
	const shots: Shot[] = [
		shot(0, 'kitchen_night', 1.12, 1.22, [900, 520], [900, 460], {tag: 'counter'}),
		shot(at('sa_009_settle'), 'kitchen_night', 1.9, 1.95, [880, 470], [880, 470], {tag: 'counter'}),
		shot(tIn, 'kitchen_night', 1.0, 1.04, [900, 560], [920, 560], {tag: 'bring'}),
		shot(at('clock'), 'kitchen_night', 3.6, 3.9, KN.clock, KN.clock, {tag: 'clock'}),
		shot(at('sa_011_knock'), 'kitchen_night', 1.05, 1.12, [1150, 560], [1250, 560], {tag: 'turn'}),
		shot(at('shapes'), 'glass_close', 1.0, 1.06, [960, 560], [960, 580], {tag: 'shapes'}),
		shot(at('sa_012_kids'), 'kitchen_night', 1.25, 1.3, [1250, 560], [1260, 560], {tag: 'stare'}),
		shot(at('sa_013_wiped'), 'kitchen_night', 1.6, 1.8, [1480, 520], [1560, 480], {tag: 'wipe'}),
		shot(at('eyes'), 'glass_close', 1.0, 1.22, [960, 560], [960, 600], {tag: 'eyes'}),
	];
	const world = (s: Shot) => {
		const sd = talk('sarah');
		const bt = talk('boy');
		const gt = talk('girl');
		if (s.tag === 'shapes' || s.tag === 'eyes') {
			const wk = s.tag === 'eyes' ? 1 : 0;
			const bh = closeHead('boy');
			return (
				<CloseGlass
					f={f}
					id={`k_${s.tag}`}
					wipe={wk ? {x: 960, y: bh.y + 10, r: 560, k: ramp(t, at('eyes') - 0.1, at('eyes') + 0.3)} : undefined}
					boy={{talk: bt.talk, viseme: bt.viseme, look: [0, 0], mouth: 'flat', brows: 'flat'}}
					girl={{talk: gt.talk, viseme: gt.viseme, look: [0, 0], mouth: 'flat', brows: 'sad'}}
				/>
			);
		}
		const kids = s.tag === 'turn' ? t > tKnock - 0.3 : s.tag === 'stare' || s.tag === 'wipe';
		const glass = <BackGlass f={f} id={`k_${s.tag}`} kids={kids} wipe={s.tag === 'wipe' ? {x: KN.split[0], y: 474, r: 110, k: ramp(t, tWipe, tWipe + 0.8)} : undefined} />;
		const clock = <KitchenClock x={KN.clock[0]} y={KN.clock[1]} r={42} mins={s.tag === 'counter' ? 600 + (t - at('ceiling')) * 2 : s.tag === 'bring' ? 630 : 700} frame={f} />;
		if (s.tag === 'clock') return clock;
		if (s.tag === 'counter') {
			const up = t < end('sa_009_settle');
			return (
				<g>
					{glass}
					{clock}
					{creaks.map((c, i) => (
						<Dust key={i} x={760 + i * 120} t={t} t0={c} />
					))}
					<Person is={Sarah} name="sarah" x={880} y={KIT.y} s={KIT.sarah} frame={f} turn={0.1} look={up ? [0.1, -1] : [0.2, 0]} tilt={up ? -6 : 0} eyes="wide" brows={up ? 'worried' : 'raised'} mouth={s.z0 > 1.5 ? 'faint' : 'flat'} arms="down" talk={0 * sd.talk} />
				</g>
			);
		}
		if (s.tag === 'bring') {
			// she brings Lily in from the dark house and shuts the door behind her
			const w = walk(t, tIn + 0.6, tIn + 3.0, 230, 880, KIT.sarah);
			const doorK = ramp(t, tIn, tIn + 0.4) * (1 - ramp(t, tIn + 3.4, tIn + 3.9));
			const x = w.moving ? w.x : t < tIn + 0.6 ? 230 : 880;
			return (
				<g>
					{glass}
					{clock}
					<OpenLeaf r={[KN.door[0] + 14, KN.door[1] + 14, KN.door[2] - 14, KN.door[3]]} k={doorK} />
					{t > tIn + 0.25 ? (
						<g>
							<Person is={Sarah} name="sarah" x={x} y={KIT.y} s={KIT.sarah} frame={f} {...gait(w)} turn={w.moving ? 0.8 : 0.2} look={[0.3, 0]} brows="flat" mouth="flat" arms="hug" />
							<Baby x={x + 18} y={KIT.y - 175 * KIT.sarah} s={1.05} frame={f} />
						</g>
					) : null}
				</g>
			);
		}
		// Sarah turns to the door, stares, then goes to it and wipes the glass
		const ww = walk(t, at('sa_013_wiped') - 0.1, T('sa_013_wiped', 0.45), 980, 1390, KIT.sarah);
		const sx = s.tag === 'wipe' ? (ww.moving ? ww.x : t < at('sa_013_wiped') ? 980 : 1390) : 980;
		const turned = s.tag !== 'turn' || t > tKnock;
		return (
			<g>
				{glass}
				{clock}
				<Person is={Sarah} name="sarah" x={sx} y={KIT.y} s={KIT.sarah} frame={f} {...gait(ww)} turn={turned ? 0.55 : 0.1} look={turned ? [1, -0.2] : [0, 0]} eyes={turned ? 'wide' : 'dot'} brows={turned ? 'worried' : 'flat'} mouth="flat" arms={s.tag === 'wipe' && t > tWipe - 0.3 ? 'point' : 'hug'} />
				{!(s.tag === 'wipe' && t > tWipe - 0.3) ? <Baby x={sx + 20} y={KIT.y - 175 * KIT.sarah} s={1.05} frame={f} /> : <Baby x={sx - 8} y={KIT.y - 160 * KIT.sarah} s={1.05} frame={f} />}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
