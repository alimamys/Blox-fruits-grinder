// Every spoken line in "Eight Feet Tall", in story order.
//
// Conventions
//  - `id` === filename stem. Files live in public/audio/<character folder>/<id>.wav
//  - `text` is the script (what the subtitles show); `spokenText` (optional) is what the
//    TTS engine reads (numbers spelled out, pauses written as "..." etc).
//  - pauseBefore / pauseAfter are deliberately NOT uniform. Normal sentences get
//    0.2-0.45 s, reveals 0.7-1.3 s; the big suspense holds are timeline beats.
//  - fearLevel: 1 confusion, 2 unease, 3 controlled fear, 4 panic, 5 terror.
//  - The whole film is told by "Kenta", twenty years later, at night in his flat, with his grandfather's letter in his
//    hands. Only at the end do we learn what he is. His narration is calm and close - a little too calm.
import type {CharacterId, VoiceLine} from './types';
import {VOICES} from './voiceConfig';

const DEFAULT_EFFECT: Record<CharacterId, VoiceLine['audioEffect']> = {
	kenta: 'none',
	boy: 'none',
	grandpa: 'none',
	grandma: 'none',
	her: 'distant',
	uncle: 'room',
};

const DEFAULT_EMOTION: Record<CharacterId, VoiceLine['emotion']> = {
	kenta: 'serious',
	boy: 'neutral',
	grandpa: 'warm',
	grandma: 'warm',
	her: 'hypnotized',
	uncle: 'whispering',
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

/** A scene's line makers; `d` holds that scene's default options for Kenta's narration. */
const scene = (s: string, d: Opts = {}) => ({
	k: (id: string, text: string, o: Opts = {}) => line(s, 'kenta', id, text, {...d, ...o}),
	b: (id: string, text: string, o: Opts = {}) => line(s, 'boy', id, text, o),
	g: (id: string, text: string, o: Opts = {}) => line(s, 'grandpa', id, text, o),
	m: (id: string, text: string, o: Opts = {}) => line(s, 'grandma', id, text, o),
	h: (id: string, text: string, o: Opts = {}) => line(s, 'her', id, text, o),
	u: (id: string, text: string, o: Opts = {}) => line(s, 'uncle', id, text, o),
});

// ---------------------------------------------------------------------------
// 1. THE LETTER - night, a small city flat; long hands open an old envelope
// ---------------------------------------------------------------------------
const c1 = scene('open', {emotion: 'serious', intensity: 0.35});
const OPEN: VoiceLine[] = [
	c1.k('kenta_001_letter', 'My grandfather wrote this letter twenty years ago, the winter after my last summer in his village.', {pauseAfter: 0.5, fishTags: '[calm, quiet]'}),
	c1.k('kenta_002_father', 'He wrote it to my father. My father locked it in a drawer, and he never let me read it.', {pauseAfter: 0.5}),
	c1.k('kenta_003_drawer', 'Dad died last month. Tonight, I opened the drawer.', {pace: 0.92, pauseAfter: 0.6}),
	c1.k('kenta_004_before', 'Before I read it to you, you should know what happened that summer.', {pace: 0.92, pauseAfter: 0.8}),
];

// ---------------------------------------------------------------------------
// 2. THE VILLAGE - rice fields; a little stone statue in a red bib on every road in
// ---------------------------------------------------------------------------
const c2 = scene('village', {emotion: 'warm', intensity: 0.3});
const VILLAGE: VoiceLine[] = [
	c2.k('kenta_005_twelve', "I was twelve. Every summer, my parents sent me to my grandparents' village in the mountains.", {pauseAfter: 0.4}),
	c2.k('kenta_006_statues', 'Rice fields, one bus a day, and on every road into the village, a little stone statue in a red bib.', {pauseAfter: 0.4}),
	c2.k('kenta_007_safe', 'Grandma said they kept the village safe. I never asked from what.', {emotion: 'serious', pauseAfter: 0.6}),
];

// ---------------------------------------------------------------------------
// 3. THE RIVER - the carp with the split tail; a white hat above the reeds
// ---------------------------------------------------------------------------
const c3 = scene('river', {emotion: 'warm', intensity: 0.35});
const RIVER: VoiceLine[] = [
	c3.k('kenta_008_fishing', 'Grandpa and I went fishing every morning. That Tuesday, I caught a carp with a split tail. The biggest fish of my life.', {pauseAfter: 0.4}),
	c3.g('grandpa_001_split', "A split tail! That one's been waiting for you, Kenta.", {emotion: 'amused', intensity: 0.6, pauseAfter: 0.5, fishTags: '[laughing, delighted]'}),
	c3.k('kenta_009_hat', 'On the far bank, above the reeds, there was a white hat. I thought it was a scarecrow.', {emotion: 'serious', pace: 0.94, pauseAfter: 0.7}),
];

// ---------------------------------------------------------------------------
// 4. THE HEDGE - "po... po... po..."; a white hat moving along the top of the hedge
// ---------------------------------------------------------------------------
const c4 = scene('hedge', {emotion: 'uneasy', intensity: 0.4, fearLevel: 1});
const HEDGE: VoiceLine[] = [
	c4.k('kenta_010_alone', 'That afternoon I was alone in the yard, and I heard it.', {pauseAfter: 0.6}),
	c4.h('her_001_po', 'Po... po... po...', {spokenText: 'ぽ… ぽ… ぽ…', pace: 0.8, pauseAfter: 0.8, fishTags: '[deep, slow, low]'}),
	c4.k('kenta_011_deep', "A deep voice, like a man trying to say a word he'd forgotten.", {pace: 0.94, pauseAfter: 0.4}),
	c4.k('kenta_012_hedge', 'It came from the other side of the hedge, and the hedge was taller than Grandpa.', {pauseAfter: 0.4}),
	c4.k('kenta_013_hat', 'Above it, a wide white hat was moving. Slowly. As if someone very, very tall was walking along the hedge, looking for the gap.', {pace: 0.92, pauseAfter: 0.6, fearLevel: 2}),
	c4.k('kenta_014_gap', 'I found the gap first. I wanted to see her face.', {pace: 0.9, pauseAfter: 0.4, fearLevel: 2, fishTags: '[quiet]'}),
	c4.m('grandma_001_where', "Kenta! Where have you been? You've been gone an hour!", {emotion: 'protective', intensity: 0.6, pauseAfter: 0.5, fishTags: '[worried, scolding]'}),
	c4.k('kenta_015_minute', 'It felt like a minute.', {emotion: 'unnaturally_calm', pace: 0.9, pauseAfter: 0.8}),
];

// ---------------------------------------------------------------------------
// 5. DINNER - he ducks under the kitchen door; "How tall was she?"
// ---------------------------------------------------------------------------
const c5 = scene('dinner', {emotion: 'serious', intensity: 0.35});
const DINNER: VoiceLine[] = [
	c5.k('kenta_016_duck', 'I had to duck to get through the kitchen door. I must have grown that summer.', {emotion: 'unnaturally_calm', pauseAfter: 0.4}),
	c5.k('kenta_017_dog', "The dog wouldn't come out from under the porch.", {pauseAfter: 0.5}),
	c5.k('kenta_018_told', 'At dinner, I told them about the lady in the hat. Grandpa put his chopsticks down.', {pauseAfter: 0.5}),
	c5.g('grandpa_002_how', 'How tall was she?', {emotion: 'afraid', intensity: 0.5, pace: 0.9, pauseAfter: 0.4, fishTags: '[quiet, tense]'}),
	c5.b('boy_001_taller', 'Taller than the hedge. She kept saying "po, po, po".', {spokenText: 'Taller than the hedge. She kept saying, po, po, po.', pauseAfter: 0.4}),
	c5.k('kenta_019_bowl', 'Grandma dropped her bowl.', {pauseAfter: 0.6}),
	c5.g('grandpa_003_see', 'Did she see you? Did you go near her?', {emotion: 'afraid', intensity: 0.6, pauseAfter: 0.4, fishTags: '[urgent, frightened]'}),
	c5.b('boy_002_no', 'No, Grandpa.', {emotion: 'unnaturally_calm', pace: 0.9, pauseAfter: 0.6}),
	c5.k('kenta_020_lied', "I don't know why I lied.", {pace: 0.92, pauseAfter: 0.7}),
	c5.g('grandpa_004_woman', 'There is a woman who walks the edge of this village. Eight feet tall. When she wants a child, she takes him.', {emotion: 'serious', intensity: 0.5, pace: 0.9, pauseAfter: 0.4, fishTags: '[low, serious]'}),
	c5.g('grandpa_005_statues', "The statues keep her inside. They've held her for a hundred years.", {emotion: 'serious', pace: 0.92, pauseAfter: 0.4}),
	c5.g('grandpa_006_tonight', 'Tonight, you sleep in the back room, and you do exactly what I say.', {emotion: 'authoritative', pauseAfter: 0.6, fishTags: '[firm]'}),
];

// ---------------------------------------------------------------------------
// 6. THE ROOM - salt in the corners, a charm on the door; the salt turns black; a knock at two
// ---------------------------------------------------------------------------
const c6 = scene('room', {emotion: 'serious', intensity: 0.4, fearLevel: 2});
const ROOM: VoiceLine[] = [
	c6.k('kenta_021_salt', 'Grandma put a bowl of salt in each corner of the room. Grandpa pasted a paper charm on the door, and put a little wooden Buddha in my hands.', {pauseAfter: 0.4}),
	c6.g('grandpa_007_bar', "Bar the door from the inside. Don't open it until seven. Not for anyone. Not even for me.", {emotion: 'protective', intensity: 0.6, pauseAfter: 0.4, fishTags: '[firm, frightened]'}),
	c6.g('grandpa_008_voices', "She can use our voices. And don't talk to her, whatever she says.", {emotion: 'protective', intensity: 0.6, pauseAfter: 0.6}),
	c6.k('kenta_022_watched', 'I sat in the middle of the room with the Buddha in my lap, and I watched the salt.', {pauseAfter: 0.6}),
	c6.k('kenta_023_one', 'At one o\'clock, the salt started to turn black. All four bowls. At the same time.', {pace: 0.92, pauseAfter: 0.6, fearLevel: 3}),
	c6.k('kenta_024_close', 'I knew what it meant. She was very close.', {emotion: 'unnaturally_calm', pace: 0.9, pauseAfter: 0.8}),
	c6.k('kenta_025_two', 'At two o\'clock, someone knocked.', {pace: 0.9, pauseAfter: 0.4, fearLevel: 3}),
	c6.g('grandpa_009_open', "Kenta. It's Grandpa. Open the door. Just for a second. I need to see your face.", {emotion: 'distressed', intensity: 0.5, audioEffect: 'door', pace: 0.92, pauseAfter: 0.6, fishTags: '[quiet, pleading]'}),
	c6.k('kenta_026_exactly', "It sounded exactly like him. That's how I knew it wasn't.", {emotion: 'unnaturally_calm', pace: 0.92, pauseAfter: 0.6}),
	c6.g('grandpa_010_river', "Kenta... if it's really you in there, tell me something only you would know. What did we catch at the river on Tuesday?", {emotion: 'distressed', intensity: 0.6, audioEffect: 'door', pace: 0.9, pauseAfter: 0.8, fishTags: '[trembling, pleading]'}),
	c6.k('kenta_027_rule', "I didn't answer. You don't talk to her. That's the rule.", {emotion: 'unnaturally_calm', pace: 0.9, pauseAfter: 0.4}),
	c6.g('grandpa_011_please', '...Please, Kenta.', {spokenText: 'Please... Kenta.', emotion: 'grieving', intensity: 0.6, audioEffect: 'door', pace: 0.85, pauseBefore: 0.4, pauseAfter: 0.8, fishTags: '[quiet, broken, pleading]'}),
	c6.k('kenta_028_crying', 'Then the footsteps went away. A little later, I heard Grandpa crying in the kitchen. Or something that sounded like him.', {pace: 0.94, pauseAfter: 0.8}),
];

// ---------------------------------------------------------------------------
// 7. SEVEN O'CLOCK - a blanket over his head; the convoy; the statue at the edge of the village
// ---------------------------------------------------------------------------
const c7 = scene('convoy', {emotion: 'serious', intensity: 0.4, fearLevel: 2});
const CONVOY: VoiceLine[] = [
	c7.k('kenta_029_seven', "At seven, Grandma opened the door. She didn't look at me. She put a blanket over my head.", {pauseAfter: 0.4}),
	c7.m('grandma_002_look', "Don't look at anything. And don't let anything look at you.", {emotion: 'terrified', intensity: 0.5, pace: 0.92, pauseAfter: 0.5, fishTags: '[whispering, frightened]'}),
	c7.k('kenta_030_cars', "The neighbours had come in their cars. They put me in the back of Grandpa's van, with an uncle on each side,", {pauseAfter: 0.15}),
	c7.k('kenta_031_line', 'and we drove out in a line, cars in front, cars behind, everyone praying.', {pauseAfter: 0.5}),
	c7.k('kenta_032_statue', 'As we passed the stone statue at the edge of the village, I heard it.', {pace: 0.94, pauseAfter: 0.5, fearLevel: 3}),
	c7.h('her_002_po', 'Po... po... po...', {spokenText: 'ぽ… ぽ… ぽ…', pace: 0.8, pauseAfter: 0.6, fishTags: '[deep, slow, low]'}),
	c7.k('kenta_033_window', 'Right outside my window. The uncles prayed louder. Nobody looked.', {pace: 0.94, pauseAfter: 0.4}),
	c7.k('kenta_034_cracked', 'Behind us, somebody shouted that the statue had cracked in half. I kept my eyes shut all the way to the station.', {pauseAfter: 0.6}),
	c7.u('uncle_001_namu', 'Namu Amida Butsu. Namu Amida Butsu. Namu Amida Butsu.', {spokenText: '南無阿弥陀仏… 南無阿弥陀仏… 南無阿弥陀仏…', volume: 0.5, fishTags: '[murmuring, praying]'}),
];

// ---------------------------------------------------------------------------
// 8. AFTER - the station; Grandpa won't look at him; the letter; the baby sister
// ---------------------------------------------------------------------------
const c8 = scene('after', {emotion: 'serious', intensity: 0.35});
const AFTER: VoiceLine[] = [
	c8.k('kenta_035_station', "My father met me at the station. Grandpa didn't hug me goodbye. He didn't look at me at all.", {pauseAfter: 0.5}),
	c8.k('kenta_036_never', 'I never went back. That winter, Grandpa died, and left this letter.', {pauseAfter: 0.5}),
	c8.k('kenta_037_sister', 'After Dad read it, he never once let me hold my baby sister.', {pace: 0.94, pauseAfter: 0.8}),
];

// ---------------------------------------------------------------------------
// 9. THE LETTER - Grandpa's handwriting, in his voice
// ---------------------------------------------------------------------------
const c9 = scene('letter', {emotion: 'serious', intensity: 0.35});
const LETTER: VoiceLine[] = [
	c9.k('kenta_038_tonight', 'Tonight, I read it.', {pace: 0.9, pauseAfter: 0.8}),
	c9.g('grandpa_012_son', 'Son. I have to tell you what we did.', {emotion: 'grieving', intensity: 0.4, pace: 0.9, pauseAfter: 0.5, fishTags: '[quiet, heavy]'}),
	c9.g('grandpa_013_black', 'The salt turned black at one o\'clock, all four bowls at once. Salt goes black when she comes near. All four at once means she was in the middle of the room.', {emotion: 'grieving', intensity: 0.4, pace: 0.92, pauseAfter: 0.5}),
	c9.g('grandpa_014_carp', "I knocked at two. I asked him about the carp. A boy doesn't forget the biggest fish of his life. He didn't answer.", {emotion: 'grieving', intensity: 0.45, pace: 0.92, pauseAfter: 0.5}),
	c9.g('grandpa_015_blanket', 'In the morning, we put a blanket over its head, and we drove it out of the village ourselves, past the statues. We carried her out.', {emotion: 'grieving', intensity: 0.5, pace: 0.9, pauseAfter: 0.7, fishTags: '[voice breaking]'}),
	c9.g('grandpa_016_hedge', "I don't know where Kenta is. Some evenings, I hear him at the hedge. He can't say his name any more. He just says po... po... po.", {spokenText: "I don't know where Kenta is. Some evenings, I hear him at the hedge. He can't say his name any more. He just says, po... po... po.", emotion: 'grieving', intensity: 0.55, pace: 0.88, pauseAfter: 0.7, fishTags: '[crying quietly]'}),
	c9.g('grandpa_017_baby', "Don't let it near the baby.", {emotion: 'grieving', intensity: 0.5, pace: 0.85, pauseAfter: 1.0, fishTags: '[whispering]'}),
];

// ---------------------------------------------------------------------------
// 10. THE RULE - "A good boy doesn't answer the door." He stands up.
// ---------------------------------------------------------------------------
const c10 = scene('rule', {emotion: 'unnaturally_calm', intensity: 0.45});
const RULE: VoiceLine[] = [
	c10.k('kenta_039_wrong', 'My grandfather was wrong about one thing. I knew about the carp. A split tail. I watched him catch it, from the reeds.', {pace: 0.9, pauseAfter: 0.7, fishTags: '[calm, soft, amused]'}),
	c10.k('kenta_040_rule', "I just didn't want to talk. A good boy doesn't answer the door. That's the rule.", {pace: 0.88, pauseAfter: 0.9, fishTags: '[calm, soft]'}),
	c10.b('boy_003_po', 'Po... po... po...', {spokenText: 'ぽ… ぽ… ぽ…', pace: 0.8, audioEffect: 'distant', emotion: 'grieving', pauseAfter: 1.0, fishTags: '[quiet, sad]'}),
];

export const VOICE_LINES: VoiceLine[] = [...OPEN, ...VILLAGE, ...RIVER, ...HEDGE, ...DINNER, ...ROOM, ...CONVOY, ...AFTER, ...LETTER, ...RULE];
export const LINE_BY_ID: Record<string, VoiceLine> = Object.fromEntries(VOICE_LINES.map((l) => [l.id, l]));
