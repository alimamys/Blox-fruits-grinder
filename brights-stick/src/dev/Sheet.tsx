// A character sheet for checking the cast at a glance (npx remotion still Sheet).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Amy, Carol, CarolNow, Deputy, Leon, Ray, RayNow} from '../components/characters/Cast';

export const SHEET_FRAMES = 1;

export const Sheet: React.FC = () => (
	<AbsoluteFill style={{background: '#efece4'}}>
		<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
			<rect x={0} y={900} width={1920} height={180} fill="#cfc8b8" />
			<Amy x={200} y={920} s={1.55} frame={0} />
			<Carol x={430} y={920} s={1.52} frame={0} />
			<CarolNow x={680} y={920} s={1.5} frame={0} />
			<Ray x={930} y={920} s={1.72} frame={0} mouth="grin" />
			<RayNow x={1180} y={920} s={1.7} frame={0} />
			<Leon x={1430} y={920} s={1.6} frame={0} />
			<Deputy x={1680} y={920} s={1.62} frame={0} />
		</svg>
	</AbsoluteFill>
);
