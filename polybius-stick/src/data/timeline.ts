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
// Sound: Star Alley is kids talking over a wall of electronic bleeps (all synthesised here - no real game's sounds); the
// black cabinet has its own slow spinning tone and a hard tick on every flash; closing time is the hum of the cabinets
// alone. 1981's September is a quiet street; the white room is a hum; today is an office fan. A drone and a heartbeat
// only on the worst moments; silence beats a score.
// ---------------------------------------------------------------------------
const ALL0 = {room: 0, arcade: 0, game: 0, hum: 0, street: 0, night: 0, office: 0, drone: 0, tension: 0, heart: 0};
export const SCENES: SceneDef[] = [
	{
		id: 'open',
		name: 'Game over',
		steps: [
			b('open_black', 1.6, 'a dark room; one black arcade cabinet glowing; on its screen, white shapes spinning'),
			'dn_001_summer',
			'dn_002_word',
			'dn_003_myth',
			'dn_004_best',
			b('title', 4.0, 'POLYBIUS'),
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {...ALL0, game: 0.3, hum: 0.2},
		bedAutomation: [{at: 'title', fade: 0.6, set: {game: 0, hum: 0, drone: 0.2}}],
		bedFade: 0.01,
	},
	{
		id: 'arcade',
		name: 'Star Alley',
		steps: [
			b('day', 1.6, '1981: Star Alley, a small arcade on 82nd Avenue, ten cabinets, kids everywhere'),
			'dn_005_alley',
			'dn_006_lived',
			'kv_001_new',
			b('corner', 1.4, 'in the back corner, an eleventh cabinet: black, no pictures, one word down the side'),
			'dn_007_eleventh',
			'dn_008_order',
			'pk_001_leave',
			'mc_001_credits',
			'dn_009_alone',
		],
		tail: 0.2,
		sfx: [{sound: 'coin_insert', at: 'dn_006_lived', fromEnd: true, offset: -0.4, volume: 0.35}],
		overlays: [],
		beds: {drone: 0, arcade: 0.32},
		bedAutomation: [{at: 'corner', fade: 0.8, set: {arcade: 0.2, game: 0.15}}],
		bedFade: 0.8,
	},
	{
		id: 'game',
		name: 'The game',
		steps: [
			b('screen', 2.0, 'close on the screen: black and white shapes spinning; a tunnel pulling you in'),
			'dn_010_tunnel',
			'dn_011_beautiful',
			'dn_012_flash',
			'kv_002_what',
			'mc_002_headache',
			'dn_013_read',
			b('flash1', 2.0, 'one flash, held long enough to read: KEEP PLAYING'),
			'dn_014_words',
			'dn_015_did',
		],
		tail: 0.2,
		sfx: [
			{sound: 'game_flash', at: 'dn_012_flash', offset: 2.6, volume: 0.3},
			{sound: 'game_flash', at: 'flash1', offset: 0.3, volume: 0.4},
		],
		overlays: [],
		beds: {arcade: 0.12, game: 0.35},
		bedAutomation: [{at: 'flash1', fade: 0.3, set: {arcade: 0, drone: 0.18}}],
		bedFade: 0.6,
	},
	{
		id: 'sick',
		name: 'The sick kids',
		steps: [
			b('bed', 1.4, "night: Kev in bed, eyes wide open, staring at the ceiling"),
			'dn_016_nightmares',
			'kv_003_pulling',
			b('busstop', 1.4, 'a bus stop; Marcy on the bench, lost'),
			'dn_017_busstop',
			'dn_018_me',
			'mc_003_who',
			'dn_019_more',
			'dn_020_bike',
			b('danny', 1.6, 'Danny alone at the black cabinet, perfectly fine, the screen spinning in his eyes'),
			'dn_021_never',
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {game: 0, night: 0.25, drone: 0.12},
		bedAutomation: [
			{at: 'busstop', fade: 1.0, set: {night: 0, street: 0.3}},
			{at: 'danny', fade: 1.0, set: {street: 0, arcade: 0.15, game: 0.3}},
		],
		bedFade: 0.8,
	},
	{
		id: 'suits',
		name: 'The men in suits',
		steps: [
			b('closing', 1.8, 'closing time: the arcade dark but for the cabinets; two men in grey suits at the black one'),
			'dn_022_closing',
			'dn_023_company',
			'dn_024_paper',
			'dn_025_hid',
			b('printout', 1.6, 'a long folded printout: rows of initials, scores, dates; almost all crossed out'),
			'dn_026_list',
			b('circled', 1.4, 'one line circled in red: D.R.'),
			'dn_027_circled',
			'su_001_him',
			'su_002_car',
		],
		tail: 0.3,
		sfx: [
			{sound: 'printout', at: 'dn_024_paper', offset: 2.2, volume: 0.3},
			{sound: 'paper_stretch', at: 'printout', offset: 0.1, volume: 0.35},
		],
		overlays: [],
		beds: {arcade: 0, game: 0.12, hum: 0.3},
		bedAutomation: [
			{at: 'dn_025_hid', fade: 1.0, set: {heart: 0.22}},
			{at: 'su_002_car', fade: 2.0, set: {heart: 0}},
		],
		bedFade: 0.8,
	},
	{
		id: 'gone',
		name: 'Gone',
		steps: [
			b('empty', 2.0, 'morning: the back corner empty; a clean square on the dirty carpet'),
			'dn_028_gone',
			'pk_002_ten',
			'dn_029_rumour',
			'dn_030_car',
			b('greycar', 2.2, 'September: a grey car parked outside a small house'),
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {hum: 0, game: 0, arcade: 0.18},
		bedAutomation: [{at: 'dn_030_car', fade: 1.5, set: {arcade: 0, street: 0.25, drone: 0.15}}],
		bedFade: 0.8,
	},
	{
		id: 'one',
		name: 'The one',
		steps: [
			b('porch', 1.6, "the porch: Mom with a cheque, crying, proud; a man in grey holding the car's back door open"),
			'dn_031_scholarship',
			'mo_001_picked',
			'dn_032_cheque',
			'dn_033_school',
			b('whiteroom', 2.0, 'a white room; a screen; men in grey suits behind glass, with notebooks'),
			'dn_034_white',
			'su_003_tell',
			'yd_001_says',
			'su_004_good',
			'dn_035_test',
			'dn_036_couldnt',
			'dn_037_million',
		],
		tail: 0.2,
		sfx: [
			{sound: 'car_door', at: 'dn_032_cheque', fromEnd: true, offset: -0.6, volume: 0.35},
		],
		overlays: [],
		beds: {street: 0.25, drone: 0.1},
		bedAutomation: [
			{at: 'whiteroom', fade: 0.8, set: {street: 0, hum: 0.25, game: 0.18}},
			{at: 'dn_035_test', fade: 1.5, set: {game: 0, tension: 0.15}},
			{at: 'dn_037_million', fade: 1.5, set: {tension: 0}},
		],
		bedFade: 0.6,
	},
	{
		id: 'still',
		name: 'Still looking',
		steps: [
			b('office', 1.8, 'today: a grey office at night; Danny at fifty-five in a grey suit, at a laptop'),
			'dn_038_patient',
			'dn_039_suit',
			b('appstore', 1.6, 'on the laptop: an app page; a free game; spinning shapes; POLYBIUS'),
			'dn_040_pocket',
			'dn_041_free',
			b('boy', 1.8, 'a boy of twelve in bed at night, his phone lighting his face; the shapes spinning'),
			'dn_042_most',
			'dn_043_sorry',
			'dn_044_watching',
			b('flash_last', 1.4, 'one flash on our own screen, held long enough to read: KEEP WATCHING'),
			'dn_045_way',
			b('last', 4.0, 'black. POLYBIUS.'),
		],
		tail: 0.2,
		sfx: [
			{sound: 'game_flash', at: 'flash_last', offset: 0.3, volume: 0.4},
		],
		overlays: [],
		beds: {hum: 0, tension: 0, drone: 0.1, office: 0.3},
		bedAutomation: [
			{at: 'boy', fade: 1.0, set: {office: 0, night: 0.15, game: 0.2}},
			{at: 'flash_last', fade: 0.3, set: {game: 0, night: 0, heart: 0.25}},
			{at: 'last', fade: 1.2, set: {heart: 0, drone: 0}},
		],
		bedFade: 0.8,
	},
	{
		id: 'end',
		name: 'End',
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
	game: [hit('sub_drop', 'flash1', 0.3, 0.28)],
	suits: [hit('stinger', 'circled', 0.05, 0.22)],
	gone: [hit('sub_drop', 'greycar', 0.1, 0.26)],
	one: [hit('boom_hit', 'whiteroom', 0.0, 0.3)],
	still: [hit('riser_short', 'flash_last', -0.4, 0.18), hit('boom_hit', 'last', 0.05, 0.36)],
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
const FEMALE = new Set(['marcy', 'mom']);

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

const BED_NAMES: BedName[] = ['room', 'arcade', 'game', 'hum', 'street', 'night', 'office', 'drone', 'tension', 'heart'];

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
				allSfx.push({sound: breath, start: bs, end: bs + 1.5, volume: l.character === 'danny' ? 0.3 : 0.42});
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
			.filter((x) => !x.overlay && x.line.character === 'danny')
			.map((x) => x.line.text)
			.join(' ');
		const dialogueIds = lines.filter((x) => !x.overlay && x.line.character !== 'danny').map((x) => x.line.id);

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
