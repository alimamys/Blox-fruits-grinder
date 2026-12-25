// 7. THE HARLANS - Mrs Dale, white-faced: the realtor told them; the Harlans had two kids, a boy and a girl, who went
// into the old part of the house to play twenty years ago and were never found; their mother searched for a year, then
// stopped looking; the girl sang to make herself brave. Black eyes - in the dark so long. They weren't asking to come
// into the house. They were already in it. They were asking to come into the light. And she kept them out. All night.
import React from 'react';
import {DaleMorning, Sarah} from '../components/characters/Cast';
import {Baby} from '../stick/canwe';
import {Person} from '../stick/goat';
import {ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {BackGlass, CloseGlass, closeHead, KD, KIT, Kids} from './common';

export const Harlans: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const shots: Shot[] = [
		shot(0, 'kitchen_day', 1.1, 1.15, [860, 560], [860, 560], {tag: 'table'}),
		shot(at('dale_005_mother'), 'kitchen_day', 1.9, 2.0, [600, 520], [600, 515], {tag: 'dale'}),
		shot(at('sa_032_eyes'), 'glass_close', 1.15, 1.3, [960, 600], [960, 620], {tag: 'eyes', light: 'memory'}),
		shot(at('sa_033_already'), 'hallway_dark', 1.0, 1.1, [960, 560], [960, 600], {tag: 'hall'}),
		shot(at('sa_034_whatever'), 'hallway_dark', 1.25, 1.9, [980, 520], [980, 420], {tag: 'stairs'}),
		shot(at('sa_035_kept'), 'kitchen_day', 1.7, 1.8, [1080, 520], [1100, 515], {tag: 'kept'}),
	];
	const world = (s: Shot) => {
		const dd = talk('dale');
		if (s.tag === 'eyes') {
			const bh = closeHead('boy');
			return <CloseGlass f={f} id="h_eyes" wipe={{x: 960, y: bh.y + 10, r: 560, k: 1}} boy={{look: [0, 0]}} girl={{look: [0, 0]}} />;
		}
		if (s.tag === 'hall') {
			// the two of them standing in the dark hallway, facing the light from the kitchen door
			return (
				<g transform="translate(0 0)">
					<g opacity={ramp(t, at('sa_033_already') + 0.3, at('sa_033_already') + 1.4)}>
						<Kids f={f} mode="wide" g={{...KD, split: [980, 0] as unknown as typeof KD.split, floor: 840}} boy={{s: 1.25, look: [0, 0]}} girl={{s: 1.25, look: [0, 0]}} />
					</g>
				</g>
			);
		}
		if (s.tag === 'stairs') return null;
		const kept = s.tag === 'kept';
		const daleClose = s.tag === 'dale';
		return (
			<g>
				<BackGlass f={f} g={KD} id={`h_${s.tag}`} kids={false} />
				{!kept ? <Person is={DaleMorning} name="dale" x={600} y={KIT.y} s={KIT.dale} frame={f} turn={0.25} look={t > at('dale_005_mother') ? [0.2, 0.6] : [0.8, 0]} brows="sad" mouth="flat" arms="folded" talk={dd.talk} viseme={dd.viseme} tears={t > at('dale_006_sing') ? 0.4 : 0} /> : null}
				{daleClose ? null : <Person is={Sarah} name="sarah" x={kept ? 1080 : 1150} y={KIT.y} s={KIT.sarah} frame={f} turn={kept ? 0.45 : -0.3} look={kept ? [1, 0] : [-0.8, 0]} eyes={kept ? 'dot' : 'wide'} brows="sad" mouth={kept ? 'wobbly' : 'flat'} tears={kept ? ramp(t, at('sa_035_kept'), end('sa_035_kept')) : 0} arms="hug" />}
				{daleClose ? null : <Baby x={(kept ? 1080 : 1150) + (kept ? 18 : -18)} y={KIT.y - 175 * KIT.sarah} s={1.05} frame={f} flip={!kept} />}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
