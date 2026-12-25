// THE TIMELINE - single source of truth for timing.
//
// Each scene lists its spoken lines (by voice-line id) and silent beats in order.
// Start times and durations are NOT typed in by hand: they are computed from the
// real WAV durations in src/data/generated/audioManifest.json (written by
// `npm run retime`) plus each line's pauseBefore/pauseAfter. Missing audio falls
// back to a words-per-minute estimate so the project always compiles and plays.
//
//   - Change a pause:        edit pauseBefore/pauseAfter in voiceLines.ts
//   - Hold a visual longer:  edit the `hold` of a beat below
//   - Move a sound effect:   edit the `sfx` cue's marker/offset below
//   - Re-voice a line:       regenerate it, then `npm run retime`
// Visuals read the computed markers, so every cut follows the voices automatically.
import manifest from './generated/audioManifest.json';
import {CUT_IN_SHORT, SCENES_CUT_IN_SHORT, SHORT_BEAT_HOLD, shortPause, shortTail, type EditMode} from './edit';
import type {BedAutomation, BedName, Beat, SceneDef, SfxCue, Step, VoiceLine} from './types';
import {LINE_BY_ID} from './voiceLines';
import {VOICES} from './voiceConfig';

export const FPS = 24; // the brief: 24 fps
export const WIDTH = 1920;
export const HEIGHT = 1080;

const b = (beat: string, hold: number, note?: string): Beat => ({beat, hold, note});

