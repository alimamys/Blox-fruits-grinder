// Every spoken line in "The Girl on the Desert Road", in story order.
//
// Conventions
//  - `id` === filename stem. Files live in public/audio/<character folder>/<id>.wav
//  - `text` is the script (what the subtitles show); `spokenText` (optional) is what the
//    TTS engine reads (numbers spelled out, pauses written as "..." etc).
//  - pauseBefore / pauseAfter are deliberately NOT uniform. Normal sentences get
//    0.2-0.45 s, reveals 0.7-1.3 s; the big suspense holds are timeline beats.
//  - fearLevel: 1 confusion, 2 unease, 3 controlled fear, 4 panic, 5 terror.
//  - The whole film is Faisal's confession, told the day after, in the majlis of the girl's mother; only at the
//    end do we see who he has been talking to. His narration is dry and close; his lines inside the story are too.
import type {CharacterId, VoiceLine} from './types';
import {VOICES} from './voiceConfig';

const DEFAULT_EFFECT: Record<CharacterId, VoiceLine['audioEffect']> = {
	faisal: 'none',
	mariam: 'none',
	mother: 'none',
	attendant: 'none',
};

const DEFAULT_EMOTION: Record<CharacterId, VoiceLine['emotion']> = {
	faisal: 'serious',
	mariam: 'uneasy',
	mother: 'grieving',
	attendant: 'casual',
};

type Opts = Partial<Omit<VoiceLine, 'id' | 'character' | 'text' | 'scene' | 'filename'>>;

const line = (scene: string, character: CharacterId, id: string, text: string, o: Opts = {}): VoiceLine => ({
	id,
	character,
	text,
	scene,
	emotion: o.emotion ?? DEFAULT_EMOTION[character],
	intensity: o.intensity ?? 0.4,
	pace: o.pace ?? 1,
	volume: o.volume ?? 1,
	pauseBefore: o.pauseBefore ?? 0,
	pauseAfter: o.pauseAfter ?? 0.35,
	audioEffect: o.audioEffect ?? DEFAULT_EFFECT[character],
	pan: o.pan ?? VOICES[character].post.pan,
	filename: `${VOICES[character].folder}/${id}.wav`,
	fearLevel: o.fearLevel ?? 0,
	breath: o.breath ?? 'none',
	direction: o.direction ?? '',
	spokenText: o.spokenText,
	blendTo: o.blendTo,
	voiceTweak: o.voiceTweak,
	fishTags: o.fishTags,
});

/** A scene's line makers; `d` holds that scene's default options for Faisal's narration. */
const scene = (s: string, d: Opts = {}) => ({
	f: (id: string, text: string, o: Opts = {}) => line(s, 'faisal', id, text, {...d, ...o}),
	m: (id: string, text: string, o: Opts = {}) => line(s, 'mariam', id, text, o),
	w: (id: string, text: string, o: Opts = {}) => line(s, 'mother', id, text, o),
	a: (id: string, text: string, o: Opts = {}) => line(s, 'attendant', id, text, o),
});

// ---------------------------------------------------------------------------
// 1. THE CONFESSION - a dim room; we don't see who he is talking to
// ---------------------------------------------------------------------------
const c1 = scene('open', {emotion: 'serious', intensity: 0.4});
const OPEN: VoiceLine[] = [
	c1.f('faisal_001_tell', "I have to tell you something. And when I've finished, you can decide what to do with me.", {pace: 0.92, pauseAfter: 0.8, fishTags: '[low, heavy, serious]'}),
];

