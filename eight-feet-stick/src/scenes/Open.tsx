// 1. THE LETTER - night, a small city apartment, the desk lamp. His hands turn an old envelope over. "My grandfather
// wrote this letter twenty years ago... Before I read it to you, you should know what happened that summer." We only
// ever see him sitting down.
import React from 'react';
import {GEO, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {Dark} from '../stick/props';
import {AtDesk, KX, TitleCard} from './common';

export const Open: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const A = GEO.apt;
	const shots: Shot[] = [
		// out of the dark: the old envelope on the desk under the lamp, his hands
		shot(0, 'apartment_night', 2.8, 2.9, [1040, 680], [1045, 680], {light: 'lamp', tag: 'env'}),
		// "...the winter after my last summer in his village." - him at the desk, side-on
		shot(T('kenta_001_letter', 0.55), 'apartment_night', 1.7, 1.8, [KX + 120, 560], [KX + 130, 565], {light: 'lamp', tag: 'him'}),
		// "My father locked it in a drawer"
		shot(T('kenta_002_father', 0.4), 'apartment_night', 2.4, 2.5, [1030, 720], [1040, 725], {light: 'lamp', tag: 'drawer'}),
		// "Dad died last month. Tonight, I opened the drawer."
		shot(T('kenta_003_drawer'), 'apartment_night', 1.6, 1.7, [KX + 200, 600], [KX + 210, 600], {light: 'lamp', tag: 'him'}),
		// "Before I read it to you..." - wide: the room, the lamp, his shadow on the bare wall
		shot(T('kenta_004_before'), 'apartment_night', 1.0, 1.12, [900, 520], [820, 540], {light: 'lamp', tag: 'wide'}),
		ui(at('title'), (fl, d) => <TitleCard f={fl} d={d} />),
	];
	const world = (s: Shot) => {
		const kd = talk('kenta');
		const drawer = ramp(t, T('kenta_003_drawer', 0.45), T('kenta_003_drawer', 0.7));
		const letter = t < T('kenta_002_father', 0.3) ? 'envelope' : t < T('kenta_004_before', 0.2) ? 'envelope' : 'envelope';
		const open = ramp(t, T('kenta_004_before', 0.3), T('kenta_004_before', 0.8));
		return (
			<g>
				<AtDesk f={f} t={t} letter={letter} open={open} drawer={s.tag === 'drawer' ? 0.3 + 0.7 * ramp(t, s.t, s.t + 1.5) : Math.max(drawer, t > T('kenta_003_drawer') ? 1 : 0)} p={{talk: s.tag === 'him' || s.tag === 'wide' ? kd.talk : 0, viseme: kd.viseme, mouth: 'flat', brows: 'flat'}} />
				<Dark k={1 - ramp(t, 0.3, 1.7)} />
				{void A}
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
