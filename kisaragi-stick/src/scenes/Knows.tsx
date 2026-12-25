// 7. HE SAYS HE KNOWS YOU - "Haruka. It's me. It's Daichi." "I don't know you." She backs towards the edge; the drums come
// closer. So he says the only thing he can think of: "I'll drive you to a station that's on the map. I know your friend
// Daichi." "...You know Daichi?" She types. It's okay. A kind man is giving me a lift. He says he knows you. He was the
// kind man. He always had been. The keys are in his hand.
import React from 'react';
import {Daichi, Haruka} from '../components/characters/Cast';
import {KeysUI, PhoneUI} from '../stick/kisaragi';
import {Person} from '../stick/goat';
import {clamp01, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {PL, PLAT_S, Station} from './common';
import {LAST} from './Open';

const HXK = 600;
const DXK = 1000;

export const Knows: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(0, 'platform_night', 1.6, 1.65, [800, 580], [800, 580], {tag: 'two'}),
		shot(at('hr_015_dontknow'), 'platform_night', 2.5, 2.6, [HXK - 20, 590], [HXK - 40, 590], {tag: 'her'}),
		shot(at('dk_026_step'), 'platform_night', 1.6, 1.7, [800, 580], [790, 590], {tag: 'two'}),
		shot(at('dk_027_only'), 'platform_night', 2.5, 2.6, [DXK, 580], [DXK, 580], {tag: 'him'}),
		shot(at('hr_016_youknow'), 'platform_night', 2.6, 2.7, [HXK - 40, 590], [HXK - 40, 590], {tag: 'her'}),
		ui(at('types'), (fl, d) => <PhoneUI f={fl} d={d} frame={f} hand="her" title="Daichi" msgs={[{from: 'me', text: LAST}]} typed={clamp01(fl / (d + 24 * (end('hr_017_kind2') - at('hr_017_kind2')) * 0.8))} battery={1} time="0:02" />, 'types'),
		shot(at('dk_029_iwas'), 'platform_night', 2.8, 3.0, [DXK, 560], [DXK, 555], {tag: 'him'}),
		ui(at('reveal'), (fl, d) => <KeysUI f={fl} d={d} frame={f} />),
	];
	const world = (s: Shot) => {
		const dt = talk('daichi');
		const ht = talk('haruka');
		// she backs away from him, towards the edge of the platform
		const back = ramp(t, at('hr_015_dontknow'), end('hr_015_dontknow')) * 60 + ramp(t, at('dk_026_step'), T('dk_026_step', 0.6)) * 30;
		const hy = PL.feet + ramp(t, at('dk_026_step'), T('dk_026_step', 0.6)) * 16;
		const soft = t > at('hr_016_youknow');
		const speaking = (id: string) => t > at(id) && t < end(id);
		return (
			<g>
				<Station frame={f} />
				<Person
					is={Haruka}
					name="haruka"
					x={HXK - back}
					y={hy}
					s={PLAT_S}
					frame={f}
					turn={0.45}
					look={[1, -0.1]}
					eyes="wide"
					brows={soft ? 'raised' : 'worried'}
					mouth={soft ? 'flat' : 'o'}
					arms="holdOne"
					prop="phone"
					propGlow="#bfe0ff"
					talk={speaking('hr_015_dontknow') || speaking('hr_016_youknow') ? ht.talk : 0}
					viseme={ht.viseme}
					edge={s.tag === 'her'}
				/>
				<Person
					is={Daichi}
					name="daichi"
					x={DXK}
					y={PL.feet}
					s={PLAT_S}
					frame={f}
					turn={-0.45}
					look={[-1, 0]}
					eyes={s.tag === 'him' && t > at('dk_029_iwas') ? 'wide' : 'dot'}
					brows={t > at('dk_029_iwas') ? 'sad' : 'worried'}
					mouth="flat"
					arms={speaking('dk_028_drive') ? 'tinyWave' : 'down'}
					talk={speaking('dk_025_itsme') || speaking('dk_028_drive') ? dt.talk : 0}
					viseme={dt.viseme}
					edge={s.tag === 'him'}
				/>
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};

