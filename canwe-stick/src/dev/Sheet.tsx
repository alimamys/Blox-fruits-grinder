// A character sheet for checking the cast at a glance (npx remotion still Sheet).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Boy, Dale, DaleMorning, Girl, Sarah, SarahNow, Sheriff} from '../components/characters/Cast';
import {Baby} from '../stick/canwe';

export const SHEET_FRAMES = 1;

export const Sheet: React.FC = () => (
	<AbsoluteFill style={{background: '#efece4'}}>
		<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
			<rect x={0} y={900} width={1920} height={180} fill="#cfc8b8" />
			<Sarah x={200} y={920} s={1.6} frame={0} arms="hug" />
			<Baby x={218} y={920 - 175 * 1.6} s={1.05} frame={0} />
			<SarahNow x={460} y={920} s={1.55} frame={0} />
			<Dale x={720} y={920} s={1.66} frame={0} />
			<DaleMorning x={980} y={920} s={1.66} frame={0} />
			<Boy x={1220} y={920} s={1.42} frame={0} />
			<Girl x={1430} y={920} s={1.42} frame={0} />
			<Sheriff x={1700} y={920} s={1.78} frame={0} />
		</svg>
	</AbsoluteFill>
);
