// 1. LAST MESSAGE - night; a small apartment; a man of forty by a low table, an old flip phone on its charger. "A kind man
// is giving me a lift. He says he knows you." Twenty years; no signal since 2011; he charges it every night anyway.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Daichi} from '../components/characters/Cast';
import {FlipPhone, PhoneUI, TitleCard} from '../stick/kisaragi';
import {Person} from '../stick/goat';
import {ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {APT, HOME} from './common';

export const LAST = "It's okay. A kind man is giving me a lift. He says he knows you.";
/** the old phone on the low table, on its charger */
export const OldPhone: React.FC<{frame: number; glow?: number}> = ({frame, glow = 0.6}) => <FlipPhone x={1210} y={APT.table[1] + 2} s={0.62} glow={glow} cable frame={frame} />;

export const Open: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(0, 'apt_night', 2.3, 2.45, [1330, 640], [1330, 650], {tag: 'table'}),
		ui(T('dk_001_last', 0.45), (fl, d) => <PhoneUI f={fl} d={d} frame={f} msgs={[{from: 'her', text: LAST}]} time="23:52" battery={1} hand="old" />),
		shot(at('dk_002_charge'), 'apt_night', 1.05, 1.12, [1150, 560], [1200, 560], {tag: 'room'}),
		shot(at('dk_003_tonight'), 'apt_night', 2.2, 2.4, [1480, 600], [1490, 590], {tag: 'face'}),
		ui(at('title'), (fl, d) => <TitleCard f={fl} d={d} frame={f} />),
	];
	const world = (s: Shot) => (
		<g>
			<OldPhone frame={f} glow={s.tag === 'table' ? 0.9 : 0.6} />
			<Person is={Daichi} name="daichi" x={HOME.x} y={HOME.y} s={HOME.s} pose="floor" frame={f} turn={-0.5} look={s.tag === 'face' ? [-0.3, 0] : [-1, 0.5]} eyes={s.tag === 'face' ? 'wide' : 'dot'} brows={s.tag === 'face' ? 'flat' : 'sad'} mouth="flat" arms="lap" />
		</g>
	);
	const fadeIn = 1 - ramp(t, 0.1, 1.3);
	return (
		<>
			<Shots shots={shots} world={(s) => world(s)} />
			{fadeIn > 0 ? <AbsoluteFill style={{background: '#000', opacity: fadeIn}} /> : null}
		</>
	);
};
