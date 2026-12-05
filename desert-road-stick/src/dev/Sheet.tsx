// Dev only: the cast line-up and set checks.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Attendant, Faisal, JACKET, Mariam, Mother, YoungFaisal} from '../components/characters/Cast';
import {InCar, Photo} from '../scenes/common';
import {Stage} from '../stick/kit';
import {FoldedJacket} from '../stick/props';

export const SHEET_FRAMES = 3;

export const Sheet: React.FC = () => {
	const i = useCurrentFrame();
	if (i === 0)
		return (
			<AbsoluteFill style={{background: '#6f7f99'}}>
				<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
					<rect x={0} y={900} width={1920} height={180} fill="#5a4a3a" />
					<Faisal x={220} y={900} s={1.8} frame={40} open={JACKET} />
					<Faisal x={520} y={900} s={1.8} frame={40} turn={0.7} />
					<YoungFaisal x={820} y={900} s={1.8} frame={40} />
					<Mariam x={1100} y={900} s={1.8} frame={40} />
					<Mariam x={1340} y={900} s={1.8} frame={40} open={JACKET} turn={-0.6} />
					<Mother x={1580} y={900} s={1.8} frame={40} />
					<Attendant x={1800} y={900} s={1.8} frame={40} />
					<FoldedJacket x={1100} y={1040} s={1} />
				</svg>
			</AbsoluteFill>
		);
	if (i === 1)
		return (
			<Stage set="car_inside_night" z={1} f={[960, 540]} t={1}>
				<InCar f={40} t={1} />
			</Stage>
		);
	return (
		<Stage set="majlis_old" z={1} f={[960, 540]} t={1} light="dim">
			<Photo f={40} />
			<Mother x={520} y={832} s={1.7} pose="sit" frame={40} look={[1, 0]} />
			<Faisal x={1390} y={832} s={1.7} pose="sit" frame={40} look={[-1, 0]} />
		</Stage>
	);
};
