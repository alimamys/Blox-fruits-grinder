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
// Sound: the apartment is a quiet room; the 2004 train is the long rumble of the rails; Kisaragi is night insects, a
// buzzing light, and - very far away - drums and a little bell. The car is its engine; the tunnel booms. A drone and a
// heartbeat only on the worst moments; silence beats a score.
// ---------------------------------------------------------------------------
const ALL0 = {room: 0, train: 0, field: 0, buzz: 0, car: 0, drone: 0, tension: 0, heart: 0};
export const SCENES: SceneDef[] = [
	{
		id: 'open',
		name: 'Last message',
		steps: [
			b('open_black', 1.4, 'black; an old flip phone lights up on a table, plugged in to charge'),
			'dk_001_last',
			'dk_002_charge',
			'dk_003_tonight',
			b('title', 4.0, 'KISARAGI STATION'),
		],
		tail: 0.2,
		sfx: [{sound: 'phone_vibrate', at: 'open_black', offset: 0.4, volume: 0.4}],
		overlays: [],
		beds: {...ALL0, room: 0.3},
		bedAutomation: [{at: 'title', fade: 0.6, set: {room: 0, drone: 0.22}}],
		bedFade: 0.01,
	},
	{
		id: 'train',
		name: 'The last train',
		steps: [
			b('room2004', 1.2, '2004: Daichi, nineteen, on his bed with a flip phone, a textbook open and ignored'),
			'dk_004_friends',
			'dk_005_friday',
			'dk_006_forty',
			b('carriage', 1.6, 'Haruka alone on a seat in a late train carriage, typing; black windows'),
			'hr_001_weird',
			'hr_002_black',
			'hr_003_announce',
			'hr_004_asleep',
			'dk_007_conductor',
			b('walk', 1.4, 'she walks up the carriage past the sleeping passengers to the driver\'s door'),
			'hr_005_door',
		],
		tail: 0.2,
		sfx: [
			{sound: 'phone_alert', at: 'hr_001_weird', offset: -0.4, volume: 0.35},
			{sound: 'phone_alert', at: 'hr_004_asleep', offset: -0.4, volume: 0.3},
			{sound: 'key_tap', at: 'dk_007_conductor', offset: 0.3, volume: 0.3},
			{sound: 'footsteps_in', at: 'walk', offset: 0.0, volume: 0.35},
			{sound: 'phone_alert', at: 'hr_005_door', offset: -0.4, volume: 0.3},
		],
		overlays: [],
		beds: {room: 0.25, train: 0},
		bedAutomation: [
			{at: 'carriage', fade: 0.5, set: {room: 0, train: 0.5}},
			{at: 'hr_004_asleep', fade: 1.0, set: {drone: 0.15}},
		],
		bedFade: 0.8,
	},
	{
		id: 'station',
		name: 'The station',
		steps: [
			b('arrive', 2.6, 'the train slows; a small empty platform under one buzzing light; a sign: KISARAGI'),
			'hr_006_stopped',
			'dk_008_lookedup',
			b('leaves', 1.6, 'the train pulls away behind her, every window dark'),
			'hr_007_left',
			'hr_008_clock',
			'hr_009_drums',
			b('listen', 2.0, 'the fields and the mountains in the dark; drums, very far away'),
			'dk_009_stay',
			'hr_010_tracks',
			'dk_010_begged',
			'hr_011_police',
			'dk_011_save',
			'hr_012_worry',
		],
		tail: 0.2,
		sfx: [
			{sound: 'train_brake', at: 'arrive', offset: -1.2, volume: 0.45},
			{sound: 'train_doors', at: 'hr_006_stopped', offset: -0.5, volume: 0.35},
			{sound: 'drums_far', at: 'hr_009_drums', offset: -0.6, volume: 0.6},
			{sound: 'bell_small', at: 'hr_009_drums', fromEnd: true, offset: -1.0, volume: 0.35},
			{sound: 'drums_far', at: 'listen', offset: 0.0, volume: 0.55},
			{sound: 'phone_alert', at: 'hr_011_police', offset: -0.4, volume: 0.3},
			{sound: 'phone_alert', at: 'hr_012_worry', offset: -0.4, volume: 0.3},
		],
		overlays: [],
		beds: {train: 0.45, field: 0, buzz: 0},
		bedAutomation: [
			{at: 'hr_006_stopped', fade: 0.6, set: {train: 0.15, field: 0.3, buzz: 0.25}},
			{at: 'leaves', fade: 1.6, set: {train: 0}},
			{at: 'listen', fade: 1.0, set: {drone: 0.18}},
		],
		bedFade: 0.6,
	},
	{
		id: 'man',
		name: 'The kind man',
		steps: [
			b('lights', 2.4, 'headlights sweep the platform; a small white car pulls up at the end of it; the driver stays in shadow'),
			'hr_013_car',
			'dk_012_capitals',
			'hr_014_kind',
			b('dead', 1.8, 'her phone screen goes black'),
			'dk_013_lastthing',
		],
		tail: 0.3,
		sfx: [
			{sound: 'car_brake', at: 'lights', offset: 0.6, volume: 0.3},
			{sound: 'phone_alert', at: 'hr_013_car', offset: -0.4, volume: 0.3},
			{sound: 'key_tap', at: 'dk_012_capitals', offset: 0.4, volume: 0.35},
			{sound: 'phone_alert', at: 'hr_014_kind', offset: -0.4, volume: 0.35},
			{sound: 'car_door', at: 'dead', offset: 0.5, volume: 0.35},
		],
		overlays: [],
		beds: {field: 0.3, buzz: 0.25, drone: 0.15},
		bedAutomation: [
			{at: 'hr_014_kind', fade: 0.8, set: {drone: 0.3, tension: 0.15}},
			{at: 'dead', fade: 0.3, set: {field: 0, buzz: 0, tension: 0, drone: 0.25}},
		],
		bedFade: 0.6,
	},
	{
		id: 'years',
		name: 'Twenty years',
		steps: [
			b('map', 1.2, 'Daichi at nineteen, a map on his floor'),
			'dk_014_police',
			'dk_015_question',
			'dk_016_lists',
			'dk_017_answering',
			'dk_018_rode',
			'dk_019_whitecar',
			'dk_020_anniversary',
			b('nostop', 1.8, '2024: the carriage; the stations rushing past outside, then none'),
		],
		tail: 0.2,
		sfx: [{sound: 'car_door', at: 'dk_019_whitecar', fromEnd: true, offset: -0.6, volume: 0.3}],
		overlays: [],
		beds: {room: 0.25, train: 0},
		bedAutomation: [
			{at: 'dk_018_rode', fade: 0.8, set: {room: 0, train: 0.4}},
			{at: 'dk_019_whitecar', fade: 0.5, set: {train: 0, room: 0.2}},
			{at: 'dk_020_anniversary', fade: 0.5, set: {room: 0, train: 0.5, drone: 0.15}},
		],
		bedFade: 0.6,
	},
	{
		id: 'same',
		name: 'The same night',
		steps: [
			b('carriage2', 1.2, 'the 2024 carriage: everyone asleep; the conductor walks through'),
			'co_001_kisaragi',
			b('arrive2', 2.4, 'KISARAGI: one buzzing light; the clock at 11:40'),
			'dk_021_gotoff',
			'dk_022_exactly',
			b('girl', 1.6, 'at the far end of the platform: a young woman in a 2004 coat with a flip phone, typing'),
			'dk_023_there',
			'dk_024_forty',
			b('car2', 1.8, 'behind him at the end of the platform: his small white car, its door open; the keys are in his hand'),
		],
		tail: 0.2,
		sfx: [
			{sound: 'train_brake', at: 'arrive2', offset: -1.4, volume: 0.45},
			{sound: 'train_doors', at: 'dk_021_gotoff', offset: -0.4, volume: 0.35},
			{sound: 'drums_far', at: 'dk_022_exactly', fromEnd: true, offset: -2.5, volume: 0.55},
		],
		overlays: [],
		beds: {train: 0.5, drone: 0.12},
		bedAutomation: [
			{at: 'dk_021_gotoff', fade: 0.8, set: {train: 0, field: 0.3, buzz: 0.25}},
			{at: 'girl', fade: 0.6, set: {drone: 0.22}},
			{at: 'car2', fade: 0.4, set: {drone: 0.3, tension: 0.18}},
		],
		bedFade: 0.6,
	},
	{
		id: 'knows',
		name: 'He says he knows you',
		steps: [
			'dk_025_itsme',
			'hr_015_dontknow',
			'dk_026_step',
			'dk_027_only',
			'dk_028_drive',
			'hr_016_youknow',
			b('types', 1.6, 'close on her phone: she types'),
			'hr_017_kind2',
			'dk_029_iwas',
			b('reveal', 2.0, 'the keys in his hand; the white car with its door open'),
		],
		tail: 0.2,
		sfx: [
			{sound: 'drums_far', at: 'dk_026_step', offset: 0.0, volume: 0.75},
			{sound: 'key_tap', at: 'types', offset: 0.2, volume: 0.4},
			{sound: 'bell_small', at: 'reveal', offset: 0.3, volume: 0.3},
		],
		overlays: [],
		beds: {field: 0.3, buzz: 0.25, drone: 0.2, tension: 0.1},
		bedAutomation: [
			{at: 'types', fade: 0.4, set: {tension: 0.25, heart: 0.2}},
			{at: 'dk_029_iwas', fade: 0.4, set: {tension: 0, heart: 0, drone: 0.35}},
		],
		bedFade: 0.6,
	},
	{
		id: 'road',
		name: 'The road',
		steps: [
			b('drive', 2.0, 'the white car on a narrow road between dark fields; a tunnel ahead'),
			'dk_030_oneroad',
			'hr_018_angry',
			'dk_031_glad',
			b('tunnel', 2.2, 'the tunnel: lights flicker past over the two of them'),
			'hr_019_name',
			'dk_032_looked',
			b('out', 2.4, 'the car comes out of the tunnel - at the station: KISARAGI'),
			'dk_033_again',
			'dk_034_everytime',
			b('again', 2.0, 'the passenger seat is empty; on the platform, the train arrives and she steps off again'),
			'dk_035_myname',
			'dk_036_driving',
		],
		tail: 0.3,
		sfx: [
			{sound: 'tunnel_pass', at: 'tunnel', offset: -0.8, volume: 0.5},
			{sound: 'train_brake', at: 'again', offset: -1.0, volume: 0.35},
			{sound: 'drums_far', at: 'out', offset: 0.2, volume: 0.6},
		],
		overlays: [],
		beds: {car: 0.4, drone: 0.15},
		bedAutomation: [
			{at: 'out', fade: 0.4, set: {car: 0.2, buzz: 0.2, drone: 0.3}},
			{at: 'again', fade: 0.6, set: {car: 0, field: 0.25}},
			{at: 'dk_036_driving', fade: 1.0, set: {field: 0, buzz: 0, car: 0.3}},
		],
		bedFade: 0.8,
	},
	{
		id: 'still',
		name: 'Still on the line',
		steps: [
			b('apt', 1.8, '2024: Daichi\'s apartment, empty; the old flip phone charging on the table'),
			'dk_037_somewhere',
			'dk_038_listen',
			'dk_039_someone',
			b('buzz', 2.6, 'the old phone buzzes: a new message. "It\'s okay. A kind man is giving me a lift. He says he knows you."'),
			'dk_040_sorry',
			b('last', 4.2, 'black; KISARAGI STATION'),
		],
		tail: 0,
		sfx: [
			{sound: 'phone_vibrate', at: 'buzz', offset: 0.3, volume: 0.5},
			{sound: 'phone_alert', at: 'buzz', offset: 0.35, volume: 0.35},
		],
		overlays: [],
		beds: {room: 0.3, drone: 0.1},
		bedAutomation: [
			{at: 'buzz', fade: 0.3, set: {drone: 0.3}},
			{at: 'last', fade: 2.5, set: {room: 0, drone: 0}},
		],
		bedFade: 1.0,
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
	station: [hit('sub_drop', 'listen', 0.1, 0.25)],
	man: [hit('stinger', 'dead', 0.05, 0.22), hit('sub_drop', 'dead', 0.05, 0.3)],
	same: [hit('bass_hit', 'girl', 0.1, 0.28)],
	knows: [hit('boom_hit', 'reveal', 0.0, 0.34)],
	road: [hit('sub_drop', 'out', 0.1, 0.32)],
	still: [hit('riser_short', 'buzz', -0.2, 0.18), hit('boom_hit', 'last', 0.05, 0.35)],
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
const FEMALE = new Set(['haruka']);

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

const BED_NAMES: BedName[] = ['room', 'train', 'field', 'buzz', 'car', 'drone', 'tension', 'heart'];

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
				allSfx.push({sound: breath, start: bs, end: bs + 1.5, volume: l.character === 'daichi' ? 0.3 : 0.42});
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
			.filter((x) => !x.overlay && x.line.character === 'daichi')
			.map((x) => x.line.text)
			.join(' ');
		const dialogueIds = lines.filter((x) => !x.overlay && x.line.character !== 'daichi').map((x) => x.line.id);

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
