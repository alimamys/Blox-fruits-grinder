// 9. ONE A.M. - the real lobby; Mr Park at his desk, the lift camera on his monitor: "There she goes again. The lift
// lady." On the camera an old woman in a grey coat, alone, pressing: 4. 2. 6. 2. 10. 5. Ding. She closes her eyes.
// "Rice in the cooker, Min-jun. I'm home." - "I'm sorry, Mum. I can't say it. Not out loud. Not yet."
import React from 'react';
import {lerp, pulse, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {CctvUI, TitleCard} from '../stick/lift';
import {Dark, Glow} from '../stick/props';
import {AtDesk, InLift} from './common';

export const Onea: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tCctv = at('cctv');
	const tDing = at('ding5');
	const tLast = at('last');
	const presses = [0.4, 0.9, 1.4, 1.9, 2.4];
	const pressK = (tt: number) => presses.reduce((m, p) => Math.max(m, pulse(tt, tCctv + p - 0.12, tCctv + p + 0.1, 0.1, 0.15)), 0);
	const shots: Shot[] = [
		shot(0, 'lobby', 1.0, 1.08, [700, 560], [600, 560], {light: 'dim', tag: 'desk'}),
		shot(at('park_001_again'), 'lobby', 2.1, 2.2, [400, 520], [400, 515], {light: 'dim', tag: 'desk'}),
		ui(tCctv, (fl, d) => <CctvUI f={fl} d={d} t0Clock={3} floor={[4, 2, 6, 2, 10][Math.min(4, Math.floor(fl / 12))]} press={pressK(tCctv + fl / 24)} />),
		shot(T('mj_045_neighbours', 0.35), 'lobby', 2.1, 2.2, [400, 520], [410, 520], {light: 'dim', tag: 'desk'}),
		ui(at('mj_046_knows'), (fl, d) => <CctvUI f={fl} d={d} t0Clock={30} floor={10} />),
		ui(tDing, (fl, d) => <CctvUI f={fl} d={d} t0Clock={41} floor={5} eyes={fl > 14 ? 'closed' : 'dot'} lips={fl > 20 ? Math.max(0, Math.sin(fl * 0.4) * 0.5) : 0} tilt={-6} />),
		shot(at('mum_002_home'), 'lift_inside', 2.0, 2.15, [1030, 500], [1040, 495], {light: 'lift', tag: 'in'}),
		shot(at('mj_047_sorry'), 'lift_inside', 2.5, 2.8, [870, 500], [870, 495], {light: 'lift', tag: 'in'}),
		shot(tLast, 'lift_inside', 1.4, 1.0, [970, 540], [960, 560], {light: 'lift', tag: 'last'}),
		ui(tLast + 2.4, (fl, d) => <TitleCard f={fl} d={d} />),
	];
	const world = (s: Shot) => {
		const gd = talk('guard');
		const md = talk('mum');
		if (s.tag === 'desk') {
			return (
				<g>
					<rect x={190} y={500} width={176} height={90} fill="#c9d2d8" opacity={0.55} />
					<Glow cx={280} cy={545} r={160} color="#cfe0ff" k={0.6} />
					<AtDesk f={f} light="dim" p={{talk: gd.talk, viseme: gd.viseme, mouth: 'faint', brows: 'sad'}} />
				</g>
			);
		}
		return (
			<g>
				<InLift f={f} t={t} floor={5} her="clear" herP={{eyes: 'closed', tears: 0.8, talk: md.talk, viseme: md.viseme, prop: 'card', arms: 'holdOne', tilt: -8}} boy={{eyes: t > at('mj_047_sorry') ? 'closed' : 'wide', brows: 'sad', tears: t > at('mum_002_home') + 1 ? 0.9 : 0}} />
				{s.tag === 'last' ? <Dark k={ramp(t, tLast + 1.5, tLast + 2.4)} /> : null}
				{void lerp}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
