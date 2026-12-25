// 6. MORNING - dawn; the sheriff's car; smooth snow all round the house - "nobody's walked in this snow since it fell".
// She shows him the back door. He opens it: not the yard - a narrow dark hallway, old coats, a staircase into black.
// "Miss... this door doesn't go outside." The phone line was pulled out - in here. Two small handprints on the glass, on
// the hallway side. He walks down the hallway with his flashlight, comes back very fast, and never says what he saw.
import React from 'react';
import {Dale, DaleMorning, Sarah, Sheriff} from '../components/characters/Cast';
import {Baby, Beam, Handprints, OpenLeaf, PlateCut, PulledWire} from '../stick/canwe';
import {Person} from '../stick/goat';
import {clamp01, gait, lerp, ramp, shot, Shots, useStick, walk, type Shot} from '../stick/kit';
import {BackGlass, CloseGlass, KD, KIT} from './common';

const DOOR_IN = [KD.back[0] + 16, KD.back[1] + 18, KD.back[2] - 14, KD.back[3]] as const;
const HALL_INSET = {set: 'hallway_dark' as const, rect: DOOR_IN, at: [980, 600] as [number, number], z: 0.34, light: 'dim' as const};
/** person scale down the hallway (by the y of their feet) */
const hallS = (y: number) => Math.max(0.2, (y - 600) * 0.0052);

