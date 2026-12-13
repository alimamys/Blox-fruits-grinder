// Edit selection.
//
// 'short' - the YouTube cut (default, ~10 min): every line of the script, with pauses
//           tightened and silent beats shortened so it never stops moving. Lines can be
//           dropped here if the voiced cut runs long (see the candidates below).
// 'full'  - every line at its written pacing, all beats at full length.
//
// Compositions: EightFeet (short) and EightFeetFull (full).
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
	'kenta_004_before',
	'kenta_007_safe',
	'kenta_009_hat',
	'her_001_po',
	'kenta_015_minute',
	'kenta_020_lied',
	'kenta_024_close',
	'grandpa_010_river',
	'grandpa_011_please',
	'kenta_028_crying',
	'her_002_po',
	'kenta_037_sister',
	'kenta_038_tonight',
	'grandpa_015_blanket',
	'grandpa_016_hedge',
	'grandpa_017_baby',
	'kenta_039_wrong',
	'kenta_040_rule',
	'boy_003_po',
]);

/** Pause after a line in the short edit. */
export const shortPause = (id: string, pause: number) => (DRAMATIC_PAUSE.has(id) ? Math.min(pause, 1.0) : Math.min(pause, 0.4));

/** Silence after a scene's last step in the short edit. */
export const shortTail = (tail: number) => Math.min(tail, 0.2);
