// A character sheet for checking the cast at a glance (npx remotion still Sheet).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Danny, DannyKid, Kev, Marcy, Mom, Pike, Suit, Suit2, Tyler} from '../components/characters/Cast';

export const SHEET_FRAMES = 1;

export const Sheet: React.FC = () => (
	<AbsoluteFill style={{background: '#efece4'}}>
		<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
			<rect x={0} y={900} width={1920} height={180} fill="#cfc8b8" />
			<DannyKid x={150} y={920} s={1.9} frame={0} />
			<Kev x={330} y={920} s={1.9} frame={0} />
			<Marcy x={510} y={920} s={1.9} frame={0} />
			<Pike x={720} y={920} s={1.4} frame={0} />
			<Suit x={940} y={920} s={1.45} frame={0} />
			<Suit2 x={1150} y={920} s={1.45} frame={0} />
			<Mom x={1360} y={920} s={1.38} frame={0} />
			<Danny x={1580} y={920} s={1.45} frame={0} />
			<Tyler x={1790} y={920} s={1.9} frame={0} />
		</svg>
	</AbsoluteFill>
);
