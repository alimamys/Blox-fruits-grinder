// 3. THE GAME - black-and-white shapes spinning in a tunnel that pulls you in; the most beautiful thing. Every few
// seconds a flash, a picture in between the pictures. Kev can't see it; Marcy gets a headache; Danny can read it:
// KEEP PLAYING. "So I did." (Flashes: one every 2.4 s at most, each a soft dip to black with two words.)
import React from 'react';
import {DannyKid, Kev, Marcy} from '../components/characters/Cast';
import {everyFlash, flashK, ScreenUI} from '../stick/polybius';
import {Person} from '../stick/goat';
import {shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {Cabinet, FEET, KID} from './common';
import {PikeAtCounter} from './Arcade';

/** the kids at the black cabinet: Danny playing (side-on, facing it), Kev and Marcy watching behind him */
export const AtCabinet: React.FC<{f: number; t: number; kt?: any; mt?: any; marcyHurts?: boolean; alone?: boolean; flash?: number}> = ({f, t, kt, mt, marcyHurts, alone, flash = 0}) => (
	<g>
		<Cabinet t={t} frame={f} flash={flash} />
		<PikeAtCounter f={f} look={[1, -0.1]} />
		{alone ? null : (
			<>
				<Person is={Marcy} name="marcy" x={1250} y={FEET + 4} s={KID} frame={f} turn={0.5} look={mt?.talk ? [-0.4, 0] : [1, -0.3]} eyes={marcyHurts ? 'squint' : 'dot'} brows={marcyHurts ? 'worried' : 'flat'} mouth={mt?.talk ? 'open' : marcyHurts ? 'frown' : 'faint'} arms={marcyHurts ? 'coverEars' : 'down'} talk={mt?.talk} viseme={mt?.viseme} noqa />
				<Person is={Kev} name="kev" x={1390} y={FEET + 10} s={KID} frame={f} turn={0.5} look={kt?.talk ? [-0.6, 0] : [1, -0.3]} eyes="dot" brows={kt?.talk ? 'raised' : 'flat'} mouth={kt?.talk ? 'open' : 'faint'} arms={kt?.talk ? 'shrug' : 'down'} talk={kt?.talk} viseme={kt?.viseme} noqa />
			</>
		)}
		<Person is={DannyKid} name="danny" x={1560} y={FEET + 14} s={KID} frame={f} turn={0.85} look={[1, -0.35]} eyes="wide" brows="flat" mouth="faint" arms="hold" noqa />
	</g>
);

export const GameScene: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const fl1 = at('flash1') + 0.3;
	const shots: Shot[] = [
		ui(at('screen'), (fl, d) => <ScreenUI f={fl} d={d} t={t} zoom={0.9 + 0.15 * (fl / Math.max(1, d))} />),
		shot(at('dn_011_beautiful'), 'arcade_day', 3.0, 3.3, [1560, 520], [1600, 510], {tag: 'face'}),
		ui(at('dn_012_flash'), (fl, d) => <ScreenUI f={fl} d={d} t={t} flash={everyFlash(t, at('dn_012_flash') + 1.6, 2.4, 0.15)} msg="KEEP PLAYING" />),
		shot(at('kv_002_what'), 'arcade_day', 1.9, 1.95, [1430, 520], [1440, 520], {tag: 'kids'}),
		shot(T('dn_013_read', 0.45), 'arcade_day', 3.2, 3.5, [1580, 510], [1600, 500], {tag: 'face'}),
		ui(at('flash1'), (fl, d) => <ScreenUI f={fl} d={d} t={t} flash={flashK(t, [fl1], 0.55)} msg="KEEP PLAYING" />),
		ui(at('dn_014_words'), (fl, d) => <ScreenUI f={fl} d={d} t={t} zoom={1.1} flash={flashK(t, [at('dn_014_words') + 2.4], 0.5)} msg="KEEP PLAYING" />),
		shot(at('dn_015_did'), 'arcade_day', 1.5, 1.6, [1500, 520], [1560, 520], {tag: 'kids'}),
	];
	const kt = talk('kev');
	const mt = talk('marcy');
	return <Shots shots={shots} world={() => <AtCabinet f={f} t={t} kt={kt} mt={mt} marcyHurts={t > at('mc_002_headache') - 0.3} />} />;
};
