// Scene id (src/data/timeline.ts) -> component.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {After} from './After';
import {Convoy} from './Convoy';
import {Dinner} from './Dinner';
import {Hedge} from './Hedge';
import {Letter} from './Letter';
import {Open} from './Open';
import {River} from './River';
import {Room} from './Room';
import {Rule} from './Rule';
import {Village} from './Village';

const Black: React.FC = () => <AbsoluteFill style={{background: '#000'}} />;

export const SCENE_COMPONENTS: Record<string, React.FC> = {
	open: Open,
	village: Village,
	river: River,
	hedge: Hedge,
	dinner: Dinner,
	room: Room,
	convoy: Convoy,
	after: After,
	letter: Letter,
	rule: Rule,
	end: Black,
};
