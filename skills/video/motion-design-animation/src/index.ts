/**
 * motion-design-animation — public API
 */
export * from './types';
export * from './easing';
export * from './expressions';
export * from './lipsync';
export * from './camera';
export * from './motion/motions';
export { Mascot, MascotSvgFallback, MASCOT_SPRITE_DIR, WALK_SPRITE_FILES, blinkAmountAtFrame } from './character/Mascot';
export type { MascotProps, MascotSvgFallbackProps } from './character/Mascot';
export { Rig, GroundShadow, DEFAULT_RIG_COLORS } from './character/Rig';
export type { RigProps, RigColors, GroundShadowProps } from './character/Rig';
