/**
 * motion-design-animation — motion library
 *
 * Every function is pure and deterministic: (frame, fps, config) →
 * FrameTransform. No Math.random, no Date.now, no hidden state.
 *
 * All angles are degrees, 0 = neutral standing pose, positive = forward
 * (clockwise on screen for a character facing right). Root y is positive
 * downward, so a jump is a NEGATIVE y.
 *
 * ----------------------------------------------------------------------
 * FOOT-SLIDE PREVENTION (walk / run) — read before tuning:
 * A foot slides when the planted foot's world-space velocity is not zero.
 * This library prevents it by construction:
 *  1. The stance foot's LOCAL x moves linearly from +stride/2 (touchdown,
 *     ahead of the body) to -stride/2 (liftoff, behind the body) over the
 *     stance half of the cycle. The hip angle is DERIVED from that foot
 *     position (asin of foot-x / leg length), not keyframed independently.
 *  2. The root advances at exactly stride * stepsPerSecond px per second,
 *     so the stance foot's WORLD x (root x + local x) stays constant
 *     during stance: root moves forward at the same rate the local foot
 *     moves backward. That is the whole trick.
 *  3. `inPlace: true` switches to treadmill mode: the root stays at x=0
 *     and the feet cycle under the body (use when the background scrolls).
 * If you change `stride` or `speed`, change nothing else — the root speed
 * is computed from the same two numbers, so the pin holds. If you scrub
 * frame by frame and the planted foot still drifts a few px, the cause is
 * almost always the knee bend shortening the effective leg: keep the
 * stance knee nearly straight (<= 8°) and let the SWING knee do the
 * bending.
 * ----------------------------------------------------------------------
 */
import type { FrameTransform, LimbAngles, MotionConfig } from '../types';
import { anticipation, clamp, easeInOutCubic, easeOutBack, easeOutBounce, easeOutCubic, easeOutQuad, lerp } from '../easing';

export type MotionFn = (
	frame: number,
	fps: number,
	config?: MotionConfig,
) => FrameTransform;

const DEG = Math.PI / 180;

export function neutralLimbs(): LimbAngles {
	return {
		shoulderL: 0,
		elbowL: 0,
		shoulderR: 0,
		elbowR: 0,
		hipL: 0,
		kneeL: 0,
		ankleL: 0,
		hipR: 0,
		kneeR: 0,
		ankleR: 0,
		neck: 0,
		spine: 0,
	};
}

function base(config?: MotionConfig): FrameTransform {
	return {
		x: 0,
		y: 0,
		rotation: 0,
		scaleX: 1,
		scaleY: 1,
		limbAngles: neutralLimbs(),
	};
}

const fpsOf = (fps: number, config?: MotionConfig): number =>
	config?.fps ?? fps;

const intensityOf = (config?: MotionConfig): number =>
	clamp(config?.intensity ?? 1, 0, 1);

/* ------------------------------------------------------------------ */
/* Idle / breathing                                                    */
/* ------------------------------------------------------------------ */

/** Gentle breathing: scaleY sine (~15 breaths/min) + tiny arm sway. */
export const idle: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const f = fpsOf(fps, config);
	const k = intensityOf(config);
	const breath = Math.sin((frame / f) * Math.PI * 2 * 0.25);
	t.scaleY = 1 + 0.012 * k * breath;
	t.scaleX = 1 - 0.006 * k * breath;
	t.limbAngles.shoulderL = 3 * k * breath;
	t.limbAngles.shoulderR = 3 * k * breath;
	t.y = -1.5 * k * Math.max(0, breath);
	return t;
};

/* ------------------------------------------------------------------ */
/* Walk — 8-phase cycle, foot-plant pinned                             */
/* ------------------------------------------------------------------ */

/**
 * Walk cycle. One cycle = 2 steps (left stance, then right stance).
 * `speed` 1 ≈ 1.6 steps/sec. The returned `walkFrame` (1..8) selects the
 * mascot walk sprite for that phase; rigged characters use limbAngles.
 */
