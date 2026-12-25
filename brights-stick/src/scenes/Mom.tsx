// 7. MOM - straight to the house; Mom at the sink, Dad asleep in his chair. The photo of the window. She didn't cry. "I
// saw it the first winter. I'd already married him, Amy. He always knew where I worked, where I lived. Your father is a
// very patient man." Thirty Thanksgivings, smiling, because he's always been sitting right there. "Go home, honey.
// Don't stop for anybody." In the next room, Dad's eyes are open.
import React from 'react';
import {WindowPhotoUI} from '../stick/brights';
import {shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {Kitchen} from './Open';

export const MomScene: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(0, 'kitchen_today', 1.0, 1.05, [960, 540], [940, 540], {tag: 'k'}),
		ui(T('am_034_cry', 0.3), (fl, d) => <WindowPhotoUI f={fl} d={d} frame={f} />),
		shot(at('ca_004_first'), 'kitchen_today', 2.4, 2.5, [430, 400], [430, 400], {tag: 'k'}),
		shot(at('am_035_mom'), 'kitchen_today', 2.4, 2.5, [1195, 400], [1195, 400], {tag: 'k'}),
		shot(at('ca_005_married'), 'kitchen_today', 2.4, 2.5, [430, 400], [430, 400], {tag: 'k'}),
		shot(at('am_036_thirty'), 'kitchen_today', 1.2, 1.5, [900, 520], [1300, 540], {tag: 'k'}),
		shot(at('ca_007_home'), 'kitchen_today', 2.4, 2.5, [430, 400], [430, 400], {tag: 'k'}),
		shot(at('eyes'), 'kitchen_today', 3.0, 3.4, [1440, 500], [1440, 490], {tag: 'eyes'}),
	];
	const world = (s: Shot) => {
		const ct = talk('carol');
		const at2 = talk('amy');
		const facing = t > at('am_034_cry');
		const glance = t > T('ca_006_patient', 0.3) && t < end('ca_006_patient') + 0.6;
		return (
			<Kitchen
				f={f}
				carolTurn={facing ? 0.5 : -0.7}
				carolLook={glance ? [1, 0] : facing ? [1, 0] : [-0.6, 0.3]}
				carolBrows={glance ? 'flat' : facing ? 'sad' : 'flat'}
				carolTalk={ct}
				amyTalk={at2}
				amyPhone={t > at('am_034_cry') - 0.5 && t < at('ca_004_first')}
				rayEyes={s.tag === 'eyes' ? 'wide' : 'closed'}
				rayLook={s.tag === 'eyes' ? [0, 0] : [-0.6, 0.2]}
			/>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
