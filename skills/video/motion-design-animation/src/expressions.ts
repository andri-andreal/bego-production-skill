/**
 * motion-design-animation — expression library
 *
 * Maps each of the 19 expressions to three render targets:
 *  1. a mascot sprite file (8 source sprites — several expressions share one),
 *  2. SVG face parameters (eyes / brows / mouth) for the vector fallback
 *     mascot and the humanoid rig,
 *  3. body language (posture / tilt / arms) plus an optional floating symbol.
 *
 * Mascot identity (from <workspace>/episode-07/mascot/pose-sheet/
 * MASCOT_NOTES.md): the body IS a grey speech bubble, ~50% of total height,
 * no neck, no torso, no human shoulders. Expression changes ONLY through
 * eyes / brows / mouth and floating symbols ("?", "zzz", anger mark, rays).
 * Never give the mascot human proportions or human hair/clothes.
 */
import type { ExpressionName } from './types';

export type EyeStyle =
	| 'round' // big round eyes with white highlight
	| 'happy-arc' // closed upward arcs (^^)
	| 'closed' // shut lids, gentle curve
	| 'wide' // larger round eyes, tiny pupils
	| 'half' // half-lidded, tired / unimpressed
	| 'dots' // tiny dot eyes (sleepy / deadpan)
	| 'star'; // star-shaped eyes (excited)

export type BrowStyle =
	| 'neutral'
	| 'raised' // high arcs — surprise / delight
	| 'angry' // slanted inward — anger
	| 'sad' // slanted upward inward — sadness
	| 'worried' // one raised, one lowered — worry
	| 'flat'; // straight, low — focus / determination

export type MouthStyle =
	| 'smile' // closed gentle smile
	| 'open-smile' // open smile with tongue
	| 'laugh' // wide open laugh, tongue visible
	| 'frown' // downturned curve
	| 'open-small' // small "o" — surprise
	| 'o' // big round "o" — shock
	| 'flat' // straight line — neutral / unimpressed
	| 'wavy' // wavy line — embarrassment / unease
	| 'sleep' // tiny relaxed open mouth
	| 'grin' // toothy grin
	| 'tongue'; // open mouth with tongue out

export interface SvgFaceParams {
	eyes: EyeStyle;
	brows: BrowStyle;
	mouth: MouthStyle;
	/** Pink cheek blush. */
	blush?: boolean;
	/** Tears (crying / laughing hard). */
	tears?: boolean;
	/** Nervous sweat drop. */
	sweat?: boolean;
}

export interface BodyLanguage {
	/** Short posture description, e.g. "upright, chest open". */
	posture: string;
	/** Root tilt in degrees (negative = lean left, positive = lean right). */
	tilt: number;
	/** What the arms/hands do, e.g. "thumbs-up", "hanging limp". */
	arms: string;
}

export interface ExpressionDef {
	/** Mascot sprite file (relative to the sprite directory). */
	sprite: string;
	/** Vector face parameters for the SVG fallback mascot / humanoid rig. */
	face: SvgFaceParams;
	bodyLanguage: BodyLanguage;
	/** Floating symbol drawn near the character, e.g. "?", "zzz". */
	symbol?: string;
}

/** The 8 source sprites cropped from the reference sheets. */
export const MASCOT_SPRITE_FILES = {
	happyThumbsup: 'expr-happy-thumbsup.png',
	laughingOpenArms: 'expr-laughing-openarms.png',
	sadCrying: 'expr-sad-crying.png',
	angry: 'expr-angry.png',
	thinking: 'expr-thinking.png',
	sleeping: 'expr-sleeping.png',
	surprised: 'expr-surprised.png',
	celebrating: 'expr-celebrating.png',
} as const;

