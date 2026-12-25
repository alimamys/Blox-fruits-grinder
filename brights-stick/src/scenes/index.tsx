// Scene id (src/data/timeline.ts) -> component.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CarScene} from './Car';
import {DinerScene} from './Diner';
import {DriveScene} from './Drive';
import {Hero} from './Hero';
import {MomScene} from './Mom';
import {Open} from './Open';
import {RouteScene} from './Route';
import {WindowScene} from './Window';

const Black: React.FC = () => <AbsoluteFill style={{background: '#000'}} />;

export const SCENE_COMPONENTS: Record<string, React.FC> = {
	open: Open,
	diner: DinerScene,
	drive: DriveScene,
	hero: Hero,
	car: CarScene,
	window: WindowScene,
	mom: MomScene,
	route: RouteScene,
	end: Black,
};
