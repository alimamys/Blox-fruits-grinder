// 7. THE DOORS - you aren't allowed to look at her; nobody said anything about her reflection. In the steel: Mum,
// much older, grey hair, holding his school card, her lips counting the floors, the long grey coat from the hook.
import React from 'react';
import {GEO, ramp, shot, Shots, useStick, type Shot} from '../stick/kit';
import {Reflection} from '../stick/lift';
import {FrontWall} from './common';

export const Doors: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tRef = at('reflect');
	const D = GEO.doors;
	const herX = D.split - 228;
	const shots: Shot[] = [
		shot(0, 'lift_doors', 1.0, 1.15, [960, 540], [960, 540], {light: 'lift', tag: 'd'}),
		shot(at('mj_034_reflection'), 'lift_doors', 1.25, 1.45, [960, 560], [900, 560], {light: 'lift', tag: 'd'}),
		shot(tRef, 'lift_doors', 1.45, 1.9, [900, 560], [820, 470], {light: 'lift', tag: 'd'}),
		shot(at('mj_035_mum'), 'lift_doors', 2.9, 3.1, [herX, 330], [herX, 330], {light: 'lift', tag: 'd'}),
		shot(at('mj_036_card'), 'lift_doors', 2.4, 2.5, [herX + 40, 520], [herX + 40, 515], {light: 'lift', tag: 'd'}),
		shot(at('mj_036b_lips'), 'lift_doors', 3.3, 3.4, [herX, 350], [herX, 350], {light: 'lift', tag: 'd'}),
		shot(at('mj_037_coat'), 'lift_doors', 1.5, 1.2, [880, 560], [940, 560], {light: 'lift', tag: 'd'}),
	];
	const world = () => {
		const glass = 0.08 + 0.92 * ramp(t, tRef + 0.4, tRef + 2.4);
		// her lips move, counting under her breath
		const lips = t > at('mj_036b_lips') && t < end('mj_037_coat') ? Math.max(0, Math.sin(t * 9) * 0.55) : 0;
		return <FrontWall f={f} open={0} floor={[5, 6, 7, 8, 9, 10][Math.floor(t / 4) % 6]} dir={1} glass={glass} mirror={<Reflection frame={f} cx={D.split} floor={960} s={1.9} lips={lips} card={t > T('mj_036_card', 0) - 4 ? 1 : 1} />} />;
	};
	return <Shots shots={shots} world={() => world()} />;
};