export const walk: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const f = fpsOf(fps, config);
	const k = intensityOf(config);
	const speed = config?.speed ?? 1;
	const stride = config?.stride ?? 60;
	const stepsPerSecond = 1.6 * speed;
	const cycleFrames = (2 / stepsPerSecond) * f;
	const phase = ((frame % cycleFrames) + cycleFrames) % cycleFrames / cycleFrames;

	// Root advance: exactly stride per step, so the stance foot stays pinned.
	const pxPerFrame = (stride * stepsPerSecond) / f;
	t.x = config?.inPlace ? 0 : frame * pxPerFrame * (config?.direction === 'left' ? -1 : 1);

	// Leg length in px (used to derive hip angle from foot position).
	const legLen = 200;
	const stanceFootX = (stancePhase: number): number =>
		stride / 2 - stride * clamp(stancePhase, 0, 1);
	const hipAngleFromFoot = (footX: number): number =>
		(Math.asin(clamp(footX / legLen, -1, 1)) / DEG) * -1;

	// Left foot stance during phase 0..0.5, swing 0.5..1; right is opposite.
	const leftStance = phase < 0.5;
	const leftPhase = leftStance ? phase * 2 : (phase - 0.5) * 2;
	const rightPhase = leftStance ? (phase + 0.5) * 2 - 1 : (phase - 0.5) * 2;
	const leftSwing = leftStance ? 0 : 1;
	const rightSwing = leftStance ? 1 : 0;

	const leftFootX = leftStance
		? stanceFootX(leftPhase)
		: -stride / 2 + stride * easeInOutCubic(leftPhase);
	const rightFootX = !leftStance
		? stanceFootX(rightPhase)
		: -stride / 2 + stride * easeInOutCubic(rightPhase);

	t.limbAngles.hipL = hipAngleFromFoot(leftFootX);
	t.limbAngles.hipR = hipAngleFromFoot(rightFootX);
	// Stance knee nearly straight (<= 8°) so the leg length stays true
	// and the pin holds; swing knee bends up to ~62° to lift the foot.
	t.limbAngles.kneeL =
		leftSwing * 62 * k * Math.sin(Math.PI * clamp(leftPhase, 0, 1)) +
		(1 - leftSwing) * 6;
	t.limbAngles.kneeR =
		rightSwing * 62 * k * Math.sin(Math.PI * clamp(rightPhase, 0, 1)) +
		(1 - rightSwing) * 6;
	t.limbAngles.ankleL = -t.limbAngles.kneeL * 0.4;
	t.limbAngles.ankleR = -t.limbAngles.kneeR * 0.4;

	// Arm opposition: arms swing opposite to the same-side leg.
	t.limbAngles.shoulderL = -t.limbAngles.hipR * 0.55 * k;
	t.limbAngles.shoulderR = -t.limbAngles.hipL * 0.55 * k;
	t.limbAngles.elbowL = 12 + Math.abs(t.limbAngles.shoulderL) * 0.3;
	t.limbAngles.elbowR = 12 + Math.abs(t.limbAngles.shoulderR) * 0.3;

	// Bob: two dips per cycle, at each foot plant.
	t.y = -4 * k * Math.abs(Math.sin(Math.PI * 2 * phase));
	// Slight forward lean + counter-rotation of the torso.
	t.limbAngles.spine = 4 * k;
	t.rotation = 1.5 * k * Math.sin(Math.PI * 2 * phase);

	// Mascot walk sprite frame (1..8) for this phase.
	t.walkFrame = Math.floor(phase * 8) + 1;
	return t;
};

/* ------------------------------------------------------------------ */
/* Run                                                                 */
/* ------------------------------------------------------------------ */

