// Thumbnails for "The Girl on the Desert Road", in the look of the other stick films: bright, big cartoon faces, 1-3
// words. Each shows a real moment of the film.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Attendant, Faisal, Mariam} from '../components/characters/Cast';
import {CarHeads, HeadlightPool} from '../scenes/common';
import {GEO, Stage} from '../stick/kit';
import {Car, FoldedJacket, Glow} from '../stick/props';
import {FONT, loadAllFonts} from '../utils/fonts';

loadAllFonts();

const Words: React.FC<{lines: Array<{t: string; c: string; size: number}>; x: number; y: number; rot?: number; align?: 'left' | 'right'}> = ({lines, x, y, rot = -4, align = 'left'}) => (
	<div style={{position: 'absolute', left: align === 'left' ? x : undefined, right: align === 'right' ? x : undefined, top: y, transform: `rotate(${rot}deg)`, textAlign: align}}>
		{lines.map((l, i) => (
			<div key={i} style={{fontFamily: FONT.ui, fontWeight: 800, fontSize: l.size, lineHeight: 0.98, color: l.c, WebkitTextStroke: '14px #000', paintOrder: 'stroke fill', letterSpacing: 1, textShadow: '0 10px 0 rgba(0,0,0,0.55)'}}>
				{l.t}
			</div>
		))}
	</div>
);

export const Thumb: React.FC<{v: 'A' | 'B' | 'C'}> = ({v}) => {
	const pop: React.CSSProperties = {filter: 'brightness(1.35) contrast(1.12) saturate(1.2)'};
	const S = GEO.station;
	const B = GEO.bend;
	if (v === 'A') {
		// "Sir... which girl?" - the attendant's face at the car's empty back window
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={pop}>
					<Stage set="station_night" z={3.0} f={[800, 690]} t={0}>
						<Glow cx={760} cy={420} r={520} color="#e8f2ff" k={0.3} />
						<Car x={S.car[0]} y={S.car[1]} s={0.7} frame={0} lights inside={<CarHeads f={0} driver={{look: [-1, 0], eyes: 'wide', brows: 'raised', mouth: 'o'}} />} id="tA" />
						<Attendant x={575} y={S.attendant[1]} s={0.88} frame={0} turn={0.3} look={[1, 0.2]} eyes="wide" brows="worried" mouth="frown" arms="down" idle={false} />
					</Stage>
				</AbsoluteFill>
				<Words x={50} y={30} rot={2} align="right" lines={[{t: 'SIR...', c: '#fff', size: 150}, {t: 'WHICH GIRL?', c: '#ff3b30', size: 175}]} />
			</AbsoluteFill>
		);
	}
	if (v === 'B') {
		// she waits at the bend by the pylon, in the headlights
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={pop}>
					<Stage set="bend_night" z={2.2} f={[B.girl[0] - 40, 650]} t={0}>
						<Glow cx={B.girl[0]} cy={B.girl[1] - 140} r={320} color="#fff4c8" k={0.7} />
						<HeadlightPool x={500} y={B.road - 10} s={0.78} />
						<Mariam x={B.girl[0]} y={B.girl[1]} s={1.05} frame={0} look={[-1, 0.1]} eyes="dot" mouth="flat" arms="down" idle={false} />
					</Stage>
				</AbsoluteFill>
				<Words x={60} y={60} rot={-3} lines={[{t: "DON'T", c: '#fff', size: 200}, {t: 'STOP.', c: '#ff3b30', size: 230}]} />
			</AbsoluteFill>
		);
	}
	// C: his jacket, folded on her grave; Faisal staring at it
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={pop}>
				<Stage set="cemetery_day" z={2.2} f={[1050, 860]} t={0}>
					<FoldedJacket x={960} y={978} s={1.15} />
					<Faisal x={1290} y={GEO.cemetery.ground} s={1.25} frame={0} turn={-0.3} look={[-1, 0.6]} eyes="wide" brows="worried" mouth="frown" arms="down" idle={false} />
				</Stage>
			</AbsoluteFill>
			<Words x={50} y={40} rot={-3} lines={[{t: 'MY JACKET', c: '#fff', size: 150}, {t: 'WAS ON', c: '#fff', size: 150}, {t: 'HER GRAVE', c: '#ff3b30', size: 160}]} />
		</AbsoluteFill>
	);
};
