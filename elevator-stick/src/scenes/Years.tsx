// 8. SIX YEARS - the lift stops at one: for her, never for him. She steps out into the real lobby and does not look
// back. The posters on the board, one over the other. Six years; two thousand nights. Every night at one she plays the
// game to come and find him. A foot apart. Neither says a word.
import React from 'react';
import {MumOld} from '../components/characters/Cast';
import {Person} from '../stick/goat';
import {gait, GEO, lerp, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {Posters} from '../stick/lift';
import {AtDesk, FrontWall, InLift, LOBBY, LOBBY_LIFT_INSET, LobbyLift} from './common';

const LB = GEO.lobby;
// the real lobby seen out of the lift: centred on the notice board
const OUT = {set: 'lobby' as const, rect: [656, 203, 1264, 904] as const, at: [1400, 520] as [number, number], z: 1.15, light: 'dim' as const};

export const Years: React.FC = () => {
	const {f, t, at, end} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const t1 = at('lobby1');
	const tWalk = at('walk');
	const tClose = at('close');
	const shots: Shot[] = [
		shot(0, 'lift_doors', 1.0, 1.05, [960, 540], [960, 545], {light: 'lift', tag: 'pov', insets: [OUT]}),
		shot(tWalk, 'lobby', 1.0, 1.04, [1120, 560], [1150, 560], {light: 'dim', tag: 'lobby', insets: [LOBBY_LIFT_INSET]}),
		shot(at('mj_040_six'), 'lobby', 2.4, 2.6, [1480, 440], [1480, 440], {light: 'dim', tag: 'board'}),
		shot(at('mj_041_find'), 'lift_inside', 1.05, 1.12, [960, 560], [970, 560], {light: 'lift', tag: 'in'}),
		shot(at('mj_041b_rail'), 'lift_inside', 1.5, 1.6, [1020, 560], [1020, 555], {light: 'lift', tag: 'in'}),
		shot(at('mj_043_foot'), 'lift_inside', 1.8, 1.9, [985, 500], [985, 495], {light: 'lift', tag: 'in'}),
		shot(at('mj_044_hospital'), 'lift_inside', 2.4, 2.7, [870, 500], [870, 495], {light: 'lift', tag: 'in'}),
	];
	const world = (s: Shot) => {
		if (s.tag === 'pov') {
			// floor one: the doors open; the posters on the board across the lobby; she walks out, away from us
			const open = ramp(t, t1 + 0.3, t1 + 1.2);
			const k = ramp(t, t1 + 1.0, at('mj_038_stopped') + 2.8);
			const posters = (
				<g transform={`translate(${960 - OUT.at[0] * OUT.z} ${553 - OUT.at[1] * OUT.z}) scale(${OUT.z})`}>
					<Posters r={LB.board} layers={4} frame={f} />
				</g>
			);
			return (
				<FrontWall f={f} open={open} floor={1} inDoor={
					<g>
						{posters}
						{k > 0 ? <Person is={MumOld} name="her" overlapOk x={lerp(900, 840, k)} y={lerp(1150, 960, k)} s={lerp(2.6, 1.5, k)} frame={f} back pose="walk" phase={k * 9} /> : null}
					</g>
				} />
			);
		}
		if (s.tag === 'lobby') {
			// she walks out across the lobby to the right; the doors close on him
			const w = walk(t, tWalk + 0.1, T('mj_039_back', 0.9), 990, 1760, LOBBY.s);
			const open = 1 - ramp(t, tClose + 0.1, tClose + 1.2);
			return (
				<g>
					<Posters r={LB.board} layers={4} frame={f} />
					<AtDesk f={f} light="dim" p={{eyes: 'closed', tilt: 12, look: [0, 0.6]}} />
					<LobbyLift f={f} open={open} />
					{t < T('mj_039_back', 0.95) ? <Person is={MumOld} name="her" x={w.x} y={LOBBY.floor} s={LOBBY.s} frame={f} {...gait(w)} brows="sad" mouth="flat" arms="down" /> : null}
				</g>
			);
		}
		if (s.tag === 'board') return <Posters r={LB.board} layers={4} frame={f} />;
		const lean = t > at('mj_041b_rail') && t < at('mj_042_lost') + 1;
		return (
			<InLift f={f} t={t} floor={[5, 6, 7, 8, 9, 10][Math.floor(t / 3) % 6]} dir={1} her="clear" herP={{lean: lean ? -10 : 0, eyes: lean ? 'closed' : 'dot', tears: t > at('mj_043_foot') ? 0.5 : 0, prop: 'card', arms: 'holdOne'}} boy={{brows: 'sad', eyes: 'dot', tears: t > at('mj_044_hospital') ? 0.7 : 0}} />
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