/** Run: same pinned-foot model as walk, faster cadence, flight phase. */
export const run: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const f = fpsOf(fps, config);
	const k = intensityOf(config);
	const speed = config?.speed ?? 1;
	const stride = (config?.stride ?? 60) * 1.9;
	const stepsPerSecond = 2.6 * speed;
	const cycleFrames = (2 / stepsPerSecond) * f;
	const phase = ((frame % cycleFrames) + cycleFrames) % cycleFrames / cycleFrames;

	const pxPerFrame = (stride * stepsPerSecond) / f;
	t.x = config?.inPlace ? 0 : frame * pxPerFrame * (config?.direction === 'left' ? -1 : 1);

	const legLen = 200;
	const leftStance = phase < 0.4; // shorter stance, longer flight
	const leftPhase = leftStance ? phase / 0.4 : (phase - 0.4) / 0.6;
	const rightPhase = leftStance
		? (phase + 0.5) / 0.6 - 0.5 / 0.6 + 1 // right is in swing
		: (phase - 0.5) / 0.4;

	const stanceX = (p: number): number => stride / 2 - stride * clamp(p, 0, 1);
	const hipFrom = (x: number): number =>
		(Math.asin(clamp(x / legLen, -1, 1)) / DEG) * -1;

	const leftFootX = leftStance
		? stanceX(leftPhase)
		: -stride / 2 + stride * easeInOutCubic(clamp(leftPhase, 0, 1));
	const rightFootX = !leftStance
		? stanceX(clamp(rightPhase, 0, 1))
		: -stride / 2 + stride * easeInOutCubic(clamp(rightPhase, 0, 1));

	t.limbAngles.hipL = hipFrom(leftFootX);
	t.limbAngles.hipR = hipFrom(rightFootX);
	t.limbAngles.kneeL = leftStance
		? 10
		: 85 * k * Math.sin(Math.PI * clamp(leftPhase, 0, 1));
	t.limbAngles.kneeR = !leftStance
		? 10
		: 85 * k * Math.sin(Math.PI * clamp(rightPhase, 0, 1));
	t.limbAngles.ankleL = -t.limbAngles.kneeL * 0.4;
	t.limbAngles.ankleR = -t.limbAngles.kneeR * 0.4;

	// Arms pump hard, elbows bent ~90°.
	t.limbAngles.shoulderL = -t.limbAngles.hipR * 0.8 * k;
	t.limbAngles.shoulderR = -t.limbAngles.hipL * 0.8 * k;
	t.limbAngles.elbowL = 70;
	t.limbAngles.elbowR = 70;

	// Flight: body rises between plants; bigger bob than walk.
	t.y = -12 * k * Math.abs(Math.sin(Math.PI * 2 * phase));
	t.limbAngles.spine = 10 * k;
	t.walkFrame = Math.floor(phase * 8) + 1;
	return t;
};

/* ------------------------------------------------------------------ */
/* Jump                                                                */
/* ------------------------------------------------------------------ */

/**
 * Jump over `duration` frames: anticipation crouch → launch → air
 * (stretch) → land squash → recover. Progress is frame / duration.
 */
export const jump: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const duration = Math.max(1, config?.duration ?? Math.round(fps * 0.9));
	const p = clamp(frame / duration, 0, 1);
	const k = intensityOf(config);
	const height = (config?.jumpHeight ?? 120) * k;

	if (p < 0.2) {
		// Anticipation crouch: sink and squash.
		const q = anticipation(p / 0.2, { anticipationPhase: 0.4, overshoot: 0.3 });
		t.y = 10 * k * Math.max(0, -q);
		t.scaleY = 1 - 0.15 * k * easeOutQuad(p / 0.2);
		t.scaleX = 1 + 0.1 * k * easeOutQuad(p / 0.2);
		t.limbAngles.kneeL = 35 * k * easeOutQuad(p / 0.2);
		t.limbAngles.kneeR = 35 * k * easeOutQuad(p / 0.2);
	} else if (p < 0.3) {
		// Launch: extend fast.
		const q = easeOutQuad((p - 0.2) / 0.1);
		t.y = lerp(10, -height * 0.3, q) * k;
		t.scaleY = lerp(0.85, 1.08, q);
		t.scaleX = lerp(1.1, 0.96, q);
		t.limbAngles.kneeL = lerp(35, 5, q);
		t.limbAngles.kneeR = lerp(35, 5, q);
	} else if (p < 0.75) {
		// Air: parabolic arc, stretched, legs tucked.
		const q = (p - 0.3) / 0.45;
		t.y = -height * Math.sin(Math.PI * q);
		t.scaleY = 1.06;
		t.scaleX = 0.97;
		t.limbAngles.kneeL = 45 * k * Math.sin(Math.PI * q);
		t.limbAngles.kneeR = 45 * k * Math.sin(Math.PI * q);
		t.limbAngles.shoulderL = -70 * k * Math.sin(Math.PI * q);
		t.limbAngles.shoulderR = -70 * k * Math.sin(Math.PI * q);
	} else if (p < 0.9) {
		// Land: squash hard, knees absorb.
		const q = (p - 0.75) / 0.15;
		t.y = 8 * k * (1 - q);
		t.scaleY = lerp(0.78, 1, easeOutBack(q));
		t.scaleX = lerp(1.18, 1, easeOutBack(q));
		t.limbAngles.kneeL = lerp(45, 0, easeOutQuad(q));
		t.limbAngles.kneeR = lerp(45, 0, easeOutQuad(q));
	} else {
		// Recover to neutral.
		const q = (p - 0.9) / 0.1;
		t.scaleY = lerp(1, 1, q);
		t.y = 8 * k * (1 - q) * 0;
	}
	return t;
};

