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
// Sound: the flat is quiet (the city far off through the window, room tone, paper); the village by day is cicadas,
// and they STOP when she says "po... po... po..."; the river runs; the summer night is frogs and insects; the van is
// its engine and the uncles praying. A low drone and a heartbeat only on the worst moments; silence beats a score.
// ---------------------------------------------------------------------------
const ALL0 = {room: 0, night: 0, car: 0, cicadas: 0, river: 0, city: 0, drone: 0, tension: 0, heart: 0};
export const SCENES: SceneDef[] = [
	{
		id: 'open',
		name: 'The letter',
		steps: [
			b('open_black', 1.6, 'black; a small flat at night fades in: a desk lamp, long hands, an old envelope'),
			'kenta_001_letter',
			'kenta_002_father',
			'kenta_003_drawer',
			'kenta_004_before',
			b('title', 3.2, 'EIGHT FEET TALL'),
		],
		tail: 0.2,
		sfx: [
			{sound: 'paper_drag', at: 'open_black', offset: 0.9, volume: 0.5},
			{sound: 'page_turn', at: 'kenta_003_drawer', fromEnd: true, offset: 0.1, volume: 0.6},
		],
		overlays: [],
		beds: {...ALL0, city: 0.3, room: 0.1},
		bedAutomation: [{at: 'title', fade: 0.6, set: {city: 0, room: 0, drone: 0.25}}],
		bedFade: 0.01,
	},
	{
		id: 'village',
		name: 'The village',
		steps: [
			b('village', 1.8, 'summer: rice fields, the mountains, the village; a bus pulls away'),
			'kenta_005_twelve',
			'kenta_006_statues',
			b('jizo', 1.4, 'the little stone statue in its red bib, at the edge of the road'),
			'kenta_007_safe',
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {cicadas: 0.6, drone: 0},
		bedAutomation: [{at: 'jizo', fade: 1.0, set: {drone: 0.12}}, {at: 'kenta_007_safe', fromEnd: true, fade: 1.0, set: {drone: 0}}],
		bedFade: 1.2,
	},
	{
		id: 'river',
		name: 'The river',
		steps: [
			b('river', 1.2, 'morning at the river: Grandpa and Kenta fishing'),
			'kenta_008_fishing',
			b('splash', 1.4, 'the carp comes out of the water, flapping; its split tail'),
			'grandpa_001_split',
			'kenta_009_hat',
			b('reeds', 1.6, 'across the river, above the reeds: a white hat, perfectly still'),
		],
		tail: 0.2,
		sfx: [{sound: 'water_splash', at: 'splash', offset: 0.05, volume: 0.8}],
		overlays: [],
		beds: {cicadas: 0.35, river: 0.6},
		bedAutomation: [{at: 'reeds', fade: 1.0, set: {drone: 0.2}}],
		bedFade: 1.0,
	},
	{
		id: 'hedge',
		name: 'The hedge',
		steps: [
			'kenta_010_alone',
			'her_001_po',
			'kenta_011_deep',
			'kenta_012_hedge',
			'kenta_013_hat',
			b('hat', 1.8, 'the hat moves along the top of the hedge, towards the gap'),
			'kenta_014_gap',
			b('black', 2.2, 'black; silence'),
			'grandma_001_where',
			'kenta_015_minute',
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {river: 0, cicadas: 0.6, drone: 0},
		bedAutomation: [
			// the cicadas stop dead when she speaks
			{at: 'her_001_po', offset: -0.25, fade: 0.25, set: {cicadas: 0, drone: 0.2}},
			{at: 'hat', fade: 1.0, set: {drone: 0.4, heart: 0.4}},
			{at: 'black', fade: 0.05, set: {drone: 0, heart: 0}},
			{at: 'grandma_001_where', offset: -0.1, fade: 0.1, set: {cicadas: 0.5}},
		],
		bedFade: 1.0,
	},
	{
		id: 'dinner',
		name: 'Dinner',
		steps: [
			b('dusk', 1.2, 'the house at dusk; he ducks under the kitchen door'),
			'kenta_016_duck',
			'kenta_017_dog',
			'kenta_018_told',
			'grandpa_002_how',
			'boy_001_taller',
			'kenta_019_bowl',
			'grandpa_003_see',
			'boy_002_no',
			'kenta_020_lied',
			'grandpa_004_woman',
			'grandpa_005_statues',
			'grandpa_006_tonight',
		],
		tail: 0.2,
		sfx: [
			{sound: 'dog_whine', at: 'kenta_017_dog', offset: 0.6, volume: 0.5},
			{sound: 'chopsticks', at: 'kenta_018_told', fromEnd: true, offset: -0.5, volume: 0.6},
			{sound: 'bowl_drop', at: 'kenta_019_bowl', offset: 0.05, volume: 0.8},
		],
		overlays: [],
		beds: {cicadas: 0, night: 0.25, room: 0.12, drone: 0.05},
		bedAutomation: [{at: 'grandpa_004_woman', fade: 1.5, set: {drone: 0.25}}],
		bedFade: 1.0,
	},
	{
		id: 'room',
		name: 'The room',
		steps: [
			'kenta_021_salt',
			'grandpa_007_bar',
			'grandpa_008_voices',
			b('night', 1.6, 'the room at night: the boy in the middle, the Buddha in his lap, a bowl of salt in each corner'),
			'kenta_022_watched',
			'kenta_023_one',
			b('salt', 2.0, 'the salt goes black in all four bowls at once'),
			'kenta_024_close',
			'kenta_025_two',
			b('knock', 1.4, 'three slow knocks on the paper door'),
			'grandpa_009_open',
			'kenta_026_exactly',
			'grandpa_010_river',
			'kenta_027_rule',
			b('silence', 2.4, 'a long silence at the door; Grandpa\'s shadow on the paper'),
			'grandpa_011_please',
			'kenta_028_crying',
		],
		tail: 0.2,
		sfx: [
			{sound: 'salt_hiss', at: 'salt', offset: 0.1, volume: 0.6},
			{sound: 'knock_soft', at: 'knock', offset: 0.15, volume: 0.9},
			{sound: 'floor_creak', at: 'kenta_028_crying', offset: 0.2, volume: 0.5},
		],
		overlays: [],
		beds: {night: 0.35, room: 0.1, drone: 0.1},
		bedAutomation: [
			{at: 'kenta_023_one', fade: 2.0, set: {drone: 0.35}},
			{at: 'salt', fade: 0.4, set: {night: 0.1, tension: 0.3}},
			{at: 'knock', fade: 0.1, set: {tension: 0, heart: 0.5}},
			{at: 'silence', fade: 0.8, set: {heart: 0.3}},
			{at: 'kenta_028_crying', fade: 2.0, set: {heart: 0, drone: 0.15, night: 0.3}},
		],
		bedFade: 1.0,
	},
	{
		id: 'convoy',
		name: "Seven o'clock",
		steps: [
			b('dawn', 1.4, 'seven o\'clock: the paper door slides open'),
			'kenta_029_seven',
			'grandma_002_look',
			'kenta_030_cars',
			'kenta_031_line',
			'kenta_032_statue',
			b('statue', 1.0, 'the van passes the stone statue'),
			'her_002_po',
			'kenta_033_window',
			'kenta_034_cracked',
		],
		tail: 0.2,
		sfx: [
			{sound: 'door_open', at: 'dawn', offset: 0.3, volume: 0.5},
			{sound: 'car_door', at: 'kenta_030_cars', offset: 1.0, volume: 0.6},
			{sound: 'stone_crack', at: 'kenta_034_cracked', offset: 1.2, volume: 0.7},
		],
		overlays: [
			{line: 'uncle_001_namu', at: 'kenta_031_line', offset: 0.6, volume: 0.6},
			{line: 'uncle_001_namu', at: 'kenta_033_window', offset: 0.4, volume: 0.9},
		],
		beds: {night: 0, room: 0, cicadas: 0.25, car: 0, drone: 0.1},
		bedAutomation: [
			{at: 'kenta_030_cars', offset: 1.4, fade: 1.0, set: {car: 0.6, cicadas: 0.1}},
			{at: 'statue', fade: 0.3, set: {car: 0.3, drone: 0.4, heart: 0.5}},
			{at: 'kenta_034_cracked', fade: 2.0, set: {car: 0.6, drone: 0.1, heart: 0}},
		],
		bedFade: 0.6,
	},
	{
		id: 'after',
		name: 'After',
		steps: [
			b('platform', 1.2, 'the little station: his father waiting; Grandpa standing back'),
			'kenta_035_station',
			'kenta_036_never',
			'kenta_037_sister',
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {car: 0, cicadas: 0.35, drone: 0.08},
		bedAutomation: [{at: 'kenta_036_never', fade: 1.2, set: {cicadas: 0, city: 0.25, room: 0.1}}],
		bedFade: 0.8,
	},
	{
		id: 'letter',
		name: 'The letter',
		steps: [
			'kenta_038_tonight',
			b('unfold', 1.2, 'he unfolds the letter: Grandpa\'s handwriting'),
			'grandpa_012_son',
			'grandpa_013_black',
			'grandpa_014_carp',
			'grandpa_015_blanket',
			'grandpa_016_hedge',
			'grandpa_017_baby',
		],
		tail: 0.2,
		sfx: [{sound: 'paper_drag', at: 'unfold', offset: 0.1, volume: 0.6}],
		overlays: [],
		beds: {cicadas: 0, city: 0.22, room: 0.1, drone: 0.1},
		bedAutomation: [{at: 'grandpa_015_blanket', fade: 2.0, set: {drone: 0.3}}, {at: 'grandpa_017_baby', fade: 1.0, set: {drone: 0.4}}],
		bedFade: 0.8,
	},
	{
		id: 'rule',
		name: 'The rule',
		steps: [
			'kenta_039_wrong',
			'kenta_040_rule',
			b('stand', 4.2, 'he stands up - and keeps standing up; his head bends against the ceiling; his shadow wears a wide hat'),
			b('hedge_night', 1.6, 'the village at night: above the hedge, a white hat moves slowly along'),
			'boy_003_po',
			b('last', 2.2, 'the hat stops at the gap; black'),
		],
		tail: 0,
		sfx: [{sound: 'floor_creak', at: 'stand', offset: 0.2, volume: 0.7}],
		overlays: [],
		beds: {city: 0.18, room: 0.1, drone: 0.2},
		bedAutomation: [
			{at: 'stand', fade: 2.5, set: {drone: 0.5, city: 0.05}},
			{at: 'hedge_night', fade: 0.3, set: {drone: 0.15, city: 0, room: 0, night: 0.35}},
			{at: 'last', offset: 1.0, fade: 1.2, set: {night: 0}},
		],
		bedFade: 0.8,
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
	letter: {sound: 'whoosh_1', volume: 0.1},
};

const hit = (sound: string, at: string, offset = 0, volume = 0.4, extra: Partial<SfxCue> = {}): SfxCue => ({sound, at, offset, volume, ...extra});

const HITS: Record<string, SfxCue[]> = {
	open: [hit('boom_hit', 'title', 0.1, 0.32)],
	river: [hit('bass_hit', 'reeds', 0.2, 0.2)],
	hedge: [hit('sub_drop', 'black', 0.0, 0.3)],
	room: [hit('stinger', 'salt', 0.1, 0.3), hit('bass_hit', 'knock', 0.1, 0.25)],
	convoy: [hit('sub_drop', 'her_002_po', -0.2, 0.3)],
	letter: [hit('sub_drop', 'grandpa_015_blanket', 0.0, 0.25), hit('riser_short', 'grandpa_017_baby', 0.0, 0.2)],
	rule: [hit('boom_hit', 'stand', 1.8, 0.4), hit('sub_drop', 'hedge_night', 0.0, 0.3)],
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
const FEMALE = new Set(['grandma']);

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

const BED_NAMES: BedName[] = ['room', 'night', 'car', 'cicadas', 'river', 'city', 'drone', 'tension', 'heart'];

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
				allSfx.push({sound: breath, start: bs, end: bs + 1.5, volume: l.character === 'kenta' ? 0.3 : 0.42});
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
			.filter((x) => !x.overlay && x.line.character === 'kenta')
			.map((x) => x.line.text)
			.join(' ');
		const dialogueIds = lines.filter((x) => !x.overlay && x.line.character !== 'kenta').map((x) => x.line.id);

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
