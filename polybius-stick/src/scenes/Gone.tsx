// 6. GONE - next morning the cabinet is gone: no van, a clean square on the carpet. "What cabinet? There's always been
// ten." Kev's nightmares stop; Marcy never gets her memory back; by September it's a rumour. Then a grey car outside.
import React from 'react';
import {DannyKid, Kev, Marcy, Suit} from '../components/characters/Cast';
import {GreyCar} from '../stick/polybius';
import {Person} from '../stick/goat';
import {shot, Shots, useStick, type Shot} from '../stick/kit';
import {CleanSquare, FEET, KID} from './common';
import {PikeAtCounter} from './Arcade';

export const GoneScene: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(at('empty'), 'arcade_day', 2.0, 2.2, [1720, 560], [1720, 580], {tag: 'empty'}),
		shot(T('dn_028_gone', 0.5), 'arcade_day', 1.4, 1.5, [1450, 540], [1450, 540], {tag: 'danny'}),
		shot(at('pk_002_ten'), 'arcade_day', 1.9, 2.0, [330, 480], [330, 480], {tag: 'pike'}),
		shot(at('dn_029_rumour'), 'arcade_day', 1.0, 1.05, [960, 540], [1000, 540], {tag: 'later'}),
		shot(at('greycar'), 'house_day', 1.0, 1.15, [960, 540], [900, 620], {tag: 'car'}),
		shot(T('dn_030_car', 0.5), 'house_day', 1.9, 2.1, [1080, 880], [1080, 880], {tag: 'car'}),
	];
	const pt = talk('pike');
	const world = (s: Shot) => {
		if (s.tag === 'car') {
			const s2 = 0.55;
			return (
				<g>
					<GreyCar x={1100} y={1042} s={0.82} frame={f} />
					<Person is={Suit} name="suit" x={1430} y={1036} s={s2 * 1.1} frame={f} turn={-0.4} look={[-1, -0.3]} eyes="dot" brows="flat" mouth="flat" arms="folded" noqa small />
				</g>
			);
		}
		const kids = s.tag === 'later';
		return (
			<g>
				<CleanSquare />
				<PikeAtCounter f={f} talk={pt} look={pt.talk ? [1, 0] : [0.5, 0]} arms={pt.talk ? 'shrug' : 'folded'} />
				{kids ? (
					<>
						<Person is={Kev} name="kev" x={760} y={FEET} s={KID} frame={f} back turn={0} look={[0, -0.2]} eyes="dot" mouth="faint" arms="hold" noqa />
						<Person is={Marcy} name="marcy" x={1010} y={FEET} s={KID} frame={f} back turn={0} look={[0, -0.2]} eyes="dot" mouth="flat" arms="hold" noqa />
					</>
				) : null}
				{s.tag === 'empty' ? null : <Person is={DannyKid} name="danny" x={s.tag === 'pike' ? 560 : kids ? 1450 : 1380} y={FEET + 10} s={KID} frame={f} turn={s.tag === 'pike' ? -0.6 : 0.5} look={s.tag === 'pike' ? [-1, -0.2] : [1, 0.3]} eyes="wide" brows="worried" mouth="faint" arms="down" noqa />}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
