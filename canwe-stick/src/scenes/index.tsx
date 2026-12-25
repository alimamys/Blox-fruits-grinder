// Scene id (src/data/timeline.ts) -> component.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Farm} from './Farm';
import {Harlans} from './Harlans';
import {Knock} from './Knock';
import {Morning} from './Morning';
import {Night} from './Night';
import {No} from './No';
import {Open} from './Open';
import {Still} from './Still';

const Black: React.FC = () => <AbsoluteFill style={{background: '#000'}} />;

export const SCENE_COMPONENTS: Record<string, React.FC> = {
	open: Open,
	farm: Farm,
	knock: Knock,
	no: No,
	night: Night,
	morning: Morning,
	harlans: Harlans,
	still: Still,
	end: Black,
};
