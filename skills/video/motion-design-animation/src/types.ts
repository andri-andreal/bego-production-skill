/**
 * motion-design-animation — shared types
 *
 * Character-agnostic animation types. The first reference implementation is
 * the grey speech-bubble mascot (see src/character/Mascot.tsx); the generic
 * jointed humanoid rig lives in src/character/Rig.tsx.
 */

/** All 19 expressions the library knows how to render. */
export type ExpressionName =
	| 'neutral'
	| 'happy'
	| 'excited'
	| 'laughing'
	| 'sad'
	| 'crying'
	| 'angry'
	| 'confused'
	| 'surprised'
	| 'shocked'
	| 'worried'
	| 'scared'
	| 'disappointed'
	| 'tired'
	| 'sleepy'
	| 'focused'
	| 'thinking'
	| 'embarrassed'
	| 'confident';

/** Every motion in the motion library (src/motion/motions.ts). */
export type MotionName =
	| 'idle'
	| 'walk'
	| 'run'
	| 'jump'
	| 'sit'
	| 'sleep'
	| 'wakeUp'
	| 'talk'
	| 'wave'
	| 'point'
	| 'think'
	| 'type'
	| 'celebrate'
	| 'dance'
	| 'fall'
	| 'lookAround'
	| 'pickUp';

export type Direction = 'left' | 'right' | 'up' | 'down' | 'forward';

export type EasingName =
	| 'linear'
	| 'easeInQuad'
	| 'easeOutQuad'
	| 'easeInOutQuad'
	| 'easeInCubic'
	| 'easeOutCubic'
	| 'easeInOutCubic'
	| 'easeInQuart'
	| 'easeOutQuart'
	| 'easeInOutQuart'
	| 'easeOutBack'
	| 'easeInBack'
	| 'easeInOutBack'
	| 'easeOutElastic'
	| 'easeOutBounce'
	| 'easeInOutSine';

/**
 * Per-motion configuration. `duration` is in frames (the caller's timeline
 * unit); `speed` is a unitless multiplier (1 = normal); `intensity` is a
 * 0..1 strength dial for the motion's amplitude.
 */
export interface MotionConfig {
	/** Length of the motion in frames. Defaults per motion. */
	duration?: number;
	/** Speed multiplier, 1 = normal. Affects cadence, not amplitude. */
	speed?: number;
	/** Amplitude/energy of the motion, 0..1. Default 1. */
	intensity?: number;
	/** Facing / travel direction. */
	direction?: Direction;
	/** Expression to hold while the motion plays. */
	expression?: ExpressionName;
	/**
	 * Audio amplitude 0..1 for `talk` (mouth open amount). The caller feeds
	 * this per frame from its audio analysis; the library never reads audio.
	 */
	amplitude?: number;
	/** Walk/run: stride length in px per step. Default 60. */
	stride?: number;
	/** Walk/run: when true the character walks in place (treadmill); the
	 * caller moves the background instead. Default false (root advances). */
	inPlace?: boolean;
	/** Jump: peak height in px. Default 120. */
	jumpHeight?: number;
	/** Frames per second of the composition. Defaults to 30 when omitted. */
	fps?: number;
}

/** Joint angles in degrees. 0 = neutral standing pose, positive = forward. */
export interface LimbAngles {
	shoulderL: number;
	elbowL: number;
	shoulderR: number;
	elbowR: number;
	hipL: number;
	kneeL: number;
	ankleL: number;
	hipR: number;
	kneeR: number;
	ankleR: number;
	/** Head/neck tilt in degrees. */
	neck: number;
	/** Spine lean in degrees. */
	spine: number;
}

/** Everything a motion function returns for one frame. */
export interface FrameTransform {
	/** Root translation in px (x = right, y = down). */
	x: number;
	y: number;
	/** Root rotation in degrees. */
	rotation: number;
	/** Root scale (1 = natural size). */
	scaleX: number;
	scaleY: number;
	/** Joint angles for rigged characters; sprite characters may ignore. */
	limbAngles: LimbAngles;
	/** Mouth openness 0..1 (used by `talk` and lipsync). */
	mouthOpen?: number;
	/** Walk: which of the 8 walk-cycle sprite frames (1..8) to show. */
	walkFrame?: number;
}

/** A static pose: an expression plus an optional transform override. */
export interface Pose {
	expression: ExpressionName;
	transform?: Partial<Omit<FrameTransform, 'limbAngles'>> & {
		limbAngles?: Partial<LimbAngles>;
	};
}

/** A single word with timing, in Whisper transcription format (seconds). */
export interface WordTiming {
	start: number;
	end: number;
	word: string;
}
