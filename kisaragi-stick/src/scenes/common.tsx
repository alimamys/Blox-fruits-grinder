// Shared staging for "Kisaragi Station": where people stand on each plate and at what size, and the things drawn over
// the plates in every shot of a place (the station name board, the clock, the lamp; the car's dashboard edge).
import React from 'react';
import {LampGlow, PlateCut, StationClock, StationSign} from '../stick/kisaragi';
import {GEO} from '../stick/kit';

export const PL = GEO.plat;
export const LG = GEO.long;
export const AL = GEO.along;
export const CAR = GEO.car;
export const CAB = GEO.cab;
export const APT = GEO.apt;
export const BED = GEO.bed;
export const ROAD = GEO.road;
export const DAY = GEO.day;

/** person scale on the straight-on platform (a shelter is about 2.4 m) */
export const PLAT_S = 0.82;
/** person scale on the lengthways platform, by the y of the feet */
export const longS = (y: number) => Math.max(0.12, (y - LG.horizon) * LG.k);
/** person scale down the carriage aisle, by the y of the feet */
export const alongS = (y: number) => Math.max(0.2, (y - AL.horizon) * AL.k);

/** sitting on the carriage bench (side-on): feet on the floor in front of it */
export const BENCH = {y: 885, s: 1.45, seatH: 128};
/** at home: sitting on the floor cushion by the low table; and in 2004, on the bed */
export const HOME = {x: 1560, y: 862, s: 1.55};
export const BEDSIT = {x: 1500, y: 885, s: 1.55, seatH: 128};
/** inside the car: people at their seats (head at the headrest), cut off by the dashboard */
export const CAB_S = 2.35;
export const CAB_SEAT = 90;
/** feet y for a seated person whose head centre is at hy (hip 142 units under the head, feet seatH under the hip) */
export const cabY = (hy: number) => hy + (142 + CAB_SEAT) * CAB_S;

/** the station: name board, clock and buzzing lamp over the straight-on platform plate */
export const Station: React.FC<{frame: number}> = ({frame}) => (
	<g>
		<StationSign r={PL.board} frame={frame} />
		<StationClock c={PL.clock} />
		<LampGlow x={PL.lamp[0]} y={PL.lamp[1]} frame={frame} floorY={PL.feet} r={300} />
	</g>
);

/** the lamp on the lengthways platform */
export const LongLamp: React.FC<{frame: number}> = ({frame}) => <LampGlow x={LG.lamp[0]} y={LG.lamp[1]} frame={frame} floorY={650} r={210} />;

/** the dashboard edge, drawn again in front of the people in the car */
export const Dash: React.FC = () => <PlateCut plate="car_inside" r={[0, CAB.dash - 8, 1920, 1080]} />;