// ---------------------------------------------------------------------------
// 2. THE OLD ROAD - midnight; the girl at the bend by the broken pylon
// ---------------------------------------------------------------------------
const c2 = scene('road', {emotion: 'serious', intensity: 0.35});
const ROAD: VoiceLine[] = [
	c2.f('faisal_002_highway', 'Last night, the new highway was closed for repairs, so I took the old desert road home.', {pauseAfter: 0.4}),
	c2.f('faisal_003_twenty', "I hadn't driven that road in twenty years. I told myself there was no reason. I told myself a lot of things.", {pauseAfter: 0.6}),
	c2.f('faisal_004_dark', 'It was a little after midnight. No lights. No other cars. Just the road, and the dark on both sides.', {pace: 0.95, pauseAfter: 0.5}),
	c2.f('faisal_005_someone', 'Near the bend by the broken pylon, someone was standing at the side of the road.', {emotion: 'uneasy', pauseAfter: 0.5, fearLevel: 1}),
	c2.f('faisal_006_white', 'A girl. Sixteen, maybe. Barefoot, in a thin white dress. In the middle of the desert. In January.', {emotion: 'uneasy', pace: 0.92, pauseAfter: 0.6, fearLevel: 1}),
	c2.f('faisal_007_stopped', 'I should have kept driving. I stopped.', {pace: 0.9, pauseAfter: 0.7}),
];

// ---------------------------------------------------------------------------
// 3. THE GIRL - "Please, uncle. My mother is waiting."
// ---------------------------------------------------------------------------
const c3 = scene('girl', {emotion: 'serious', intensity: 0.35});
const GIRL: VoiceLine[] = [
	c3.m('mariam_001_please', "Please, uncle. My mother is waiting for me. It isn't far.", {pauseAfter: 0.5, fishTags: '[soft, cold, pleading]'}),
	c3.f('faisal_008_back', 'She got into the back seat. She was shaking with cold, so I gave her my jacket.', {pauseAfter: 0.4}),
	c3.f('faisal_009_name', "What's your name?", {emotion: 'casual', pauseAfter: 0.3, fishTags: '[gentle]'}),
	c3.m('mariam_002_mariam', 'Mariam.', {pauseAfter: 0.5, fishTags: '[soft]'}),
	c3.f('faisal_010_alone', 'What are you doing out here alone, Mariam?', {emotion: 'casual', pauseAfter: 0.4, fishTags: '[gentle, concerned]'}),
	c3.m('mariam_003_waiting', 'Waiting for someone to stop.', {pace: 0.9, pauseAfter: 0.8, fishTags: '[soft, quiet]'}),
];

// ---------------------------------------------------------------------------
// 4. THE DRIVE - "There's a bend coming. Slow down."
// ---------------------------------------------------------------------------
const c4 = scene('drive', {emotion: 'uneasy', intensity: 0.4, fearLevel: 1});
const DRIVE: VoiceLine[] = [
	c4.f('faisal_011_quiet', "She didn't talk much. She watched the road through the window, like she knew every stone of it.", {pauseAfter: 0.5}),
	c4.m('mariam_004_bend', "There's a bend coming. Slow down, please. People always drive too fast here.", {pace: 0.92, pauseAfter: 0.6, fishTags: '[quiet, serious]'}),
	c4.f('faisal_012_slowed', "I slowed down. As we went around the bend, she put her hand flat against the glass, and she didn't say a word until it was behind us.", {pace: 0.95, pauseAfter: 0.7}),
];

// ---------------------------------------------------------------------------
// 5. THE PETROL STATION - "Sir... which girl?"
// ---------------------------------------------------------------------------
const c5 = scene('station', {emotion: 'uneasy', intensity: 0.45, fearLevel: 2});
const STATION: VoiceLine[] = [
	c5.f('faisal_013_petrol', 'I stopped for petrol at the last station before the villages.', {emotion: 'serious', pauseAfter: 0.4}),
	c5.a('attendant_001_full', 'Fill it up, sir?', {pauseAfter: 0.3, fishTags: '[friendly, tired]'}),
	c5.f('faisal_014_tea', "Fill it up. And a hot tea for the girl in the back, please. She's freezing.", {emotion: 'casual', pauseAfter: 0.5, fishTags: '[friendly]'}),
	c5.f('faisal_015_looked', 'He bent down and looked in through the back window. Then he looked at me, for a long time.', {pauseAfter: 0.6}),
	c5.a('attendant_002_which', 'Sir... which girl?', {emotion: 'confused', pace: 0.9, pauseAfter: 0.9, fishTags: '[confused, careful]'}),
	c5.f('faisal_016_mirror', 'I looked in the mirror. The back seat was empty. My jacket was lying on it, folded.', {pace: 0.92, pauseAfter: 0.5, fearLevel: 3}),
	c5.f('faisal_017_turned', 'I turned around. She was sitting right there, looking at me.', {emotion: 'afraid', pace: 0.9, pauseAfter: 0.6, fearLevel: 3}),
	c5.m('mariam_005_waiting', "Please, uncle. She's waiting.", {pace: 0.9, pauseAfter: 0.6, fishTags: '[soft, calm]'}),
	c5.f('faisal_018_tea', "I didn't wait for the tea.", {pauseAfter: 0.6}),
];