export const EXPRESSIONS: Record<ExpressionName, ExpressionDef> = {
	neutral: {
		sprite: MASCOT_SPRITE_FILES.happyThumbsup,
		face: { eyes: 'round', brows: 'neutral', mouth: 'smile' },
		bodyLanguage: { posture: 'upright, relaxed', tilt: 0, arms: 'resting at sides' },
	},
	happy: {
		sprite: MASCOT_SPRITE_FILES.happyThumbsup,
		face: { eyes: 'happy-arc', brows: 'raised', mouth: 'open-smile', blush: true },
		bodyLanguage: { posture: 'upright, chest open', tilt: 0, arms: 'thumbs-up' },
	},
	excited: {
		sprite: MASCOT_SPRITE_FILES.celebrating,
		face: { eyes: 'star', brows: 'raised', mouth: 'laugh', blush: true },
		bodyLanguage: { posture: 'bouncing, arms raised', tilt: 0, arms: 'raised high' },
		symbol: '✦',
	},
	laughing: {
		sprite: MASCOT_SPRITE_FILES.laughingOpenArms,
		face: { eyes: 'happy-arc', brows: 'raised', mouth: 'laugh', tears: true },
		bodyLanguage: { posture: 'leaning back, open', tilt: -6, arms: 'open wide' },
	},
	sad: {
		sprite: MASCOT_SPRITE_FILES.sadCrying,
		face: { eyes: 'round', brows: 'sad', mouth: 'frown', tears: true },
		bodyLanguage: { posture: 'slumped, head down', tilt: 4, arms: 'hanging limp' },
	},
	crying: {
		sprite: MASCOT_SPRITE_FILES.sadCrying,
		face: { eyes: 'closed', brows: 'sad', mouth: 'wavy', tears: true },
		bodyLanguage: { posture: 'slumped, shaking slightly', tilt: 6, arms: 'covering face' },
	},
	angry: {
		sprite: MASCOT_SPRITE_FILES.angry,
		face: { eyes: 'half', brows: 'angry', mouth: 'frown' },
		bodyLanguage: { posture: 'leaning forward, tense', tilt: -4, arms: 'fists on hips' },
		symbol: '💢',
	},
	confused: {
		sprite: MASCOT_SPRITE_FILES.thinking,
		face: { eyes: 'round', brows: 'worried', mouth: 'wavy' },
		bodyLanguage: { posture: 'head tilted, one hand up', tilt: 8, arms: 'one hand scratching head' },
		symbol: '?',
	},
	surprised: {
		sprite: MASCOT_SPRITE_FILES.surprised,
		face: { eyes: 'wide', brows: 'raised', mouth: 'open-small' },
		bodyLanguage: { posture: 'jolted upright', tilt: 0, arms: 'hands to cheeks' },
		symbol: '!',
	},
	shocked: {
		sprite: MASCOT_SPRITE_FILES.surprised,
		face: { eyes: 'wide', brows: 'raised', mouth: 'o' },
		bodyLanguage: { posture: 'frozen, leaning back', tilt: -8, arms: 'hands to cheeks' },
		symbol: '!',
	},
	worried: {
		sprite: MASCOT_SPRITE_FILES.thinking,
		face: { eyes: 'round', brows: 'worried', mouth: 'wavy', sweat: true },
		bodyLanguage: { posture: 'hunched, fidgeting', tilt: 3, arms: 'hands clasped' },
	},
	scared: {
		sprite: MASCOT_SPRITE_FILES.surprised,
		face: { eyes: 'wide', brows: 'worried', mouth: 'o', sweat: true },
		bodyLanguage: { posture: 'crouched, leaning away', tilt: -10, arms: 'raised defensively' },
	},
	disappointed: {
		sprite: MASCOT_SPRITE_FILES.sadCrying,
		face: { eyes: 'half', brows: 'sad', mouth: 'flat' },
		bodyLanguage: { posture: 'slumped, head bowed', tilt: 5, arms: 'hanging limp' },
	},
	tired: {
		sprite: MASCOT_SPRITE_FILES.sleeping,
		face: { eyes: 'half', brows: 'neutral', mouth: 'flat' },
		bodyLanguage: { posture: 'drooping, slow sway', tilt: 4, arms: 'hanging limp' },
	},
	sleepy: {
		sprite: MASCOT_SPRITE_FILES.sleeping,
		face: { eyes: 'closed', brows: 'neutral', mouth: 'sleep' },
		bodyLanguage: { posture: 'relaxed, swaying gently', tilt: 6, arms: 'resting at sides' },
		symbol: 'z',
	},
	focused: {
		sprite: MASCOT_SPRITE_FILES.happyThumbsup,
		face: { eyes: 'half', brows: 'flat', mouth: 'flat' },
		bodyLanguage: { posture: 'leaning in, still', tilt: -3, arms: 'hands together' },
	},
	thinking: {
		sprite: MASCOT_SPRITE_FILES.thinking,
		face: { eyes: 'half', brows: 'raised', mouth: 'flat' },
		bodyLanguage: { posture: 'head tilted, hand on chin', tilt: 8, arms: 'one hand on chin' },
		symbol: '?',
	},
	embarrassed: {
		sprite: MASCOT_SPRITE_FILES.sadCrying,
		face: { eyes: 'half', brows: 'sad', mouth: 'wavy', blush: true, sweat: true },
		bodyLanguage: { posture: 'shrinking, head down', tilt: 5, arms: 'hands behind back' },
	},
	confident: {
		sprite: MASCOT_SPRITE_FILES.celebrating,
		face: { eyes: 'happy-arc', brows: 'flat', mouth: 'grin' },
		bodyLanguage: { posture: 'upright, chest out', tilt: -2, arms: 'one hand on hip' },
		symbol: '✦',
	},
};

/** Look up the full definition for an expression. */
export function getExpression(name: ExpressionName): ExpressionDef {
	return EXPRESSIONS[name];
}

/** Sprite file for an expression (relative to the sprite directory). */
export function spriteForExpression(name: ExpressionName): string {
	return EXPRESSIONS[name].sprite;
}

/** SVG face parameters for an expression. */
export function faceForExpression(name: ExpressionName): SvgFaceParams {
	return EXPRESSIONS[name].face;
}

/** Floating symbol for an expression, if it has one. */
export function symbolForExpression(name: ExpressionName): string | undefined {
	return EXPRESSIONS[name].symbol;
}
