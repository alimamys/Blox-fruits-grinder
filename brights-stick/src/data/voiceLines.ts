// Every spoken line in "The Brights", in story order.
//
// Conventions
//  - `id` === filename stem. Files live in public/audio/<character folder>/<id>.wav
//  - `text` is the script (what the subtitles show); `spokenText` (optional) is what the
//    TTS engine reads (numbers spelled out, pauses written as "..." etc).
//  - pauseBefore / pauseAfter are deliberately NOT uniform. Normal sentences get
//    0.2-0.45 s, reveals 0.7-1.3 s; the big suspense holds are timeline beats.
//  - The film is told by Amy, about thirty: the family story of how her father saved her mother's life on Route 33 in
//    1994 - told the way the family always told it, until she finds what was written on the car's back window.
import type {CharacterId, VoiceLine} from './types';
import {VOICES} from './voiceConfig';

const DEFAULT_EFFECT: Record<CharacterId, VoiceLine['audioEffect']> = {
	amy: 'none',
	carol: 'none',
	ray: 'none',
	leon: 'none',
	deputy: 'none',
};

const DEFAULT_EMOTION: Record<CharacterId, VoiceLine['emotion']> = {
	amy: 'serious',
	carol: 'neutral',
	ray: 'warm',
	leon: 'serious',
	deputy: 'professional',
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

/** A scene's line makers; `d` holds that scene's default options for Amy's narration. */
const scene = (s: string, d: Opts = {}) => ({
	n: (id: string, text: string, o: Opts = {}) => line(s, 'amy', id, text, {...d, ...o}),
	c: (id: string, text: string, o: Opts = {}) => line(s, 'carol', id, text, o),
	r: (id: string, text: string, o: Opts = {}) => line(s, 'ray', id, text, o),
	l: (id: string, text: string, o: Opts = {}) => line(s, 'leon', id, text, o),
	d: (id: string, text: string, o: Opts = {}) => line(s, 'deputy', id, text, o),
});

// ---------------------------------------------------------------------------
// 1. HOW THEY MET - a family kitchen, today; a framed photo of a young woman and a smiling trucker, 1994
// ---------------------------------------------------------------------------
const c1 = scene('open', {emotion: 'warm', intensity: 0.35, fishTags: '[calm]'});
const OPEN: VoiceLine[] = [
	c1.n('am_001_story', 'Every family has a story they tell at Thanksgiving. Ours is about how my dad saved my mom\'s life.', {pauseAfter: 0.6}),
	c1.n('am_002_heard', "You've probably heard it. A woman driving home alone at night. A truck behind her, flashing its brights. A man in her backseat.", {emotion: 'serious', pauseAfter: 0.6}),
	c1.n('am_003_really', "Everybody's heard it. Except in our family, it really happened. My dad was the man in the truck.", {emotion: 'serious', pace: 0.94, pauseAfter: 1.0}),
];

// ---------------------------------------------------------------------------
// 2. THE DINER - 1994, night, rain; Dot's on Route 33; Carol behind the counter; Ray at the end; Leon in the hatch
// ---------------------------------------------------------------------------
const c2 = scene('diner', {emotion: 'serious', intensity: 0.3});
const DINER: VoiceLine[] = [
	c2.n('am_004_dots', "Mom was twenty-three. She worked the late shift at Dot's, a truck-stop diner on Route 33, out past the grain elevators.", {emotion: 'warm', pauseAfter: 0.4}),
	c2.n('am_005_one', 'That night it was raining, and there was only one customer. A trucker, at the end of the counter.', {pauseAfter: 0.4}),
	c2.r('ry_001_coffee', "Coffee, black. And whatever pie you'd recommend, sweetheart.", {pauseAfter: 0.5, fishTags: '[friendly, slow]'}),
	c2.n('am_006_tip', 'He tipped her ten dollars on a three-dollar coffee. Then he asked her what time she got off.', {pauseAfter: 0.4}),
	c2.c('ca_001_boyfriend', 'Sorry. My boyfriend picks me up.', {emotion: 'uneasy', pauseAfter: 0.5, fishTags: '[polite, a little nervous]'}),
	c2.n('am_007_didnt', "She didn't have a boyfriend. She drove herself home every night, in a little blue hatchback, ten miles down the highway.", {pauseAfter: 0.5}),
	c2.n('am_008_leon', 'Leon the cook was in the kitchen. He was older, and quiet. He never said much to anybody.', {pauseAfter: 0.4}),
	c2.n('am_009_hatch', "That night he kept looking out through the hatch. Mom thought he was looking at her. He wasn't.", {pace: 0.95, pauseAfter: 0.6}),
	c2.n('am_010_payphone', 'When the trucker went out to the payphone in the lot, Leon came and stood by the window, and watched him the whole time.', {pauseAfter: 0.5}),
	c2.c('ca_002_okay', 'Leon? You okay?', {pauseAfter: 0.4, fishTags: '[curious]'}),
	c2.l('le_001_home', "Fine. You get on home tonight, Carol. Don't stop for anybody.", {pace: 0.92, pauseAfter: 0.9, fishTags: '[low, serious]'}),
];

// ---------------------------------------------------------------------------
// 3. THE DRIVE - the lot (no truck); rain; the highway; headlights fill her mirror; flash, darkness, flash
// ---------------------------------------------------------------------------
const c3 = scene('drive', {emotion: 'serious', intensity: 0.45});
const DRIVE: VoiceLine[] = [
	c3.n('am_011_one', 'She got off at one. The truck was gone from the lot. She remembered being relieved about that.', {pauseAfter: 0.5}),
	c3.n('am_011b_apron', "Leon's apron was on its hook by the door. She thought he'd gone home early. He always walked her out to her car.", {pauseAfter: 0.6}),
	c3.n('am_012_behind', 'Five miles down the highway, headlights came up behind her. Fast. Close. Right on her bumper.', {emotion: 'uneasy', pauseAfter: 0.5}),
	c3.n('am_013_brights', 'Then it started flashing its brights.', {emotion: 'uneasy', pace: 0.92, pauseAfter: 0.8}),
	c3.c('ca_003_want', 'What do you want? What do you want?', {emotion: 'panicked', intensity: 0.7, pauseAfter: 0.5, fishTags: '[panicked, shouting]'}),
	c3.n('am_014_sped', 'She sped up. It sped up. She slowed down. It stayed right on her. Flash. Darkness. Flash.', {emotion: 'afraid', pauseAfter: 0.5}),
	c3.n('am_015_white', "Every time the brights hit her mirror, the whole car went white, and she couldn't see a thing behind her.", {emotion: 'afraid', pauseAfter: 0.6}),
	c3.l('le_002_carol', 'Carol, wait!', {emotion: 'protective', intensity: 0.7, volume: 0.75, pauseAfter: 0.6, fishTags: '[urgent, loud]'}),
	c3.n('am_016_screamed', 'Mom said she screamed the whole way home. She could hardly hear the radio over the engine, and the horn, and her own heart.', {emotion: 'afraid', pauseAfter: 0.9}),
];

// ---------------------------------------------------------------------------
// 4. THE HERO - her driveway; the mailbox; the truck pulls in; Ray hauls Leon out of her backseat
// ---------------------------------------------------------------------------
const c4 = scene('hero', {emotion: 'serious', intensity: 0.4});
const HERO: VoiceLine[] = [
	c4.n('am_017_driveway', 'She turned into her driveway so fast she hit the mailbox. The truck pulled in right behind her.', {emotion: 'afraid', pauseAfter: 0.5}),
	c4.r('ry_002_maam', "Ma'am! Ma'am, get away from your car! There's a man in your backseat!", {emotion: 'protective', intensity: 0.8, pauseAfter: 0.5, fishTags: '[shouting, urgent]'}),
	c4.n('am_018_collar', 'He yanked open her back door, and pulled a man out by the collar. Leon. Still in his kitchen whites.', {pauseAfter: 0.5}),
	c4.l('le_003_listen', "Carol, listen to me. He's the one who-", {emotion: 'distressed', intensity: 0.7, pauseAfter: 0.05, fishTags: '[desperate, fast]'}),
	c4.r('ry_003_shut', 'Shut up! Get down on the ground!', {emotion: 'angry', intensity: 0.85, pauseAfter: 0.6, fishTags: '[shouting, angry]'}),
	c4.n('am_019_dark', 'Dad dragged him off into the dark at the side of the road. Mom ran into the house and locked the door.', {pauseAfter: 0.6}),
	c4.n('am_020_deputy', 'When the deputy came, Dad told him everything. Every time the man sat up behind her, he hit the brights, so the man would duck back down.', {pauseAfter: 0.5}),
	c4.r('ry_004_knife', 'He had a knife, officer. I seen it in the lights.', {emotion: 'serious', pauseAfter: 0.4, fishTags: '[calm, sincere]'}),
	c4.d('de_001_where', 'And where is he now?', {pauseAfter: 0.3}),
	c4.r('ry_005_ran', "Ran off. Into the fields. He won't get far.", {emotion: 'unnaturally_calm', pauseAfter: 0.7, fishTags: '[calm]'}),
	c4.n('am_021_ditch', 'They found Leon the next morning, in a ditch, a mile away. They said he must have fallen in the dark. Nobody ever found a knife.', {pace: 0.95, pauseAfter: 0.7}),
	c4.n('am_022_married', 'A year later, my parents were married. I came along two years after that.', {emotion: 'warm', pauseAfter: 1.0}),
];

// ---------------------------------------------------------------------------
// 5. THE CAR - today; a barn; under a tarp, Carol's little car from 1994; Amy sits in it; her breath fogs the glass
// ---------------------------------------------------------------------------
const c5 = scene('car', {emotion: 'serious', intensity: 0.35});
const CAR: VoiceLine[] = [
	c5.n('am_023_sold', "Mom never sold that car. She never drove it again, either. It's been under a tarp in Grandpa's barn my whole life.", {pauseAfter: 0.5}),
	c5.n('am_024_heart', "Dad had a heart attack this winter. He's fine now. But Mom said it was time to finally get rid of the car, and she asked me to do it.", {pauseAfter: 0.5}),
	c5.n('am_025_nine', 'It was nine degrees in that barn. I sat in the driver\'s seat, and fixed the mirror, and just sat there for a while.', {pauseAfter: 0.6}),
	c5.n('am_026_saw', 'My breath fogged up the windows. And in the mirror, on the back window, I saw it.', {emotion: 'uneasy', pace: 0.92, pauseAfter: 1.1}),
];

// ---------------------------------------------------------------------------
// 6. THE WINDOW - writing in the fog, from the inside, backwards; in the mirror: IT'S HIM. THE TRUCK. LEON.
// ---------------------------------------------------------------------------
const c6 = scene('window', {emotion: 'serious', intensity: 0.45});
const WINDOW: VoiceLine[] = [
	c6.n('am_027_writing', "Writing. On the inside of the glass. Somebody's finger, a long time ago. You can only see it when the glass fogs.", {emotion: 'uneasy', pauseAfter: 0.8}),
	c6.n('am_028_said', "It said: It's him. The truck. Leon.", {emotion: 'afraid', pace: 0.86, pauseAfter: 1.0, fishTags: '[quiet]'}),
	c6.n('am_029_warn', "Leon wasn't hiding in her car to hurt her. He'd heard my dad on that payphone, out in the lot. I don't know what Dad said. Enough.", {pauseAfter: 0.5}),
	c6.n('am_030_size', "Leon couldn't stop a man that size. So he climbed into her backseat, to warn her.", {pauseAfter: 0.5}),
	c6.n('am_031_every', "And every time he sat up to tell her, Dad hit the brights. So she couldn't see him in the mirror. So she'd scream, and drive, and never hear him.", {emotion: 'grieving', pauseAfter: 0.6}),
	c6.n('am_032_wrote', 'So he wrote it on the window instead. And then my dad pulled him out of the car, right in front of her, and took him into the dark.', {emotion: 'grieving', pace: 0.94, pauseAfter: 0.8}),
	c6.n('am_032b_waited', 'Thirty years, that writing waited in the cold for somebody to breathe on it.', {pace: 0.92, pauseAfter: 1.1}),
];

// ---------------------------------------------------------------------------
// 7. MOM - the family kitchen; Carol at the sink; Ray asleep in his chair next door; the photo of the window
// ---------------------------------------------------------------------------
const c7 = scene('mom', {emotion: 'serious', intensity: 0.4});
const MOM: VoiceLine[] = [
	c7.n('am_033_straight', 'I drove straight to the house. Mom was at the sink, doing the dishes. Dad was asleep in his chair.', {pauseAfter: 0.5}),
	c7.n('am_034_cry', "I showed her the photo of the window. I thought she'd cry. She didn't.", {pace: 0.95, pauseAfter: 0.8}),
	c7.c('ca_004_first', 'I saw it the first winter. The first time it was cold enough.', {emotion: 'matter_of_fact', pace: 0.92, pauseAfter: 0.6, fishTags: '[quiet, calm]'}),
	c7.n('am_035_mom', 'Mom...', {emotion: 'distressed', pauseAfter: 0.5}),
	c7.c('ca_005_married', "I'd already married him, Amy. And he always knew where I worked. He always knew where I lived.", {emotion: 'matter_of_fact', pace: 0.92, pauseAfter: 0.6, fishTags: '[quiet, calm]'}),
	c7.c('ca_006_patient', 'Your father is a very patient man.', {emotion: 'unnaturally_calm', pace: 0.88, pauseAfter: 0.8, fishTags: '[whispering]'}),
	c7.n('am_036_thirty', "She's told that story every Thanksgiving for thirty years. Smiling. Because he's always been sitting right there.", {pauseAfter: 0.6}),
	c7.c('ca_007_home', "Go home, honey. Don't stop for anybody.", {emotion: 'protective', pace: 0.9, pauseAfter: 1.0, fishTags: '[quiet, firm]'}),
];

// ---------------------------------------------------------------------------
// 8. ROUTE 33 - today, night; Amy driving home past the boarded-up diner; headlights fill her mirror; the phone: DAD
// ---------------------------------------------------------------------------
const c8 = scene('route', {emotion: 'serious', intensity: 0.45});
const ROUTE: VoiceLine[] = [
	c8.n('am_037_route', "I drove home on Route 33. Past Dot's, all boarded up now. Past the grain elevators.", {pauseAfter: 0.5}),
	c8.n('am_038_behind', 'Ten miles out of town, headlights came up behind me. Fast. Close.', {emotion: 'afraid', pauseAfter: 0.6}),
	c8.n('am_039_flashing', 'Then they started flashing.', {emotion: 'afraid', pace: 0.88, pauseAfter: 1.0}),
	c8.r('ry_006_honey', "Pull over, honey. It's only me.", {emotion: 'unnaturally_calm', audioEffect: 'phone', pace: 0.9, pauseAfter: 0.7, fishTags: '[gentle, soft]'}),
	c8.r('ry_007_talk', 'I just want to talk.', {emotion: 'unnaturally_calm', audioEffect: 'phone', pace: 0.88, pauseAfter: 1.2, fishTags: '[gentle, soft]'}),
];

export const VOICE_LINES: VoiceLine[] = [...OPEN, ...DINER, ...DRIVE, ...HERO, ...CAR, ...WINDOW, ...MOM, ...ROUTE];
export const LINE_BY_ID: Record<string, VoiceLine> = Object.fromEntries(VOICE_LINES.map((l) => [l.id, l]));
