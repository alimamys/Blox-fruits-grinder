// 4. NO - she doesn't scream; she says no. "It'll only take a minute." "Please. It's so dark out here." How long have you
// been out there? "...I don't remember." Every story says the same: don't let them in. She locks the other door too -
// every door locked - and picks up the phone. The line is dead. She thinks about running out to her car. Past them.
import React from 'react';
import {Sarah} from '../components/characters/Cast';
import {Bouncer, KitchenClock} from '../stick/canwe';
import {Person} from '../stick/goat';
import {gait, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {BackGlass, CloseGlass, closeHead, KIT, KN} from './common';

/** Lily's bouncer on the kitchen floor (from here until Sarah picks her up again) */
export const BOUNCE = {x: 700, y: 955};

export const No: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tLock = at('sa_017_locked') + 2.6;
	const shots: Shot[] = [
		shot(0, 'kitchen_night', 2.2, 2.3, [1330, 560], [1330, 555], {tag: 'face'}),
		shot(at('boy_003_minute'), 'glass_close', 1.15, 1.2, [880, 560], [880, 560], {tag: 'glass'}),
		shot(at('girl_002_dark'), 'glass_close', 1.15, 1.2, [1060, 560], [1080, 560], {tag: 'glass'}),
		shot(at('sa_015_howlong'), 'kitchen_night', 2.3, 2.4, [1330, 560], [1330, 555], {tag: 'face'}),
		shot(at('girl_003_remember'), 'glass_close', 1.5, 1.62, [1250, 600], [1260, 610], {tag: 'glass'}),
		shot(at('sa_016_stories'), 'kitchen_night', 1.0, 1.05, [1000, 560], [960, 560], {tag: 'back'}),
		shot(at('sa_017_locked'), 'kitchen_night', 1.2, 1.3, [560, 560], [480, 560], {tag: 'lock'}),
		shot(at('sa_018_phone'), 'kitchen_night', 1.9, 2.0, [560, 470], [560, 470], {tag: 'phone'}),
		shot(at('sa_019_running'), 'kitchen_night', 1.35, 1.4, [960, 460], [1000, 470], {tag: 'window'}),
	];
	const world = (s: Shot) => {
		const sd = talk('sarah');
		const bt = talk('boy');
		const gt = talk('girl');
		const bh = closeHead('boy');
		if (s.tag === 'glass') {
			const away = t > at('girl_003_remember') - 0.5;
			return (
				<CloseGlass
					f={f}
					id="n_glass"
					wipe={{x: 960, y: bh.y + 10, r: 560, k: 1}}
					boy={{talk: bt.talk, viseme: bt.viseme, look: [0, 0], brows: 'flat'}}
					girl={{talk: gt.talk, viseme: gt.viseme, look: away ? [-0.3, 0.6] : [0, 0], tilt: away ? 6 : 0, brows: 'sad', mouth: away ? 'wobbly' : 'flat'}}
				/>
			);
		}
		const clock = <KitchenClock x={KN.clock[0]} y={KN.clock[1]} r={42} mins={702 + (t - at('sa_014_no')) / 20} frame={f} />;
		const glass = <BackGlass f={f} id={`n_${s.tag}`} wipe={{x: KN.split[0], y: 474, r: 110, k: 1}} />;
		const bouncer = <Bouncer x={BOUNCE.x} y={BOUNCE.y} s={1.05} frame={f} />;
		if (s.tag === 'face') {
			return (
				<g>
					{glass}
					<Person is={Sarah} name="sarah" x={1390} y={KIT.y} s={KIT.sarah} frame={f} turn={0.45} look={[1, -0.1]} eyes="wide" brows="worried" mouth="flat" arms="down" talk={t > T('sa_014_no', 0.55) && t < end('sa_014_no') ? sd.talk : t > at('sa_015_howlong') ? sd.talk : 0} viseme={sd.viseme} />
				</g>
			);
		}
		// she backs away from the glass, crosses to the plain door and locks it, then the phone
		const wb = walk(t, at('sa_016_stories'), T('sa_016_stories', 0.5), 1390, 1000, KIT.sarah);
		const wl = walk(t, at('sa_017_locked'), at('sa_017_locked') + 2.2, 1000, 450, KIT.sarah);
		const wp = walk(t, at('sa_018_phone') - 0.6, at('sa_018_phone') + 0.3, 450, 600, KIT.sarah);
		const x = s.tag === 'back' ? (wb.moving ? wb.x : t < at('sa_016_stories') ? 1390 : 1000) : s.tag === 'lock' ? (wl.moving ? wl.x : t < at('sa_017_locked') ? 1000 : 450) : s.tag === 'phone' ? 600 : 860;
		const w = s.tag === 'back' ? wb : s.tag === 'lock' ? wl : wp;
		const locking = s.tag === 'lock' && t > tLock - 0.5 && t < tLock + 0.6;
		const onPhone = s.tag === 'phone';
		return (
			<g>
				{glass}
				{clock}
				{bouncer}
				<Person
					is={Sarah}
					name="sarah"
					x={x}
					y={KIT.y}
					s={KIT.sarah}
					frame={f}
					{...gait(w)}
					// backing away she keeps facing the glass
					turn={s.tag === 'back' ? 0.5 : s.tag === 'lock' ? (w.moving ? -0.8 : -0.5) : s.tag === 'phone' ? -0.3 : 0.2}
					look={s.tag === 'back' ? [1, 0] : s.tag === 'window' ? [0.4, -0.7] : s.tag === 'lock' ? [-1, 0] : [0.6, 0]}
					eyes="wide"
					brows="worried"
					mouth={onPhone && t > T('sa_018_phone', 0.6) ? 'o' : 'flat'}
					arms={locking ? 'pointLeft' : onPhone ? 'phoneEar' : 'down'}
					prop={onPhone ? 'receiver' : 'none'}
				/>
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
