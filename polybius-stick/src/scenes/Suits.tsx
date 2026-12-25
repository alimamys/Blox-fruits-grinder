// 5. THE MEN IN SUITS - every night at closing, two men in grey suits empty it; never coins, paper. Danny hides behind
// the pinball machine and watches them read it: a list, nearly every line crossed out. One circled: D.R. Me. "Him."
import React from 'react';
import {DannyKid, Suit, Suit2} from '../components/characters/Cast';
import {PrintoutUI} from '../stick/polybius';
import {Person} from '../stick/goat';
import {ramp, shot, Shots, ui, useStick, walk, gait, type Shot} from '../stick/kit';
import {ADULT, Cabinet, FEET, KID, Pinball} from './common';
import {PikeAtCounter} from './Arcade';

export const SuitsScene: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(at('closing'), 'arcade_night', 1.0, 1.05, [960, 540], [1000, 540], {tag: 'wide'}),
		shot(T('dn_022_closing', 0.5), 'arcade_night', 1.6, 1.7, [1450, 520], [1480, 520], {tag: 'wide'}),
		shot(at('dn_023_company'), 'arcade_night', 2.4, 2.5, [250, 440], [250, 440], {tag: 'wide'}),
		shot(at('dn_024_paper'), 'arcade_night', 2.0, 2.2, [1600, 560], [1640, 580], {tag: 'wide'}),
		shot(at('dn_025_hid'), 'arcade_night', 1.3, 1.4, [900, 640], [800, 680], {tag: 'hid'}),
		ui(at('printout'), (fl, d) => <PrintoutUI f={fl} d={d} frame={f} />),
		ui(at('circled'), (fl, d) => <PrintoutUI f={fl + 30} d={d + 30} frame={f} circle={ramp(t, at('circled') + 0.2, at('circled') + 1.4)} zoom={1.25} />),
		shot(at('su_001_him'), 'arcade_night', 2.6, 2.7, [1540, 450], [1540, 440], {tag: 'wide'}),
		shot(at('su_002_car'), 'arcade_night', 2.6, 2.7, [1380, 450], [1380, 440], {tag: 'wide'}),
	];
	const s1 = talk('suit');
	// the men walk in from the left at closing, stop at the black cabinet, open the panel and take out the paper
	const w1 = walk(t, at('closing') + 0.2, at('closing') + 4.5, -150, 1440);
	const w2 = walk(t, at('closing') + 0.6, at('closing') + 5.0, -300, 1290);
	const open = ramp(t, at('dn_024_paper') + 1.5, at('dn_024_paper') + 2.4);
	const paper = ramp(t, at('dn_024_paper') + 2.4, at('dn_024_paper') + 5.0);
	const reading = t > at('dn_025_hid');
	const world = (s: Shot) => (
		<g>
			<Cabinet t={t} frame={f} open={reading ? 0 : open} paper={reading ? 0 : paper} />
			<PikeAtCounter f={f} plate="arcade_night" look={[-0.6, 0.4]} brows="worried" />
			<Person is={Suit2} name="suit2" x={w2.x} y={FEET + 8} s={ADULT} frame={f} {...gait(w2)} turn={w2.moving ? 0.8 : 0.4} look={reading ? [0.5, 0.5] : [1, 0]} eyes="dot" brows="flat" mouth="flat" arms={reading ? 'hold' : 'down'} prop={reading ? 'notebook' : 'none'} noqa />
			<Person is={Suit} name="suit" x={w1.x} y={FEET} s={ADULT} frame={f} {...gait(w1)} turn={w1.moving ? 0.8 : s1.talk ? -0.4 : 0.5} look={s1.talk ? [-1, 0] : reading ? [0, 0.6] : [1, 0]} eyes="dot" brows="flat" mouth="flat" arms={reading ? 'hold' : 'down'} talk={s1.talk} viseme={s1.viseme} noqa />
			{s.tag === 'hid' || reading ? (
				<g>
					<Person is={DannyKid} name="danny" x={700} y={1060} s={KID} frame={f} turn={0.4} look={[1, -0.3]} eyes="wide" brows="raised" mouth="o" arms="down" noqa edge />
					<Pinball />
				</g>
			) : null}
		</g>
	);
	return <Shots shots={shots} world={(s) => world(s)} />;
};
