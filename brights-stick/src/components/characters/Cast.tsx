// The cast of "The Brights" as code-drawn stick figures (the look of the earlier stick films): round heads, dot eyes,
// thick hand-drawn outlines, flat colours. Route 33, Ohio: one rainy night in 1994, and the family today.
import React from 'react';
import {StickPerson, type StickProps} from './StickPerson';

type P = Omit<StickProps, 'palette'> & {palette?: StickProps['palette']};
const mk = (base: Partial<StickProps> & {palette: StickProps['palette']}) => {
	const C: React.FC<P> = (p) => <StickPerson {...base} {...p} palette={p.palette ?? base.palette} />;
	return C;
};

export const PAL = {
	amy: {skin: '#f1d3b6', shirt: '#6a8fb3', pants: '#2f3a4c', hair: '#6b4a32', shoes: '#3a2e26'},
	carol: {skin: '#f2d4b8', shirt: '#f0e6d2', pants: '#2f5f7a', hair: '#c9a24a', shoes: '#f4f2ee'},
	carolNow: {skin: '#ecccae', shirt: '#9a6a7a', pants: '#3b3640', hair: '#b9a48a', shoes: '#3a302a'},
	ray: {skin: '#e7bf98', shirt: '#9a3a32', pants: '#36435a', hair: '#5a4632', shoes: '#4a3424'},
	rayNow: {skin: '#e3bb96', shirt: '#7a3a34', pants: '#3a3f4c', hair: '#a8a29a', shoes: '#4a3424'},
	leon: {skin: '#8a5a3c', shirt: '#f4f2ec', pants: '#e8e6e0', hair: '#2a2420', shoes: '#2a2622'},
	deputy: {skin: '#e3c3a2', shirt: '#8a7a5a', pants: '#4a4232', hair: '#3a3634', shoes: '#151515'},
};

/** Amy, about thirty, today: a blue sweater, jeans, brown hair in a ponytail */
export const Amy = mk({female: true, hair: 'ponytail', seed: 41, palette: PAL.amy});
/** Carol at twenty-three, in 1994: the diner's white uniform blouse, blonde hair up in a bun */
export const Carol = mk({female: true, hair: 'bun', seed: 42, palette: PAL.carol});
/** Carol today, in her fifties: a plum cardigan, greying hair */
export const CarolNow = mk({female: true, hair: 'medium', seed: 42, palette: PAL.carolNow});
/** Ray, the trucker, in 1994: big, a red flannel shirt, a cap, a moustache-and-beard; always smiling */
export const Ray = mk({hair: 'short', seed: 43, palette: PAL.ray, beard: '#5a4632'});
/** Ray today: grey hair and beard, no cap */
export const RayNow = mk({hair: 'grayShort', seed: 43, palette: PAL.rayNow, beard: '#b0aaa2'});
/** Leon, the cook: older, quiet, in his kitchen whites */
export const Leon = mk({hair: 'buzz', seed: 44, palette: PAL.leon, beard: '#5a5450'});
/** the county deputy: a khaki uniform and a stetson; seen once */
export const Deputy = mk({hair: 'short', seed: 45, palette: PAL.deputy, hat: 'stetson', idle: false});
