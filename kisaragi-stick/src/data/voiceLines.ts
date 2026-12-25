// Every spoken line in "Kisaragi Station", in story order.
//
// Conventions
//  - `id` === filename stem. Files live in public/audio/<character folder>/<id>.wav
//  - `text` is the script (what the subtitles show); `spokenText` (optional) is what the
//    TTS engine reads (numbers spelled out, pauses written as "..." etc).
//  - pauseBefore / pauseAfter are deliberately NOT uniform. Normal sentences get
//    0.2-0.45 s, reveals 0.7-1.3 s; the big suspense holds are timeline beats.
//  - The film is told by Daichi, now forty, about one night when he was nineteen and on the other end of Haruka's
//    messages. Her messages are read in her own voice. He tells it as a search for the kind man - and he is the man.
import type {CharacterId, VoiceLine} from './types';
import {VOICES} from './voiceConfig';

const DEFAULT_EFFECT: Record<CharacterId, VoiceLine['audioEffect']> = {
	daichi: 'none',
	haruka: 'none',
	conductor: 'distant',
};

const DEFAULT_EMOTION: Record<CharacterId, VoiceLine['emotion']> = {
	daichi: 'serious',
	haruka: 'uneasy',
	conductor: 'unnaturally_calm',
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

/** A scene's line makers; `d` holds that scene's default options for Daichi's narration. */
const scene = (s: string, d: Opts = {}) => ({
	n: (id: string, text: string, o: Opts = {}) => line(s, 'daichi', id, text, {...d, ...o}),
	h: (id: string, text: string, o: Opts = {}) => line(s, 'haruka', id, text, o),
	c: (id: string, text: string, o: Opts = {}) => line(s, 'conductor', id, text, o),
});

// ---------------------------------------------------------------------------
// 1. LAST MESSAGE - night, a small apartment, a man of forty, an old flip phone charging
// ---------------------------------------------------------------------------
const c1 = scene('open', {emotion: 'serious', intensity: 0.35, fishTags: '[calm, quiet]'});
const OPEN: VoiceLine[] = [
	c1.n('dk_001_last', 'The last message Haruka ever sent me says: "A kind man is giving me a lift. He says he knows you."', {pace: 0.92, pauseAfter: 0.8}),
	c1.n('dk_002_charge', "That was twenty years ago. The phone hasn't had a signal since twenty eleven. I charge it every night anyway.", {spokenText: "That was twenty years ago. The phone hasn't had a signal since twenty eleven. I charge it every night anyway.", pauseAfter: 0.6}),
	c1.n('dk_003_tonight', "Tonight, I'm going to find out who he is.", {pace: 0.9, pauseAfter: 1.0}),
];

// ---------------------------------------------------------------------------
// 2. THE LAST TRAIN - 2004; Daichi at nineteen on his bed; Haruka alone in a train carriage, typing
// ---------------------------------------------------------------------------
const c2 = scene('train', {emotion: 'serious', intensity: 0.3});
const TRAIN: VoiceLine[] = [
	c2.n('dk_004_friends', "Haruka and I had been friends since we were six. She was going to Tokyo in the spring. I wasn't. We didn't talk about that.", {emotion: 'warm', pauseAfter: 0.5}),
	c2.n('dk_005_friday', "She took the last train home from Shinhamamatsu every Friday. It's a twenty-minute ride. She always texted me from it. Too many messages, about nothing.", {emotion: 'warm', pauseAfter: 0.4}),
	c2.n('dk_006_forty', 'That night, the messages started after forty minutes.', {pace: 0.92, pauseAfter: 0.7}),
	c2.h('hr_001_weird', "Weird. The train hasn't stopped for ages. I don't know where we are.", {emotion: 'confused', pauseAfter: 0.5, fishTags: '[puzzled, light]'}),
	c2.h('hr_002_black', "It's completely black outside. No houses. No lights. Nothing.", {pauseAfter: 0.5, fishTags: '[uneasy]'}),
	c2.h('hr_003_announce', "There was an announcement just now. I couldn't understand a word of it. It didn't sound like Japanese.", {pauseAfter: 0.5, fishTags: '[uneasy]'}),
	c2.h('hr_004_asleep', "Everyone else in my carriage is asleep. I shook a man's shoulder. He didn't wake up.", {emotion: 'afraid', pauseAfter: 0.6, fishTags: '[nervous, quiet]'}),
	c2.n('dk_007_conductor', 'I told her to ask the conductor. She walked to the front of the train.', {pauseAfter: 0.5}),
	c2.h('hr_005_door', "The driver's door is closed. I knocked. Nobody answered. There's a light on in there, though.", {emotion: 'afraid', pauseAfter: 0.8, fishTags: '[nervous, quiet]'}),
];

// ---------------------------------------------------------------------------
// 3. THE STATION - an empty platform, one buzzing light, a sign: KISARAGI; the clock at 11:40
// ---------------------------------------------------------------------------
const c3 = scene('station', {emotion: 'serious', intensity: 0.4});
const STATION: VoiceLine[] = [
	c3.h('hr_006_stopped', "It stopped. The doors opened, so I got off. The station's called Kisaragi. Have you heard of it?", {pauseAfter: 0.6, fishTags: '[uneasy, curious]'}),
	c3.n('dk_008_lookedup', "I looked it up. There's no Kisaragi station. Not on that line. Not on any line, anywhere in Japan.", {pauseAfter: 0.8}),
	c3.h('hr_007_left', "The train left. There's no ticket gate. No staff. No taxi. Just fields, and mountains, and it's so quiet.", {pauseAfter: 0.5, fishTags: '[uneasy, quiet]'}),
	c3.h('hr_008_clock', 'The clock says eleven forty. It said that when I got off, too.', {pauseAfter: 0.6, fishTags: '[uneasy]'}),
	c3.h('hr_009_drums', 'I can hear drums. Very far away. And a little bell.', {emotion: 'afraid', pace: 0.92, pauseAfter: 0.9, fishTags: '[whispering]'}),
	c3.n('dk_009_stay', 'I told her to stay on the platform. To call her parents. To call the police. She tried.', {pauseAfter: 0.4}),
	c3.h('hr_010_tracks', "I'm going to walk along the tracks, back the way we came. There's a tunnel. The drums are coming from the other side of it.", {pauseAfter: 0.5, fishTags: '[nervous]'}),
	c3.n('dk_010_begged', 'I begged her not to. For once, she listened.', {pauseAfter: 0.5}),
	c3.h('hr_011_police', "The police said there's no such station, and asked if I was playing a joke. My battery's on four per cent.", {spokenText: "The police said there's no such station, and asked if I was playing a joke. My battery's on four percent.", emotion: 'afraid', pauseAfter: 0.5, fishTags: '[upset, shaky]'}),
	c3.n('dk_011_save', 'I told her to stop texting me and save it. She sent one more.', {pauseAfter: 0.5}),
	c3.h('hr_012_worry', "Don't worry. You always worry.", {emotion: 'warm', pace: 0.94, pauseAfter: 0.9, fishTags: '[softly, a small smile]'}),
];

// ---------------------------------------------------------------------------
// 4. THE KIND MAN - headlights; a small white car at the end of the platform; the driver stays in shadow
// ---------------------------------------------------------------------------
const c4 = scene('man', {emotion: 'serious', intensity: 0.45});
const MAN: VoiceLine[] = [
	c4.h('hr_013_car', "A car just pulled up. A man. He's really nice. He says he'll drive me to a station that's on the map.", {emotion: 'warm', pauseAfter: 0.6, fishTags: '[relieved]'}),
	c4.n('dk_012_capitals', "I told her not to get in. I typed it in capitals. She didn't answer for a minute. The longest minute of my life.", {emotion: 'afraid', pauseAfter: 0.9}),
	c4.h('hr_014_kind', "It's okay. A kind man is giving me a lift. He says he knows you.", {emotion: 'warm', pace: 0.92, pauseAfter: 1.0, fishTags: '[calm, reassuring]'}),
	c4.n('dk_013_lastthing', "That's the last thing she ever sent.", {pace: 0.88, pauseAfter: 1.2, fishTags: '[quiet]'}),
];

// ---------------------------------------------------------------------------
// 5. TWENTY YEARS - a map on the floor; empty platforms; the same old phone on the charger
// ---------------------------------------------------------------------------
const c5 = scene('years', {emotion: 'tired', intensity: 0.35});
const YEARS: VoiceLine[] = [
	c5.n('dk_014_police', 'The police found nothing. No car. No man. No Haruka. Her family moved away. People online turned her into a ghost story.', {pauseAfter: 0.5}),
	c5.n('dk_015_question', 'Everyone asked me the same question. Who did she know with a white car? Who knew me?', {pauseAfter: 0.5}),
	c5.n('dk_016_lists', "I made lists. Teachers. Neighbours. My father's friends. I never found him.", {pauseAfter: 0.4}),
	c5.n('dk_017_answering', 'I stopped answering when people asked about her. After a while, I stopped answering when people asked about anything.', {pauseAfter: 0.6}),
	c5.n('dk_018_rode', 'So I rode that line every Friday for twenty years. The last train. I fell asleep on purpose. I counted the minutes.', {pauseAfter: 0.5}),
	c5.n('dk_019_whitecar', 'I bought a small white car, because it seemed like the kind of car a kind man would have.', {pauseAfter: 0.7}),
	c5.n('dk_020_anniversary', "And tonight, on the twentieth anniversary, at twenty to midnight, the train didn't stop.", {emotion: 'uneasy', pace: 0.9, pauseAfter: 1.0}),
];

// ---------------------------------------------------------------------------
// 6. THE SAME NIGHT - 2024; the carriage, everyone asleep; the conductor; KISARAGI; a girl at the end of the platform
// ---------------------------------------------------------------------------
const c6 = scene('same', {emotion: 'uneasy', intensity: 0.45});
const SAME: VoiceLine[] = [
	c6.c('co_001_kisaragi', 'Next stop, Kisaragi. Kisaragi.', {pace: 0.86, pauseAfter: 0.9, audioEffect: 'room', fishTags: '[slow, flat]'}),
	c6.n('dk_021_gotoff', 'I got off. The doors closed behind me, and the train pulled away with every window dark.', {pauseAfter: 0.5}),
	c6.n('dk_022_exactly', 'Kisaragi. Exactly as she said. The light. The fields. The clock. The drums, very far away.', {pace: 0.92, pauseAfter: 0.8}),
	c6.n('dk_023_there', 'And she was there. Haruka. Nineteen years old. It was still the same night for her. The same minute.', {emotion: 'grieving', pace: 0.9, pauseAfter: 0.8}),
	c6.n('dk_024_forty', "She didn't know me. Why would she? I was forty.", {emotion: 'grieving', pace: 0.9, pauseAfter: 0.9}),
];

// ---------------------------------------------------------------------------
// 7. HE SAYS HE KNOWS YOU - on the platform; she backs away; the white car with its door open
// ---------------------------------------------------------------------------
const c7 = scene('knows', {emotion: 'grieving', intensity: 0.5});
const KNOWS: VoiceLine[] = [
	c7.n('dk_025_itsme', "Haruka. It's me. It's Daichi.", {emotion: 'affectionate', pace: 0.9, pauseAfter: 0.6, fishTags: '[gently, pleading]'}),
	c7.h('hr_015_dontknow', "I don't know you. Please stay away from me.", {emotion: 'afraid', pauseAfter: 0.6, fishTags: '[frightened]'}),
	c7.n('dk_026_step', 'She took a step back, towards the edge of the platform. I could hear the drums getting closer.', {emotion: 'afraid', pauseAfter: 0.5}),
	c7.n('dk_027_only', 'So I said the only thing I could think of.', {pauseAfter: 0.5}),
	c7.n('dk_028_drive', "I'll drive you to a station that's on the map. I know your friend Daichi. He's worried about you.", {emotion: 'comforting', pace: 0.94, pauseAfter: 0.7, fishTags: '[gently]'}),
	c7.h('hr_016_youknow', '...You know Daichi?', {emotion: 'confused', pace: 0.9, pauseAfter: 0.9, fishTags: '[softly, surprised]'}),
	c7.h('hr_017_kind2', "It's okay. A kind man is giving me a lift. He says he knows you.", {emotion: 'warm', pace: 0.92, pauseAfter: 1.0, fishTags: '[calm, reassuring]'}),
	c7.n('dk_029_iwas', 'I was the kind man. I always had been.', {pace: 0.86, pauseAfter: 1.3, fishTags: '[quiet]'}),
];

// ---------------------------------------------------------------------------
// 8. THE ROAD - the white car between dark fields; the tunnel; out of the tunnel - at the station
// ---------------------------------------------------------------------------
const c8 = scene('road', {emotion: 'grieving', intensity: 0.45});
const ROAD: VoiceLine[] = [
	c8.n('dk_030_oneroad', "There's one road out of Kisaragi.", {spokenText: "There's one road out of Kisa-ragi. It goes through a tunnel. I drove her into it.", pauseAfter: 0.5}),
	c8.h('hr_018_angry', 'Daichi will be so angry with me. He told me not to get in.', {emotion: 'tired', pauseAfter: 0.5, fishTags: '[quiet, guilty]'}),
	c8.n('dk_031_glad', "I told her he wouldn't be angry. I told her he'd just be glad she was home.", {emotion: 'affectionate', pauseAfter: 0.5}),
	c8.h('hr_019_name', "What's your name?", {emotion: 'confused', pace: 0.92, pauseAfter: 0.7, fishTags: '[softly]'}),
	c8.n('dk_032_looked', 'She looked at me for a long time in the tunnel lights. Like she almost knew.', {pace: 0.92, pauseAfter: 0.9}),
	c8.n('dk_033_again', 'And the road came out at the station. I turned round. I drove it again. And again.', {emotion: 'afraid', pauseAfter: 0.6}),
	c8.n('dk_034_everytime', "Every time, she's gone. Every time, the train brings her back. Every time, she types the same message.", {pauseAfter: 0.5}),
	c8.n('dk_035_myname', "And every time, she asks me my name. And I can't tell her. Because then she wouldn't get in.", {pace: 0.94, pauseAfter: 0.7}),
	c8.n('dk_036_driving', "I don't know how long I've been driving. It's always twenty to midnight.", {emotion: 'tired', pace: 0.9, pauseAfter: 1.1}),
];

// ---------------------------------------------------------------------------
// 9. STILL ON THE LINE - the empty apartment; the old flip phone on its charger; a new message
// ---------------------------------------------------------------------------
const c9 = scene('still', {emotion: 'serious', intensity: 0.4});
const STILL: VoiceLine[] = [
	c9.n('dk_037_somewhere', 'Somewhere, a nineteen-year-old boy is still reading her messages, waiting for her to come home.', {pace: 0.94, pauseAfter: 0.7}),
	c9.n('dk_038_listen', "If you're him, listen. Don't make lists. Don't buy the car. Stop riding the train.", {emotion: 'protective', intensity: 0.5, pauseAfter: 0.6}),
	c9.n('dk_039_someone', 'Let someone else be the kind man.', {pace: 0.88, pauseAfter: 0.8}),
	c9.n('dk_040_sorry', "I'm sorry, Haruka. I'm still trying to get you home.", {emotion: 'grieving', pace: 0.86, pauseAfter: 1.4, fishTags: '[quiet]'}),
];

export const VOICE_LINES: VoiceLine[] = [...OPEN, ...TRAIN, ...STATION, ...MAN, ...YEARS, ...SAME, ...KNOWS, ...ROAD, ...STILL];
export const LINE_BY_ID: Record<string, VoiceLine> = Object.fromEntries(VOICE_LINES.map((l) => [l.id, l]));
