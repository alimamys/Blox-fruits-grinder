// Thumbnails for "The Brights", in the look of the other stick films: bright, big cartoon faces, 1-3 words.
// Each shows a real moment of the film (no spoiler of the twist beyond a hint).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CAB2} from '../scenes/common';
import {BackSeatLeon, CarolDriving, Highway} from '../scenes/Drive';
import {Fog, MirrorUI} from '../stick/brights';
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
	const pop: React.CSSProperties = {filter: 'brightness(1.2) contrast(1.12) saturate(1.2)'};
	if (v === 'A') {
		// the truck on her bumper, brights full on, on the wet highway
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={pop}>
					<Stage set="highway_night" z={1.9} f={[880, 760]} t={0}>
						<Highway f={0} t={0.4} carX={1060} truckGap={40} brights={1} />
					</Stage>
				</AbsoluteFill>
				<Words x={50} y={60} rot={-3} align="right" lines={[{t: 'DO NOT', c: '#fff', size: 170}, {t: 'PULL OVER', c: '#ffcc00', size: 170}]} />
			</AbsoluteFill>
		);
	}
	if (v === 'B') {
		// the mirror: the shape sitting up on the back seat, and her eyes
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={{...pop, transform: 'translateY(120px)'}}>
					<MirrorUI f={20} d={60} frame={0} t={0} plate="car_back" focus={[960, 430]} zoom={1.25} flash={0.15} inside={<BackSeatLeon f={0} k={1} dark={0.35} />} />
				</AbsoluteFill>
				<Words x={50} y={40} rot={-3} lines={[{t: 'CHECK THE', c: '#fff', size: 150}, {t: 'BACKSEAT', c: '#ff3b30', size: 190}]} />
			</AbsoluteFill>
		);
	}
	// the fogged back window and the writing, read in the mirror
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={pop}>
				<MirrorUI f={20} d={60} frame={0} t={0} plate="car_back_day" focus={[952, 320]} zoom={1.55} eyes="amy" rain={false} inside={<Fog r={CAB2.rear} fog={1} ink={1} frame={0} />} />
			</AbsoluteFill>
			<Words x={50} y={790} rot={-3} lines={[{t: "IT'S HIM", c: '#ff3b30', size: 200}]} />
		</AbsoluteFill>
	);
};
export const UNUSED = CarolDriving;
