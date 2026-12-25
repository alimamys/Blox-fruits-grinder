// Edit selection.
//
// 'short' - the YouTube cut (default, ~10 min): every line of the script, with pauses
//           tightened and silent beats shortened so it never stops moving. Lines can be
//           dropped here if the voiced cut runs long (see the candidates below).
// 'full'  - every line at its written pacing, all beats at full length.
//
// Compositions: Kisaragi (short) and KisaragiFull (full).
export type EditMode = 'full' | 'short';

/**
 * Voice lines dropped from the short edit . Shots cut on a dropped line fall away; the previous shot runs on.
 */
export const CUT_IN_SHORT = new Set<string>([]);

/** Scenes left out of the short edit. */
export const SCENES_CUT_IN_SHORT = new Set<string>([]);

/** Silent beats held for a shorter time in the short edit (seconds). */
export const SHORT_BEAT_HOLD: Record<string, number> = {};

/** Lines whose pause after them is a deliberate dramatic hold - kept (up to 0.9 s). */
export const DRAMATIC_PAUSE = new Set<string>([
	'dk_003_tonight',
	'dk_006_forty',
	'hr_004_asleep',
	'hr_005_door',
	'dk_008_lookedup',
	'hr_009_drums',
	'hr_012_worry',
	'dk_012_capitals',
	'hr_014_kind',
	'dk_013_lastthing',
	'dk_020_anniversary',
	'co_001_kisaragi',
	'dk_023_there',
	'dk_024_forty',
	'hr_016_youknow',
	'hr_017_kind2',
	'dk_029_iwas',
	'hr_019_name',
	'dk_032_looked',
	'dk_036_driving',
	'dk_039_someone',
	'dk_040_sorry',
]);

/** Pause after a line in the short edit. */
export const shortPause = (id: string, pause: number) => (DRAMATIC_PAUSE.has(id) ? Math.min(pause, 1.0) : Math.min(pause, 0.4));

/** Silence after a scene's last step in the short edit. */
export const shortTail = (tail: number) => Math.min(tail, 0.2);
