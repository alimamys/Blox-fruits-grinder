// The cast of "Can We Come In?" as code-drawn stick figures (the look of the earlier stick films): round heads, dot
// eyes, thick hand-drawn outlines, flat colours. A farmhouse in Montana, January 2003, and a kitchen today.
import React from 'react';
import {StickPerson, type StickProps} from './StickPerson';

type P = Omit<StickProps, 'palette'> & {palette?: StickProps['palette']};
const mk = (base: Partial<StickProps> & {palette: StickProps['palette']}) => {
	const C: React.FC<P> = (p) => <StickPerson {...base} {...p} palette={p.palette ?? base.palette} />;
	return C;
};

export const PAL = {
	sarah: {skin: '#efcfb4', shirt: '#b8433f', pants: '#34405a', hair: '#7a4a26', shoes: '#3b302a'},
	sarahNow: {skin: '#e8c6aa', shirt: '#5d6b7d', pants: '#2c3140', hair: '#6c4224', shoes: '#2a2626'},
	dale: {skin: '#f0d0b6', shirt: '#6f7f5e', pants: '#3b3a44', hair: '#d8b468', shoes: '#4a3a30'},
	// the children: twenty-year-old clothes, pale, no colour in the cheeks
	boy: {skin: '#d9cfc6', shirt: '#4f6f8f', pants: '#5a4a3c', hair: '#3c2c20', shoes: '#2a2222'},
	girl: {skin: '#dcd2c9', shirt: '#9a6f86', pants: '#4b4553', hair: '#4a3424', shoes: '#2a2222'},
	sheriff: {skin: '#dcb08e', shirt: '#b49a6a', pants: '#4a4232', hair: '#8f8a80', shoes: '#1d1b18'},
};

/** Sarah at sixteen: a red sweater, jeans, brown hair in a ponytail */
export const Sarah = mk({female: true, hair: 'ponytail', seed: 21, palette: PAL.sarah});
/** Sarah now, late thirties: a grey-blue cardigan, the same brown hair, shoulder length */
export const SarahNow = mk({female: true, hair: 'medium', seed: 22, palette: PAL.sarahNow, open: '#4a5666'});
/** Mrs Dale: a long green winter coat, fair hair in a bun */
export const Dale = mk({female: true, hair: 'bun', seed: 23, palette: PAL.dale, longCoat: true});
/** Mrs Dale the next morning: the same coat, open, a cream sweater under it */
export const DaleMorning = mk({female: true, hair: 'bun', seed: 23, palette: {...PAL.dale, shirt: '#e6dcc6'}, open: '#6f7f5e'});
/** the boy behind the glass: about ten, a striped shirt from another decade, pale; black eyes */
export const Boy = mk({hair: 'short', seed: 24, palette: PAL.boy, stripe: '#c9d3dc', eyes: 'black', pale: 0.35, idle: false});
/** the girl behind the glass: about ten, a faded mauve dress, long hair; black eyes */
export const Girl = mk({female: true, hair: 'long', seed: 25, palette: PAL.girl, robe: {color: '#9a6f86', to: 'ankle', flare: 0.15}, eyes: 'black', pale: 0.35, idle: false});
/** the county sheriff: about fifty, a tan uniform shirt and a wide hat */
export const Sheriff = mk({hair: 'grayShort', seed: 26, palette: PAL.sheriff, mustache: '#8f8a80', wrinkles: true, hat: 'stetson', badge: true});
