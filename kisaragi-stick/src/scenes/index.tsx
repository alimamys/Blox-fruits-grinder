// Scene id (src/data/timeline.ts) -> component.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Knows} from './Knows';
import {Man} from './Man';
import {Open} from './Open';
import {Road} from './Road';
import {Same} from './Same';
import {StationScene} from './Station';
import {Still} from './Still';
import {TrainScene} from './Train';
import {Years} from './Years';

const Black: React.FC = () => <AbsoluteFill style={{background: '#000'}} />;

export const SCENE_COMPONENTS: Record<string, React.FC> = {
	open: Open,
	train: TrainScene,
	station: StationScene,
	man: Man,
	years: Years,
	same: Same,
	knows: Knows,
	road: Road,
	still: Still,
	end: Black,
};
