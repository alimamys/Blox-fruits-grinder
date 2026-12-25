// Scene id (src/data/timeline.ts) -> component.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Back} from './Back';
import {Dare} from './Dare';
import {Doors} from './Doors';
import {Game} from './Game';
import {Onea} from './Onea';
import {Open} from './Open';
import {Ten} from './Ten';
import {Tower} from './Tower';
import {Years} from './Years';

const Black: React.FC = () => <AbsoluteFill style={{background: '#000'}} />;

export const SCENE_COMPONENTS: Record<string, React.FC> = {
	open: Open,
	tower: Tower,
	dare: Dare,
	game: Game,
	ten: Ten,
	back: Back,
	doors: Doors,
	years: Years,
	onea: Onea,
	end: Black,
};
