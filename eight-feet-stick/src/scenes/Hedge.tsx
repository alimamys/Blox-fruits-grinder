// 4. THE HEDGE - alone in the yard; "po... po... po..." from the other side of the hedge, and the hedge was taller
// than Grandpa. Above it, a wide white hat moving slowly towards the gap. He found the gap first. Black. "Kenta! Where
// have you been? You've been gone an hour!" - "It felt like a minute."
import React from 'react';
import {Boy, Grandma} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {gait, GEO, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {Dark} from '../stick/props';
import {HatOverHedge} from './common';

const Y = GEO.yardDay;
const GAP = (Y.gap[0] + Y.gap[1]) / 2;
const BOY_Y = 975;

export const Hedge: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tHat = T('kenta_013_hat', 0.05);
	const tGap = at('kenta_014_gap');
	const tBlack = at('black');
	const tWhere = at('grandma_001_where');
	const shots: Shot[] = [
		// "That afternoon I was alone in the yard, and I heard it."
		shot(0, 'yard_day', 1.0, 1.05, [960, 560], [940, 560], {tag: 'yard'}),
		// "Po... po... po..." - he freezes
		shot(T('her_001_po', 0.1), 'yard_day', 2.0, 2.15, [800, 760], [800, 760], {tag: 'boy'}),
		// "A deep voice, like a man trying to say a word he'd forgotten."
		shot(at('kenta_011_deep'), 'yard_day', 1.25, 1.4, [1000, 560], [1080, 520], {tag: 'yard'}),
		// "...and the hedge was taller than Grandpa."
		shot(at('kenta_012_hedge'), 'yard_day', 1.0, 1.0, [960, 540], [960, 540], {tag: 'yard'}),
		// "Above it, a wide white hat was moving. Slowly."
		shot(tHat, 'yard_day', 1.3, 1.38, [1100, 620], [1200, 610], {tag: 'yard'}),
		shot(at('hat'), 'yard_day', 2.6, 2.8, [1320, 420], [1400, 420], {tag: 'yard'}),
		// "I found the gap first. I wanted to see her face."
		shot(tGap, 'yard_day', 1.7, 2.1, [GAP - 60, 650], [GAP, 640], {tag: 'gap'}),
		shot(tBlack, 'black', 1, 1, [960, 540]),
		// "Kenta! Where have you been? You've been gone an hour!" - dusk
		shot(tWhere, 'yard_day', 1.0, 1.04, [960, 580], [960, 580], {tag: 'dusk', light: 'dusk'}),
		// "It felt like a minute."
		shot(at('kenta_015_minute'), 'yard_day', 2.5, 2.7, [GAP, 690], [GAP, 690], {tag: 'face', light: 'dusk'}),
	];
	const world = (s: Shot) => {
		const md = talk('grandma');
		const po = t > at('her_001_po') - 0.2;
		// he walks over to the hedge while the hat comes along the top of it
		const w1 = walk(t, at('kenta_012_hedge') + 0.4, at('kenta_012_hedge') + 3.2, 760, 1150, 1.3);
		const w2 = walk(t, tGap + 0.2, tGap + 2.0, w1.x, GAP, 1.3);
		const moving = w2.moving || w1.moving;
		const bx = t < tGap ? w1.x : w2.x;
		const g = moving ? gait(w2.moving ? w2 : w1) : {};
		const dusk = s.tag === 'dusk' || s.tag === 'face';
		const hatX = t < tHat ? -400 : undefined;
		return (
			<g>
				{!dusk && hatX === undefined ? <HatOverHedge f={f} t={t} t0={tHat} t1={tBlack} x0={820} x1={GAP - 120} /> : null}
				{dusk ? (
					<g>
						<Person is={Grandma} name="grandma" x={520} y={BOY_Y + 10} s={1.3} frame={f} look={[1, 0]} turn={0.25} arms={t < tWhere + 1.2 ? {l: [8, 4], r: [150, 40]} : 'down'} talk={md.talk} viseme={md.viseme} brows="worried" mouth="open" />
						<Person is={Boy} name="boy" x={GAP} y={BOY_Y} s={1.3} frame={f} back={t < tWhere + 1.0} look={[-0.6, 0]} mouth="flat" idle={false} child />
					</g>
				) : (
					<Person is={Boy} name="boy" x={bx} y={BOY_Y} s={1.3} frame={f} look={po ? [0.8, -0.8] : [-0.3, 0.4]} arms={po ? 'down' : {l: [8, 4], r: [40, -40]}} mouth={po ? 'o' : 'faint'} back={s.tag === 'gap' && t > tGap + 1.6} child {...g} />
				)}
				<Dark k={s.tag === 'gap' ? ramp(t, tBlack - 0.5, tBlack) : 0} />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