// ---------------------------------------------------------------------------
// SCENES
// Sound: the lift is its hum and the ding; the flat is room tone and the city far off; floor ten is a low wind and
// nothing else - no city, no traffic, no echo. A drone and a heartbeat only on the worst moments; silence beats a score.
// ---------------------------------------------------------------------------
const ALL0 = {room: 0, lift: 0, city: 0, red: 0, drone: 0, tension: 0, heart: 0};
export const SCENES: SceneDef[] = [
	{
		id: 'open',
		name: 'The rules',
		steps: [
			b('open_black', 1.4, 'black; the inside of a lift fades in: a boy alone in the middle of it, the floor numbers glowing'),
			'mj_001_game',
			'mj_002_rules',
			'mj_003_press',
			'mj_004_stop',
			'mj_005_woman',
			'mj_006_one',
			b('title', 4.0, 'THE ELEVATOR GAME'),
		],
		tail: 0.2,
		sfx: [
			{sound: 'lift_button', at: 'mj_003_press', offset: 1.6, volume: 0.5},
			{sound: 'lift_button', at: 'mj_003_press', offset: 2.4, volume: 0.5},
			{sound: 'lift_ding', at: 'mj_004_stop', fromEnd: true, offset: -0.6, volume: 0.45},
		],
		overlays: [],
		beds: {...ALL0, lift: 0.5},
		bedAutomation: [{at: 'title', fade: 0.6, set: {lift: 0, drone: 0.25}}],
		bedFade: 0.01,
	},
	{
		id: 'tower',
		name: 'Building 7',
		steps: [
			b('tower', 1.8, 'day: Building 7, a tall grey apartment tower among others; a car park; a little shop'),
			'mj_007_seven',
			b('flat', 1.0, 'the flat: the fridge with a note on it; a long grey coat on the hook by the front door'),
			'mj_008_nights',
			'mj_009_notes',
			'mj_009b_text',
			b('text', 2.2, 'his phone on the bed: 1:20 AM - MUM: Did you eat? - unread'),
			'mj_009c_read',
			b('note', 1.4, 'close on the note: "Rice in the cooker. Home by 2. Love you."'),
			'mj_010_fight',
			'mum_001_sorry',
			'mj_011_never',
			b('slam', 1.0, 'he goes to his room; the door shuts; Mum alone in the kitchen'),
			'mj_012_last',
		],
		tail: 0.2,
		sfx: [{sound: 'door_slam', at: 'slam', offset: 0.15, volume: 0.6}],
		overlays: [],
		beds: {city: 0.3, drone: 0, room: 0},
		bedAutomation: [
			{at: 'flat', fade: 0.6, set: {city: 0.12, room: 0.25}},
			{at: 'mj_012_last', fade: 1.5, set: {drone: 0.2}},
		],
		bedFade: 1.0,
	},
	{
		id: 'dare',
		name: 'The dare',
		steps: [
			b('lobby', 1.0, 'the lift lobby by day; Ji-ho holds up his phone: a forum page with the rules'),
			'jiho_001_bet',
			'mj_013_story',
			'jiho_002_cousin',
			'mj_014_then',
			'jiho_003_nobody',
			'mj_015_free',
			b('clock', 1.4, 'night: the flat, dark; the clock says one'),
			'mj_016_waited',
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {city: 0.15, room: 0.25, drone: 0},
		bedAutomation: [{at: 'clock', fade: 0.8, set: {city: 0.06, room: 0.15, drone: 0.12}}],
		bedFade: 0.8,
	},
	{
		id: 'game',
		name: 'The game',
		steps: [
			b('enter', 1.4, 'the lift at night: he steps in; the doors close'),
			'mj_017_four',
			b('ride', 1.8, 'the numbers climb and fall; the doors open on an empty grey corridor, and close'),
			'mj_018_nobody',
			'mj_018b_floors',
			'mj_019_five',
			b('five', 2.6, 'ding: floor five; the doors open; footsteps; a woman steps in behind him - only her shoes and a long grey coat'),
			'mj_020_breathing',
			'mj_021_up',
			b('rise', 2.6, 'the numbers climb: 6, 7, 8, 9, 10; ding'),
		],
		tail: 0.2,
		sfx: [
			{sound: 'lift_doors_close', at: 'enter', offset: 0.5, volume: 0.55},
			{sound: 'lift_button', at: 'mj_017_four', offset: 0.05, volume: 0.5},
			{sound: 'lift_button', at: 'mj_017_four', fromEnd: true, offset: -0.5, volume: 0.5},
			{sound: 'lift_doors_open', at: 'ride', offset: 0.3, volume: 0.5},
			{sound: 'lift_doors_close', at: 'ride', offset: 1.3, volume: 0.45},
			{sound: 'lift_button', at: 'mj_019_five', offset: 0.3, volume: 0.6},
			{sound: 'lift_ding', at: 'five', offset: 0.0, volume: 0.6},
			{sound: 'lift_doors_open', at: 'five', offset: 0.3, volume: 0.55},
			{sound: 'footsteps_in', at: 'five', offset: 1.1, volume: 0.6},
			{sound: 'lift_doors_close', at: 'mj_020_breathing', offset: -0.4, volume: 0.45},
			{sound: 'lift_button', at: 'mj_021_up', offset: 0.35, volume: 0.6},
			{sound: 'lift_ding', at: 'rise', offset: 2.2, volume: 0.6},
		],
		overlays: [],
		beds: {room: 0, city: 0, lift: 0.5, drone: 0.1},
		bedAutomation: [
			{at: 'five', fade: 0.3, set: {drone: 0.3, heart: 0.3}},
			{at: 'mj_021_up', fade: 1.0, set: {heart: 0.5, tension: 0.2}},
			{at: 'rise', offset: 2.2, fade: 0.2, set: {heart: 0, tension: 0}},
		],
		bedFade: 0.6,
	},
	{
		id: 'ten',
		name: 'Floor ten',
		steps: [
			b('open10', 2.6, 'the doors open: the same corridor - silent, every door open, a red sky through the railing'),
			'mj_022_building',
			'mj_023_empty',
			b('shout', 1.2, 'he shouts down the empty corridor; nothing'),
			'mj_024_shouted',
			b('stairs', 1.4, 'down the stairs, floor by floor, every door open'),
			'mj_025_home',
			b('faded', 1.6, 'the note on the fridge: curled, yellow, the ink faded'),
			'mj_026_phone',
			b('phone10', 1.8, 'his phone: 1:20 AM, no signal; at the top, MUM: Did you eat?'),
			'mj_026b_text',
			'mj_026c_yes',
			b('unsent', 1.8, 'he types "yes"; a red mark: not sent'),
		],
		tail: 0.2,
		sfx: [
			{sound: 'lift_doors_open', at: 'open10', offset: 0.1, volume: 0.55},
			{sound: 'stair_steps', at: 'stairs', offset: 0.1, volume: 0.5},
		],
		overlays: [],
		beds: {lift: 0, red: 0.55, drone: 0.25},
		bedAutomation: [
			{at: 'shout', fade: 0.1, set: {red: 0.2}},
			{at: 'mj_024_shouted', fromEnd: true, fade: 1.2, set: {red: 0.55}},
			{at: 'mj_025_home', fade: 1.0, set: {red: 0.3, drone: 0.15}},
			{at: 'faded', fade: 0.5, set: {drone: 0.35}},
		],
		bedFade: 0.4,
	},
	{
		id: 'back',
		name: 'The way back',
		steps: [
			'mj_027_forum',
			b('again', 1.8, 'the lift: ding, floor five; the grey coat steps in behind him again'),
			'mj_028_again',
			b('loop', 2.4, 'over and over: the numbers climb; the red corridor; the lift; the numbers climb'),
			'mj_029_every',
			'mj_029b_count',
			'mj_030_cry',
			'mj_031_hand',
			'mj_032_rule',
		],
		tail: 0.2,
		sfx: [
			{sound: 'lift_ding', at: 'again', offset: 0.1, volume: 0.55},
			{sound: 'lift_doors_open', at: 'again', offset: 0.4, volume: 0.5},
			{sound: 'footsteps_in', at: 'again', offset: 1.0, volume: 0.55},
			{sound: 'lift_ding', at: 'loop', offset: 0.2, volume: 0.45},
			{sound: 'lift_ding', at: 'loop', offset: 1.4, volume: 0.4},
			{sound: 'soft_sob', at: 'mj_030_cry', fromEnd: true, offset: 0.1, volume: 0.45},
		],
		overlays: [],
		beds: {red: 0, lift: 0.5, drone: 0.15},
		bedAutomation: [
			{at: 'loop', fade: 0.3, set: {red: 0.3}},
			{at: 'mj_029_every', fromEnd: true, fade: 0.6, set: {red: 0, lift: 0.4}},
			{at: 'mj_031_hand', fade: 0.6, set: {heart: 0.35, drone: 0.25}},
			{at: 'mj_032_rule', fromEnd: true, fade: 1.0, set: {heart: 0}},
		],
		bedFade: 0.5,
	},
	{
		id: 'doors',
		name: 'The doors',
		steps: [
			'mj_033_noticed',
			'mj_034_reflection',
			b('reflect', 2.6, 'the steel doors: his blurred reflection, and behind him the grey coat; the reflection sharpens'),
			'mj_035_mum',
			'mj_036_card',
			'mj_036b_lips',
			'mj_037_coat',
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {lift: 0.4, drone: 0.15},
		bedAutomation: [
			{at: 'reflect', fade: 1.5, set: {drone: 0.4, lift: 0.2, heart: 0.4}},
			{at: 'mj_035_mum', fade: 0.4, set: {heart: 0, drone: 0.2}},
		],
		bedFade: 0.5,
	},
	{
		id: 'years',
		name: 'Six years',
		steps: [
			b('lobby1', 1.8, 'ding, floor one: the doors open on the real lobby; a guard asleep; the missing posters'),
			'mj_038_stopped',
			b('walk', 2.0, 'she walks across the lobby, slowly, alone; she does not look back'),
			'mj_039_back',
			b('close', 1.4, 'the doors close on Min-jun; the numbers climb'),
			'mj_040_six',
			'mj_041_find',
			'mj_041b_rail',
			'mj_042_lost',
			'mj_043_foot',
			'mj_044_hospital',
		],
		tail: 0.2,
		sfx: [
			{sound: 'lift_ding', at: 'lobby1', offset: 0.0, volume: 0.55},
			{sound: 'lift_doors_open', at: 'lobby1', offset: 0.3, volume: 0.5},
			{sound: 'footsteps_out', at: 'walk', offset: 0.1, volume: 0.5},
			{sound: 'lift_doors_close', at: 'close', offset: 0.1, volume: 0.5},
		],
		overlays: [],
		beds: {lift: 0.3, room: 0.2, drone: 0.1},
		bedAutomation: [
			{at: 'close', fade: 0.6, set: {room: 0, lift: 0.45}},
			{at: 'mj_042_lost', fade: 1.5, set: {drone: 0.25}},
		],
		bedFade: 0.5,
	},
	{
		id: 'onea',
		name: 'One a.m.',
		steps: [
			b('desk', 1.4, 'the real lobby at night: Mr Park at his desk; on his monitor, the lift camera'),
			'park_001_again',
			b('cctv', 3.6, 'the camera: an old woman in a grey coat, alone in the lift, pressing buttons: 4. 2. 6. 2. 10. 5.'),
			'mj_045_neighbours',
			'mj_046_knows',
			b('ding5', 1.6, 'ding: floor five; on the camera, she closes her eyes, and her lips move'),
			'mum_002_home',
			'mj_047_sorry',
			b('last', 4.5, 'the lift, from inside: the boy and the grey coat, a foot apart; black; THE ELEVATOR GAME'),
		],
		tail: 0,
		sfx: [
			{sound: 'lift_button', at: 'cctv', offset: 0.4, volume: 0.35},
			{sound: 'lift_button', at: 'cctv', offset: 0.9, volume: 0.35},
			{sound: 'lift_button', at: 'cctv', offset: 1.4, volume: 0.35},
			{sound: 'lift_button', at: 'cctv', offset: 1.9, volume: 0.35},
			{sound: 'lift_button', at: 'cctv', offset: 2.4, volume: 0.35},
			{sound: 'lift_ding', at: 'ding5', offset: 0.1, volume: 0.5},
		],
		overlays: [],
		beds: {lift: 0, room: 0.25, drone: 0.1},
		bedAutomation: [
			{at: 'ding5', fade: 0.8, set: {room: 0.05, drone: 0.3}},
			{at: 'last', fade: 0.5, set: {lift: 0.35, room: 0}},
			{at: 'last', offset: 1.4, fade: 1.2, set: {lift: 0, drone: 0}},
		],
		bedFade: 0.6,
	},
	{
		id: 'end',
		name: 'Black',
		steps: [b('end_black', 2.5, 'black, silence')],
		tail: 0,
		sfx: [],
		overlays: [],
		beds: {...ALL0},
		bedFade: 0.01,
	},
];

// ---------------------------------------------------------------------------
// CINEMATIC HITS - kept sparse on purpose (the brief: silence beats a score). Low booms
// and sub drops land on the reveals; no whooshes between chapters except where a scene
// starts on a jolt. Cues on lines cut from an edit are skipped automatically.
// ---------------------------------------------------------------------------
const ENTER: Record<string, {sound: string; volume?: number; offset?: number}> = {};

const hit = (sound: string, at: string, offset = 0, volume = 0.4, extra: Partial<SfxCue> = {}): SfxCue => ({sound, at, offset, volume, ...extra});

const HITS: Record<string, SfxCue[]> = {
	open: [hit('boom_hit', 'title', 0.1, 0.32)],
	game: [hit('bass_hit', 'five', 0.3, 0.25), hit('sub_drop', 'rise', 2.2, 0.25)],
	ten: [hit('sub_drop', 'open10', 0.4, 0.3), hit('stinger', 'faded', 0.1, 0.22)],
	doors: [hit('riser_short', 'reflect', 0.6, 0.2), hit('boom_hit', 'mj_035_mum', -0.2, 0.35)],
	years: [hit('sub_drop', 'lobby1', 0.5, 0.2)],
	onea: [hit('boom_hit', 'last', 1.8, 0.35)],
};

// ---------------------------------------------------------------------------
// TIMING COMPUTATION
// ---------------------------------------------------------------------------
type ManifestEntry = {duration: number; peak?: number; provider?: string};
const FILES = (manifest as {files: Record<string, ManifestEntry>}).files ?? {};

export const audioExists = (file: string) => Boolean(FILES[file]);
export const audioDuration = (file: string): number | null => FILES[file]?.duration ?? null;

const WPS = 2.75; // fallback words per second at pace 1.0

/** Real duration of a voice line, or an estimate if the WAV has not been generated yet. */
export const lineDuration = (l: VoiceLine): number => {
	const real = audioDuration(l.filename);
	if (real !== null) return real;
	const words = (l.spokenText ?? l.text).split(/\s+/).filter(Boolean).length;
	const speed = VOICES[l.character].baseSpeed * l.pace;
	return Math.max(0.6, words / (WPS * speed) + 0.25);
};

const BREATH_BEFORE = new Set(['shakyInhale', 'sharpInhale', 'fastBreathing', 'exhale']);
const FEMALE = new Set(['mum']);

export const breathSound = (l: VoiceLine): string | null => {
	if (l.breath === 'none') return null;
	// expressive TTS / recorded takes perform the breath themselves - no synthetic breath on top
	const provider = FILES[l.filename]?.provider;
	if (provider && ['elevenlabs', 'openai', 'chatterbox', 'fish'].includes(provider)) return null;
	const g = FEMALE.has(l.character) ? 'f' : 'm';
	const map: Record<string, string> = {
		shakyInhale: 'breath_shaky_inhale',
		sharpInhale: 'breath_sharp_inhale',
		fastBreathing: 'breath_fast',
		raggedBreathing: 'breath_ragged',
		exhale: 'breath_exhale',
		cryingBreath: 'breath_crying',
	};
	return `${map[l.breath]}_${g}`;
};

export interface Span {
	start: number; // seconds, absolute
	end: number;
}

export interface TimedLine extends Span {
	line: VoiceLine;
	exists: boolean;
	volume: number;
	overlay: boolean;
}

export interface TimedSfx extends Span {
	sound: string;
	volume: number;
	maxDuration?: number;
}

export interface SceneTiming {
	id: string;
	name: string;
	index: number;
	start: number;
	duration: number;
	startFrame: number;
	durationInFrames: number;
	/** Concatenated narrator text of the scene (for reference / captions). */
	narrationText: string;
	/** Character dialogue line ids in order. */
	dialogueIds: string[];
	/** All markers (lines + beats) in absolute seconds. */
	markers: Record<string, Span>;
	lines: TimedLine[];
	sfx: TimedSfx[];
	def: SceneDef;
}

export interface BedKey {
	t: number; // seconds absolute
	v: number;
}

export interface Timeline {
	scenes: SceneTiming[];
	totalSeconds: number;
	totalFrames: number;
	lines: TimedLine[];
	sfx: TimedSfx[];
	beds: Record<BedName, BedKey[]>;
	markers: Record<string, Span & {scene: string}>;
}

const BED_NAMES: BedName[] = ['room', 'lift', 'city', 'red', 'drone', 'tension', 'heart'];

const toFrame = (s: number) => Math.round(s * FPS);

const isBeat = (s: Step): s is Beat => typeof s !== 'string';

const stepsForEdit = (def: SceneDef, mode: EditMode): Step[] => {
	if (mode === 'full') return def.steps;
	return def.steps
		.filter((s) => !CUT_IN_SHORT.has(isBeat(s) ? s.beat : s))
		.map((s) => (isBeat(s) && SHORT_BEAT_HOLD[s.beat] !== undefined ? {...s, hold: SHORT_BEAT_HOLD[s.beat]} : s));
};

export const buildTimeline = (mode: EditMode = 'short'): Timeline => {
	const short = mode === 'short';
	let cursor = 0;
	const scenes: SceneTiming[] = [];
	const allLines: TimedLine[] = [];
	const allSfx: TimedSfx[] = [];
	const globalMarkers: Timeline['markers'] = {};
	const beds = Object.fromEntries(BED_NAMES.map((n) => [n, [{t: 0, v: 0}]])) as Record<BedName, BedKey[]>;
	const bedState = Object.fromEntries(BED_NAMES.map((n) => [n, 0])) as Record<BedName, number>;

	const pushBed = (t: number, fade: number, set: Partial<Record<BedName, number>>) => {
		for (const [name, value] of Object.entries(set) as Array<[BedName, number]>) {
			const keys = beds[name];
			// hold the current value until t, then ramp to the new one
			keys.push({t, v: bedState[name]});
			keys.push({t: t + Math.max(0.01, fade), v: value});
			bedState[name] = value;
		}
	};

	SCENES.filter((def) => !(short && SCENES_CUT_IN_SHORT.has(def.id))).forEach((def, index) => {
		// Scenes start on whole frames so Sequence boundaries are exact.
		const sceneStart = toFrame(cursor) / FPS;
		let t = sceneStart;
		const markers: Record<string, Span> = {};
		const lines: TimedLine[] = [];

		for (const step of stepsForEdit(def, mode)) {
			if (isBeat(step)) {
				markers[step.beat] = {start: t, end: t + step.hold};
				t += step.hold;
				continue;
			}
			const l = LINE_BY_ID[step];
			if (!l) throw new Error(`timeline: unknown voice line "${step}" in scene ${def.id}`);
			const breath = breathSound(l);
			const breathLead = breath && BREATH_BEFORE.has(l.breath) ? 0.45 : 0;
			const start = Math.max(sceneStart, t + l.pauseBefore + breathLead);
			const dur = lineDuration(l);
			const tl: TimedLine = {line: l, start, end: start + dur, exists: audioExists(l.filename), volume: l.volume, overlay: false};
			lines.push(tl);
			markers[l.id] = {start, end: start + dur};
			const breathTail = breath && !BREATH_BEFORE.has(l.breath) ? 0.9 : 0;
			t = start + dur + (short ? shortPause(l.id, l.pauseAfter) : l.pauseAfter) + breathTail;
			if (breath) {
				const bs = BREATH_BEFORE.has(l.breath) ? start - 0.55 : start + dur + 0.05;
				allSfx.push({sound: breath, start: bs, end: bs + 1.5, volume: l.character === 'minjun' ? 0.3 : 0.42});
			}
		}
		t += short ? shortTail(def.tail) : def.tail;
		const sceneEnd = toFrame(t) / FPS;

		const resolve = (at: string, offset = 0, fromEnd = false) => {
			const m = markers[at];
			if (!m) return null; // marker cut from this edit (or a typo) - cue is skipped
			return (fromEnd ? m.end : m.start) + offset;
		};

		// beds: move to this scene's levels at its start
		pushBed(sceneStart, def.bedFade ?? 1.5, def.beds);
		for (const a of (def.bedAutomation ?? []) as BedAutomation[]) {
			const at = resolve(a.at, a.offset, a.fromEnd);
			if (at !== null) pushBed(at, a.fade, a.set);
		}

		const sfx: TimedSfx[] = [];
		const enter = def.enter ?? ENTER[def.id];
		if (enter && audioExists(`sfx/${enter.sound}.wav`)) {
			const peak: Record<string, number> = {whoosh_1: 0.36, whoosh_2: 0.5, whoosh_3: 0.74};
			const at = Math.max(0, sceneStart + (enter.offset ?? -(peak[enter.sound] ?? 0.12)));
			sfx.push({sound: enter.sound, start: at, end: at + 3, volume: enter.volume ?? 0.5});
		}
		for (const cue of [...(def.sfx as SfxCue[]), ...(HITS[def.id] ?? [])]) {
			let at = resolve(cue.at, cue.offset, cue.fromEnd);
			if (at === null) continue;
			if (cue.grid) {
				// the drums bed is tiled every loopF frames (AudioLayer: file length minus its 0.5 s crossfade tail),
				// so its beat grid restarts at each tile: snap to the grid of the tile playing at that moment
				const len = audioDuration('sfx/drums_wedding.wav');
				const loopF = len ? Math.round((len - 0.5) * FPS) : 0;
				const anchor = loopF ? (Math.floor((at * FPS) / loopF) * loopF) / FPS : 0;
				const off = cue.gridOffset ?? 0;
				at = anchor + Math.round((at - anchor - off) / cue.grid) * cue.grid + off;
			}
			sfx.push({sound: cue.sound, start: Math.max(0, at), end: at + (cue.maxDuration ?? 12), volume: cue.volume ?? 1, maxDuration: cue.maxDuration});
		}
		for (const ov of def.overlays) {
			const l = LINE_BY_ID[ov.line];
			const at = resolve(ov.at, ov.offset, ov.fromEnd);
			if (!l || at === null) continue;
			const dur = lineDuration(l);
			lines.push({line: l, start: at, end: at + dur, exists: audioExists(l.filename), volume: (ov.volume ?? 1) * l.volume, overlay: true});
		}

		const narrationText = lines
			.filter((x) => !x.overlay && x.line.character === 'minjun')
			.map((x) => x.line.text)
			.join(' ');
		const dialogueIds = lines.filter((x) => !x.overlay && x.line.character !== 'minjun').map((x) => x.line.id);

		const st: SceneTiming = {
			id: def.id,
			name: def.name,
			index,
			start: sceneStart,
			duration: sceneEnd - sceneStart,
			startFrame: toFrame(sceneStart),
			durationInFrames: Math.max(1, toFrame(sceneEnd) - toFrame(sceneStart)),
			narrationText,
			dialogueIds,
			markers,
			lines,
			sfx,
			def,
		};
		scenes.push(st);
		allLines.push(...lines);
		allSfx.push(...sfx);
		for (const [k, v] of Object.entries(markers)) globalMarkers[k] = {...v, scene: def.id};
		cursor = sceneEnd;
	});

	const totalFrames = toFrame(cursor);
	return {scenes, totalSeconds: cursor, totalFrames, lines: allLines, sfx: allSfx, beds, markers: globalMarkers};
};

/** The main composition's edit (JinnWedding): the ~10 minute YouTube cut. */
export const TIMELINE: Timeline = buildTimeline('short');
/** Every line at its written pacing (composition JinnWeddingFull). */
export const TIMELINE_FULL: Timeline = buildTimeline('full');

export const sceneById = (id: string, tl: Timeline = TIMELINE): SceneTiming => {
	const s = tl.scenes.find((x) => x.id === id);
	if (!s) throw new Error(`Unknown scene ${id}`);
	return s;
};
