// Thumbnails for "Kisaragi Station", in the look of the other stick films: bright, big cartoon faces, 1-3 words.
// Each shows a real moment of the film (no spoiler of the twist beyond a hint).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Daichi, Haruka} from '../components/characters/Cast';
import {CAB, CAB_S, CAB_SEAT, cabY, Dash, PL, Station} from '../scenes/common';
import {PhoneUI, TunnelLights} from '../stick/kisaragi';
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
		// the tiny platform under its one light: きさらぎ KISARAGI, and Haruka alone with her phone
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={pop}>
					<Stage set="platform_night" z={1.75} f={[760, 520]} t={0}>
						<Station frame={0} />
						<Haruka x={980} y={PL.feet} s={0.82} frame={0} turn={0.3} look={[0.6, -0.1]} eyes="wide" brows="worried" mouth="o" arms="holdOne" prop="phone" propGlow="#bfe0ff" idle={false} />
					</Stage>
				</AbsoluteFill>
				<Words x={50} y={640} rot={-3} lines={[{t: 'NO SUCH', c: '#fff', size: 170}, {t: 'STATION', c: '#ff3b30', size: 190}]} />
			</AbsoluteFill>
		);
	}
	if (v === 'B') {
		// his message on the old flip phone, in capitals
		return (
			<AbsoluteFill style={{background: '#000'}}>
				<AbsoluteFill style={{...pop, transform: 'translateX(330px)'}}>
					<PhoneUI f={30} d={60} frame={0} msgs={[{from: 'her', text: "A car just pulled up. A man. He's really nice."}, {from: 'me', text: "DON'T GET IN"}]} battery={1} time="0:01" />
				</AbsoluteFill>
				<Words x={50} y={110} rot={-3} lines={[{t: "DON'T", c: '#fff', size: 200}, {t: 'GET', c: '#ffcc00', size: 200}, {t: 'IN', c: '#ffcc00', size: 200}]} />
			</AbsoluteFill>
		);
	}
	// in the tunnel lights: Haruka looking hard at the driver, as if she almost knows him
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={pop}>
				<Stage set="car_inside" z={1.25} f={[960, 520]} t={0}>
					<Haruka x={CAB.left[0]} y={cabY(CAB.left[1])} s={CAB_S} pose="sit" seatH={CAB_SEAT} frame={0} turn={0.3} look={[1, 0]} eyes="wide" brows="raised" mouth="flat" arms="holdOne" prop="phone" idle={false} />
					<Daichi x={CAB.right[0]} y={cabY(CAB.right[1])} s={CAB_S} pose="sit" seatH={CAB_SEAT} frame={0} turn={0} look={[0, 0.1]} eyes="dot" brows="sad" mouth="flat" arms="down" idle={false} />
					<Dash />
					<TunnelLights t={0.31} />
				</Stage>
			</AbsoluteFill>
			<Words x={50} y={60} rot={-3} align="right" lines={[{t: 'WHO IS', c: '#fff', size: 160}, {t: 'DRIVING?', c: '#ff3b30', size: 180}]} />
		</AbsoluteFill>
	);
};
