// Dev only: the cast line-up, the props, and the tall figures on their sets.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Boy, Dad, Grandma, Grandpa, Kenta, Uncle1, Uncle2} from '../components/characters/Cast';
import {GEO, Stage} from '../stick/kit';
import {AsShadow, Blanket, Buddha, Carp, Charm, Chopsticks, Clock, DogEyes, Hat, Her, Jizo, LowTable, RiceBowl, SaltBowl, Stretch} from '../stick/eight';

export const SHEET_FRAMES = 4;

export const Sheet: React.FC = () => {
	const i = useCurrentFrame();
	const f = 40;
	if (i === 0)
		return (
			<AbsoluteFill style={{background: '#6f7f99'}}>
				<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
					<rect x={0} y={960} width={1920} height={120} fill="#5a4a3a" />
					<Kenta x={160} y={960} s={1.5} frame={f} />
					<Boy x={380} y={960} s={1.5} frame={f} />
					<Grandpa x={580} y={960} s={1.5} frame={f} />
					<Grandma x={800} y={960} s={1.5} frame={f} />
					<Uncle1 x={1010} y={960} s={1.5} frame={f} arms={{l: [36, -128], r: [36, -128]}} />
					<Uncle2 x={1200} y={960} s={1.5} frame={f} />
					<Dad x={1390} y={960} s={1.5} frame={f} />
					<Her x={1640} y={960} s={1.5} e={200} frame={f} />
				</svg>
			</AbsoluteFill>
		);
	if (i === 1)
		return (
			<AbsoluteFill style={{background: '#8d9aab'}}>
				<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
					<Jizo x={150} y={300} s={1.5} frame={f} />
					<Jizo x={350} y={300} s={1.5} frame={f} crack={0.15} />
					<Jizo x={550} y={300} s={1.5} frame={f} crack={1} />
					<SaltBowl x={750} y={300} s={1.6} k={0} frame={f} />
					<SaltBowl x={900} y={300} s={1.6} k={0.5} frame={f} />
					<SaltBowl x={1050} y={300} s={1.6} k={1} frame={f} />
					<Charm x={1200} y={150} s={1.4} frame={f} />
					<Buddha x={1350} y={300} s={2} frame={f} />
					<Clock x={1550} y={230} h={1} frame={f} />
					<Clock x={1720} y={230} h={7} frame={f} />
					<Carp x={250} y={520} s={1.6} frame={f} />
					<Hat cx={650} cy={540} w={260} frame={f} />
					<LowTable x={1100} y={700} w={420} frame={f}>
						<RiceBowl x={1000} y={630} s={1.3} frame={f} />
						<RiceBowl x={1180} y={630} s={1.3} frame={f} full={false} rot={60} />
						<Chopsticks x={1090} y={625} s={1.2} />
					</LowTable>
					<Blanket x={1600} y={720} s={1.8} frame={f} />
					<rect x={100} y={850} width={400} height={150} fill="#111" />
					<DogEyes x={300} y={930} s={1.5} frame={f} />
					<AsShadow alpha={0.55}>
						<Grandpa x={800} y={1050} s={0.8} frame={f} />
					</AsShadow>
					<Stretch x={1000} y={1050} s={0.8} e={120}>
						<Kenta x={1000} y={1050} s={0.8} frame={f} />
					</Stretch>
				</svg>
			</AbsoluteFill>
		);
	if (i === 2) {
		const Y = GEO.yardDay;
		return (
			<Stage set="yard_day" z={1} f={[960, 540]} t={1}>
				<Her x={1200} y={Y.hedgeFoot} s={1.2} e={170} frame={f} hatOnly />
				<Boy x={1000} y={980} s={1.3} frame={f} look={[1, -0.6]} />
				<Grandpa x={400} y={990} s={1.3} frame={f} />
				<DogEyes x={350} y={810} frame={f} />
			</Stage>
		);
	}
	const A = GEO.apt;
	return (
		<Stage set="apartment_night" z={1} f={[960, 540]} t={1}>
			<AsShadow alpha={0.45} blur={4}>
				<g transform="translate(-260 -70) scale(1.12)">
					<Stretch x={760} y={A.floor} s={1.85} e={230}>
						<Kenta x={760} y={A.floor} s={1.85} frame={f} lean={-12} tilt={-30} />
					</Stretch>
					<Hat cx={760 - 40} cy={A.floor - 262 * 1.85 - 230 - 30} w={230} frame={f} tilt={-20} />
				</g>
			</AsShadow>
			<Kenta x={600} y={A.floor} s={1.85} pose="sit" frame={f} turn={0.75} look={[1, 0.2]} seatH={(A.floor - A.seat) / 1.85} arms="lap" />
			<Stretch x={1250} y={A.floor} s={1.85} e={230}>
				<Kenta x={1250} y={A.floor} s={1.85} frame={f} lean={12} tilt={30} />
			</Stretch>
		</Stage>
	);
};
