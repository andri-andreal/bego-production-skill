/**
 * motion-design-animation — easing library
 *
 * Pure, deterministic easing functions: no Math.random, no Date.now, no
 * frame-counters hidden in closures. Same input always gives same output,
 * which is what makes a Remotion render reproducible frame by frame.
 *
 * All easings take a progress `t` in [0, 1] and return a value in (roughly)
 * [0, 1]. Overshooting easings (back, elastic) intentionally exceed 1.
 */
import { spring } from 'remotion';
import type { EasingName } from './types';

export const linear = (t: number): number => t;

/* ------------------------------------------------------------------ */
/* Power easings                                                       */
/* ------------------------------------------------------------------ */

export const easeInQuad = (t: number): number => t * t;
export const easeOutQuad = (t: number): number => t * (2 - t);
export const easeInOutQuad = (t: number): number =>
	t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

export const easeInCubic = (t: number): number => t * t * t;
export const easeOutCubic = (t: number): number => 1 + --t * t * t;
export const easeInOutCubic = (t: number): number =>
	t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

export const easeInQuart = (t: number): number => t * t * t * t;
export const easeOutQuart = (t: number): number => 1 - --t * t * t * t;
export const easeInOutQuart = (t: number): number =>
	t < 0.5 ? 8 * t * t * t * t : 1 - 8 * --t * t * t * t;

export const easeInOutSine = (t: number): number =>
	-(Math.cos(Math.PI * t) - 1) / 2;

/* ------------------------------------------------------------------ */
/* Overshoot easings                                                   */
/* ------------------------------------------------------------------ */

/** Overshoots past 1, then settles back — the classic "pop". */
export const easeOutBack = (t: number, s = 1.70158): number => {
	const u = t - 1;
	return 1 + (s + 1) * u * u * u + s * u * u;
};

export const easeInBack = (t: number, s = 1.70158): number =>
	t * t * ((s + 1) * t - s);

export const easeInOutBack = (t: number, s = 1.70158): number => {
	const c = s * 1.525;
	if (t < 0.5) {
		return (Math.pow(2 * t, 2) * ((c + 1) * 2 * t - c)) / 2;
	}
	return (
		(Math.pow(2 * t - 2, 2) * ((c + 1) * (t * 2 - 2) + c) + 2) / 2
	);
};

/** Damped oscillation that overshoots several times, then settles. */
export const easeOutElastic = (t: number): number => {
	if (t === 0 || t === 1) {
		return t;
	}
	const p = 0.3;
	const s = p / 4;
	return (
		Math.pow(2, -10 * t) * Math.sin(((t - s) * (2 * Math.PI)) / p) + 1
	);
};

/** Bounces like a dropped ball: several decaying impacts. */
export const easeOutBounce = (t: number): number => {
	const n1 = 7.5625;
	const d1 = 2.75;
	if (t < 1 / d1) {
		return n1 * t * t;
	}
	if (t < 2 / d1) {
		return n1 * (t -= 1.5 / d1) * t + 0.75;
	}
	if (t < 2.5 / d1) {
		return n1 * (t -= 2.25 / d1) * t + 0.9375;
	}
	return n1 * (t -= 2.625 / d1) * t + 0.984375;
};

/** Look up any easing by name. */
export const EASINGS: Record<EasingName, (t: number) => number> = {
	linear,
	easeInQuad,
	easeOutQuad,
	easeInOutQuad,
	easeInCubic,
	easeOutCubic,
	easeInOutCubic,
	easeInQuart,
	easeOutQuart,
	easeInOutQuart,
	easeOutBack,
	easeInBack,
	easeInOutBack,
	easeOutElastic,
	easeOutBounce,
	easeInOutSine,
};

export function getEasing(name: EasingName): (t: number) => number {
	return EASINGS[name];
}

/* ------------------------------------------------------------------ */
/* Remotion spring wrapper                                             */
/* ------------------------------------------------------------------ */

export type SpringPresetName = 'gentle' | 'snappy' | 'bouncy';

export interface SpringPreset {
	/** Higher = stiffer / faster. */
	stiffness: number;
	/** Higher = less oscillation. */
	damping: number;
	mass: number;
}

