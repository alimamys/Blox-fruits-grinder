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
// Sound: the kitchen is a quiet room; Dot's is a fluorescent hum and rain on the windows; the drive is rain on the roof
// and the wipers, and a truck engine growing behind her; the horn drowns Leon. The barn is wind. A drone and a heartbeat
// only on the worst moments; silence beats a score.
// ---------------------------------------------------------------------------
const ALL0 = {room: 0, diner: 0, rain: 0, car: 0, truck: 0, barn: 0, night: 0, drone: 0, tension: 0, heart: 0};
export const SCENES: SceneDef[] = [
	{
		id: 'open',
		name: 'How they met',
		steps: [
			b('open_black', 1.4, 'a family kitchen, today; a framed photo on the fridge: a young woman and a smiling trucker by his rig, 1994'),
			'am_001_story',
			'am_002_heard',
			'am_003_really',
			b('title', 4.0, 'THE BRIGHTS'),
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {...ALL0, room: 0.3},
		bedAutomation: [{at: 'title', fade: 0.6, set: {room: 0, drone: 0.2}}],
		bedFade: 0.01,
	},
	{
		id: 'diner',
		name: 'The diner',
		steps: [
			b('rainout', 1.6, '1994: Dot\'s, a truck-stop diner on an empty highway at night, in the rain; one rig in the lot'),
			'am_004_dots',
			'am_005_one',
			'ry_001_coffee',
			'am_006_tip',
			'ca_001_boyfriend',
			'am_007_didnt',
			'am_008_leon',
			'am_009_hatch',
			'am_010_payphone',
			b('payphone', 1.6, 'Ray on the payphone in the rain; Leon at the window, watching him'),
			'ca_002_okay',
			'le_001_home',
		],
		tail: 0.2,
		sfx: [
			{sound: 'coffee_pour', at: 'ry_001_coffee', fromEnd: true, offset: 0.0, volume: 0.35},
			{sound: 'mug_set', at: 'am_006_tip', offset: 0.2, volume: 0.35},
			{sound: 'door_open', at: 'am_010_payphone', offset: 0.3, volume: 0.25},
		],
		overlays: [],
		beds: {drone: 0, diner: 0.2, rain: 0.25},
		bedAutomation: [{at: 'payphone', fade: 0.8, set: {drone: 0.12}}],
		bedFade: 0.8,
	},
	{
		id: 'drive',
		name: 'The drive',
		steps: [
			b('lot', 1.6, 'one o\'clock: the lot, empty now; Carol gets into her little car'),
			'am_011_one',
			'am_011b_apron',
			b('highway', 2.0, 'her small car alone on the highway in the rain'),
			'am_012_behind',
			'am_013_brights',
			b('flash', 2.2, 'flash, darkness, flash: her mirror goes white'),
			'ca_003_want',
			'am_014_sped',
			'am_015_white',
			b('shape', 1.4, 'in one white flash, for a moment: a shape sitting up on the back seat'),
			'le_002_carol',
			'am_016_screamed',
		],
		tail: 0.2,
		sfx: [
			{sound: 'car_door', at: 'lot', offset: 0.6, volume: 0.35},
			{sound: 'truck_horn', at: 'flash', offset: 0.9, volume: 0.45},
			{sound: 'truck_horn', at: 'le_002_carol', offset: -0.15, volume: 0.6},
		],
		overlays: [],
		beds: {diner: 0, rain: 0.3, car: 0, truck: 0},
		bedAutomation: [
			{at: 'highway', fade: 0.6, set: {rain: 0, car: 0.45}},
			{at: 'am_012_behind', fade: 2.0, set: {truck: 0.4}},
			{at: 'am_014_sped', fade: 1.0, set: {heart: 0.3}},
			{at: 'am_016_screamed', fade: 2.0, set: {heart: 0}},
		],
		bedFade: 0.6,
	},
	{
		id: 'hero',
		name: 'The hero',
		steps: [
			b('drivein', 2.2, 'her driveway: she hits the mailbox, runs from the car; the truck pulls in right behind'),
			'am_017_driveway',
			'ry_002_maam',
			'am_018_collar',
			'le_003_listen',
			'ry_003_shut',
			'am_019_dark',
			b('lights', 1.4, 'later: a deputy\'s car in the driveway, its lights turning'),
			'am_020_deputy',
			'ry_004_knife',
			'de_001_where',
			'ry_005_ran',
			'am_021_ditch',
			b('ditch', 1.8, 'morning: a ditch beside the fields, a mile away'),
			'am_022_married',
		],
		tail: 0.3,
		sfx: [
			{sound: 'car_impact', at: 'drivein', offset: 0.3, volume: 0.35},
			{sound: 'truck_brake', at: 'drivein', offset: 1.1, volume: 0.4},
			{sound: 'car_door', at: 'am_018_collar', offset: 0.2, volume: 0.4},
			{sound: 'body_drag', at: 'am_019_dark', offset: 0.2, volume: 0.35},
			{sound: 'door_close', at: 'am_019_dark', fromEnd: true, offset: -0.6, volume: 0.35},
		],
		overlays: [],
		beds: {car: 0.3, truck: 0.35, night: 0},
		bedAutomation: [
			{at: 'drivein', fade: 1.6, set: {car: 0, rain: 0.2}},
			{at: 'am_019_dark', fade: 1.5, set: {truck: 0.12}},
			{at: 'lights', fade: 1.0, set: {truck: 0, rain: 0.15, night: 0.2}},
			{at: 'ditch', fade: 1.0, set: {rain: 0, night: 0, drone: 0.15}},
		],
		bedFade: 0.8,
	},
	{
		id: 'car',
		name: 'The car',
		steps: [
			b('barn', 1.8, 'today: a barn in winter; a car-shaped tarp'),
			'am_023_sold',
			b('tarp', 1.4, 'Amy pulls the tarp off: a little blue hatchback from 1994'),
			'am_024_heart',
			'am_025_nine',
			b('breath', 2.4, 'in the driver\'s seat, her breath clouds; the windows fog'),
			'am_026_saw',
		],
		tail: 0.2,
		sfx: [
			{sound: 'cloth_rustle', at: 'tarp', offset: 0.1, volume: 0.5},
			{sound: 'car_door', at: 'am_025_nine', offset: 0.4, volume: 0.35},
		],
		overlays: [],
		beds: {drone: 0, barn: 0.3},
		bedAutomation: [{at: 'breath', fade: 1.5, set: {barn: 0.15, drone: 0.18}}],
		bedFade: 0.8,
	},
	{
		id: 'window',
		name: 'The window',
		steps: [
			b('fog', 2.6, 'the back window fogging; marks in the fog, written from the inside, backwards'),
			'am_027_writing',
			b('mirror', 2.4, 'in the mirror they read the right way round: IT\'S HIM. THE TRUCK. LEON.'),
			'am_028_said',
			'am_029_warn',
			'am_030_size',
			'am_031_every',
			'am_032_wrote',
			'am_032b_waited',
		],
		tail: 0.3,
		sfx: [],
		overlays: [],
		beds: {barn: 0.15, drone: 0.18},
		bedAutomation: [
			{at: 'mirror', fade: 0.4, set: {drone: 0.28}},
			{at: 'am_031_every', fade: 2.0, set: {drone: 0.18}},
		],
		bedFade: 0.6,
	},
	{
		id: 'mom',
		name: 'Mom',
		steps: [
			b('kitchen', 1.4, 'the family kitchen, evening; Carol at the sink; Ray asleep in his armchair in the next room'),
			'am_033_straight',
			'am_034_cry',
			'ca_004_first',
			'am_035_mom',
			'ca_005_married',
			'ca_006_patient',
			'am_036_thirty',
			'ca_007_home',
			b('eyes', 2.2, 'in the next room, Ray\'s eyes are open'),
		],
		tail: 0.2,
		sfx: [],
		overlays: [],
		beds: {barn: 0, drone: 0, room: 0.3},
		bedAutomation: [
			{at: 'ca_006_patient', fade: 1.0, set: {tension: 0.2}},
			{at: 'eyes', fade: 0.5, set: {tension: 0, drone: 0.25}},
		],
		bedFade: 0.6,
	},
	{
		id: 'route',
		name: 'Route 33',
		steps: [
			b('nightdrive', 1.8, 'today, night: Amy driving home past the boarded-up diner'),
			'am_037_route',
			'am_038_behind',
			'am_039_flashing',
			b('flash2', 2.0, 'flash, darkness, flash in her mirror'),
			b('phone', 1.4, 'her phone lights up on the dashboard: DAD'),
			'ry_006_honey',
			'ry_007_talk',
			b('last', 4.0, 'flash. Black. THE BRIGHTS.'),
		],
		tail: 0.2,
		sfx: [
			{sound: 'phone_vibrate', at: 'phone', offset: 0.1, volume: 0.45},
			{sound: 'truck_horn', at: 'flash2', offset: 0.6, volume: 0.4},
		],
		overlays: [],
		beds: {room: 0, drone: 0.1, car: 0.35, truck: 0},
		bedAutomation: [
			{at: 'am_038_behind', fade: 2.0, set: {truck: 0.4}},
			{at: 'flash2', fade: 0.5, set: {heart: 0.3}},
			{at: 'last', fade: 1.2, set: {car: 0, truck: 0, heart: 0, drone: 0}},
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
	drive: [hit('sub_drop', 'shape', 0.05, 0.3)],
	hero: [hit('stinger', 'ditch', 0.05, 0.2)],
	window: [hit('boom_hit', 'mirror', 0.0, 0.36)],
	mom: [hit('sub_drop', 'eyes', 0.1, 0.3)],
	route: [hit('riser_short', 'phone', -0.2, 0.18), hit('boom_hit', 'last', 0.05, 0.36)],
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
const FEMALE = new Set(['amy', 'carol']);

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

const BED_NAMES: BedName[] = ['room', 'diner', 'rain', 'car', 'truck', 'barn', 'night', 'drone', 'tension', 'heart'];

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
				allSfx.push({sound: breath, start: bs, end: bs + 1.5, volume: l.character === 'amy' ? 0.3 : 0.42});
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
			.filter((x) => !x.overlay && x.line.character === 'amy')
			.map((x) => x.line.text)
			.join(' ');
		const dialogueIds = lines.filter((x) => !x.overlay && x.line.character !== 'amy').map((x) => x.line.id);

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
