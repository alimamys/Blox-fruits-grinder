// Scene id (src/data/timeline.ts) -> component.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Drive} from './Drive';
import {Ending} from './Ending';
import {Girl} from './Girl';
import {Grave} from './Grave';
import {House} from './House';
import {Memory} from './Memory';
import {Morning} from './Morning';
import {Open} from './Open';
import {Road} from './Road';
import {Station} from './Station';
import {Truth} from './Truth';

const Black: React.FC = () => <AbsoluteFill style={{background: '#000'}} />;

export const SCENE_COMPONENTS: Record<string, React.FC> = {
	open: Open,
	road: Road,
	girl: Girl,
	drive: Drive,
	station: Station,
	house: House,
	morning: Morning,
	grave: Grave,
	memory: Memory,
	truth: Truth,
	ending: Ending,
	end: Black,
};
