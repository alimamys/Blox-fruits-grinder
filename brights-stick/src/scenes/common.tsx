// Shared staging for "The Brights": where people stand on each plate and at what size, and the things drawn over the
// plates in every shot of a place (the diner's sign, the counter in front of Carol, the car seats in front of people).
import React from 'react';
import {PlateCut} from '../stick/brights';
import {GEO} from '../stick/kit';

export const KIT = GEO.kitchen;
export const DIN = GEO.diner;
export const OUT = GEO.out;
export const HW = GEO.hw;
export const CAB = GEO.cab;
export const CAB2 = GEO.cab2;
export const HOUSE = GEO.house;
export const DITCH = GEO.ditch;
export const BARN = GEO.barn;
export const CLOSED = GEO.closed;

/** standing in the kitchen (a door is ~2 m: 640 px -> a person ~ 0.98) */
export const KIT_S = 1.7;
/** in the diner: behind the counter (Carol) and on a stool (Ray) */
export const DIN_S = 0.96;
/** a person outside the diner by the payphone (the building is far) */
export const OUT_S = 0.42;
/** at the farmhouse */
export const HOUSE_S = 0.5;

/** the counter front drawn again in front of Carol (she stands behind it) */
export const Counter: React.FC = () => <PlateCut plate="diner_night" r={[0, DIN.counterTop - 4, DIN.counterX, DIN.counterFront + 20]} />;
/** the front seats drawn again in front of anyone on the back seat */
export const FrontSeats: React.FC<{plate?: 'car_back' | 'car_back_day'}> = ({plate = 'car_back'}) => {
	const c = plate === 'car_back' ? CAB : CAB2;
	return (
		<g>
			<PlateCut plate={plate} r={[c.left[0], c.left[1], c.left[2], 1080]} />
			<PlateCut plate={plate} r={[c.back[2], c.left[1], 1920, 1080]} />
			<PlateCut plate={plate} r={[0, c.dash, 1920, 1080]} />
		</g>
	);
};
