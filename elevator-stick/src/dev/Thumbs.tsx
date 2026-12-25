// Thumbnails for "The Elevator Game", in the look of the other stick films: bright, big cartoon faces, 1-3 words.
// Each shows a real moment of the film (no spoiler of the twist beyond a hint).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Minjun} from '../components/characters/Cast';
import {FrontWall, InLift} from '../scenes/common';
import {Stage} from '../stick/kit';
import {Reflection} from '../stick/lift';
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
	const pop: React.CSSProperties = {filter: 'brightness(1.2) contrast(1.12) saturate(1.2)'};
	if (v === 'A') {
		// the lift: him at the front, eyes wide; behind him the grey coat, her face in shadow
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={pop}>
					<Stage set="lift_inside" z={1.75} f={[850, 560]} t={0} light="lift">
						<InLift f={0} t={0} floor={5} her="veiled" boy={{eyes: 'wide', brows: 'worried', mouth: 'o', sweat: true, idle: false}} />
					</Stage>
				</AbsoluteFill>
				<Words x={50} y={60} rot={-3} lines={[{t: "DON'T", c: '#fff', size: 200}, {t: 'LOOK', c: '#ff3b30', size: 230}]} />
			</AbsoluteFill>
		);
	}
	if (v === 'B') {
		// the steel doors: in the reflection, the woman standing behind him
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={pop}>
					<Stage set="lift_doors" z={1.45} f={[1080, 520]} t={0} light="lift">
						<FrontWall f={0} open={0} floor={5} glass={0.95} mirror={<Reflection frame={0} cx={957} floor={960} s={1.9} />} />
					</Stage>
				</AbsoluteFill>
				<Words x={50} y={70} rot={3} align="right" lines={[{t: 'WHO', c: '#fff', size: 190}, {t: 'GOT IN?', c: '#ffcc00', size: 175}]} />
			</AbsoluteFill>
		);
	}
	// floor ten: the same corridor, every door open, a red sky
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={pop}>
				<Stage set="corridor_red" z={1.25} f={[900, 600]} t={0}>
					<Minjun x={860} y={1040} s={2.3} frame={0} turn={0.2} look={[0.6, 0]} eyes="wide" brows="worried" mouth="o" arms="down" idle={false} />
				</Stage>
			</AbsoluteFill>
			<Words x={60} y={50} rot={-3} align="right" lines={[{t: 'FLOOR', c: '#fff', size: 170}, {t: '10', c: '#ff3b30', size: 280}]} />
		</AbsoluteFill>
	);
};
