// Edit selection.
//
// 'short' - the YouTube cut (default, ~10 min): every line of the script, with pauses
//           tightened and silent beats shortened so it never stops moving. Lines can be
//           dropped here if the voiced cut runs long (see the candidates below).
// 'full'  - every line at its written pacing, all beats at full length.
//
// Compositions: CanWe (short) and CanWeFull (full).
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
	'sa_002_bravest',
	'sa_007_doors',
	'sa_011_knock',
	'sa_013_wiped',
	'girl_003_remember',
	'sa_015_howlong',
	'sa_018_phone',
	'sa_019_running',
	'sa_022_mom',
	'boy_005_stopped',
	'sa_025_name',
	'girl_005_shh',
	'sa_029_held',
	'boy_001_hello',
	'sher_002_outside',
	'sher_003_line',
	'sa_031_flashlight',
	'dale_006_sing',
	'sa_035_kept',
	'sa_037_girls',
	'boy_006_hello',
	'sa_039_stop',
]);

/** Pause after a line in the short edit. */
export const shortPause = (id: string, pause: number) => (DRAMATIC_PAUSE.has(id) ? Math.min(pause, 1.0) : Math.min(pause, 0.4));

/** Silence after a scene's last step in the short edit. */
export const shortTail = (tail: number) => Math.min(tail, 0.2);