// ---------------------------------------------------------------------------
// 6. THE HOUSE - one light on; "Thank you for stopping."
// ---------------------------------------------------------------------------
const c6 = scene('house', {emotion: 'uneasy', intensity: 0.4, fearLevel: 2});
const HOUSE: VoiceLine[] = [
	c6.f('faisal_019_track', 'She showed me the way. Off the road, down a sand track, to a small old house with one light on.', {pauseAfter: 0.5}),
	c6.m('mariam_006_thank', 'Thank you for stopping.', {pace: 0.9, pauseAfter: 0.7, fishTags: '[soft, grateful]'}),
	c6.f('faisal_020_ran', "She ran inside. She was still wearing my jacket. I told myself I'd come back for it in the morning.", {pauseAfter: 0.7}),
];

// ---------------------------------------------------------------------------
// 7. THE MORNING - the photograph; "My daughter died twenty years ago."
// ---------------------------------------------------------------------------
const c7 = scene('morning', {emotion: 'serious', intensity: 0.4, fearLevel: 2});
const MORNING: VoiceLine[] = [
	c7.f('faisal_021_older', 'This morning, the house looked older. The paint had peeled. The garden was dead. An old woman in a black abaya opened the door.', {pauseAfter: 0.5}),
	c7.f('faisal_022_jacket', 'Good morning, mother. Your daughter Mariam borrowed my jacket last night.', {emotion: 'casual', pauseAfter: 0.7, fishTags: '[polite]'}),
	c7.f('faisal_023_wall', "She didn't answer. She stepped aside, and pointed at the wall.", {pauseAfter: 0.5}),
	c7.f('faisal_024_photo', 'There was a photograph. The same girl. The same white dress.', {pace: 0.9, pauseAfter: 0.8, fearLevel: 3}),
	c7.w('mother_001_died', 'My daughter died twenty years ago. Last night was twenty years exactly.', {pace: 0.9, pauseAfter: 0.6, fishTags: '[quiet, tired, sad]'}),
	c7.w('mother_002_bend', 'She was walking home on the old road. At the bend by the pylon, a car hit her. The driver never stopped. They never found him.', {pace: 0.92, pauseAfter: 0.6, fishTags: '[quiet, bitter, sad]'}),
	c7.w('mother_003_light', 'Every year, on that night, I leave the light on.', {pace: 0.88, pauseAfter: 0.8, fishTags: '[soft, sad]'}),
];

// ---------------------------------------------------------------------------
// 8. THE GRAVE - his jacket, folded; the date
// ---------------------------------------------------------------------------
const c8 = scene('grave', {emotion: 'serious', intensity: 0.4, fearLevel: 2});
const GRAVE: VoiceLine[] = [
	c8.f('faisal_025_buried', "She told me where Mariam was buried. I don't know why I went.", {pauseAfter: 0.5}),
	c8.f('faisal_026_stones', 'The graves there are just stones in the sand. Hers had a name, and a date.', {pauseAfter: 0.5}),
	c8.f('faisal_027_folded', 'On top of it, folded neatly, was my jacket.', {pace: 0.9, pauseAfter: 0.8, fearLevel: 3}),
	c8.f('faisal_028_date', 'I read the date. Then I read it again.', {pace: 0.88, pauseAfter: 0.9, fearLevel: 3}),
];