/**
 * Documented spring presets (Remotion `spring` config values).
 *
 * - gentle: slow, heavily damped — breathing, camera settles, UI fades.
 * - snappy: fast with a small overshoot — UI pops, punchy entrances.
 * - bouncy: under-damped, visible wobble — cartoon landings, celebrations.
 */
export const SPRING_PRESETS: Record<SpringPresetName, SpringPreset> = {
	gentle: { stiffness: 80, damping: 20, mass: 1 },
	snappy: { stiffness: 200, damping: 17, mass: 0.5 },
	bouncy: { stiffness: 120, damping: 7, mass: 0.8 },
};

export interface SpringValueOptions {
	frame: number;
	fps: number;
	/** Preset name, or a raw Remotion spring config. */
	preset?: SpringPresetName | SpringPreset;
	from?: number;
	to?: number;
	/** Frames to wait before the spring starts. */
	delay?: number;
	/** If set, the spring is cut off after this many frames. */
	durationInFrames?: number;
	/** Threshold below which the spring is considered at rest. */
	durationRestThreshold?: number;
}

/**
 * Deterministic wrapper around Remotion's `spring`. Remotion springs are
 * already deterministic (pure functions of frame/fps/config); this wrapper
 * only pins the presets and the from/to/delay plumbing in one place so
 * every component uses the same three feels.
 */
export function springValue({
	frame,
	fps,
	preset = 'gentle',
	from = 0,
	to = 1,
	delay = 0,
	durationInFrames,
	durationRestThreshold,
}: SpringValueOptions): number {
	const config =
		typeof preset === 'string' ? SPRING_PRESETS[preset] : preset;
	return spring({
		frame,
		fps,
		from,
		to,
		config,
		delay,
		durationInFrames,
		durationRestThreshold,
	});
}

/* ------------------------------------------------------------------ */
/* Anticipation & follow-through                                       */
/* ------------------------------------------------------------------ */

export interface AnticipationOptions {
	/** Fraction of the motion spent winding up (0..0.5). Default 0.25. */
	anticipationPhase?: number;
	/** How far backwards the wind-up goes, as a fraction of the move. Default 0.15. */
	overshoot?: number;
}

/**
 * Anticipation: move slightly in the OPPOSITE direction first, then travel
 * to the target with an ease-out. This is the single biggest fix for stiff
 * motion — a jump that crouches first, a punch that pulls back first.
 *
 * Returns a multiplier in [-overshoot, 1]: multiply by the total distance.
 * Example: `y = anticipation(p) * -jumpHeight` crouches down before rising.
 */
export function anticipation(
	progress: number,
	{ anticipationPhase = 0.25, overshoot = 0.15 }: AnticipationOptions = {},
): number {
	const p = Math.min(1, Math.max(0, progress));
	if (p <= anticipationPhase) {
		// Wind up: ease from 0 to -overshoot.
		return -overshoot * easeOutQuad(p / anticipationPhase);
	}
	// Travel: ease from -overshoot to 1.
	const q = (p - anticipationPhase) / (1 - anticipationPhase);
	return -overshoot + (1 + overshoot) * easeOutCubic(q);
}

/**
 * Follow-through / secondary lag: a trailing part (hair, clothes, tail,
 * the mascot's bubble wobble) chases the leading value with a delay.
 * Pure function of the two values — the caller keeps `previous` between
 * frames. `lag` 0 = locked on, 1 = frozen. Typical: 0.15–0.35.
 *
 * For a one-liner inside a frame function, keep `previous` in a ref-like
 * variable seeded with the first value; the function itself holds no state.
 */
export function followThrough(
	current: number,
	previous: number,
	lag: number,
): number {
	const clamped = Math.min(1, Math.max(0, lag));
	return previous + (current - previous) * (1 - clamped);
}

/** Stateful lag helper: `step(next)` returns the lagged value each frame. */
export function createFollowThrough(initial: number, lag: number) {
	let previous = initial;
	return (current: number): number => {
		previous = followThrough(current, previous, lag);
		return previous;
	};
}

/** Clamp helper used across the library. */
export const clamp = (value: number, min: number, max: number): number =>
	Math.min(max, Math.max(min, value));

/** Linear interpolation. */
export const lerp = (from: number, to: number, t: number): number =>
	from + (to - from) * t;
