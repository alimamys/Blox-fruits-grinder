// Every spoken line in "Polybius", in story order.
//
// Conventions
//  - `id` === filename stem. Files live in public/audio/<character folder>/<id>.wav
//  - `text` is the script (what the subtitles show); `spokenText` (optional) is what the
//    TTS engine reads (numbers spelled out, pauses written as "..." etc).
//  - pauseBefore / pauseAfter are deliberately NOT uniform. Normal sentences get
//    0.2-0.45 s, reveals 0.7-1.3 s; the big suspense holds are timeline beats.
//  - The film is told by Danny, fifty-five: the summer of 1981, when a black arcade cabinet nobody made turned up in a
//    Portland arcade - told as if he was its lucky survivor, until it turns out who he works for now.
import type {CharacterId, VoiceLine} from './types';
import {VOICES} from './voiceConfig';

const DEFAULT_EFFECT: Record<CharacterId, VoiceLine['audioEffect']> = {
	danny: 'none',
	young: 'none',
	kev: 'none',
	marcy: 'none',
	pike: 'none',
	suit: 'none',
	mom: 'none',
};

const DEFAULT_EMOTION: Record<CharacterId, VoiceLine['emotion']> = {
	danny: 'serious',
	young: 'neutral',
	kev: 'casual',
	marcy: 'casual',
	pike: 'neutral',
	suit: 'unnaturally_calm',
	mom: 'warm',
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

/** A scene's line makers; `d` holds that scene's default options for Danny's narration. */
const scene = (s: string, d: Opts = {}) => ({
	n: (id: string, text: string, o: Opts = {}) => line(s, 'danny', id, text, {...d, ...o}),
	y: (id: string, text: string, o: Opts = {}) => line(s, 'young', id, text, o),
	k: (id: string, text: string, o: Opts = {}) => line(s, 'kev', id, text, o),
	m: (id: string, text: string, o: Opts = {}) => line(s, 'marcy', id, text, o),
	p: (id: string, text: string, o: Opts = {}) => line(s, 'pike', id, text, o),
	s: (id: string, text: string, o: Opts = {}) => line(s, 'suit', id, text, o),
	o: (id: string, text: string, o: Opts = {}) => line(s, 'mom', id, text, o),
});

// ---------------------------------------------------------------------------
// 1. GAME OVER - a dark room; one glowing black cabinet; spinning white shapes; POLYBIUS
// ---------------------------------------------------------------------------
const c1 = scene('open', {intensity: 0.35, fishTags: '[calm, low]'});
const OPEN: VoiceLine[] = [
	c1.n('dn_001_summer', 'In the summer of nineteen eighty-one, there was a game in a Portland arcade that nobody made.', {pauseAfter: 0.5}),
	c1.n('dn_002_word', 'No company name. No copyright. No coin box you could open. Just one word down the side, in white letters. Polybius.', {pauseAfter: 0.6}),
	c1.n('dn_003_myth', "You've probably read about it online. Most people think it's a myth.", {pauseAfter: 0.5}),
	c1.n('dn_004_best', "I was the best player it ever had. And I'm the only one still alive to say so.", {pace: 0.94, pauseAfter: 1.0}),
];

// ---------------------------------------------------------------------------
// 2. STAR ALLEY - 1981, day; a small arcade, ten cabinets, kids; in the back corner, an eleventh, black
// ---------------------------------------------------------------------------
const c2 = scene('arcade', {emotion: 'warm', intensity: 0.3});
const ARCADE: VoiceLine[] = [
	c2.n('dn_005_alley', 'Star Alley was a hole in the wall on Eighty-Second Avenue. Ten cabinets, sticky carpet, and Mr Pike behind the counter, making change.', {pauseAfter: 0.4}),
	c2.n('dn_006_lived', 'That summer, Kev and Marcy and me practically lived there. Twelve years old. A dollar each, if we were lucky.', {pauseAfter: 0.4}),
	c2.k('kv_001_new', "Danny! Danny, come here! There's a new one!", {emotion: 'casual', pauseAfter: 0.4, fishTags: '[excited, loud]'}),
	c2.n('dn_007_eleventh', 'One Monday, there was an eleventh cabinet, in the back corner. Black, with no pictures on the side. Nobody saw it come in.', {emotion: 'serious', pauseAfter: 0.4}),
	c2.n('dn_008_order', "Mr Pike said he didn't order it. He said he didn't remember plugging it in.", {emotion: 'serious', pauseAfter: 0.3}),
	c2.p('pk_001_leave', "Somebody must've left it. Don't touch it till they come back for it.", {pauseAfter: 0.4, fishTags: '[gruff]'}),
	c2.m('mc_001_credits', "It's already on, Mr Pike. It's already got credits on it.", {pauseAfter: 0.5, fishTags: '[curious]'}),
	c2.n('dn_009_alone', 'Nobody left it alone.', {emotion: 'serious', pace: 0.92, pauseAfter: 0.9}),
];

// ---------------------------------------------------------------------------
// 3. THE GAME - close on the screen: spinning shapes, a tunnel; every few seconds, a flash too fast to read
// ---------------------------------------------------------------------------
const c3 = scene('game', {emotion: 'serious', intensity: 0.4});
const GAME: VoiceLine[] = [
	c3.n('dn_010_tunnel', 'It was a shooting game, sort of. Black and white shapes, spinning, and a tunnel that pulled you in, deeper every level.', {pauseAfter: 0.4}),
	c3.n('dn_011_beautiful', "It was the most beautiful thing I'd ever seen. You couldn't stop looking at it. You didn't want to.", {emotion: 'warm', pauseAfter: 0.5}),
	c3.n('dn_012_flash', 'And every few seconds, there was a flash. Like a picture, in between the pictures.', {pauseAfter: 0.5}),
	c3.k('kv_002_what', "What flash? I don't see any flash.", {pauseAfter: 0.3, fishTags: '[confused]'}),
	c3.m('mc_002_headache', 'It gives me a headache. Can we play something else?', {emotion: 'uneasy', pauseAfter: 0.4, fishTags: '[annoyed]'}),
	c3.n('dn_013_read', "Kev couldn't see it. Marcy couldn't stand it. But I could read it.", {pace: 0.95, pauseAfter: 0.7}),
	c3.n('dn_014_words', 'Two words. Every time. Keep playing.', {pace: 0.9, pauseAfter: 0.6}),
	c3.n('dn_015_did', 'So I did.', {pace: 0.9, pauseAfter: 1.0}),
];

// ---------------------------------------------------------------------------
// 4. THE SICK KIDS - Kev in bed, staring; Marcy at a bus stop, lost; the cabinet glowing; Danny playing, fine
// ---------------------------------------------------------------------------
const c4 = scene('sick', {emotion: 'serious', intensity: 0.45});
const SICK: VoiceLine[] = [
	c4.n('dn_016_nightmares', 'After a week, Kev started having nightmares. His mom said he woke up screaming about a tunnel, every single night.', {pauseAfter: 0.4}),
	c4.k('kv_003_pulling', 'It keeps pulling. Even when I close my eyes, Danny. It keeps pulling.', {emotion: 'afraid', pace: 0.92, pauseAfter: 0.6, fishTags: '[scared, quiet]'}),
	c4.n('dn_017_busstop', "Marcy blacked out at the bus stop on Foster Road. When they found her, she didn't know her own address.", {pauseAfter: 0.4}),
	c4.n('dn_018_me', "When I went round to see her, she didn't know me.", {pace: 0.94, pauseAfter: 0.4}),
	c4.m('mc_003_who', 'Who are you? Do I know you?', {emotion: 'confused', pace: 0.9, pauseAfter: 0.7, fishTags: '[confused, soft]'}),
	c4.n('dn_019_more', "More kids got sick. Headaches. Nosebleeds. Kids falling asleep in class, and not waking up when the bell rang.", {pauseAfter: 0.4}),
	c4.n('dn_020_bike', 'A boy from Lents fell asleep riding his bike home, and rolled right out into traffic.', {pace: 0.94, pauseAfter: 0.6}),
	c4.n('dn_021_never', 'I played it every single day. I never got so much as a headache.', {pace: 0.94, pauseAfter: 0.9}),
];

// ---------------------------------------------------------------------------
// 5. THE MEN IN SUITS - closing time; two men in grey suits at the black cabinet; a panel; a long printout; D.R. circled
// ---------------------------------------------------------------------------
const c5 = scene('suits', {emotion: 'serious', intensity: 0.4});
const SUITS: VoiceLine[] = [
	c5.n('dn_022_closing', 'Every night at closing time, two men in grey suits came in to empty it. Same suits. Same grey car outside.', {pauseAfter: 0.4}),
	c5.n('dn_023_company', "Mr Pike said they were from the company. When I asked him which company, he looked at me like he didn't understand the question.", {pauseAfter: 0.5}),
	c5.n('dn_024_paper', 'They never took any coins out. They opened a panel in the back, and took out paper. Long printouts, folded like an accordion.', {pauseAfter: 0.4}),
	c5.n('dn_025_hid', 'One night I hid behind the pinball machine at closing time, and watched them read it.', {emotion: 'uneasy', pauseAfter: 0.4}),
	c5.n('dn_026_list', "It was a list. Initials, and scores, and dates. Almost every line was crossed out. Kev's. Marcy's. The boy from Lents.", {pauseAfter: 0.6}),
	c5.n('dn_027_circled', 'One line was circled. D. R. Daniel Reyes. Me.', {pace: 0.9, pauseAfter: 0.8}),
	c5.s('su_001_him', 'Him.', {pauseAfter: 0.5, fishTags: '[low, calm]'}),
	c5.s('su_002_car', 'Bring the car round tomorrow.', {pauseAfter: 1.0, fishTags: '[low, calm]'}),
];

// ---------------------------------------------------------------------------
// 6. GONE - morning; the back corner empty; a clean square on the dirty carpet; September; a grey car outside a house
// ---------------------------------------------------------------------------
const c6 = scene('gone', {emotion: 'serious', intensity: 0.35});
const GONE: VoiceLine[] = [
	c6.n('dn_028_gone', 'The next morning, the cabinet was gone. No van. No delivery men. Just a clean square on the dirty carpet, where it used to stand.', {pauseAfter: 0.4}),
	c6.p('pk_002_ten', "What cabinet? There's always been ten.", {emotion: 'confused', pauseAfter: 0.6, fishTags: '[puzzled]'}),
	c6.n('dn_029_rumour', "Kev's nightmares stopped. Marcy never got her memory back. By September, everybody said the whole thing was a rumour.", {pauseAfter: 0.5}),
	c6.n('dn_030_car', 'And on the first day of school, there was a grey car outside my house.', {pace: 0.93, pauseAfter: 1.0}),
];

// ---------------------------------------------------------------------------
// 7. THE ONE - the porch; Mom with a cheque; a man in grey holding the car door; then a white room, a screen, glass
// ---------------------------------------------------------------------------
const c7 = scene('one', {emotion: 'serious', intensity: 0.4});
const ONE: VoiceLine[] = [
	c7.n('dn_031_scholarship', 'They told my mom it was a scholarship. A special school, for gifted children. Everything paid for. Even a little money, for the family.', {pauseAfter: 0.4}),
	c7.o('mo_001_picked', 'Oh, Danny. They picked you. Out of all the kids in Portland, they picked you.', {emotion: 'affectionate', pauseAfter: 0.5, fishTags: '[proud, tearful]'}),
	c7.n('dn_032_cheque', 'She cried, she was so proud. She was still holding the cheque when the car pulled away.', {pauseAfter: 0.5}),
	c7.n('dn_033_school', "It wasn't a school.", {pace: 0.9, pauseAfter: 0.8}),
	c7.n('dn_034_white', 'It was a white room with a screen in it. And men in grey suits behind the glass, with notebooks.', {pauseAfter: 0.4}),
	c7.s('su_003_tell', 'Tell us what it says, Daniel.', {pauseAfter: 0.4, fishTags: '[low, calm]'}),
	c7.y('yd_001_says', 'It says... keep playing.', {emotion: 'uneasy', pace: 0.9, pauseAfter: 0.4, fishTags: '[quiet, small]'}),
	c7.s('su_004_good', 'Good. Very good.', {pauseAfter: 0.7, fishTags: '[low, calm]'}),
	c7.n('dn_035_test', 'Polybius was never a game. It was a test. Ten thousand kids could look at it, and it would hurt every single one of them.', {pauseAfter: 0.4}),
	c7.n('dn_036_couldnt', "It wasn't looking for a high score. It was looking for the one kid it couldn't hurt. The one who could read the pictures in between.", {pauseAfter: 0.5}),
	c7.n('dn_037_million', "One in a million. That's what they told me. One in a million.", {pace: 0.93, pauseAfter: 1.0}),
];

// ---------------------------------------------------------------------------
// 8. STILL LOOKING - today; a grey office; Danny at fifty-five in a grey suit; an app page; a boy in bed with a phone
// ---------------------------------------------------------------------------
const c8 = scene('still', {emotion: 'unnaturally_calm', intensity: 0.4, fishTags: '[calm, low]'});
const STILL: VoiceLine[] = [
	c8.n('dn_038_patient', "They were very patient with me. They taught me everything. I've worked for them for forty years now.", {pauseAfter: 0.5}),
	c8.n('dn_039_suit', "I'm the one in the grey suit, these days.", {pace: 0.93, pauseAfter: 0.9}),
	c8.n('dn_040_pocket', "We don't need cabinets any more. We don't need arcades. Every kid on Earth carries a screen in their pocket.", {pauseAfter: 0.4}),
	c8.n('dn_041_free', 'We put it out last month. A free game. Spinning shapes, and a tunnel that pulls you in.', {pauseAfter: 0.5}),
	c8.n('dn_042_most', "Most of the kids who play it will just get headaches. Some will get nightmares. Some... won't wake up.", {pace: 0.94, pauseAfter: 0.6}),
	c8.n('dn_043_sorry', "I'm sorry about that. I really am. But we have to find the next one.", {pauseAfter: 0.6}),
	c8.n('dn_044_watching', "So if you're watching this, and the shapes are spinning, and every few seconds you can read something, in between the pictures...", {pace: 0.95, pauseAfter: 0.4}),
	c8.n('dn_045_way', "Don't worry. We're already on our way.", {pace: 0.9, pauseAfter: 1.2}),
];

export const VOICE_LINES: VoiceLine[] = [...OPEN, ...ARCADE, ...GAME, ...SICK, ...SUITS, ...GONE, ...ONE, ...STILL];
export const LINE_BY_ID: Record<string, VoiceLine> = Object.fromEntries(VOICE_LINES.map((l) => [l.id, l]));
