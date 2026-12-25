// Every spoken line in "The Elevator Game", in story order.
//
// Conventions
//  - `id` === filename stem. Files live in public/audio/<character folder>/<id>.wav
//  - `text` is the script (what the subtitles show); `spokenText` (optional) is what the
//    TTS engine reads (numbers spelled out, pauses written as "..." etc).
//  - pauseBefore / pauseAfter are deliberately NOT uniform. Normal sentences get
//    0.2-0.45 s, reveals 0.7-1.3 s; the big suspense holds are timeline beats.
//  - The whole film is told by Min-jun, seventeen. He sounds tired and flat - only at the end do we learn why: for him
//    it is still the same night, and he has ridden that lift two thousand times.
import type {CharacterId, VoiceLine} from './types';
import {VOICES} from './voiceConfig';

const DEFAULT_EFFECT: Record<CharacterId, VoiceLine['audioEffect']> = {
	minjun: 'none',
	mum: 'none',
	jiho: 'none',
	guard: 'room',
};

const DEFAULT_EMOTION: Record<CharacterId, VoiceLine['emotion']> = {
	minjun: 'serious',
	mum: 'tired',
	jiho: 'casual',
	guard: 'warm',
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

/** A scene's line makers; `d` holds that scene's default options for Min-jun's narration. */
const scene = (s: string, d: Opts = {}) => ({
	n: (id: string, text: string, o: Opts = {}) => line(s, 'minjun', id, text, {...d, ...o}),
	m: (id: string, text: string, o: Opts = {}) => line(s, 'mum', id, text, o),
	j: (id: string, text: string, o: Opts = {}) => line(s, 'jiho', id, text, o),
	g: (id: string, text: string, o: Opts = {}) => line(s, 'guard', id, text, o),
});

// ---------------------------------------------------------------------------
// 1. THE RULES - night, an elevator, a boy alone in the middle of it
// ---------------------------------------------------------------------------
const c1 = scene('open', {emotion: 'serious', intensity: 0.35, fishTags: '[calm, quiet]'});
const OPEN: VoiceLine[] = [
	c1.n('mj_001_game', "There's a game you can play in any elevator in Seoul. You need a building with at least ten floors, and you need to be alone.", {pauseAfter: 0.5}),
	c1.n('mj_002_rules', "I'll tell you the rules. I've played it more times than anyone alive.", {pace: 0.94, pauseAfter: 0.7}),
	c1.n('mj_003_press', 'Get in on the ground floor. Press four. Then two. Then six. Then two again. Then ten.', {pace: 0.92, pauseAfter: 0.3}),
	c1.n('mj_004_stop', 'If anybody gets in along the way, you have to stop. If nobody does, press five.', {pauseAfter: 0.5}),
	c1.n('mj_005_woman', "At five, a woman gets in. Don't look at her. Don't speak to her. Whatever she does. Whatever she says.", {pace: 0.92, pauseAfter: 0.6}),
	c1.n('mj_006_one', 'Then press one. If the elevator goes down, you lost, and you go home. If it goes up... you won.', {pace: 0.92, pauseAfter: 0.8}),
];

// ---------------------------------------------------------------------------
// 2. BUILDING 7 - the tower by day; the flat; the note on the fridge; the fight
// ---------------------------------------------------------------------------
const c2 = scene('tower', {emotion: 'serious', intensity: 0.35});
const TOWER: VoiceLine[] = [
	c2.n('mj_007_seven', 'We lived on the fifth floor of Building 7. Just me and Mum. Dad left when I was small.', {pauseAfter: 0.4}),
	c2.n('mj_008_nights', 'Mum worked nights in a hospital laundry. She left at nine, she came home at two, and she slept while I was at school.', {pauseAfter: 0.3}),
	c2.n('mj_009_notes', 'Some weeks, we only ever saw each other through notes on the fridge.', {pace: 0.94, pauseAfter: 0.6}),
	c2.n('mj_009b_text', 'And every night at one twenty, on her break, she sent me the same text.', {pauseAfter: 0.4}),
	c2.n('mj_009c_read', "I never answered it. I thought there'd always be another night.", {pace: 0.92, pauseAfter: 0.7}),
	c2.n('mj_010_fight', "That week, we'd had a fight. A stupid one. She'd missed my school concert because of a shift.", {pauseAfter: 0.3}),
	c2.m('mum_001_sorry', "I'm sorry, Min-jun. Next time, I promise.", {emotion: 'tired', intensity: 0.5, pauseAfter: 0.3, fishTags: '[tired, apologetic]'}),
	c2.n('mj_011_never', "You always say that. You're never here. Why don't you just live at the hospital?", {emotion: 'angry', intensity: 0.6, pauseAfter: 0.8, fishTags: '[angry, bitter]'}),
	c2.n('mj_012_last', "That's the last thing I ever said to her.", {pace: 0.88, pauseAfter: 1.0, fishTags: '[quiet, flat]'}),
];

// ---------------------------------------------------------------------------
// 3. THE DARE - the lift lobby; Ji-ho with the rules on his phone
// ---------------------------------------------------------------------------
const c3 = scene('dare', {emotion: 'serious', intensity: 0.35});
const DARE: VoiceLine[] = [
	c3.j('jiho_001_bet', "Ten thousand won says you won't do it.", {emotion: 'amused', pauseAfter: 0.3, fishTags: '[teasing]'}),
	c3.n('mj_013_story', "It's a story, Ji-ho. Somebody made it up on the internet.", {emotion: 'casual', pauseAfter: 0.3, fishTags: '[dismissive]'}),
	c3.j('jiho_002_cousin', "My cousin's friend did it. He got out at ten, and the whole city was empty. He said the sky was red.", {emotion: 'casual', pauseAfter: 0.3, fishTags: '[excited, lowering voice]'}),
	c3.n('mj_014_then', 'And then what?', {emotion: 'casual', pauseAfter: 0.3}),
	c3.j('jiho_003_nobody', 'Then nobody ever saw him again. So nobody knows.', {emotion: 'amused', pauseAfter: 0.4, fishTags: '[shrugging]'}),
	c3.n('mj_015_free', "Then it's ten thousand won for free.", {emotion: 'amused', pauseAfter: 0.6}),
	c3.n('mj_016_waited', 'That night, Mum was at work. I waited until one in the morning, when nobody uses the lift.', {pace: 0.94, pauseAfter: 0.6}),
];

// ---------------------------------------------------------------------------
// 4. THE GAME - the buttons, the empty corridors, floor five, the grey coat
// ---------------------------------------------------------------------------
const c4 = scene('game', {emotion: 'uneasy', intensity: 0.4, fishTags: '[quiet, tense]'});
const GAME: VoiceLine[] = [
	c4.n('mj_017_four', 'Four. Two. Six. Two. Ten.', {pace: 0.85, pauseAfter: 0.4}),
	c4.n('mj_018_nobody', 'Every time the doors opened, there was nobody there. Just the same grey corridor.', {pauseAfter: 0.5}),
	c4.n('mj_018b_floors', "At four, the corridor lights were off. At six, I could hear a TV somewhere, very far away. At ten, I couldn't hear anything at all.", {pace: 0.94, pauseAfter: 0.5}),
	c4.n('mj_019_five', 'I pressed five. My own floor.', {pace: 0.9, pauseAfter: 0.9}),
	c4.n('mj_020_breathing', "I didn't look. I could hear her breathing. She stood so close, I could feel it on my neck. Warm.", {emotion: 'afraid', pace: 0.9, pauseAfter: 0.6, fishTags: '[whispering, afraid]'}),
	c4.n('mj_021_up', 'I pressed one. The elevator went up.', {pace: 0.9, pauseAfter: 0.4}),
];

// ---------------------------------------------------------------------------
// 5. FLOOR TEN - the same building, silent, every door open, a red sky
// ---------------------------------------------------------------------------
const c5 = scene('ten', {emotion: 'uneasy', intensity: 0.4});
const TEN: VoiceLine[] = [
	c5.n('mj_022_building', 'It was my building. The same doors, the same shoes outside the same flats.', {pauseAfter: 0.3}),
	c5.n('mj_023_empty', 'But every door was open, and every flat was empty. No cars on the road. No lights in the city. Just that red sky.', {pauseAfter: 0.6}),
	c5.n('mj_024_shouted', 'I shouted. Nobody answered. Not even an echo.', {pace: 0.92, pauseAfter: 0.8}),
	c5.n('mj_025_home', "I went down to the fifth floor. Our door was open too. The rice cooker was on. Mum's note was still on the fridge.", {pauseAfter: 0.6}),
	c5.n('mj_026_phone', 'My phone said one twenty a.m. It said one twenty a.m. the whole time I was there.', {pace: 0.92, pauseAfter: 0.8, spokenText: 'My phone said one twenty A.M. It said one twenty A.M. the whole time I was there.'}),
	c5.n('mj_026b_text', 'No signal. And at the top of the screen, her text from that night. Did you eat?', {pace: 0.92, pauseAfter: 0.6}),
	c5.n('mj_026c_yes', "I typed yes. It wouldn't send.", {emotion: 'grieving', pace: 0.88, pauseAfter: 1.0, fishTags: '[quiet, breaking]'}),
];

// ---------------------------------------------------------------------------
// 6. THE WAY BACK - again and again; the sound; the hand on his shoulder
// ---------------------------------------------------------------------------
const c6 = scene('back', {emotion: 'serious', intensity: 0.4});
const BACK: VoiceLine[] = [
	c6.n('mj_027_forum', "Ji-ho's forum said there's a way back. You play the game again, from floor ten. And if the woman gets in, you still don't look, and you still don't speak.", {pauseAfter: 0.5}),
	c6.n('mj_028_again', "She got in again, at five. I didn't look. I pressed one. It went up.", {pace: 0.92, pauseAfter: 0.6}),
	c6.n('mj_029_every', 'I tried again. And again. Every time, she got in at five. Every time, she stood behind me, breathing, and every time, the lift went up.', {pauseAfter: 0.6}),
	c6.n('mj_029b_count', 'I counted the rides. Forty. A hundred. After five hundred, I stopped counting.', {pace: 0.92, pauseAfter: 0.6}),
	c6.n('mj_030_cry', 'Once, I heard her make a sound. Like she was trying not to cry.', {pace: 0.9, pauseAfter: 0.6}),
	c6.n('mj_031_hand', 'Once, I felt her hand. Just for a second. Here, on my shoulder. Then she took it away, very fast.', {pace: 0.9, pauseAfter: 0.6}),
	c6.n('mj_032_rule', "I didn't speak to her. That's the rule.", {pace: 0.88, pauseAfter: 0.9}),
];

// ---------------------------------------------------------------------------
// 7. THE DOORS - her reflection in the steel
// ---------------------------------------------------------------------------
const c7 = scene('doors', {emotion: 'uneasy', intensity: 0.45});
const DOORS: VoiceLine[] = [
	c7.n('mj_033_noticed', "I don't know how many times I played. Then one night, I noticed the doors.", {pauseAfter: 0.5}),
	c7.n('mj_034_reflection', "You aren't allowed to look at her. Nobody said anything about her reflection.", {pace: 0.92, pauseAfter: 1.0}),
	c7.n('mj_035_mum', 'It was Mum. Older. Much older. Her hair had gone grey.', {emotion: 'shaking', intensity: 0.5, pace: 0.88, pauseAfter: 0.6, fishTags: '[shaking, quiet]'}),
	c7.n('mj_036_card', 'She was holding my school card. The one with my photo on it. The one they put on the posters.', {emotion: 'shaking', intensity: 0.5, pauseAfter: 0.5}),
	c7.n('mj_036b_lips', 'Her lips were moving. She was counting the floors under her breath, the way I count them.', {emotion: 'shaking', intensity: 0.5, pace: 0.92, pauseAfter: 0.6}),
	c7.n('mj_037_coat', 'She was wearing her long grey coat. The one from the hook by our door.', {emotion: 'grieving', intensity: 0.5, pace: 0.9, pauseAfter: 0.9, fishTags: '[quiet, breaking]'}),
];

// ---------------------------------------------------------------------------
// 8. SIX YEARS - floor one opens for her, never for him; the posters
// ---------------------------------------------------------------------------
const c8 = scene('years', {emotion: 'grieving', intensity: 0.45, fishTags: '[quiet, sad]'});
const YEARS: VoiceLine[] = [
	c8.n('mj_038_stopped', 'The lift stopped at one. For her. Never for me.', {pace: 0.9, pauseAfter: 0.5}),
	c8.n('mj_039_back', "She stepped out. She didn't look back. She's not allowed to either.", {pace: 0.9, pauseAfter: 0.8}),
	c8.n('mj_040_six', "I disappeared six years ago. For me it's still the same night. For her, it's been more than two thousand nights.", {pauseAfter: 0.5}),
	c8.n('mj_041_find', 'And every night, at one in the morning, she plays the game to come and find me.', {pace: 0.92, pauseAfter: 0.7}),
	c8.n('mj_041b_rail', "Some nights she's so tired, she has to lean on the rail. She still doesn't look.", {pace: 0.92, pauseAfter: 0.6}),
	c8.n('mj_042_lost', "If she looks at me, we're both lost. If I speak to her, we're both lost. So we just stand there.", {pauseAfter: 0.5}),
	c8.n('mj_043_foot', 'A foot apart. Every night. Neither of us says a word.', {pace: 0.88, pauseAfter: 0.8}),
	c8.n('mj_044_hospital', "And the last thing I ever said to her was, why don't you just live at the hospital.", {pace: 0.86, pauseAfter: 1.1, fishTags: '[breaking, quiet]'}),
];

// ---------------------------------------------------------------------------
// 9. ONE A.M. - the guard's monitor; an old woman alone in the lift; a whisper
// ---------------------------------------------------------------------------
const c9 = scene('onea', {emotion: 'grieving', intensity: 0.4});
const ONEA: VoiceLine[] = [
	c9.g('park_001_again', 'There she goes again. The lift lady.', {emotion: 'warm', intensity: 0.3, pauseAfter: 0.5, fishTags: '[gently, to himself]'}),
	c9.n('mj_045_neighbours', "The neighbours think she lost her mind when I disappeared. Mr Park, the guard, lets her ride. He's never once asked her why.", {pauseAfter: 0.5}),
	c9.n('mj_046_knows', "She isn't lost. She's the only one who knows exactly where I am.", {pace: 0.9, pauseAfter: 1.0}),
	c9.m('mum_002_home', "Rice in the cooker, Min-jun. I'm home.", {spokenText: "Rice in the cooker... Min-joon. I'm home.", emotion: 'whispering', intensity: 0.5, pace: 0.85, pauseAfter: 1.0, fishTags: '[whispering, tender, crying softly]'}),
	c9.n('mj_047_sorry', "I'm sorry, Mum. I can't say it. Not out loud. Not yet.", {emotion: 'grieving', intensity: 0.6, pace: 0.86, pauseAfter: 1.2, fishTags: '[whispering, crying]'}),
];

export const VOICE_LINES: VoiceLine[] = [...OPEN, ...TOWER, ...DARE, ...GAME, ...TEN, ...BACK, ...DOORS, ...YEARS, ...ONEA];
export const LINE_BY_ID: Record<string, VoiceLine> = Object.fromEntries(VOICE_LINES.map((l) => [l.id, l]));
