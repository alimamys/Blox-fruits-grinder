// Thumbnails for "Eight Feet Tall", in the look of the other stick films: bright, big cartoon faces, 1-3 words.
// Each shows a real moment of the film (no spoiler of the twist beyond a hint).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Boy} from '../components/characters/Cast';
import {AtDesk, HatOverHedge, InVan, Passing} from '../scenes/common';
import {Stage} from '../stick/kit';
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
	const pop: React.CSSProperties = {filter: 'brightness(1.25) contrast(1.12) saturate(1.2)'};
	if (v === 'A') {
		// the white hat gliding along the top of the hedge; the boy in the yard staring up at it
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={pop}>
					<Stage set="yard_day" z={1.55} f={[1230, 600]} t={0}>
						<HatOverHedge f={0} t={0} t0={0} t1={1} x0={1380} x1={1380} />
						<Boy x={930} y={1210} s={2.7} frame={0} turn={0.25} look={[0.7, -0.9]} eyes="wide" brows="worried" mouth="o" arms="down" idle={false} child />
					</Stage>
				</AbsoluteFill>
				<Words x={50} y={40} rot={-3} lines={[{t: 'PO...', c: '#fff', size: 170}, {t: 'PO...', c: '#fff', size: 170}, {t: 'PO...', c: '#ff3b30', size: 190}]} />
			</AbsoluteFill>
		);
	}
	if (v === 'B') {
		// the end: Kenta standing up from his desk and not stopping; his shadow on the wall wears the hat
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={pop}>
					<Stage set="apartment_night" z={1.12} f={[830, 500]} t={0} light="lamp">
						<AtDesk f={0} t={0} letter="down" drawer={1} stand={3.4} shadowHat={1} p={{mouth: 'faint', look: [0.2, 0.6], eyes: 'dot', idle: false}} />
					</Stage>
				</AbsoluteFill>
				<Words x={50} y={60} rot={3} align="right" lines={[{t: 'HE CAME', c: '#fff', size: 165}, {t: 'BACK', c: '#fff', size: 165}, {t: 'WRONG', c: '#ff3b30', size: 200}]} />
			</AbsoluteFill>
		);
	}
	// C: in the van, the uncles with their eyes shut, the boy under the blanket, and her outside the window keeping pace
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={pop}>
				<Stage set="van_inside" z={1.45} f={[700, 470]} t={0}>
					<Passing t={0.3} f={0} speed={0.8} her={1} />
					<InVan f={0} t={0} blanket={1} driver={false} />
				</Stage>
			</AbsoluteFill>
			<Words x={50} y={600} rot={-3} align="right" lines={[{t: "DON'T", c: '#fff', size: 180}, {t: 'LOOK', c: '#ff3b30', size: 210}]} />
		</AbsoluteFill>
	);
};