export const Morning: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const tOpen = at('opens') + 0.2;
	const shots: Shot[] = [
		shot(0, 'farm_dawn', 1.0, 1.1, [960, 560], [1000, 580], {tag: 'dawn'}),
		shot(at('sa_030_showed'), 'kitchen_day', 1.05, 1.1, [1050, 560], [1100, 560], {tag: 'show'}),
		shot(at('opens'), 'kitchen_day', 1.25, 1.35, [1450, 540], [1560, 560], {tag: 'open', insets: [HALL_INSET]}),
		shot(at('opens') + 1.4, 'hallway_dark', 1.0, 1.12, [960, 540], [960, 500], {tag: 'pov'}),
		shot(at('sher_002_outside'), 'kitchen_day', 1.4, 1.45, [1420, 540], [1420, 540], {tag: 'turn', insets: [HALL_INSET]}),
		shot(at('wire'), 'hallway_dark', 1.6, 1.75, [520, 840], [520, 860], {tag: 'wire'}),
		shot(at('hands'), 'glass_close', 1.05, 1.2, [960, 640], [960, 680], {tag: 'hands', light: 'dim'}),
		shot(at('sa_031_flashlight'), 'hallway_dark', 1.0, 1.04, [960, 540], [960, 540], {tag: 'walk'}),
	];
	const world = (s: Shot) => {
		const st = talk('sheriff');
		if (s.tag === 'dawn') {
			// the sheriff looks at the smooth snow; Mrs Dale hurries up from her car
			const dw = walk(t, 0.4, 3.4, 640, 860, 0.62);
			return (
				<g>
					<Person is={Dale} name="dale" small x={dw.moving ? dw.x : t < 0.4 ? 640 : 860} y={835} s={0.62} frame={f} {...gait(dw)} brows="worried" mouth="o" arms="relaxed" />
					<Person is={Sheriff} name="sheriff" x={1420} y={1000} s={1.05} frame={f} turn={-0.3} look={[-0.6, 0.7]} tilt={6} brows="flat" mouth="flat" arms="hipsHands" talk={st.talk} viseme={st.viseme} />
				</g>
			);
		}
		if (s.tag === 'pov') return null;
		if (s.tag === 'wire') {
			return (
				<g>
					<PulledWire frame={f} />
					<Beam x={1500} y={1180} tx={500} ty={930} w={150} k={0.9} />
				</g>
			);
		}
		if (s.tag === 'hands') {
			// from the hallway side: the warm kitchen beyond the frost, two small handprints low down on this side
			return (
				<g>
					<CloseGlass f={f} id="m_hands" kids={false} dark="#cfa45e" blur={18} />
					<Handprints pts={[[560, 690], [760, 720]]} s={2.3} k={ramp(t, at('hands') + 0.3, at('hands') + 1.0)} />
				</g>
			);
		}
		if (s.tag === 'walk') {
			// he walks away down the hallway with his flashlight, stops at the foot of the stairs, then comes back very fast
			const a = at('sa_031_flashlight');
			const b = end('sa_031_flashlight');
			const k1 = clamp01((t - a - 0.2) / ((b - a) * 0.55));
			const k2 = clamp01((t - (b - 0.9)) / 0.7);
			const y = k2 > 0 ? lerp(700, 1130, k2) : lerp(1130, 700, k1);
			const sc = hallS(y);
			const back = k2 <= 0;
			return (
				<g>
					<PulledWire frame={f} />
					<Beam x={980 + 40 * sc} y={y - 160 * sc} tx={back ? 980 : 1000} ty={back ? 470 : 1000} w={back ? 120 : 200} k={0.9} />
					<Person is={Sheriff} name="sheriff" edge noqa={sc > 1.6} x={980} y={y} s={sc} frame={f} back={back} pose={k1 > 0 && k1 < 1 || k2 > 0 ? 'walk' : 'stand'} phase={(t * 7) % (Math.PI * 2)} prop="flashlight" arms="holdOne" eyes="wide" brows="worried" mouth="flat" />
				</g>
			);
		}
		// the kitchen by day: Sarah with Lily, Mrs Dale, the sheriff at the back door
		const doorK = s.tag === 'open' ? ramp(t, tOpen, tOpen + 0.7) : s.tag === 'turn' ? 1 : 0;
		const sw = walk(t, at('sa_030_showed') + 0.4, at('sa_030_showed') + 2.2, 1150, 1390, KIT.sheriff);
		const shx = s.tag === 'show' ? (sw.moving ? sw.x : t < at('sa_030_showed') + 0.4 ? 1150 : 1390) : 1390;
		const sd = talk('sarah');
		return (
			<g>
				{doorK < 1 ? <BackGlass f={f} g={KD} id={`m_${s.tag}`} kids={false} /> : null}
				{doorK > 0 ? (
					<g>
						<PlateCut plate="kitchen_day" r={DOOR_IN} opacity={1 - doorK} />
						<OpenLeaf r={DOOR_IN} k={doorK} hinge="right" dark="none" leaf="#7a5232" />
					</g>
				) : null}
				<Person is={DaleMorning} name="dale" edge x={560} y={KIT.y} s={KIT.dale} frame={f} turn={0.3} look={[1, 0]} brows="worried" mouth="flat" arms="folded" />
				<Person is={Sarah} name="sarah" x={880} y={KIT.y} s={KIT.sarah} frame={f} turn={0.35} look={[1, 0]} eyes="wide" brows="worried" mouth="flat" arms={s.tag === 'show' && t > T('sa_030_showed', 0.5) ? 'point' : 'hug'} talk={0 * sd.talk} />
				{!(s.tag === 'show' && t > T('sa_030_showed', 0.5)) ? <Baby x={898} y={KIT.y - 175 * KIT.sarah} s={1.05} frame={f} /> : <Baby x={872} y={KIT.y - 160 * KIT.sarah} s={1.05} frame={f} />}
				<Person is={Sheriff} name="sheriff" overlapOk x={shx} y={KIT.y} s={KIT.sheriff} frame={f} {...gait(sw)} turn={s.tag === 'turn' ? -0.45 : sw.moving ? 0.8 : 0.4} look={s.tag === 'turn' ? [-1, 0] : [1, 0]} brows={s.tag === 'turn' ? 'worried' : 'flat'} mouth="flat" arms={s.tag === 'open' && t > tOpen - 0.4 && t < tOpen + 0.8 ? 'point' : 'down'} talk={st.talk} viseme={st.viseme} />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
