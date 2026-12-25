// Edit selection.
//
// 'short' - the YouTube cut (default, ~10 min): every line of the script, with pauses
//           tightened and silent beats shortened so it never stops moving. Lines can be
//           dropped here if the voiced cut runs long (see the candidates below).
// 'full'  - every line at its written pacing, all beats at full length.
//
// Compositions: Elevator (short) and ElevatorFull (full).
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
	'mj_002_rules',
	'mj_006_one',
	'mj_012_last',
	'mj_016_waited',
	'mj_019_five',
	'mj_024_shouted',
	'mj_026_phone',
	'mj_026c_yes',
	'mj_009c_read',
	'mj_032_rule',
	'mj_034_reflection',
	'mj_037_coat',
	'mj_039_back',
	'mj_043_foot',
	'mj_044_hospital',
	'mj_046_knows',
	'mum_002_home',
	'mj_047_sorry',
]);

/** Pause after a line in the short edit. */
export const shortPause = (id: string, pause: number) => (DRAMATIC_PAUSE.has(id) ? Math.min(pause, 1.0) : Math.min(pause, 0.4));

/** Silence after a scene's last step in the short edit. */
export const shortTail = (tail: number) => Math.min(tail, 0.2);
