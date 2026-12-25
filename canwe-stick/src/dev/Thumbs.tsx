// Thumbnails for "Can We Come In?", in the look of the other stick films: bright, big cartoon faces, 1-3 words.
// Each shows a real moment of the film (no spoiler of the twist beyond a hint).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Sarah} from '../components/characters/Cast';
import {BackGlass, CloseGlass, closeHead, KIT} from '../scenes/common';
import {Baby, Tall} from '../stick/canwe';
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
	const pop: React.CSSProperties = {filter: 'brightness(1.15) contrast(1.12) saturate(1.2)'};
	const bh = closeHead('boy');
	if (v === 'A') {
		// the wiped spot on the frosted glass: two children's faces, their eyes completely black
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={pop}>
					<Stage set="glass_close" z={1.3} f={[960, 600]} t={0}>
						<CloseGlass f={0} id="tA" wipe={{x: 960, y: bh.y + 10, r: 560, k: 1}} boy={{idle: false}} girl={{idle: false}} />
					</Stage>
				</AbsoluteFill>
				<Words x={50} y={40} rot={-3} lines={[{t: 'CAN WE', c: '#fff', size: 170}, {t: 'COME IN?', c: '#ff3b30', size: 190}]} />
			</AbsoluteFill>
		);
	}
	if (v === 'B') {
		// the warm kitchen at night: Sarah with the baby, staring at the frosted door; two small shapes behind it
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={pop}>
					<Stage set="kitchen_night" z={1.6} f={[1380, 560]} t={0}>
						<BackGlass f={0} id="tB" />
						<Sarah x={1250} y={KIT.y} s={KIT.sarah} frame={0} turn={0.5} look={[1, -0.2]} eyes="wide" brows="worried" mouth="o" arms="hug" idle={false} />
						<Baby x={1268} y={KIT.y - 175 * KIT.sarah} s={1.05} frame={0} />
					</Stage>
				</AbsoluteFill>
				<Words x={50} y={50} rot={-3} lines={[{t: "DON'T", c: '#fff', size: 190}, {t: 'OPEN IT', c: '#ffcc00', size: 190}]} />
			</AbsoluteFill>
		);
	}
	// the frosted glass: two small shapes, and behind them something much taller, bending down
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={pop}>
				<Stage set="glass_close" z={1.0} f={[960, 540]} t={0}>
					<CloseGlass f={0} id="tC" blur={12} dark="#56617a" behind={<Tall x={1000} y={1800} s={2.0} bend={0.7} frame={0} />} />
				</Stage>
			</AbsoluteFill>
			<Words x={60} y={50} rot={-3} align="right" lines={[{t: 'WHAT IS', c: '#fff', size: 150}, {t: 'BEHIND', c: '#ff3b30', size: 190}, {t: 'THEM?', c: '#ff3b30', size: 190}]} />
		</AbsoluteFill>
	);
};
