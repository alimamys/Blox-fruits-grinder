// 8. ROUTE 33 - Amy drives home past Dot's, boarded up, past the grain elevators. Ten miles out, headlights behind her,
// fast, close; then flashing. Flash, darkness, flash. Her phone lights up on the dashboard: DAD. "Pull over, honey.
// It's only me. I just want to talk." Flash. Black. THE BRIGHTS.
import React from 'react';
import {CallUI, DinerSign, flashAt, Hatch, MirrorUI, TitleCard} from '../stick/brights';
import {lerp, ramp, shot, Shots, ui, useStick, type Shot} from '../stick/kit';
import {CLOSED} from './common';
import {Highway} from './Drive';

const AMYCAR = '#8a3a3a';

export const RouteScene: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const fl = flashAt(t, at('am_039_flashing') + 0.3, 0.8);
	const shots: Shot[] = [
		shot(0, 'diner_closed', 1.0, 1.05, [960, 560], [1000, 560], {tag: 'closed'}),
		shot(T('am_037_route', 0.55), 'highway_night', 1.0, 1.04, [800, 600], [860, 620], {tag: 'hw'}),
		shot(at('am_038_behind'), 'highway_night', 1.2, 1.3, [1000, 700], [1040, 720], {tag: 'hw'}),
		ui(at('flash2'), (fln, d) => <MirrorUI f={fln} d={d} frame={f} t={t} plate="car_back" focus={[960, 430]} zoom={1.25} flash={fl} eyes="amy" rain={false} />),
		ui(at('phone'), (fln, d) => <CallUI f={fln} d={d} frame={f} flash={fl * 0.6} />),
		ui(at('ry_006_honey'), (fln, d) => <CallUI f={fln} d={d} frame={f} flash={fl * 0.6} answered />),
		ui(at('last'), (fln, d) => <MirrorUI f={fln} d={d} frame={f} t={t} plate="car_back" focus={[960, 430]} zoom={1.25} flash={1} eyes="amy" rain={false} />),
		ui(at('last') + 0.6, (fln, d) => <TitleCard f={fln} d={d} frame={f} />),
	];
	const world = (s: Shot) => {
		if (s.tag === 'closed') {
			const x = lerp(-300, 2200, ramp(t, 0.4, T('am_037_route', 0.55)));
			return (
				<g>
					<DinerSign r={CLOSED.sign} frame={f} dead />
					<Hatch x={x} y={1046} s={0.7} frame={f} color={AMYCAR} driver="#6b4a32" />
				</g>
			);
		}
		const t0 = T('am_037_route', 0.55);
		const carX = lerp(420, 1300, ramp(t, t0, at('flash2') + 1));
		const gap = t < at('am_038_behind') ? null : lerp(900, 40, ramp(t, at('am_038_behind'), at('am_038_behind') + 3.2)) + Math.sin(t * 3) * 10;
		return <Highway f={f} t={t} carX={carX} truckGap={gap} brights={fl} rain={false} carColor={AMYCAR} />;
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