/* ------------------------------------------------------------------ */
/* Sit / sleep / wake up                                               */
/* ------------------------------------------------------------------ */

/** Sit: lowers the body, hips and knees to ~90°. */
export const sit: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const duration = Math.max(1, config?.duration ?? Math.round(fps * 0.6));
	const p = clamp(frame / duration, 0, 1);
	const e = easeInOutCubic(p);
	t.y = 60 * e;
	t.limbAngles.hipL = 85 * e;
	t.limbAngles.hipR = 85 * e;
	t.limbAngles.kneeL = 85 * e;
	t.limbAngles.kneeR = 85 * e;
	t.limbAngles.spine = 6 * e;
	return t;
};

/** Sleep: very slow breathing, body settled low, slight sway. */
export const sleep: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const f = fpsOf(fps, config);
	const k = intensityOf(config);
	// ~6 breaths/min while asleep.
	const breath = Math.sin((frame / f) * Math.PI * 2 * 0.1);
	t.scaleY = 1 + 0.02 * k * breath;
	t.scaleX = 1 - 0.01 * k * breath;
	t.y = 30 * k;
	t.rotation = 4 * k * Math.sin((frame / f) * Math.PI * 2 * 0.05);
	t.limbAngles.neck = 10 * k;
	return t;
};

/** Wake up: slow stretch from the sleep pose back to standing. */
export const wakeUp: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const duration = Math.max(1, config?.duration ?? Math.round(fps * 1.5));
	const p = clamp(frame / duration, 0, 1);
	const e = easeInOutCubic(p);
	t.y = lerp(30, 0, e);
	t.rotation = lerp(4, 0, e);
	// Arms rise into a stretch, then drop.
	const stretch = Math.sin(Math.PI * clamp(p * 1.4, 0, 1));
	t.limbAngles.shoulderL = -120 * stretch;
	t.limbAngles.shoulderR = -120 * stretch;
	t.limbAngles.elbowL = 20 * stretch;
	t.limbAngles.elbowR = 20 * stretch;
	t.scaleY = lerp(1, 1.05, stretch) * lerp(1, 1, e);
	t.limbAngles.neck = lerp(10, 0, e);
	return t;
};

/* ------------------------------------------------------------------ */
/* Talk / wave / point / think / type                                  */
/* ------------------------------------------------------------------ */

/**
 * Talk: mouth open amount comes from `config.amplitude` (0..1), fed per
 * frame by the caller from audio analysis or from lipsync.mouthOpenAtFrame.
 * Adds a small head bob and hand gestures so the body talks too.
 */
export const talk: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const f = fpsOf(fps, config);
	const amp = clamp(config?.amplitude ?? 0.5, 0, 1);
	t.mouthOpen = amp;
	t.limbAngles.neck = 3 * amp * Math.sin((frame / f) * Math.PI * 2 * 2);
	t.y = -1 * amp;
	// Occasional hand gesture: slow raise of the right hand with speech.
	const gesture = 0.5 + 0.5 * Math.sin((frame / f) * Math.PI * 2 * 0.5);
	t.limbAngles.shoulderR = -25 * amp * gesture;
	t.limbAngles.elbowR = 30 * amp * gesture;
	return t;
};

/** Wave: right arm raised, forearm waving side to side. */
export const wave: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const f = fpsOf(fps, config);
	const k = intensityOf(config);
	const duration = Math.max(1, config?.duration ?? Math.round(fps * 1.2));
	const p = clamp(frame / duration, 0, 1);
	const raise = easeOutBack(Math.min(1, p * 3));
	t.limbAngles.shoulderR = -150 * k * raise;
	t.limbAngles.elbowR = 20 * k * raise;
	// Forearm wave: deterministic sine once the arm is up.
	t.limbAngles.elbowR += 25 * k * raise * Math.sin((frame / f) * Math.PI * 2 * 3);
	t.rotation = 2 * k * Math.sin((frame / f) * Math.PI * 2 * 1.5);
	return t;
};

/** Point: arm extended toward `direction` (default right). */
export const point: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const duration = Math.max(1, config?.duration ?? Math.round(fps * 0.8));
	const p = clamp(frame / duration, 0, 1);
	const e = easeOutBack(p);
	const dir = config?.direction ?? 'right';
	const sign = dir === 'left' ? -1 : 1;
	t.limbAngles.shoulderR = -90 * e;
	t.limbAngles.elbowR = 0;
	t.rotation = 3 * sign * e;
	t.limbAngles.neck = 6 * sign * e;
	t.limbAngles.spine = 3 * sign * e;
	return t;
};

