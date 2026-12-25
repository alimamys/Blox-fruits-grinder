// A character sheet for checking the cast at a glance (npx remotion still Sheet).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Guard, Jiho, Minjun, MumCoat, MumHome, MumOld} from '../components/characters/Cast';

export const SHEET_FRAMES = 1;

export const Sheet: React.FC = () => (
	<AbsoluteFill style={{background: '#efece4'}}>
		<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
			<rect x={0} y={900} width={1920} height={180} fill="#cfc8b8" />
			<Minjun x={220} y={920} s={1.6} frame={0} />
			<MumHome x={520} y={920} s={1.45} frame={0} />
			<MumCoat x={820} y={920} s={1.45} frame={0} />
			<MumOld x={1120} y={920} s={1.45} frame={0} brows="sad" />
			<Jiho x={1420} y={920} s={1.6} frame={0} />
			<Guard x={1720} y={920} s={1.5} frame={0} />
		</svg>
	</AbsoluteFill>
);
