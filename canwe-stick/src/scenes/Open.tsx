// 1. THE QUESTION - a frosted glass door, warm light this side, two small shapes behind it; knock, knock, knock. "Can we
// come in?" Twenty years ago Sarah said no, all night. She used to call it the bravest thing she ever did.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Sarah, SarahNow} from '../components/characters/Cast';
import {Baby, TitleCard} from '../stick/canwe';
import {Person} from '../stick/goat';
import {ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {BackGlass, CloseGlass, KIT, NOW} from './common';

export const Open: React.FC = () => {
	const {f, t, at, talk} = useStick();
	const knock = at('open_black') + 0.5;
	const shots: Shot[] = [
		shot(0, 'glass_close', 1.0, 1.1, [960, 520], [960, 560], {tag: 'glass'}),
		shot(at('sa_001_twenty'), 'kitchen_night', 1.05, 1.12, [1180, 560], [1230, 560], {tag: 'kitchen'}),
		shot(at('sa_002_bravest'), 'kitchen_now', 1.0, 1.12, [1080, 600], [1120, 600], {tag: 'now'}),
		ui(at('title'), (fl, d) => <TitleCard f={fl} d={d} frame={f} />),
	];
	const world = (s: Shot) => {
		if (s.tag === 'glass') {
			// the door shivers a little on each knock
			const k = [0, 0.32, 0.62].reduce((a, o) => a + Math.max(0, 1 - Math.abs(t - knock - o) * 12), 0);
			return (
				<g transform={`translate(${k * 3} 0)`}>
					<CloseGlass f={f} id="o_glass" boy={{look: [0, 0.2]}} girl={{look: [-0.2, 0.2]}} />
				</g>
			);
		}
		if (s.tag === 'kitchen') {
			const sd = talk('sarah');
			return (
				<g>
					<BackGlass f={f} id="o_back" />
					<Person is={Sarah} name="sarah" x={1150} y={KIT.y} s={KIT.sarah} frame={f} turn={0.45} look={[1, -0.1]} eyes="wide" brows="worried" mouth="flat" arms="hug" talk={0 * sd.talk} />
					<Baby x={1168} y={KIT.y - 175 * KIT.sarah} s={1.05} frame={f} />
				</g>
			);
		}
		// Sarah today, at her own kitchen table
		const sd = talk('sarah');
		return <Person is={SarahNow} name="sarah" x={NOW.x} y={NOW.y} s={NOW.s} seatH={NOW.seatH} pose="sit" turn={-0.7} frame={f} look={[-0.4, 0.1]} brows="sad" mouth="flat" arms="lap" talk={sd.talk} viseme={sd.viseme} />;
	};
	const fadeIn = 1 - ramp(t, 0.1, 1.3);
	return (
		<>
			<Shots shots={shots} world={(s) => world(s)} />
			{fadeIn > 0 ? <AbsoluteFill style={{background: '#000', opacity: fadeIn}} /> : null}
		</>
	);
};
