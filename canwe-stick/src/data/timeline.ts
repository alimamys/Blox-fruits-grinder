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
// Sound: the kitchen is warm room tone and a clock; outside is the winter wind - but behind the glass door there is NO
// wind, only the low tone of a big, cold, empty house (the clue you hear before you see it). A drone and a heartbeat only
// on the worst moments; silence beats a score.
// ---------------------------------------------------------------------------
const ALL0 = {room: 0, wind: 0, house: 0, drone: 0, tension: 0, heart: 0, clock: 0};
export const SCENES: SceneDef[] = [
	{
		id: 'open',
		name: 'The question',
		steps: [
			b('open_black', 1.6, 'black; a frosted glass door fades in, warm light this side; two small shapes behind it; knock knock knock'),
			'boy_001_hello',
			'sa_001_twenty',
			'sa_002_bravest',
			b('title', 4.0, 'CAN WE COME IN?'),
		],
		tail: 0.2,
		sfx: [{sound: 'knock_soft', at: 'open_black', offset: 0.5, volume: 0.6}],
		overlays: [],
		beds: {...ALL0, room: 0.2, house: 0.35},
		bedAutomation: [{at: 'title', fade: 0.6, set: {room: 0, house: 0, drone: 0.25}}],
		bedFade: 0.01,
	},
	{
		id: 'farm',
		name: 'The farmhouse',
		steps: [
			b('farm', 2.0, 'day: a lonely white farmhouse in the snow, miles from anything'),
			'sa_003_dales',
			'sa_004_sixteen',
			'sa_005_cold',
			b('porch', 0.8, 'the kitchen by day: Mrs Dale in her coat, baby Lily in her arms; Sarah, sixteen'),
			'dale_001_lily',
			'dale_002_draughty',
			'sa_006_nobody',
			'sa_007_doors',
			b('dusk', 1.8, 'the farmhouse at nightfall: one yellow window; snow begins'),
		],
		tail: 0.2,
		sfx: [{sound: 'car_door', at: 'sa_006_nobody', offset: -0.3, volume: 0.35}],
		overlays: [],
		beds: {wind: 0.45, drone: 0},
		bedAutomation: [
			{at: 'porch', fade: 0.5, set: {wind: 0.12, room: 0.3}},
			{at: 'dusk', fade: 0.8, set: {wind: 0.5, room: 0}},
		],
		bedFade: 1.0,
	},
	{
		id: 'knock',
		name: 'The knock',
		steps: [
			b('ceiling', 1.2, 'night: the warm kitchen; Sarah at the counter; she looks up at the ceiling'),
			'sa_008_upstairs',
			'sa_009_settle',
			'sa_010_kitchen',
			b('clock', 1.8, 'the kitchen clock: 11:40'),
			'sa_011_knock',
			b('shapes', 1.8, 'the frosted glass door: two small shapes behind it, perfectly still'),
			'boy_002_hello',
			'girl_001_car',
			'sa_012_kids',
			'sa_013_wiped',
			b('eyes', 2.6, 'through the wiped spot: two children\'s faces; their eyes completely black'),
		],
		tail: 0.2,
		sfx: [
			{sound: 'floor_creak', at: 'sa_008_upstairs', offset: 1.8, volume: 0.45},
			{sound: 'floor_creak', at: 'sa_008_upstairs', offset: 4.2, volume: 0.4},
			{sound: 'floor_creak', at: 'sa_009_settle', offset: 0.4, volume: 0.35},
			{sound: 'knock_soft', at: 'sa_011_knock', fromEnd: true, offset: -0.6, volume: 0.65},
			{sound: 'cloth_rustle', at: 'sa_013_wiped', fromEnd: true, offset: 0.1, volume: 0.4},
		],
		overlays: [],
		beds: {wind: 0.12, room: 0.35, clock: 0.25, house: 0},
		bedAutomation: [
			{at: 'shapes', fade: 0.4, set: {wind: 0, house: 0.3, drone: 0.15}},
			{at: 'eyes', fade: 0.1, set: {drone: 0.35, heart: 0.35, clock: 0}},
		],
		bedFade: 0.8,
	},
	{
		id: 'no',
		name: 'No',
		steps: [
			'sa_014_no',
			'boy_003_minute',
			'girl_002_dark',
			'sa_015_howlong',
			'girl_003_remember',
			'sa_016_stories',
			'sa_017_locked',
			'sa_018_phone',
			'sa_019_running',
		],
		tail: 0.2,
		sfx: [
			{sound: 'lock_turn', at: 'sa_017_locked', offset: 2.6, volume: 0.55},
			{sound: 'phone_pickup', at: 'sa_018_phone', offset: 0.6, volume: 0.5},
		],
		overlays: [],
		beds: {room: 0.3, house: 0.25, drone: 0.2, heart: 0},
		bedAutomation: [{at: 'sa_018_phone', fromEnd: true, fade: 0.4, set: {tension: 0.18}}],
		bedFade: 1.2,
	},
	{
		id: 'night',
		name: 'All night',
		steps: [
			b('time', 2.4, 'the clock: 12:30, 1:15...; the shapes at the glass, then at the window, then the glass again'),
			'sa_020_asked',
			'boy_004_comein',
			'girl_004_coming',
			'sa_021_threat',
			'sa_022_mom',
			'boy_005_stopped',
			'sa_023_ear',
			'sa_024_sang',
			'sa_025_name',
			'sa_026_laughed',
			'sa_027_breath',
			b('creak', 1.8, '2:40: a heavy creak somewhere behind the children; both go completely still'),
			'girl_005_shh',
			'sa_028_three',
			'girl_006_here',
			'sa_029_held',
			b('quiet', 2.0, 'Sarah on the floor with the baby, eyes shut; the shapes are gone'),
		],
		tail: 0.2,
		sfx: [
			{sound: 'knock_soft', at: 'sa_020_asked', fromEnd: true, offset: -0.4, volume: 0.45},
			{sound: 'musicbox_lullaby', at: 'sa_024_sang', offset: 0.6, volume: 0.22, maxDuration: 9},
			{sound: 'floor_creak', at: 'creak', offset: 0.2, volume: 0.7},
			{sound: 'door_touch', at: 'sa_028_three', offset: 2.6, volume: 0.5},
			{sound: 'knock_soft', at: 'sa_029_held', offset: 0.4, volume: 0.35},
		],
		overlays: [],
		beds: {room: 0.25, house: 0.25, drone: 0.15, tension: 0, clock: 0.2},
		bedAutomation: [
			{at: 'creak', fade: 0.1, set: {room: 0.1, clock: 0, drone: 0.35, heart: 0.4}},
			{at: 'sa_029_held', fade: 1.0, set: {heart: 0.2, drone: 0.25}},
			{at: 'quiet', fade: 1.5, set: {heart: 0, drone: 0.1, house: 0.15}},
		],
		bedFade: 1.0,
	},
	{
		id: 'morning',
		name: 'Morning',
		steps: [
			b('dawn', 2.0, 'dawn: the farmhouse, a sheriff\'s car in the yard; smooth untouched snow'),
			'sher_001_tracks',
			'sa_030_showed',
			b('opens', 2.6, 'the sheriff opens the glass door: not the yard - a narrow dark hallway, old coats, a staircase into black'),
			'sher_002_outside',
			b('wire', 1.2, 'he crouches: the phone wire runs along the hallway skirting, pulled out of the wall'),
			'sher_003_line',
			b('hands', 2.4, 'close: two small handprints on the glass - on the hallway side'),
			'sa_031_flashlight',
		],
		tail: 0.2,
		sfx: [
			{sound: 'door_open', at: 'opens', offset: 0.2, volume: 0.55},
			{sound: 'footsteps_in', at: 'sa_031_flashlight', offset: 0.6, volume: 0.35},
		],
		overlays: [],
		beds: {wind: 0.25, room: 0, house: 0, drone: 0, heart: 0, tension: 0, clock: 0},
		bedAutomation: [
			{at: 'sa_030_showed', fade: 0.8, set: {wind: 0.05, room: 0.2}},
			{at: 'opens', offset: 0.4, fade: 0.6, set: {house: 0.45, drone: 0.3}},
		],
		bedFade: 1.2,
	},
	{
		id: 'harlans',
		name: 'The Harlans',
		steps: [
			b('table', 1.2, 'the kitchen by day: Mrs Dale white-faced at the table; Sarah holding Lily'),
			'dale_003_realtor',
			'dale_004_play',
			'dale_005_mother',
			'dale_006_sing',
			'sa_032_eyes',
			'sa_033_already',
			'sa_034_whatever',
			'sa_035_kept',
		],
		tail: 0.3,
		sfx: [],
		overlays: [],
		beds: {room: 0.25, house: 0.1, drone: 0.15},
		bedAutomation: [{at: 'sa_033_already', fade: 2.0, set: {drone: 0.28, house: 0.2}}],
		bedFade: 1.2,
	},
	{
		id: 'still',
		name: 'Still asking',
		steps: [
			b('now', 1.6, 'today: a grown woman alone at a small kitchen table late at night; her phone buzzes'),
			'sa_036_moved',
			b('alert', 2.0, 'her phone: "Family moves into restored Harlan farmhouse"'),
			'sa_037_girls',
			b('farmnight', 2.2, 'the farmhouse at night: a new family\'s car; one yellow kitchen window'),
			b('glass2', 2.4, 'the frosted glass: two small shapes; behind them, something much taller, bending down'),
			'boy_006_hello',
			'sa_038_letthem',
			'sa_039_stop',
			b('last', 4.2, 'black; CAN WE COME IN?'),
		],
		tail: 0,
		sfx: [
			{sound: 'phone_vibrate', at: 'now', offset: 0.6, volume: 0.45},
			{sound: 'knock_soft', at: 'glass2', offset: 0.9, volume: 0.55},
		],
		overlays: [],
		beds: {room: 0, house: 0, wind: 0, drone: 0.1},
		bedAutomation: [
			{at: 'farmnight', fade: 0.6, set: {wind: 0.45}},
			{at: 'glass2', fade: 0.2, set: {wind: 0, house: 0.35, drone: 0.3}},
			{at: 'last', fade: 2.5, set: {house: 0, drone: 0}},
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
	knock: [hit('sub_drop', 'eyes', 0.05, 0.32), hit('stinger', 'eyes', 0.1, 0.2)],
	night: [hit('bass_hit', 'creak', 0.2, 0.25), hit('riser_short', 'girl_006_here', -0.6, 0.18)],
	morning: [hit('sub_drop', 'opens', 0.6, 0.3), hit('boom_hit', 'hands', 0.1, 0.32)],
	still: [hit('riser_short', 'glass2', 0.2, 0.2), hit('boom_hit', 'last', 0.05, 0.35)],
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
const FEMALE = new Set(['sarah', 'dale', 'girl']);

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

const BED_NAMES: BedName[] = ['room', 'wind', 'house', 'drone', 'tension', 'heart', 'clock'];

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
				allSfx.push({sound: breath, start: bs, end: bs + 1.5, volume: l.character === 'sarah' ? 0.3 : 0.42});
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
			.filter((x) => !x.overlay && x.line.character === 'sarah')
			.map((x) => x.line.text)
			.join(' ');
		const dialogueIds = lines.filter((x) => !x.overlay && x.line.character !== 'sarah').map((x) => x.line.id);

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
