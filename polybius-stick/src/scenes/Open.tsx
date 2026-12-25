// 1. GAME OVER - a dark arcade; one black cabinet glowing in the corner; on its screen, white shapes spinning; one word
// down the side: POLYBIUS. A game nobody made. "I was the best player it ever had. And I'm the only one still alive."
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ScreenUI, TitleCard} from '../stick/polybius';
import {ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {Cabinet} from './common';

export const Open: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(0, 'arcade_night', 2.0, 1.6, [1735, 500], [1600, 520], {tag: 'cab'}),
		shot(T('dn_002_word', 0.5), 'arcade_night', 3.4, 3.6, [1690, 470], [1690, 470], {tag: 'cab'}),
		ui(at('dn_003_myth'), (fl, d) => <ScreenUI f={fl} d={d} t={t} />),
		shot(at('dn_004_best'), 'arcade_night', 1.0, 1.12, [1100, 540], [1300, 540], {tag: 'cab'}),
		ui(at('title'), (fl, d) => <TitleCard f={fl} d={d} frame={f} />),
	];
	const fadeIn = 1 - ramp(t, 0.1, 1.4);
	return (
		<>
			<Shots shots={shots} world={() => <Cabinet t={t} frame={f} />} />
			{fadeIn > 0 ? <AbsoluteFill style={{background: '#000', opacity: fadeIn}} /> : null}
		</>
	);
};