// ---------------------------------------------------------------------------
// 9. TWENTY YEARS AGO - the thump at the bend; he never stopped
// ---------------------------------------------------------------------------
const c9 = scene('memory', {emotion: 'grieving', intensity: 0.45, fearLevel: 2});
const MEMORY: VoiceLine[] = [
	c9.f('faisal_029_nineteen', 'Twenty years ago, I was nineteen. I had a new car, and I drove the way nineteen-year-olds drive.', {pauseAfter: 0.5}),
	c9.f('faisal_030_january', 'One night in January, coming home on the old road, I took the bend by the pylon too fast.', {pauseAfter: 0.3}),
	c9.f('faisal_031_thump', 'Something hit the windscreen. A thump. A crack across the glass.', {pace: 0.9, pauseAfter: 0.6, fearLevel: 3}),
	c9.f('faisal_032_dog', "I told myself it was a dog. I didn't stop. I didn't look in the mirror. And I never drove that road again.", {pace: 0.92, pauseAfter: 0.8}),
	c9.f('faisal_033_same', 'It was the same date.', {pace: 0.85, pauseAfter: 1.0, fishTags: '[quiet, broken]'}),
];

// ---------------------------------------------------------------------------
// 10. THE TRUTH - the room is her mother's majlis; she has heard everything
// ---------------------------------------------------------------------------
const c10 = scene('truth', {emotion: 'grieving', intensity: 0.45, fearLevel: 1});
const TRUTH: VoiceLine[] = [
	c10.f('faisal_034_asked', "She didn't scream at me. She didn't hurt me. She asked me for one thing. To stop, and take her home.", {pace: 0.92, pauseAfter: 0.6}),
	c10.f('faisal_035_made', "Twenty years ago, I didn't stop. Last night, she made sure I did.", {pace: 0.9, pauseAfter: 0.9}),
	c10.f('faisal_036_here', "So that's why I came back to your house. You waited twenty years to know who it was. Now you know.", {pace: 0.9, pauseAfter: 1.0, fishTags: '[quiet, ashamed]'}),
	c10.w('mother_004_sat', 'Last night, she came home and sat with me until morning. She was wearing a man\'s jacket.', {emotion: 'unnaturally_calm', pace: 0.9, pauseAfter: 0.6, fishTags: '[quiet, calm]'}),
	c10.w('mother_005_kind', 'She said a kind man stopped for her.', {emotion: 'unnaturally_calm', pace: 0.88, pauseAfter: 0.9, fishTags: '[quiet, calm]'}),
	c10.w('mother_006_face', "Twenty years I prayed to see your face. Now I see it... and I don't know what I wanted.", {pace: 0.88, pauseAfter: 0.8, fishTags: '[quiet, trembling]'}),
	c10.w('mother_007_police', 'The police are between you and God. But you will drive her home. Every year. On that night.', {emotion: 'authoritative', pace: 0.88, pauseAfter: 1.0, fishTags: '[firm, quiet]'}),
];

// ---------------------------------------------------------------------------
// 11. EVERY JANUARY - "She forgave me on the road. Her mother hasn't."
// ---------------------------------------------------------------------------
const c11 = scene('ending', {emotion: 'serious', intensity: 0.4, fearLevel: 1});
const ENDING: VoiceLine[] = [
	c11.f('faisal_037_police', "That was two winters ago. I haven't gone to the police. Not yet.", {pauseAfter: 0.6}),
	c11.f('faisal_038_every', 'But every January, a little after midnight, I drive the old desert road. Slowly.', {pace: 0.92, pauseAfter: 0.6}),
	c11.f('faisal_039_there', "And at the bend by the pylon, she's always there. Waiting for someone to stop.", {pace: 0.9, pauseAfter: 0.9}),
	c11.f('faisal_040_forgave', "She forgave me on the road. Her mother hasn't.", {pace: 0.88, pauseAfter: 0.7}),
	c11.f('faisal_041_deserve', "And I still don't know which one I deserve.", {pace: 0.85, pauseAfter: 1.2, fishTags: '[quiet]'}),
];

export const VOICE_LINES: VoiceLine[] = [...OPEN, ...ROAD, ...GIRL, ...DRIVE, ...STATION, ...HOUSE, ...MORNING, ...GRAVE, ...MEMORY, ...TRUTH, ...ENDING];
export const LINE_BY_ID: Record<string, VoiceLine> = Object.fromEntries(VOICE_LINES.map((l) => [l.id, l]));
