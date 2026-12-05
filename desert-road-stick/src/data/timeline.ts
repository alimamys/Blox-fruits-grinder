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
// Sound: the confession room is quiet (room tone, coffee poured); the night drive is the car's hum under his voice and
// the desert wind outside; the petrol station hums; the morning is wind and silence; the flashback is a faster engine
// and the thump. A low drone and a heartbeat only on the worst moments.
// ---------------------------------------------------------------------------
const ALL0 = {room: 0, night: 0, car: 0, station: 0, wind: 0, drone: 0, tension: 0, heart: 0};
export const SCENES: SceneDef[] = [
	{
		id: 'open',
		name: 'The confession',
		steps: [
			b('open_black', 1.8, 'black; a dim room fades in: a coffee cup, an old woman\'s hands pouring, a man\'s hands'),
			'faisal_001_tell',
			b('title', 3.2, 'THE GIRL ON THE DESERT ROAD'),
		],
		tail: 0.2,
		sfx: [
			{sound: 'coffee_pour', at: 'open_black', offset: 0.6, volume: 0.8},
			{sound: 'mug_set', at: 'faisal_001_tell', offset: -0.4, volume: 0.5},
		],
		overlays: [],
		beds: {...ALL0, room: 0.12},
		bedAutomation: [{at: 'title', fade: 0.6, set: {room: 0, drone: 0.25}}],
		bedFade: 0.01,
	},
	{
		id: 'road',
		name: 'The old road',
		steps: [
			b('headlights', 1.8, 'headlights on an empty desert road at midnight'),
			'faisal_002_highway',
			'faisal_003_twenty',
			'faisal_004_dark',
			b('pylon', 1.6, 'the broken pylon at the bend comes out of the dark'),
			'faisal_005_someone',
			'faisal_006_white',
			'faisal_007_stopped',
			b('brake', 1.4, 'the car stops beside her'),
		],
		tail: 0.2,
		sfx: [{sound: 'car_brake', at: 'brake', offset: 0.0, volume: 0.7}],
		overlays: [],
		beds: {car: 0.7, night: 0.35, drone: 0.08},
		bedAutomation: [
			{at: 'faisal_005_someone', fade: 1.5, set: {drone: 0.25}},
			{at: 'brake', offset: 0.4, fade: 0.8, set: {car: 0.35}},
		],
		bedFade: 1.0,
	},
	{
		id: 'girl',
		name: 'Mariam',
		steps: [
			'mariam_001_please',
			b('door', 1.3, 'the back door opens; she gets in'),
			'faisal_008_back',
			'faisal_009_name',
			'mariam_002_mariam',
			'faisal_010_alone',
			'mariam_003_waiting',
		],
		tail: 0.2,
		sfx: [
			{sound: 'car_door', at: 'door', offset: 0.05, volume: 0.8},
			{sound: 'car_door', at: 'door', offset: 0.95, volume: 0.6},
		],
		overlays: [],
		beds: {car: 0.35, night: 0.4, drone: 0.15},
		bedFade: 0.5,
	},
	{
		id: 'drive',
		name: 'The bend',
		steps: [
			'faisal_011_quiet',
			'mariam_004_bend',
			b('bend', 2.2, 'round the bend, slowly; her hand flat on the glass'),
			'faisal_012_slowed',
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {car: 0.7, night: 0.3, drone: 0.12},
		bedAutomation: [{at: 'bend', fade: 1.0, set: {car: 0.45, drone: 0.3}}, {at: 'faisal_012_slowed', fade: 2.0, set: {car: 0.7, drone: 0.12}}],
		bedFade: 1.0,
	},
	{
		id: 'station',
		name: 'The petrol station',
		steps: [
			b('pump', 1.4, 'the petrol station: the only light for miles'),
			'faisal_013_petrol',
			'attendant_001_full',
			'faisal_014_tea',
			'faisal_015_looked',
			'attendant_002_which',
			'faisal_016_mirror',
			b('mirror', 1.6, 'the rear-view mirror: the back seat is empty'),
			'faisal_017_turned',
			'mariam_005_waiting',
			'faisal_018_tea',
		],
		tail: 0.2,
		sfx: [
			{sound: 'car_door', at: 'pump', offset: 0.3, volume: 0.6},
			{sound: 'petrol_pump', at: 'attendant_001_full', fromEnd: true, offset: 0.3, volume: 0.6},
		],
		overlays: [],
		beds: {car: 0, station: 0.8, night: 0.15, drone: 0.05},
		bedAutomation: [
			{at: 'attendant_002_which', fade: 0.4, set: {station: 0.4, drone: 0.3}},
			{at: 'mirror', fade: 0.3, set: {station: 0.2, heart: 0.6}},
			{at: 'faisal_018_tea', fade: 0.8, set: {heart: 0, drone: 0.12}},
		],
		bedFade: 0.6,
	},
	{
		id: 'house',
		name: 'The house',
		steps: [
			'faisal_019_track',
			b('arrive', 1.4, 'the small old house with one light on'),
			'mariam_006_thank',
			'faisal_020_ran',
			b('night_door', 1.2, 'the door closes behind her'),
		],
		tail: 0.2,
		sfx: [
			{sound: 'car_door', at: 'arrive', offset: 0.9, volume: 0.6},
			{sound: 'door_close', at: 'night_door', offset: 0.1, volume: 0.5},
		],
		overlays: [],
		beds: {car: 0.4, station: 0, night: 0.45, drone: 0.1},
		bedAutomation: [{at: 'arrive', offset: 0.6, fade: 0.8, set: {car: 0.2}}],
		bedFade: 0.8,
	},
	{
		id: 'morning',
		name: 'The morning',
		steps: [
			b('day', 1.4, 'the same house by day: older, peeling, the garden dead'),
			'faisal_021_older',
			b('knock', 1.2, 'he knocks'),
			'faisal_022_jacket',
			'faisal_023_wall',
			'faisal_024_photo',
			b('photo', 1.8, 'the photograph: the same girl, the same white dress'),
			'mother_001_died',
			'mother_002_bend',
			'mother_003_light',
		],
		tail: 0.2,
		sfx: [
			{sound: 'door_knock', at: 'knock', offset: 0.1, volume: 0.8},
			{sound: 'door_open', at: 'knock', offset: 0.9, volume: 0.6},
		],
		overlays: [],
		beds: {car: 0, night: 0, wind: 0.45, room: 0, drone: 0.05},
		bedAutomation: [
			{at: 'faisal_023_wall', fade: 1.0, set: {wind: 0.1, room: 0.12}},
			{at: 'photo', fade: 0.6, set: {drone: 0.3}},
		],
		bedFade: 0.8,
	},
	{
		id: 'grave',
		name: 'The grave',
		steps: [
			'faisal_025_buried',
			'faisal_026_stones',
			'faisal_027_folded',
			'faisal_028_date',
			b('date', 1.8, 'the date on the stone'),
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {room: 0, wind: 0.55, drone: 0.15},
		bedAutomation: [{at: 'faisal_028_date', fade: 1.0, set: {drone: 0.4, wind: 0.3}}],
		bedFade: 1.0,
	},
	{
		id: 'memory',
		name: 'Twenty years ago',
		steps: [
			'faisal_029_nineteen',
			'faisal_030_january',
			b('thump', 1.4, 'the thump; the crack across the windscreen'),
			'faisal_031_thump',
			'faisal_032_dog',
			'faisal_033_same',
			b('same', 1.2, 'back to the grave: the date'),
		],
		tail: 0.2,
		sfx: [{sound: 'car_impact', at: 'thump', offset: 0.05, volume: 0.9}],
		overlays: [],
		beds: {wind: 0, car: 0.85, tension: 0.2, drone: 0.1},
		bedAutomation: [
			{at: 'thump', offset: 0.05, fade: 0.05, set: {car: 0, tension: 0, drone: 0.35}},
			{at: 'faisal_032_dog', fade: 1.5, set: {car: 0.5, heart: 0.5}},
			{at: 'faisal_033_same', fade: 1.0, set: {car: 0, heart: 0, wind: 0.4}},
		],
		bedFade: 0.4,
	},
	{
		id: 'truth',
		name: 'The truth',
		steps: [
			'faisal_034_asked',
			'faisal_035_made',
			b('reveal', 2.4, 'the camera pulls back: the dim room is her mother\'s majlis; she has heard everything'),
			'faisal_036_here',
			b('silence', 1.8, 'she says nothing for a long time'),
			'mother_004_sat',
			'mother_005_kind',
			'mother_006_face',
			'mother_007_police',
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {wind: 0, room: 0.12, drone: 0.2},
		bedAutomation: [{at: 'silence', fade: 0.8, set: {drone: 0.05}}, {at: 'mother_007_police', fade: 1.5, set: {drone: 0.3}}],
		bedFade: 1.0,
	},
	{
		id: 'ending',
		name: 'Every January',
		steps: [
			b('january', 1.6, 'headlights on the old road; two winters later'),
			'faisal_037_police',
			'faisal_038_every',
			'faisal_039_there',
			b('bend_again', 2.2, 'at the bend, in the headlights, she is waiting; the car slows'),
			'faisal_040_forgave',
			'faisal_041_deserve',
			b('last', 3.0, 'the car stops beside her; the back door opens; black'),
		],
		tail: 0,
		sfx: [{sound: 'car_door', at: 'last', offset: 1.4, volume: 0.6}],
		overlays: [],
		beds: {room: 0, car: 0.6, night: 0.35, drone: 0.15},
		bedAutomation: [{at: 'bend_again', fade: 1.0, set: {car: 0.35, drone: 0.35}}, {at: 'last', offset: 1.0, fade: 1.2, set: {car: 0.15}}],
		bedFade: 1.2,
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
const ENTER: Record<string, {sound: string; volume?: number; offset?: number}> = {
	memory: {sound: 'whoosh_2', volume: 0.18},
	truth: {sound: 'whoosh_1', volume: 0.12},
};

const hit = (sound: string, at: string, offset = 0, volume = 0.4, extra: Partial<SfxCue> = {}): SfxCue => ({sound, at, offset, volume, ...extra});

const HITS: Record<string, SfxCue[]> = {
	open: [hit('boom_hit', 'title', 0.1, 0.32)],
	road: [hit('bass_hit', 'pylon', 0.2, 0.25)],
	station: [hit('sub_drop', 'attendant_002_which', 0.0, 0.3), hit('stinger', 'mirror', 0.1, 0.35)],
	morning: [hit('bass_hit', 'photo', 0.1, 0.3)],
	grave: [hit('sub_drop', 'faisal_027_folded', 0.0, 0.3), hit('riser_short', 'date', 0.0, 0.2)],
	memory: [hit('boom_hit', 'thump', 0.05, 0.5)],
	truth: [hit('sub_drop', 'reveal', 0.3, 0.3)],
	ending: [hit('stinger', 'bend_again', 0.3, 0.25)],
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
const FEMALE = new Set(['narrator', 'yadda', 'girl', 'noura', 'mother', 'drummer']);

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

const BED_NAMES: BedName[] = ['room', 'night', 'car', 'station', 'wind', 'drone', 'tension', 'heart'];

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
				allSfx.push({sound: breath, start: bs, end: bs + 1.5, volume: l.character === 'faisal' ? 0.3 : 0.42});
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
			.filter((x) => !x.overlay && x.line.character === 'faisal')
			.map((x) => x.line.text)
			.join(' ');
		const dialogueIds = lines.filter((x) => !x.overlay && x.line.character !== 'faisal').map((x) => x.line.id);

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
