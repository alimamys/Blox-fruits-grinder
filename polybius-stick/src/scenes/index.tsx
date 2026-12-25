// Scene id (src/data/timeline.ts) -> component.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ArcadeScene} from './Arcade';
import {GameScene} from './Game';
import {GoneScene} from './Gone';
import {OneScene} from './One';
import {Open} from './Open';
import {SickScene} from './Sick';
import {StillScene} from './Still';
import {SuitsScene} from './Suits';

const Black: React.FC = () => <AbsoluteFill style={{background: '#000'}} />;

export const SCENE_COMPONENTS: Record<string, React.FC> = {
	open: Open,
	arcade: ArcadeScene,
	game: GameScene,
	sick: SickScene,
	suits: SuitsScene,
	gone: GoneScene,
	one: OneScene,
	still: StillScene,
	end: Black,
};
