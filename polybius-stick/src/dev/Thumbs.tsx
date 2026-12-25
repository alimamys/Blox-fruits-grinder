// Thumbnails for "Polybius", in the look of the other stick films: bright, big cartoon faces, 1-3 words.
// Each shows a real moment of the film (no spoiler of the twist beyond a hint).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DannyKid} from '../components/characters/Cast';
import {Cabinet, FEET, KID} from '../scenes/common';
import {PrintoutUI, ScreenUI} from '../stick/polybius';
import {Person} from '../stick/goat';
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
		// the black cabinet glowing in the dark arcade; Danny, twelve, can't look away
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={pop}>
					<Stage set="arcade_night" z={2.1} f={[1560, 520]} t={0}>
						<Cabinet t={3.2} frame={0} />
						<Person is={DannyKid} name="danny" x={1500} y={FEET + 20} s={KID} frame={0} turn={0.45} look={[1, -0.3]} eyes="wide" brows="raised" mouth="o" arms="down" noqa />
					</Stage>
				</AbsoluteFill>
				<Words x={50} y={70} rot={-3} lines={[{t: "DON'T", c: '#fff', size: 190}, {t: 'PLAY IT', c: '#ff3b30', size: 190}]} />
			</AbsoluteFill>
		);
	}
	if (v === 'B') {
		// the printout: every line crossed out but one, circled in red
		return (
			<AbsoluteFill style={{background: '#0a0d14'}}>
				<AbsoluteFill style={{...pop, transform: 'translateX(330px)'}}>
					<PrintoutUI f={40} d={100} frame={0} circle={1} zoom={1.05} />
				</AbsoluteFill>
				<Words x={50} y={170} rot={-4} lines={[{t: 'THEY', c: '#fff', size: 190}, {t: 'CHOSE', c: '#ffcc00', size: 190}, {t: 'ME', c: '#ff3b30', size: 230}]} />
			</AbsoluteFill>
		);
	}
	// the game: shapes spinning down the tunnel
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={pop}>
				<ScreenUI f={20} d={60} t={2.2} zoom={1.05} />
			</AbsoluteFill>
			<Words x={60} y={60} rot={-3} lines={[{t: 'CAN YOU', c: '#fff', size: 170}, {t: 'READ IT?', c: '#ff3b30', size: 190}]} />
		</AbsoluteFill>
	);
};
