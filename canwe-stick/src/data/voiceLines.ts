// Every spoken line in "Can We Come In?", in story order.
//
// Conventions
//  - `id` === filename stem. Files live in public/audio/<character folder>/<id>.wav
//  - `text` is the script (what the subtitles show); `spokenText` (optional) is what the
//    TTS engine reads (numbers spelled out, pauses written as "..." etc).
//  - pauseBefore / pauseAfter are deliberately NOT uniform. Normal sentences get
//    0.2-0.45 s, reveals 0.7-1.3 s; the big suspense holds are timeline beats.
//  - The film is told by Sarah, now in her late thirties, about one night when she was sixteen. She tells it as the
//    bravest thing she ever did - and at the end she knows it was the cruellest.
import type {CharacterId, VoiceLine} from './types';
import {VOICES} from './voiceConfig';

const DEFAULT_EFFECT: Record<CharacterId, VoiceLine['audioEffect']> = {
	sarah: 'none',
	dale: 'room',
	boy: 'room',
	girl: 'room',
	sheriff: 'room',
};

const DEFAULT_EMOTION: Record<CharacterId, VoiceLine['emotion']> = {
	sarah: 'serious',
	dale: 'warm',
	boy: 'unnaturally_calm',
	girl: 'unnaturally_calm',
	sheriff: 'serious',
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

/** A scene's line makers; `d` holds that scene's default options for Sarah's narration. */
const scene = (s: string, d: Opts = {}) => ({
	n: (id: string, text: string, o: Opts = {}) => line(s, 'sarah', id, text, {...d, ...o}),
	d: (id: string, text: string, o: Opts = {}) => line(s, 'dale', id, text, o),
	b: (id: string, text: string, o: Opts = {}) => line(s, 'boy', id, text, o),
	g: (id: string, text: string, o: Opts = {}) => line(s, 'girl', id, text, o),
	s: (id: string, text: string, o: Opts = {}) => line(s, 'sheriff', id, text, o),
});

// ---------------------------------------------------------------------------
// 1. THE QUESTION - night, a kitchen, a door with frosted glass; two small shapes behind it
// ---------------------------------------------------------------------------
const c1 = scene('open', {emotion: 'serious', intensity: 0.35, fishTags: '[calm, quiet]'});
const OPEN: VoiceLine[] = [
	c1.b('boy_001_hello', 'Hello? Can we come in? We just need to use the phone.', {pace: 0.9, pauseAfter: 0.9, fishTags: '[politely, softly]'}),
	c1.n('sa_001_twenty', 'Twenty years ago, two children knocked on a door and asked me that. I said no. I said no all night.', {pace: 0.94, pauseAfter: 0.7}),
	c1.n('sa_002_bravest', "I've always told people that was the bravest thing I ever did. I don't tell it like that any more.", {pace: 0.92, pauseAfter: 0.8}),
];

// ---------------------------------------------------------------------------
// 2. THE FARMHOUSE - day, snow, a white house miles from anything; Mrs Dale leaving
// ---------------------------------------------------------------------------
const c2 = scene('farm', {emotion: 'serious', intensity: 0.3});
const FARM: VoiceLine[] = [
	c2.n('sa_003_dales', "It was my first time babysitting for the Dales. They'd just bought the old Harlan place, out past the reservoir.", {pauseAfter: 0.4}),
	c2.n('sa_004_sixteen', 'I was sixteen. Twenty dollars a night, which back then was a fortune.', {emotion: 'warm', pauseAfter: 0.4}),
	c2.n('sa_005_cold', 'It was the coldest week in thirty years. Twenty below. The kind of cold where your eyelashes freeze.', {pauseAfter: 0.5}),
	c2.d('dale_001_lily', "Lily goes down at eight. Phone's in the kitchen. Our number at the hotel is on the fridge.", {pauseAfter: 0.3, fishTags: '[friendly, in a hurry]'}),
	c2.d('dale_002_draughty', "Oh, and the house is old, so it's draughty. Keep the kitchen door shut and you'll stay warm. Back by morning, before the roads freeze.", {pauseAfter: 0.5, fishTags: '[friendly]'}),
	c2.n('sa_006_nobody', 'I asked who else lived out there. She laughed. Nobody. Nobody for ten miles.', {pauseAfter: 0.6}),
	c2.n('sa_007_doors', 'The kitchen had two doors. A plain one, to the rest of the house. And an old one with frosted glass, which I just assumed went out to the yard.', {pace: 0.94, pauseAfter: 0.7}),
];

// ---------------------------------------------------------------------------
// 3. THE KNOCK - night; slow steps upstairs; the baby brought down; twenty to midnight
// ---------------------------------------------------------------------------
const c3 = scene('knock', {emotion: 'uneasy', intensity: 0.35});
const KNOCK: VoiceLine[] = [
	c3.n('sa_008_upstairs', 'At ten, I heard something upstairs. Slow. Like someone very heavy, walking very carefully, so as not to wake the baby.', {pace: 0.92, pauseAfter: 0.6}),
	c3.n('sa_009_settle', 'Old houses, I told myself. Old houses settle.', {pauseAfter: 0.5}),
	c3.n('sa_010_kitchen', "At half past ten I brought Lily down into the kitchen with me. I didn't want her upstairs on her own. I couldn't have told you why.", {pauseAfter: 0.7}),
	c3.n('sa_011_knock', 'At twenty to midnight, somebody knocked on the back door.', {pace: 0.9, pauseAfter: 0.9}),
	c3.b('boy_002_hello', 'Hello? Can we come in? We just need to use the phone.', {pace: 0.9, pauseAfter: 0.3, fishTags: '[politely, softly]'}),
	c3.g('girl_001_car', "Our mom's car broke down.", {pauseAfter: 0.6, fishTags: '[softly]'}),
	c3.n('sa_012_kids', 'Two kids. Maybe ten years old. In the middle of nowhere, at midnight, in the snow. So polite.', {pauseAfter: 0.5}),
	c3.n('sa_013_wiped', 'I wiped a clear spot on the glass to look at them.', {pace: 0.9, pauseAfter: 1.2}),
];

// ---------------------------------------------------------------------------
// 4. NO - the black eyes; she says no; every door locked; the line is dead
// ---------------------------------------------------------------------------
const c4 = scene('no', {emotion: 'afraid', intensity: 0.4});
const NO: VoiceLine[] = [
	c4.n('sa_014_no', "I didn't scream. I don't know why. I just said no. You can't come in.", {pace: 0.92, pauseAfter: 0.5}),
	c4.b('boy_003_minute', "It's okay. It'll only take a minute.", {pauseAfter: 0.3, fishTags: '[politely, softly]'}),
	c4.g('girl_002_dark', "Please. It's so dark out here.", {pace: 0.9, pauseAfter: 0.5, fishTags: '[softly, sad]'}),
	c4.n('sa_015_howlong', 'How long have you been out there?', {emotion: 'afraid', pauseAfter: 0.9}),
	c4.g('girl_003_remember', "I don't remember.", {pace: 0.86, pauseAfter: 0.8, fishTags: '[quietly]'}),
	c4.n('sa_016_stories', "Every story I'd ever heard said the same thing. Don't let them in. They can't come in unless you say they can.", {pauseAfter: 0.4}),
	c4.n('sa_017_locked', 'So I said no. I locked the kitchen door, the one to the rest of the house, too. I wanted every door locked.', {pauseAfter: 0.6}),
	c4.n('sa_018_phone', 'I picked up the phone to call the police. The line was dead.', {pace: 0.92, pauseAfter: 0.8}),
	c4.n('sa_019_running', "I thought about running. Out the front, to my car. But the car was outside. And so were they. That's what I thought.", {pauseAfter: 0.8}),
];

// ---------------------------------------------------------------------------
// 5. ALL NIGHT - twelve thirty, one fifteen, two forty; the song; three o'clock
// ---------------------------------------------------------------------------
const c5 = scene('night', {emotion: 'afraid', intensity: 0.4});
const NIGHT: VoiceLine[] = [
	c5.n('sa_020_asked', "They didn't shout. They didn't break anything. They just asked. Every few minutes, all night.", {pauseAfter: 0.5}),
	c5.b('boy_004_comein', 'Can we come in?', {pace: 0.9, pauseAfter: 0.4, fishTags: '[softly]'}),
	c5.g('girl_004_coming', "Please. It's coming.", {pace: 0.88, pauseAfter: 0.6, fishTags: '[whispering, scared]'}),
	c5.n('sa_021_threat', "That's what she said. It's coming. I thought it was a threat.", {pauseAfter: 0.5}),
	c5.n('sa_022_mom', "Where's your mom now?", {emotion: 'uneasy', pauseAfter: 1.0}),
	c5.b('boy_005_stopped', 'She stopped looking.', {pace: 0.86, pauseAfter: 0.8, fishTags: '[quietly]'}),
	c5.n('sa_023_ear', 'At one, I put my ear to the glass. Behind their voices there was no wind. No snow. Just a very quiet house.', {pace: 0.92, pauseAfter: 0.6}),
	c5.n('sa_024_sang', "When Lily cried, the girl sang to her through the glass. An old song. I'd never heard it.", {pauseAfter: 0.5}),
	c5.n('sa_025_name', "Then she said her name. Lily. I'd never said her name out loud. Not once.", {pace: 0.9, pauseAfter: 0.7}),
	c5.n('sa_026_laughed', 'At half past one, Lily laughed, and reached out her hands toward the glass. Like she knew them.', {pauseAfter: 0.6}),
	c5.n('sa_027_breath', "And there were things I noticed, and didn't understand. When they talked, their breath didn't fog. Not once, in twenty below.", {pauseAfter: 0.8}),
	c5.g('girl_005_shh', "Shh. Don't let it hear you.", {emotion: 'whispering', pace: 0.86, pauseAfter: 0.9, fishTags: '[whispering, scared]'}),
	c5.n('sa_028_three', 'At three o\'clock, the girl stopped asking. She just put her hand flat on the glass. And she looked behind her, into the dark. And she started to cry.', {pace: 0.92, pauseAfter: 0.6}),
	c5.g('girl_006_here', "It's here. Please. Please let us in.", {emotion: 'distressed', intensity: 0.6, pace: 0.9, pauseAfter: 0.7, fishTags: '[crying, pleading, whispering]'}),
	c5.n('sa_029_held', 'I held Lily and I said no. I said it until they stopped knocking.', {pace: 0.88, pauseAfter: 1.1}),
];

// ---------------------------------------------------------------------------
// 6. MORNING - the sheriff; no tracks; the glass door opens on a dark hallway
// ---------------------------------------------------------------------------
const c6 = scene('morning', {emotion: 'serious', intensity: 0.35});
const MORNING: VoiceLine[] = [
	c6.s('sher_001_tracks', "Ma'am, I've been round the whole house. There's no tracks out here. None. Nobody's walked in this snow since it fell last night.", {pauseAfter: 0.5, fishTags: '[calm, puzzled]'}),
	c6.n('sa_030_showed', 'I told him they were at the back door. All night. I showed him.', {pauseAfter: 0.9}),
	c6.s('sher_002_outside', "Miss... this door doesn't go outside.", {pace: 0.88, pauseAfter: 0.9, fishTags: '[quietly]'}),
	c6.s('sher_003_line', "And your phone line wasn't cut outside. Somebody pulled it out. In here.", {pauseAfter: 0.9, fishTags: '[quietly]'}),
	c6.n('sa_031_flashlight', "He walked down that hallway with his flashlight. He came back very fast. And he wouldn't tell us what he'd seen.", {pauseAfter: 0.8}),
];

// ---------------------------------------------------------------------------
// 7. THE HARLANS - Mrs Dale at the table; what the realtor said
// ---------------------------------------------------------------------------
const c7 = scene('harlans', {emotion: 'grieving', intensity: 0.4, fishTags: '[quiet, sad]'});
const HARLANS: VoiceLine[] = [
	c7.d('dale_003_realtor', 'The realtor told us. We thought it was just a story. The Harlans had two kids. A boy and a girl.', {emotion: 'uneasy', pace: 0.92, pauseAfter: 0.4, fishTags: '[shaken, quiet]'}),
	c7.d('dale_004_play', 'Twenty years ago they went into the old part of the house to play, and nobody ever found them.', {emotion: 'uneasy', pace: 0.92, pauseAfter: 0.5, fishTags: '[shaken, quiet]'}),
	c7.d('dale_005_mother', 'Their mother searched that house every day for a year. And then one day, she just stopped looking.', {emotion: 'uneasy', pace: 0.92, pauseAfter: 0.5, fishTags: '[quiet]'}),
	c7.d('dale_006_sing', 'She said the little girl was always scared of the dark. She used to sing to make herself brave.', {emotion: 'uneasy', pace: 0.9, pauseAfter: 0.8, fishTags: '[quiet]'}),
	c7.n('sa_032_eyes', "Black eyes. I'd seen them in the light, from the kitchen. They'd been in the dark so long, I don't think they had any white left.", {pace: 0.92, pauseAfter: 0.7}),
	c7.n('sa_033_already', "They weren't asking to come into the house. They were already in the house. They were asking to come into the light. Away from whatever was in there with them.", {pace: 0.92, pauseAfter: 0.6}),
	c7.n('sa_034_whatever', 'Whatever pulled out the phone. Whatever walked so carefully upstairs, so as not to wake the baby.', {pace: 0.9, pauseAfter: 0.6}),
	c7.n('sa_035_kept', 'And I kept them out. All night.', {pace: 0.86, pauseAfter: 1.2, fishTags: '[breaking, quiet]'}),
];

// ---------------------------------------------------------------------------
// 8. STILL ASKING - today; a news alert; the farmhouse at night, a new family
// ---------------------------------------------------------------------------
const c8 = scene('still', {emotion: 'serious', intensity: 0.4});
const STILL: VoiceLine[] = [
	c8.n('sa_036_moved', 'The Dales moved out that spring. Nobody lived there for twenty years. Last week, a family moved in.', {pauseAfter: 0.5}),
	c8.n('sa_037_girls', 'Two little girls. I saw their picture in the paper. Standing in that kitchen, by the door with the frosted glass.', {pace: 0.94, pauseAfter: 0.9}),
	c8.b('boy_006_hello', 'Hello? Can we come in?', {pace: 0.88, pauseAfter: 0.9, fishTags: '[politely, softly]'}),
	c8.n('sa_038_letthem', "If you're reading this, and you live there. Let them in.", {emotion: 'protective', intensity: 0.5, pace: 0.9, pauseAfter: 0.6}),
	c8.n('sa_039_stop', "Because one night, they'll stop asking.", {pace: 0.86, pauseAfter: 1.4, fishTags: '[quiet]'}),
];

export const VOICE_LINES: VoiceLine[] = [...OPEN, ...FARM, ...KNOCK, ...NO, ...NIGHT, ...MORNING, ...HARLANS, ...STILL];
export const LINE_BY_ID: Record<string, VoiceLine> = Object.fromEntries(VOICE_LINES.map((l) => [l.id, l]));
