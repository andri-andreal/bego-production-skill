/**
 * motion-design-animation — camera helpers
 *
 * Pure, deterministic camera math. A camera state is {scale, x, y} applied
 * as a transform on the scene wrapper: translate(x, y) scale(scale).
 * All helpers are pure functions of frame/fps — no Math.random (shake uses
 * a deterministic sine-hash so the same frame always shakes the same way).
 */
import { clamp, easeOutCubic, lerp } from './easing';
import type { EasingName } from './types';
import { getEasing } from './easing';

export interface CameraState {
	/** Zoom factor, 1 = no zoom. */
	scale: number;
	/** Pan offset in px (positive = scene moves right). */
	x: number;
	/** Pan offset in px (positive = scene moves down). */
	y: number;
}

export const IDENTITY_CAMERA: CameraState = { scale: 1, x: 0, y: 0 };

/* ------------------------------------------------------------------ */
/* Push-in / zoom                                                      */
/* ------------------------------------------------------------------ */

export interface PushInOptions {
	from?: number;
	to?: number;
	/** Frames the push-in lasts. Default 30. */
	durationInFrames?: number;
	easing?: EasingName;
}

/** Smooth zoom from `from` to `to` over the duration, then holds at `to`. */
export function pushIn(
	frame: number,
	{ from = 1, to = 1.15, durationInFrames = 30, easing = 'easeOutCubic' }: PushInOptions = {},
): number {
	const t = clamp(frame / Math.max(1, durationInFrames), 0, 1);
	return lerp(from, to, getEasing(easing)(t));
}

/* ------------------------------------------------------------------ */
/* Pan                                                                 */
/* ------------------------------------------------------------------ */

export interface PanOptions {
	fromX?: number;
	toX?: number;
	fromY?: number;
	toY?: number;
	durationInFrames?: number;
	easing?: EasingName;
}

/** Smooth pan from (fromX, fromY) to (toX, toY). */
export function pan(
	frame: number,
	{
		fromX = 0,
		toX = 0,
		fromY = 0,
		toY = 0,
		durationInFrames = 30,
		easing = 'easeOutCubic',
	}: PanOptions = {},
): { x: number; y: number } {
	const t = clamp(frame / Math.max(1, durationInFrames), 0, 1);
	const e = getEasing(easing)(t);
	return { x: lerp(fromX, toX, e), y: lerp(fromY, toY, e) };
}

/* ------------------------------------------------------------------ */
/* Parallax                                                            */
/* ------------------------------------------------------------------ */

/**
 * Parallax offset for one layer. `depth` 0 = background (moves least),
 * 1 = foreground (moves with the camera). Layer offset = -cameraX * depth.
 * Typical depths: sky 0.1, midground 0.4, character 0.7, foreground 1.
 */
export function parallax(cameraX: number, depth: number): number {
	return -cameraX * clamp(depth, 0, 1);
}

/** Same for the vertical axis. */
export function parallaxY(cameraY: number, depth: number): number {
	return -cameraY * clamp(depth, 0, 1);
}

/* ------------------------------------------------------------------ */
/* Shake (deterministic)                                               */
/* ------------------------------------------------------------------ */

/** Deterministic pseudo-random in [0, 1) from an integer seed — sine hash. */
function hash01(n: number): number {
	const s = Math.sin(n * 12.9898) * 43758.5453;
	return s - Math.floor(s);
}

export interface ShakeOptions {
	/** Peak offset in px. Default 6. */
	intensity?: number;
	/** Changes the shake pattern. Default 1. */
	seed?: number;
	/** Frames between direction changes. Default 2 (fast jitter). */
	stepFrames?: number;
}

/**
 * Deterministic camera shake. Same (frame, seed) always gives the same
 * offset — safe for reproducible renders. Decays to zero outside
 * [startFrame, endFrame]; use easeOutCubic for the decay.
 */
export function shake(
	frame: number,
	startFrame: number,
	endFrame: number,
	{ intensity = 6, seed = 1, stepFrames = 2 }: ShakeOptions = {},
): { x: number; y: number } {
	if (frame < startFrame || frame > endFrame) {
		return { x: 0, y: 0 };
	}
	const progress = (frame - startFrame) / Math.max(1, endFrame - startFrame);
	const decay = 1 - easeOutCubic(progress);
	const step = Math.floor(frame / stepFrames);
	const x = (hash01(step * 2 + seed) * 2 - 1) * intensity * decay;
	const y = (hash01(step * 2 + 1 + seed) * 2 - 1) * intensity * decay;
	return { x, y };
}

/* ------------------------------------------------------------------ */
/* Shot presets                                                        */
/* ------------------------------------------------------------------ */

export type ShotPresetName =
	| 'wide'
	| 'medium'
	| 'closeUp'
	| 'extremeCloseUp'
	| 'overShoulder';

/**
 * Shot presets: scale + framing offset for a 1080x1920 vertical frame.
 * Offsets assume the character is centred at (540, 960); adjust x/y for
 * your own staging. `closeUp` on the mascot frames the bubble face.
 */
export const SHOT_PRESETS: Record<ShotPresetName, CameraState> = {
	wide: { scale: 0.75, x: 0, y: 120 },
	medium: { scale: 1, x: 0, y: 0 },
	closeUp: { scale: 1.4, x: 0, y: -160 },
	extremeCloseUp: { scale: 2, x: 0, y: -320 },
	overShoulder: { scale: 1.1, x: -180, y: -60 },
};

/** Look up a shot preset by name. */
export function shotPreset(name: ShotPresetName): CameraState {
	return { ...SHOT_PRESETS[name] };
}

/**
 * Combine camera pieces into one state: a base shot, plus an optional
 * push-in scale and pan offset. Everything is additive/multiplicative in
 * the obvious way: scale multiplies, offsets add.
 */
export function combineCamera(
	base: CameraState,
	extra: Partial<CameraState> = {},
): CameraState {
	return {
		scale: base.scale * (extra.scale ?? 1),
		x: base.x + (extra.x ?? 0),
		y: base.y + (extra.y ?? 0),
	};
}

/** Render a CameraState as a CSS transform string for a scene wrapper. */
export function cameraToTransform(camera: CameraState): string {
	return `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})`;
}
