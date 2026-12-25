// 8. STILL ASKING - today: Sarah alone at her kitchen table late at night; a news alert - a family has moved into the
// restored Harlan farmhouse; two little girls, photographed by the door with the frosted glass. The farmhouse at night,
// one yellow window. Behind the glass, two small shapes - and behind them something much taller, bending down. "Hello?
// Can we come in?" If you live there: let them in. Because one night, they'll stop asking.
import React from 'react';
import {SarahNow} from '../components/characters/Cast';
import {NewsUI, Snow, Tall, TitleCard} from '../stick/canwe';
import {Person} from '../stick/goat';
import {ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {CloseGlass, NOW} from './common';

export const Still: React.FC = () => {
	const {f, t, at, talk} = useStick();
	const tKnock = at('glass2') + 0.9;
	const shots: Shot[] = [
		shot(0, 'kitchen_now', 1.05, 1.15, [1080, 600], [1120, 610], {tag: 'now'}),
		ui(at('alert'), (fl, d) => <NewsUI f={fl} d={d} frame={f} />),
		ui(at('sa_037_girls'), (fl, d) => <NewsUI f={fl} d={d} open={1} frame={f} />),
		shot(at('farmnight'), 'farm_night', 1.0, 1.2, [1000, 560], [1150, 620], {tag: 'farm'}),
		shot(at('glass2'), 'glass_close', 1.0, 1.08, [960, 520], [960, 540], {tag: 'glass'}),
		shot(at('sa_038_letthem'), 'kitchen_now', 1.6, 1.75, [1180, 520], [1190, 510], {tag: 'face'}),
		ui(at('last'), (fl, d) => <TitleCard f={fl} d={d} frame={f} />),
	];
	const world = (s: Shot) => {
		const sd = talk('sarah');
		const bt = talk('boy');
		if (s.tag === 'farm') return null;
		if (s.tag === 'glass') {
			const k = [0, 0.32, 0.62].reduce((a, o) => a + Math.max(0, 1 - Math.abs(t - tKnock - o) * 12), 0);
			return (
				<g transform={`translate(${k * 3} 0)`}>
					<CloseGlass
						f={f}
						id="s_glass"
						blur={14}
						dark="#56617a"
						boy={{talk: bt.talk, viseme: bt.viseme}}
						behind={<Tall x={1000} y={1800} s={2.0} bend={0.35 + 0.35 * ramp(t, at('glass2'), at('glass2') + 3)} frame={f} />}
					/>
				</g>
			);
		}
		// Sarah at her table, her phone in her hand; then she looks up, straight at us
		const face = s.tag === 'face';
		return (
			<Person
				is={SarahNow}
				name="sarah"
				x={NOW.x}
				y={NOW.y}
				s={NOW.s}
				seatH={NOW.seatH}
				pose="sit"
				turn={face ? -0.3 : -0.7}
				frame={f}
				look={face ? [-0.1, 0] : [-0.3, 0.6]}
				eyes={face ? 'wide' : 'dot'}
				brows={face ? 'worried' : 'sad'}
				mouth="flat"
				arms={face ? 'lap' : 'holdOne'}
				prop={face ? 'none' : 'phone'}
				propGlow="#9fb8ff"
				talk={face ? sd.talk : 0}
				viseme={sd.viseme}
			/>
		);
	};
	const over = (s: Shot) => (s.tag === 'farm' ? <Snow t={t} n={70} wind={40} k={0.8} /> : null);
	return <Shots shots={shots} world={(s) => world(s)} over={over} />;
};