/** Think: head tilt, hand to chin, slow sway. */
export const think: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const f = fpsOf(fps, config);
	const k = intensityOf(config);
	t.limbAngles.neck = 8 * k;
	t.rotation = 3 * k;
	t.limbAngles.shoulderR = -40 * k;
	t.limbAngles.elbowR = 100 * k; // hand up to the chin
	t.y = -1 * k * Math.sin((frame / f) * Math.PI * 2 * 0.25);
	return t;
};

/** Type/work: small rapid deterministic arm movements (keyboard taps). */
export const type: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const f = fpsOf(fps, config);
	const k = intensityOf(config);
	// Deterministic "typing" jitter: two sines at incommensurate rates.
	const tapL = Math.sin(frame * 0.9) * 0.5 + Math.sin(frame * 0.37) * 0.5;
	const tapR = Math.sin(frame * 0.83 + 1.7) * 0.5 + Math.sin(frame * 0.41 + 0.6) * 0.5;
	t.limbAngles.shoulderL = -35 * k;
	t.limbAngles.shoulderR = -35 * k;
	t.limbAngles.elbowL = 55 * k + 6 * k * tapL;
	t.limbAngles.elbowR = 55 * k + 6 * k * tapR;
	t.limbAngles.spine = 8 * k; // leaning into the work
	t.y = 0.5 * k * Math.sin((frame / f) * Math.PI * 2 * 0.5);
	return t;
};

/* ------------------------------------------------------------------ */
/* Celebrate / dance / fall / look around / pick up                    */
/* ------------------------------------------------------------------ */

/** Celebrate: repeated small jumps, arms up, joyful wobble. */
export const celebrate: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const f = fpsOf(fps, config);
	const k = intensityOf(config);
	const bounce = Math.abs(Math.sin((frame / f) * Math.PI * 2 * 1.2));
	t.y = -26 * k * bounce;
	t.scaleY = 1 + 0.06 * k * bounce;
	t.scaleX = 1 - 0.04 * k * bounce;
	t.limbAngles.shoulderL = -160 * k;
	t.limbAngles.shoulderR = -160 * k;
	t.limbAngles.elbowL = 15 * k;
	t.limbAngles.elbowR = 15 * k;
	t.rotation = 4 * k * Math.sin((frame / f) * Math.PI * 2 * 1.2);
	return t;
};

/** Dance: bounce + side sway + alternating arm swings. */
export const dance: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const f = fpsOf(fps, config);
	const k = intensityOf(config);
	const beat = (frame / f) * Math.PI * 2 * 2; // 2 beats/sec
	t.y = -8 * k * Math.abs(Math.sin(beat));
	t.x = 14 * k * Math.sin(beat / 2);
	t.rotation = 6 * k * Math.sin(beat / 2);
	t.limbAngles.shoulderL = -60 * k * (0.5 + 0.5 * Math.sin(beat));
	t.limbAngles.shoulderR = -60 * k * (0.5 + 0.5 * Math.sin(beat + Math.PI));
	t.limbAngles.elbowL = 30 * k;
	t.limbAngles.elbowR = 30 * k;
	t.limbAngles.hipL = 10 * k * Math.sin(beat / 2);
	t.limbAngles.hipR = -10 * k * Math.sin(beat / 2);
	t.limbAngles.kneeL = 15 * k * Math.max(0, Math.sin(beat));
	t.limbAngles.kneeR = 15 * k * Math.max(0, Math.sin(beat + Math.PI));
	return t;
};

/**
 * Fall: tips over with a bounce ease, ends lying down (rotation ~80°).
 * Progress is frame / duration; after the duration it holds the pose.
 */
export const fall: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const duration = Math.max(1, config?.duration ?? Math.round(fps * 0.8));
	const p = clamp(frame / duration, 0, 1);
	const e = easeOutBounce(p);
	t.rotation = 80 * e;
	t.y = 30 * e;
	t.limbAngles.shoulderL = -60 * e;
	t.limbAngles.shoulderR = -60 * e;
	t.limbAngles.hipL = 20 * e;
	t.limbAngles.hipR = 20 * e;
	t.limbAngles.kneeL = 30 * e;
	t.limbAngles.kneeR = 30 * e;
	return t;
};

