// 7. THE ONE - a "scholarship": a special school, everything paid for. Mom cries, so proud, holding the cheque as the
// car pulls away. It wasn't a school: a white room, a screen, men in grey behind the glass with notebooks. "Tell us what
// it says, Daniel." "It says... keep playing." "Good." It was a test, looking for the one kid it couldn't hurt.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DannyKid, Mom, Suit, Suit2} from '../components/characters/Cast';
import {Game, GreyCar, ScreenUI, flashK} from '../stick/polybius';
import {Person} from '../stick/goat';
import {INK, lerp, ramp, shot, Shots, ui, useStick, walk, gait, type Shot} from '../stick/kit';
import {WHITE} from './common';

const HS = 0.58; // adult scale at the house
const HK = 0.78; // child scale at the house
const WK = 2.28; // child scale in the white room

export const OneScene: React.FC = () => {
	const {f, t, at, end, talk} = useStick();
	const T = (id: string, k = 0) => at(id) + k * (end(id) - at(id));
	const shots: Shot[] = [
		shot(at('porch'), 'house_day', 1.5, 1.6, [620, 720], [660, 720], {tag: 'porch'}),
		shot(at('mo_001_picked'), 'house_day', 3.0, 3.1, [380, 560], [380, 560], {tag: 'porch'}),
		shot(at('dn_032_cheque'), 'house_day', 1.25, 1.3, [820, 760], [900, 760], {tag: 'porch'}),
		ui(at('dn_033_school'), () => <AbsoluteFill style={{background: '#000'}} />),
		shot(at('whiteroom'), 'white_room', 1.0, 1.06, [960, 540], [960, 540], {tag: 'white'}),
		shot(at('su_003_tell'), 'white_room', 2.2, 2.3, [700, 380], [700, 380], {tag: 'white'}),
		shot(at('yd_001_says'), 'white_room', 2.6, 2.75, [1040, 560], [1040, 550], {tag: 'white'}),
		shot(at('su_004_good'), 'white_room', 2.2, 2.3, [700, 380], [700, 380], {tag: 'white'}),
		ui(at('dn_035_test'), (fl, d) => <ScreenUI f={fl} d={d} t={t} zoom={0.85} />),
		shot(at('dn_036_couldnt'), 'white_room', 1.3, 1.45, [960, 560], [980, 600], {tag: 'white'}),
		shot(at('dn_037_million'), 'white_room', 2.6, 2.9, [1040, 560], [1040, 550], {tag: 'white'}),
	];
	const mt = talk('mom');
	const st = talk('suit');
	const yt = talk('young');
	const world = (s: Shot) => {
		if (s.tag === 'porch') {
			// Mom and Danny on the porch, a man in grey on the walk; Danny goes down to the car, the car pulls away
			const leave = at('dn_032_cheque');
			const dw = walk(t, leave + 0.4, leave + 3.4, 440, 1020, HK);
			const sw = walk(t, leave + 0.2, leave + 3.0, 760, 1180, HS);
			const drive = ramp(t, leave + 4.2, leave + 6.8);
			const inCar = t > leave + 3.6;
			const carX = lerp(1100, 2400, drive * drive);
			return (
				<g>
					<GreyCar x={carX} y={1042} s={0.82} frame={f} door={inCar ? 0 : ramp(t, leave + 2.2, leave + 2.8)} />
					<Person is={Mom} name="mom" x={330} y={648} s={HS} frame={f} turn={mt.talk ? 0.3 : 0.4} look={inCar ? [1, 0.3] : [0.8, 0.3]} eyes={mt.talk ? 'closed' : 'dot'} brows="sad" mouth={mt.talk ? 'open' : 'smile'} arms={t > leave ? 'holdOne' : mt.talk ? 'hug' : 'hold'} prop={t > leave ? 'card' : 'none'} tears={t > at('mo_001_picked') ? 0.8 : 0} talk={mt.talk} viseme={mt.viseme} noqa small />
					{inCar ? null : <Person is={DannyKid} name="danny" x={dw.x} y={dw.moving || t > leave ? 900 : 648} s={HK} frame={f} {...gait(dw)} turn={dw.moving ? 0.8 : -0.4} look={dw.moving ? [1, 0] : [-0.8, -0.3]} eyes="dot" brows="flat" mouth="faint" arms="down" noqa small />}
					{drive > 0.05 ? null : <Person is={Suit} name="suit" x={t > leave ? sw.x : 760} y={t > leave ? 906 : 890} s={HS} frame={f} {...gait(sw)} turn={sw.moving ? 0.8 : -0.4} look={[-1, -0.3]} eyes="dot" brows="flat" mouth="smile" arms="down" noqa small />}
				</g>
			);
		}
		// the white room: Danny at the desk, a screen on the desk turned to him; two men behind the glass, writing
		const [gx0, gy0, gx1, gy1] = WHITE.glass;
		const fl = flashK(t, [at('yd_001_says') - 1.2], 0.45);
		return (
			<g>
				<defs>
					<clipPath id="glass">
						<rect x={gx0 + 14} y={gy0 + 14} width={gx1 - gx0 - 28} height={gy1 - gy0 - 28} />
					</clipPath>
				</defs>
				<g clipPath="url(#glass)" opacity={0.75}>
					<Person is={Suit} name="suit" x={700} y={720} s={1.3} frame={f} turn={0.2} look={[0.5, 0.6]} eyes="dot" brows="flat" mouth="flat" arms="hold" prop="notebook" talk={st.talk} viseme={st.viseme} noqa />
					<Person is={Suit2} name="suit2" x={1260} y={720} s={1.3} frame={f} turn={-0.2} look={[-0.5, 0.6]} eyes="dot" brows="flat" mouth="flat" arms="hold" prop="notebook" noqa />
					<rect x={gx0} y={gy0} width={gx1 - gx0} height={gy1 - gy0} fill="#0c1018" opacity={0.35} />
				</g>
				<Person is={DannyKid} name="danny" x={1060} y={860} s={WK} frame={f} pose="sit" turn={-0.75} look={[-1, -0.1]} eyes="wide" brows="flat" mouth={yt.talk ? 'open' : 'faint'} arms="lap" talk={yt.talk} viseme={yt.viseme} noqa />
				{/* the desk drawn again over his legs, and the screen on it facing him */}
				<rect x={WHITE.desk[0]} y={WHITE.desk[1]} width={WHITE.desk[2] - WHITE.desk[0]} height={28} fill="#f6f7f8" stroke={INK} strokeWidth={5} />
				<rect x={WHITE.desk[0] + 40} y={WHITE.desk[1] + 28} width={WHITE.desk[2] - WHITE.desk[0] - 80} height={8} fill="#e4e6e8" />
				<g transform={`translate(${WHITE.desk[0] + 30} ${WHITE.desk[1] - 150})`}>
					<path d="M0,10 L150,0 L150,150 L0,140 Z" fill="#1a1a1c" stroke={INK} strokeWidth={5} />
					<g transform="translate(14 18) skewY(-4)">
						<Game w={122} h={110} t={t} flash={fl} msg="KEEP" id="wr" />
					</g>
					<rect x={60} y={145} width={30} height={10} fill="#1a1a1c" stroke={INK} strokeWidth={3} />
				</g>
				<ellipse cx={WHITE.desk[0] + 220} cy={WHITE.desk[1] - 90} rx={220} ry={160} fill="#dfe6ff" opacity={0.08} />
			</g>
		);
	};
	return <Shots shots={shots} world={(s) => world(s)} />;
};
