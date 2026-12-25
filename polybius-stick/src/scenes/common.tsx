// Shared staging for "Polybius": where people stand on each plate and at what size, and the things drawn over the
// plates in every shot of a place (the black cabinet in the arcade's back corner, the counter in front of Mr Pike).
import React from 'react';
import {BlackCabinet, PlateCut} from '../stick/polybius';
import {GEO} from '../stick/kit';

export const ARC = GEO.arc;
export const KEV = GEO.kev;
export const BOY = GEO.boy;
export const BUS = GEO.bus;
export const HOUSE = GEO.house;
export const WHITE = GEO.white;
export const OFFICE = GEO.office;

/** in the arcade: feet line in front of the cabinets; adult and child scales (a cabinet is ~1.75 m) */
export const FEET = 792;
export const ADULT = 1.4;
export const KID = 1.9;

/** the black cabinet in the arcade's back corner */
export const Cabinet: React.FC<{t: number; frame: number; flash?: number; open?: number; paper?: number; glow?: number}> = (p) => <BlackCabinet r={ARC.black} {...p} />;
/** the change counter drawn again in front of Mr Pike */
export const Counter: React.FC<{plate?: string}> = ({plate = 'arcade_day'}) => <PlateCut plate={plate} r={[ARC.counter[0] - 10, ARC.counter[1] - 4, ARC.counter[2] + 14, ARC.counter[3] + 6]} />;
/** the pinball table drawn again in front of anyone hiding behind it */
export const Pinball: React.FC<{plate?: string}> = ({plate = 'arcade_night'}) => <PlateCut plate={plate} r={[ARC.pinball[0], ARC.pinball[1], ARC.pinball[2], ARC.pinball[3]]} />;
/** the clean square on the dirty carpet where the cabinet stood */
export const CleanSquare: React.FC = () => <polygon points="1610,728 1860,728 1890,770 1585,770" fill="#b48ad0" opacity={0.45} />;
