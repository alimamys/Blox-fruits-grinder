// Central voice casting (Can We Come In?). ONE place decides what every character sounds like, so a
// voice never drifts between lines. scripts/voice/generate_voices.py reads this file
// (via scripts/export-voice-data.mjs) - change a voice here, then regenerate that
// character only:   npm run generate-voices -- --character hana
import type {CharacterId} from './types';

export type ProviderName = 'kokoro' | 'chatterbox' | 'fish' | 'elevenlabs' | 'openai' | 'azure' | 'polly';

/** Which provider `npm run generate-voices` uses unless --provider is passed. */
export const DEFAULT_PROVIDER: ProviderName = 'fish';

export interface KokoroVoice {
	/** A single Kokoro voice id, or a weighted blend of several (weights are normalised). */
	blend: Array<[string, number]>;
	lang: 'en-us' | 'en-gb';
}

export interface CharacterVoice {
	character: CharacterId;
	displayName: string;
	/** Sub-folder of public/audio the character's lines are written to. */
	folder: string;
	description: string;
	/** Base speaking speed (1 = provider default). Per-line `pace` multiplies this. */
	baseSpeed: number;
	/** Post-processing applied to every line of this character. */
	post: {
		/** Pitch shift in semitones. Kept tiny on purpose - no "demon" pitching. */
		pitchSemitones: number;
		/** Subtle age tremor (vibrato depth 0..1, 0 = off). */
		tremor: number;
		/** Default stereo position. */
		pan: number;
		/** Target loudness for the normalised take (LUFS, before mix gain). */
		lufs: number;
	};
	providers: {
		kokoro: KokoroVoice;
		/** ElevenLabs: a voice NAME from your account's voice list (premade voices work on every
		 *  account), or paste a voiceId from the Voice Library to override it. */
		/** Chatterbox (free, open-source, runs locally): clones the timbre of a short reference
		 *  clip and performs the line with emotion "exaggeration". Replace the reference WAV with
		 *  a real recording (10-20 s, clean, one speaker) to change the voice. */
		chatterbox: {reference: string; exaggeration: number; model?: 'standard' | 'turbo'};
		/** Fish Audio (https://fish.audio): a public library voice id (cast with
		 *  scripts/voice/fish_cast.py). `speed` multiplies the line pace. Key: FISH_API_KEY. */
		fish: {referenceId: string; voiceName: string; speed?: number; model?: string};
		elevenlabs: {voiceName: string; voiceId?: string; model: string};
		openai: {voice: string; model: string};
		azure: {voice: string};
		polly: {voice: string; engine: 'neural' | 'generative' | 'standard'};
	};
}

// eleven_v3 understands inline audio tags ([whispers], [sighs], [crying]...), which is what
// fixes flat delivery. If your plan/API key cannot use v3 the generator falls back to
// eleven_multilingual_v2 automatically.
const ELEVEN_MODEL = 'eleven_v3';
const OPENAI_MODEL = 'gpt-4o-mini-tts';

// Sarah tells the story (late thirties, American, quiet; it was the bravest thing she ever did, she thought); Mrs Dale;
// the boy and the girl behind the glass (about ten, polite, never loud); the sheriff. Generic Fish public-library voices
// only (no celebrity, character or TV-narrator clones).
const FB = {
	f: {kokoro: {blend: [['af_heart', 1]] as Array<[string, number]>, lang: 'en-us' as const}, chatterbox: {reference: 'voice-references/narrator.wav', exaggeration: 0.5}, elevenlabs: {voiceName: 'Sarah', model: ELEVEN_MODEL}, openai: {voice: 'coral', model: OPENAI_MODEL}, azure: {voice: 'en-US-JennyNeural'}, polly: {voice: 'Danielle', engine: 'generative' as const}},
	m: {kokoro: {blend: [['am_michael', 1]] as Array<[string, number]>, lang: 'en-us' as const}, chatterbox: {reference: 'voice-references/narrator.wav', exaggeration: 0.5}, elevenlabs: {voiceName: 'Bill', model: ELEVEN_MODEL}, openai: {voice: 'ash', model: OPENAI_MODEL}, azure: {voice: 'en-US-GuyNeural'}, polly: {voice: 'Matthew', engine: 'generative' as const}},
};
const v = (character: CharacterId, displayName: string, description: string, fish: CharacterVoice['providers']['fish'], post: Partial<CharacterVoice['post']>, fb: 'f' | 'm'): CharacterVoice => ({
	character,
	displayName,
	folder: character,
	description,
	baseSpeed: 1.0,
	post: {pitchSemitones: 0, tremor: 0, pan: 0, lufs: -19, ...post},
	providers: {...FB[fb], fish},
});