/** Look around: slow head sweep left-right, body stays put. */
export const lookAround: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const f = fpsOf(fps, config);
	const k = intensityOf(config);
	const sweep = Math.sin((frame / f) * Math.PI * 2 * 0.25);
	t.limbAngles.neck = 22 * k * sweep;
	t.rotation = 4 * k * sweep;
	t.limbAngles.spine = 3 * k * sweep;
	return t;
};

/** Pick up: crouch down, grab, lift back up with the object. */
export const pickUp: MotionFn = (frame, fps, config) => {
	const t = base(config);
	const duration = Math.max(1, config?.duration ?? Math.round(fps * 1.2));
	const p = clamp(frame / duration, 0, 1);
	// Down in the first 40%, hold, back up in the last 40%.
	let crouch: number;
	if (p < 0.4) {
		crouch = easeInOutCubic(p / 0.4);
	} else if (p < 0.6) {
		crouch = 1;
	} else {
		crouch = 1 - easeInOutCubic((p - 0.6) / 0.4);
	}
	t.y = 55 * crouch;
	t.limbAngles.hipL = 80 * crouch;
	t.limbAngles.hipR = 80 * crouch;
	t.limbAngles.kneeL = 90 * crouch;
	t.limbAngles.kneeR = 90 * crouch;
	t.limbAngles.spine = 18 * crouch;
	t.limbAngles.shoulderL = -50 * crouch;
	t.limbAngles.shoulderR = -50 * crouch;
	t.limbAngles.elbowL = 20 * crouch;
	t.limbAngles.elbowR = 20 * crouch;
	return t;
};

/* ------------------------------------------------------------------ */
/* Registry                                                            */
/* ------------------------------------------------------------------ */

export const MOTIONS: Record<string, MotionFn> = {
	idle,
	walk,
	run,
	jump,
	sit,
	sleep,
	wakeUp,
	talk,
	wave,
	point,
	think,
	type,
	celebrate,
	dance,
	fall,
	lookAround,
	pickUp,
};

/** Run a named motion for one frame. */
export function applyMotion(
	name: keyof typeof MOTIONS,
	frame: number,
	fps: number,
	config?: MotionConfig,
): FrameTransform {
	return MOTIONS[name](frame, fps, config);
}

/**
 * Blend two transforms (e.g. crossfading between motions). `t` 0 = `a`,
 * 1 = `b`. Limb angles blend per joint; walkFrame snaps to `b` past 0.5.
 */
export function blendTransforms(
	a: FrameTransform,
	b: FrameTransform,
	t: number,
): FrameTransform {
	const q = clamp(t, 0, 1);
	const limbs: LimbAngles = {
		shoulderL: lerp(a.limbAngles.shoulderL, b.limbAngles.shoulderL, q),
		elbowL: lerp(a.limbAngles.elbowL, b.limbAngles.elbowL, q),
		shoulderR: lerp(a.limbAngles.shoulderR, b.limbAngles.shoulderR, q),
		elbowR: lerp(a.limbAngles.elbowR, b.limbAngles.elbowR, q),
		hipL: lerp(a.limbAngles.hipL, b.limbAngles.hipL, q),
		kneeL: lerp(a.limbAngles.kneeL, b.limbAngles.kneeL, q),
		ankleL: lerp(a.limbAngles.ankleL, b.limbAngles.ankleL, q),
		hipR: lerp(a.limbAngles.hipR, b.limbAngles.hipR, q),
		kneeR: lerp(a.limbAngles.kneeR, b.limbAngles.kneeR, q),
		ankleR: lerp(a.limbAngles.ankleR, b.limbAngles.ankleR, q),
		neck: lerp(a.limbAngles.neck, b.limbAngles.neck, q),
		spine: lerp(a.limbAngles.spine, b.limbAngles.spine, q),
	};
	return {
		x: lerp(a.x, b.x, q),
		y: lerp(a.y, b.y, q),
		rotation: lerp(a.rotation, b.rotation, q),
		scaleX: lerp(a.scaleX, b.scaleX, q),
		scaleY: lerp(a.scaleY, b.scaleY, q),
		limbAngles: limbs,
		mouthOpen:
			a.mouthOpen !== undefined || b.mouthOpen !== undefined
				? lerp(a.mouthOpen ?? 0, b.mouthOpen ?? 0, q)
				: undefined,
		walkFrame: q < 0.5 ? a.walkFrame : b.walkFrame,
	};
}
