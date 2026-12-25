// 9. STILL ON THE LINE - his apartment, empty; the old phone on its charger. Somewhere a nineteen-year-old boy is still
// reading her messages. If you're him: don't make lists, don't buy the car, stop riding the train. Let someone else be
// the kind man. The old phone buzzes: a new message. I'm sorry, Haruka. I'm still trying to get you home.
import React from 'react';
import {PhoneUI, TitleCard} from '../stick/kisaragi';
import {shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {LAST, OldPhone} from './Open';

export const Still: React.FC = () => {
	const {f, at} = useStick();
	const shots: Shot[] = [
		shot(0, 'apt_night', 1.0, 1.06, [1100, 540], [1120, 540], {tag: 'apt', light: 'dim'}),
		shot(at('dk_037_somewhere'), 'apt_night', 1.7, 1.8, [1240, 640], [1240, 650], {tag: 'apt', light: 'dim'}),
		shot(at('dk_038_listen'), 'apt_night', 1.05, 1.1, [1200, 560], [1240, 560], {tag: 'apt', light: 'dim'}),
		shot(at('dk_039_someone'), 'apt_night', 2.8, 3.0, [1230, 690], [1230, 700], {tag: 'apt', light: 'dim'}),
		ui(at('buzz'), (fl, d) => <PhoneUI f={fl} d={d} frame={f} hand="none" msgs={[{from: 'her', text: LAST}]} time="23:40" battery={4} />),
		shot(at('dk_040_sorry'), 'apt_night', 1.0, 1.04, [1100, 540], [1100, 540], {tag: 'apt', light: 'dim'}),
		ui(at('last'), (fl, d) => <TitleCard f={fl} d={d} frame={f} />),
	];
	return <Shots shots={shots} world={() => <OldPhone frame={f} glow={0.7} />} />;
};