export const VOICES: Record<CharacterId, CharacterVoice> = {
	sarah: v('sarah', 'Sarah', 'An American woman in her late thirties telling what happened when she was sixteen: quiet, close, honest; she used to tell it proudly.',
		{referenceId: 'f6a19fe5ab494e1fa51bb1476d583a44', voiceName: 'Abby (US, warm)'}, {lufs: -19}, 'f'),
	dale: v('dale', 'Mrs Dale', 'The mother, about thirty-five: friendly and in a hurry; the next morning, shaken.',
		{referenceId: '57d4a7fa3d944ca5b2407f916ce5f4d5', voiceName: 'Woman (warm, friendly)'}, {pan: 0.08, lufs: -20}, 'f'),
	boy: v('boy', 'The boy', 'A boy of about ten behind the glass: very polite, very calm, never raises his voice.',
		{referenceId: '7b057c33b9b241b282954ee216af9906', voiceName: 'Child (soft, friendly, clear)'}, {pan: -0.06, lufs: -21}, 'm'),
	girl: v('girl', 'The girl', 'A girl of about ten behind the glass: soft, polite, more and more frightened of what is behind her.',
		{referenceId: '0c0f9d7d87e44e2dabb53ebb092f5f53', voiceName: 'Child (female, soft)'}, {pan: 0.06, lufs: -21}, 'f'),
	sheriff: v('sheriff', 'The sheriff', 'A county sheriff, about fifty: calm, practical, puzzled, then quietly frightened.',
		{referenceId: '536d3a5e000945adb7038665781a4aca', voiceName: 'Ethan (middle-aged, clear)'}, {pan: -0.1, lufs: -20}, 'm'),
};

/** Distinct background voices for crowd fragments (Kokoro ids). Assigned round-robin per line. */
export const CROWD_VOICE_POOL: Array<{voice: string; lang: 'en-us' | 'en-gb'}> = [
	{voice: 'af_river', lang: 'en-us'},
	{voice: 'am_eric', lang: 'en-us'},
	{voice: 'bf_lily', lang: 'en-gb'},
	{voice: 'am_liam', lang: 'en-us'},
	{voice: 'af_jessica', lang: 'en-us'},
	{voice: 'bm_lewis', lang: 'en-gb'},
	{voice: 'af_nova', lang: 'en-us'},
	{voice: 'am_echo', lang: 'en-us'},
	{voice: 'bf_alice', lang: 'en-gb'},
	{voice: 'bm_daniel', lang: 'en-gb'},
	{voice: 'af_sky', lang: 'en-us'},
	{voice: 'af_alloy', lang: 'en-us'},
];

/** ElevenLabs premade voices rotated across the background passenger fragments. */
export const ELEVEN_CROWD_POOL = ['Jessica', 'Will', 'River', 'Charlie', 'Matilda', 'Callum', 'Aria', 'Charlotte', 'Bill', 'Laura', 'Liam', 'Sarah'];

/**
 * How emotion tags are realised per provider. Kokoro has no emotion control, so the
 * generator realises them through pace, punctuation, gain and the post chain; the
 * expressive providers get the instruction text / style directly.
 */
export const EMOTION_DIRECTIONS: Record<string, string> = {
	neutral: 'Natural and even.',
	warm: 'Warm, kind, unhurried.',
	serious: 'Serious, grounded, quietly attentive.',
	tired: 'Tired, late at night, low energy, relaxed.',
	sleepy: 'Half asleep, soft and mumbly, affectionate.',
	affectionate: 'Affectionate and gentle.',
	casual: 'Casual and relaxed, conversational.',
	amused: 'Lightly amused, a small laugh in the voice.',
	confused: 'Genuinely confused, not theatrical.',
	uneasy: 'Uneasy, slightly slower, holding something back.',
	afraid: 'Afraid; breath is tighter, voice a little thinner.',
	panicked: 'Panicked, fast, breathless, voice breaking.',
	grieving: 'Grief and frustration; the voice cracks.',
	whispering: 'Whispered, close, intimate.',
	authoritative: 'Calm authority, experienced, practical.',
	professional: 'Professional and procedural.',
	unnaturally_calm: 'Unnaturally calm and gentle; no urgency at all, as if this is ordinary.',
	matter_of_fact: 'Matter-of-fact, mild, like stating the weather.',
	comforting: 'Genuinely comforting, loving, like soothing a child.',
	distressed: 'Distressed, pleading, close to tears.',
	breathless: 'Breathless and shaky.',
	angry: 'Angry and frightened at the same time.',
	protective: 'Protective, urgent, holding on.',
	hypnotized: 'Distant and dreamy, almost hypnotised, very quiet.',
	screaming: 'A real scream, raw and desperate.',
	terrified: 'Terrified, trembling, fighting to keep the voice down.',
	shaking: 'Voice shaking, close to tears, barely holding together.',
};
