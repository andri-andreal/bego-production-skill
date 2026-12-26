/**
 * motion-design-animation — lipsync / viseme mapping
 *
 * Converts Whisper-style word timings ({start, end, word} in seconds) into
 * a mouth-shape timeline. Deterministic: same timings always give the same
 * mouth shapes.
 *
 * Rules:
 *  - Mouth shapes lead the audio by 1–2 frames (the eye expects the mouth
 *    to move just before the sound lands).
 *  - Vowels hold their shape for the full vowel duration; consonants are
 *    short transitions (M/B/F close the mouth).
 *  - Unknown letters fall back to REST (near-closed, neutral width).
 */
import type { WordTiming } from './types';

export type Viseme = 'A' | 'E' | 'I' | 'O' | 'U' | 'M' | 'B' | 'F' | 'REST';

/** One mouth key on the timeline. `frame` is an absolute composition frame. */
export interface MouthKey {
	frame: number;
	viseme: Viseme;
	/** Mouth openness 0..1 for this key. */
	openness: number;
}

/** Mouth geometry per viseme: openness and relative width (0..1). */
export interface MouthShape {
	/** How open the mouth is, 0 = closed, 1 = fully open. */
	open: number;
	/** How wide the mouth is, 0 = narrow "o", 1 = wide grin. */
	width: number;
}

export const VISEME_SHAPES: Record<Viseme, MouthShape> = {
	A: { open: 1, width: 0.7 }, // "ah" — wide open
	E: { open: 0.55, width: 0.8 }, // "eh" — mid open, wide
	I: { open: 0.35, width: 0.9 }, // "ee" — slight open, widest
	O: { open: 0.8, width: 0.45 }, // "oh" — round
	U: { open: 0.5, width: 0.35 }, // "oo" — round, narrow
	M: { open: 0, width: 0.6 }, // lips pressed together
	B: { open: 0, width: 0.6 }, // lips pressed together (b/p)
	F: { open: 0.25, width: 0.6 }, // lower lip to teeth
	REST: { open: 0.15, width: 0.6 }, // neutral / consonant transition
};

/** Geometry for a viseme (open + width). */
export function mouthShapeForViseme(viseme: Viseme): MouthShape {
	return VISEME_SHAPES[viseme];
}

/** Letter → viseme table (Bahasa Indonesia + English letters). */
const LETTER_VISEMES: Record<string, Viseme> = {
	a: 'A',
	e: 'E',
	i: 'I',
	o: 'O',
	u: 'U',
	m: 'M',
	b: 'B',
	p: 'B',
	f: 'F',
	v: 'F',
};

/** Vowel letters hold their viseme longer than consonants. */
const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

/** Map a single letter to its viseme. */
export function visemeForLetter(letter: string): Viseme {
	return LETTER_VISEMES[letter.toLowerCase()] ?? 'REST';
}

/**
 * Split a word into per-letter viseme keys spread across its time span.
 * Vowels get 1.5x weight (they hold), consonants 1x.
 */
export function wordToVisemes(
	word: string,
	startSec: number,
	endSec: number,
	fps: number,
): MouthKey[] {
	const letters = word.replace(/[^a-zA-Z]/g, '').split('');
	if (letters.length === 0) {
		return [];
	}
	const weights = letters.map((ch) => (VOWELS.has(ch.toLowerCase()) ? 1.5 : 1));
	const totalWeight = weights.reduce((a, b) => a + b, 0);
	const durationSec = Math.max(0.01, endSec - startSec);
	let cursor = startSec;
	const keys: MouthKey[] = [];
	for (let i = 0; i < letters.length; i++) {
		const span = (weights[i] / totalWeight) * durationSec;
		const viseme = visemeForLetter(letters[i]);
		keys.push({
			frame: Math.round(cursor * fps),
			viseme,
			openness: VISEME_SHAPES[viseme].open,
		});
		cursor += span;
	}
	return keys;
}

export interface MouthTimelineOptions {
	/** Frames the mouth leads the audio by. Default 2. */
	leadFrames?: number;
}

/**
 * Build a full mouth timeline from Whisper word timings.
 * Keys are sorted by frame, shifted earlier by `leadFrames`, and clamped
 * to frame >= 0. Gaps between words keep the last viseme (no forced REST
 * insertion — the caller can add REST keys for long pauses if wanted).
 */
export function buildMouthTimeline(
	words: WordTiming[],
	fps: number,
	{ leadFrames = 2 }: MouthTimelineOptions = {},
): MouthKey[] {
	const keys: MouthKey[] = [];
	for (const word of words) {
		keys.push(...wordToVisemes(word.word, word.start, word.end, fps));
	}
	keys.sort((a, b) => a.frame - b.frame);
	return keys.map((key) => ({
		...key,
		frame: Math.max(0, key.frame - leadFrames),
	}));
}

/**
 * Mouth openness (0..1) at a given frame, stepping through the timeline.
 * Holds the current key's openness until the next key — mouth shapes are
 * stepped, not smoothly interpolated, because real mouths snap between
 * shapes. For a smoother look, interpolate between adjacent keys with
 * `mouthOpenAtFrameSmooth`.
 */
export function mouthOpenAtFrame(timeline: MouthKey[], frame: number): number {
	let openness = VISEME_SHAPES.REST.open;
	for (const key of timeline) {
		if (key.frame <= frame) {
			openness = key.openness;
		} else {
			break;
		}
	}
	return openness;
}

/** Linearly interpolated openness between adjacent keys (smoother option). */
export function mouthOpenAtFrameSmooth(
	timeline: MouthKey[],
	frame: number,
): number {
	if (timeline.length === 0) {
		return VISEME_SHAPES.REST.open;
	}
	if (frame <= timeline[0].frame) {
		return timeline[0].openness;
	}
	for (let i = 0; i < timeline.length - 1; i++) {
		const a = timeline[i];
		const b = timeline[i + 1];
		if (frame >= a.frame && frame <= b.frame) {
			const t = (frame - a.frame) / Math.max(1, b.frame - a.frame);
			return a.openness + (b.openness - a.openness) * t;
		}
	}
	return timeline[timeline.length - 1].openness;
}

/** The viseme active at a given frame (for rendering a mouth shape). */
export function visemeAtFrame(timeline: MouthKey[], frame: number): Viseme {
	let viseme: Viseme = 'REST';
	for (const key of timeline) {
		if (key.frame <= frame) {
			viseme = key.viseme;
		} else {
			break;
		}
	}
	return viseme;
}
