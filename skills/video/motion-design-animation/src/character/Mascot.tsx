/**
 * motion-design-animation — Mascot component (sprite-based)
 *
 * The grey speech-bubble mascot from Episode 07 "Mengikhlaskan".
 * Identity (from <workspace>/episode-07/mascot/pose-sheet/MASCOT_NOTES.md):
 *  - Body = head = one grey rounded speech bubble, small tail bottom-left.
 *  - Chibi: the bubble is ~50% of total height. No neck, no torso,
 *    no human shoulders, no human hair or clothes. Short thin dark-grey
 *    arms/legs, white Mickey-style gloves, big white sneakers.
 *  - Expression changes ONLY via eyes/brows/mouth + floating symbols.
 *
 * Rendering: expression switching is a sprite swap (8 source sprites in
 * <episode>/mascot/sprites/), walking is a frame swap over
 * the 8 walk-cycle sprites. Breathing, blinking, squash & stretch are
 * cheap transforms on top of the sprite — never re-draw the character.
 *
 * Sprite layout note: source sprites have different pixel sizes
 * (expr ~341–362 x 339–436, walk ~196–200 x 280–293) and are drawn at a
 * uniform display width, so aspect ratio is preserved per sprite.
 */
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import type { ExpressionName } from '../types';
import { faceForExpression, spriteForExpression } from '../expressions';
import type { SvgFaceParams } from '../expressions';

/** Source sprite directory (the cropped reference sprites). */
export const MASCOT_SPRITE_DIR =
	'<home>/workspace/episode-07/mascot/sprites';

/** Walk-cycle sprite files, in order (8 frames, left-right alternating). */
export const WALK_SPRITE_FILES = [
	'walk-01.png',
	'walk-02.png',
	'walk-03.png',
	'walk-04.png',
	'walk-05.png',
	'walk-06.png',
	'walk-07.png',
	'walk-08.png',
] as const;

export interface MascotProps {
	/** Expression to show (sprite swap). Default 'neutral'. */
	expression?: ExpressionName;
	/** Walk-cycle frame 1..8. When set, it overrides the expression sprite. */
	walkFrame?: number;
	/** Blink amount 0..1 (1 = fully closed). Overrides auto-blink. */
	blink?: number;
	/** Automatic deterministic blinking (every ~3s, 6 frames). Default true. */
	autoBlink?: boolean;
	/** Breathing: subtle scaleY sine. Default true. */
	breathing?: boolean;
	/** Display width in px. Height follows the sprite's aspect ratio. */
	width?: number;
	/** Overall scale multiplier. Default 1. */
	scale?: number;
	/** Squash & stretch: scaleX override (stretch wide). */
	squashX?: number;
	/** Squash & stretch: scaleY override (squash flat / stretch tall). */
	squashY?: number;
	/** Root tilt in degrees. */
	tilt?: number;
	/** Show the soft elliptical ground shadow. Default true. */
	shadow?: boolean;
	/** Jump height in px — the shadow shrinks/fades as it grows. Default 0. */
	jumpHeight?: number;
	/** Base URL/path for sprite files. In a Remotion project, copy the
	 * sprites into public/sprites and pass '/sprites' (or a staticFile URL).
	 * Default is the source directory on disk. */
	assetBase?: string;
	/** Use the pure-SVG fallback instead of sprites. */
	useFallback?: boolean;
}

/**
 * Deterministic blink schedule: blinks every 97 frames (~3.2s at 30fps),
 * closed for 6 frames, with a smooth close/open ramp. Pure function of frame.
 */
export function blinkAmountAtFrame(frame: number): number {
	const cycle = 97;
	const phase = frame % cycle;
	if (phase < 85) {
		return 0;
	}
	if (phase < 88) {
		return (phase - 85) / 3; // closing
	}
	if (phase < 91) {
		return 1; // closed
	}
	return 1 - (phase - 91) / 3; // opening
}

function resolveSprite(
	expression: ExpressionName,
	walkFrame: number | undefined,
	assetBase: string,
): string {
	if (walkFrame !== undefined) {
		const idx = Math.min(8, Math.max(1, Math.round(walkFrame))) - 1;
		return `${assetBase}/${WALK_SPRITE_FILES[idx]}`;
	}
	return `${assetBase}/${spriteForExpression(expression)}`;
}

/**
 * Sprite-based mascot. All motion is transform-only: the sprite itself is
 * never redrawn, so expression swaps and walk frames stay pixel-faithful
 * to the reference art.
 *
 * Blink: there is no separate closed-eye sprite, so blinking is a brief
 * vertical squash of the whole sprite (a standard cartoon cheat — the
 * squash reads as a blink at 6 frames). A true eye-region blink needs
 * per-sprite eye coordinates, which the source art does not provide.
 */
export const Mascot: React.FC<MascotProps> = ({
	expression = 'neutral',
	walkFrame,
	blink,
	autoBlink = true,
	breathing = true,
	width = 360,
	scale = 1,
	squashX = 1,
	squashY = 1,
	tilt = 0,
	shadow = true,
	jumpHeight = 0,
	assetBase = MASCOT_SPRITE_DIR,
	useFallback = false,
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const blinkAmount =
		blink !== undefined ? blink : autoBlink ? blinkAmountAtFrame(frame) : 0;

	// Breathing: slow scaleY sine, ~15 breaths/min, amplitude 1.5%.
	const breatheY = breathing
		? 1 + 0.015 * Math.sin((frame / fps) * Math.PI * 2 * 0.25)
		: 1;
	// Blink squash: at most 8% vertical squash so it reads as a blink,
	// not a squash & stretch.
	const blinkY = 1 - 0.08 * blinkAmount;

	const src = resolveSprite(expression, walkFrame, assetBase);

	// Shadow shrinks and fades with jump height (see Rig.tsx GroundShadow).
	const shadowScale = Math.max(0.4, 1 - jumpHeight / 400);
	const shadowOpacity = Math.max(0.25, 0.5 - jumpHeight / 600);

	if (useFallback) {
		return (
			<div
				style={{
					width,
					transform: `scale(${scale}) rotate(${tilt}deg)`,
					transformOrigin: '50% 100%',
				}}
			>
				<MascotSvgFallback
					expression={expression}
					width={width}
					breathing={breathing}
					blinkAmount={blinkAmount}
				/>
				{shadow && (
					<div
						style={{
							width: width * 0.7,
							height: width * 0.12,
							margin: '0 auto',
							borderRadius: '50%',
							background: '#5B9BE6',
							opacity: shadowOpacity,
							transform: `scaleX(${shadowScale})`,
						}}
					/>
				)}
			</div>
		);
	}

	return (
		<div
			style={{
				width,
				transform: `scale(${scale}) rotate(${tilt}deg)`,
				transformOrigin: '50% 100%',
			}}
		>
			<img
				src={src}
				alt={`Mascot — ${expression}`}
				style={{
					width: '100%',
					display: 'block',
					transform: `scaleX(${squashX}) scaleY(${squashY * breatheY * blinkY})`,
					transformOrigin: '50% 100%',
				}}
			/>
			{shadow && (
				<div
					style={{
						width: width * 0.7,
						height: width * 0.12,
						margin: '0 auto',
						borderRadius: '50%',
						background: '#5B9BE6',
						opacity: shadowOpacity,
						transform: `scaleX(${shadowScale})`,
					}}
				/>
			)}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Pure-SVG fallback mascot                                            */
/* ------------------------------------------------------------------ */

export interface MascotSvgFallbackProps {
	expression?: ExpressionName;
	width?: number;
	breathing?: boolean;
	blinkAmount?: number;
}

/**
 * FALLBACK ONLY — used when the sprite files are unavailable (e.g. a
 * preview environment without the asset directory). It redraws the mascot
 * as pure SVG: grey rounded speech bubble, dark-grey side, white rim,
 * glossy highlight top-left, pink blush, and a face driven by the
 * expression library's SVG face params. It approximates the reference art;
 * it is NOT a replacement for the real sprites in production renders.
 */
export const MascotSvgFallback: React.FC<MascotSvgFallbackProps> = ({
	expression = 'neutral',
	width = 360,
	breathing = true,
	blinkAmount = 0,
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const face: SvgFaceParams = faceForExpression(expression);

	const breatheY = breathing
		? 1 + 0.015 * Math.sin((frame / fps) * Math.PI * 2 * 0.25)
		: 1;
	const blinkY = 1 - 0.85 * blinkAmount;

	const w = 360;
	const h = 420;
	const bubbleX = 30;
	const bubbleY = 20;
	const bubbleW = 300;
	const bubbleH = 280;
	const cx = bubbleX + bubbleW / 2;

	return (
		<svg
			width={width}
			height={(width * h) / w}
			viewBox={`0 0 ${w} ${h}`}
			style={{ display: 'block', transform: `scaleY(${breatheY})`, transformOrigin: '50% 100%' }}
		>
			{/* Blue disc backdrop */}
			<circle cx={180} cy={190} r={165} fill="#A8D0FA" />
			{/* Bubble body: light-grey face, dark-grey side */}
			<rect
				x={bubbleX}
				y={bubbleY}
				width={bubbleW}
				height={bubbleH}
				rx={48}
				fill="#C9CED6"
				stroke="#111111"
				strokeWidth={6}
			/>
			{/* Speech-bubble tail, bottom-left */}
			<path
				d="M 78 296 L 52 344 L 108 300 Z"
				fill="#C9CED6"
				stroke="#111111"
				strokeWidth={6}
				strokeLinejoin="round"
			/>
			{/* Inner white rim */}
			<rect
				x={bubbleX + 10}
				y={bubbleY + 10}
				width={bubbleW - 20}
				height={bubbleH - 20}
				rx={40}
				fill="none"
				stroke="#FFFFFF"
				strokeWidth={3}
				opacity={0.7}
			/>
			{/* Glossy highlight, top-left */}
			<ellipse cx={95} cy={70} rx={52} ry={22} fill="#FFFFFF" opacity={0.55} transform="rotate(-18 95 70)" />
			{/* Face group (blink squashes the eyes vertically) */}
			<g transform={`translate(0 0) scale(1 ${blinkY})`} style={{ transformOrigin: `${cx}px 130px` }}>
				<FaceEyes face={face} cx={cx} cy={130} />
				<FaceBrows face={face} cx={cx} cy={88} />
			</g>
			<FaceMouth face={face} cx={cx} cy={205} />
			{/* Blush */}
			{face.blush && (
				<>
					<ellipse cx={88} cy={185} rx={18} ry={10} fill="#E8A0A8" opacity={0.8} />
					<ellipse cx={272} cy={185} rx={18} ry={10} fill="#E8A0A8" opacity={0.8} />
				</>
			)}
			{/* Tears */}
			{face.tears && (
				<>
					<ellipse cx={98} cy={165} rx={6} ry={12} fill="#7FB8F5" />
					<ellipse cx={262} cy={165} rx={6} ry={12} fill="#7FB8F5" />
				</>
			)}
			{/* Short thin dark-grey arms */}
			<line x1={bubbleX + 6} y1={220} x2={-6} y2={280} stroke="#3A414D" strokeWidth={12} strokeLinecap="round" />
			<line x1={bubbleX + bubbleW - 6} y1={220} x2={366} y2={280} stroke="#3A414D" strokeWidth={12} strokeLinecap="round" />
			{/* White gloves */}
			<circle cx={-2} cy={284} r={16} fill="#FFFFFF" stroke="#111111" strokeWidth={4} />
			<circle cx={362} cy={284} r={16} fill="#FFFFFF" stroke="#111111" strokeWidth={4} />
			{/* Short thin legs + big white sneakers */}
			<line x1={130} y1={330} x2={120} y2={372} stroke="#3A414D" strokeWidth={12} strokeLinecap="round" />
			<line x1={230} y1={330} x2={240} y2={372} stroke="#3A414D" strokeWidth={12} strokeLinecap="round" />
			<ellipse cx={112} cy={384} rx={34} ry={16} fill="#FFFFFF" stroke="#111111" strokeWidth={4} />
			<ellipse cx={248} cy={384} rx={34} ry={16} fill="#FFFFFF" stroke="#111111" strokeWidth={4} />
		</svg>
	);
};

function FaceEyes({
	face,
	cx,
	cy,
}: {
	face: SvgFaceParams;
	cx: number;
	cy: number;
}) {
	const eyeGap = 52;
	const r = 20;
	const leftX = cx - eyeGap;
	const rightX = cx + eyeGap;
	switch (face.eyes) {
		case 'happy-arc':
			return (
				<g stroke="#111111" strokeWidth={6} fill="none" strokeLinecap="round">
					<path d={`M ${leftX - r} ${cy + 6} Q ${leftX} ${cy - 22} ${leftX + r} ${cy + 6}`} />
					<path d={`M ${rightX - r} ${cy + 6} Q ${rightX} ${cy - 22} ${rightX + r} ${cy + 6}`} />
				</g>
			);
		case 'closed':
			return (
				<g stroke="#111111" strokeWidth={6} fill="none" strokeLinecap="round">
					<path d={`M ${leftX - r} ${cy} Q ${leftX} ${cy + 12} ${leftX + r} ${cy}`} />
					<path d={`M ${rightX - r} ${cy} Q ${rightX} ${cy + 12} ${rightX + r} ${cy}`} />
				</g>
			);
		case 'wide':
			return (
				<g>
					<circle cx={leftX} cy={cy} r={26} fill="#FFFFFF" stroke="#111111" strokeWidth={5} />
					<circle cx={rightX} cy={cy} r={26} fill="#FFFFFF" stroke="#111111" strokeWidth={5} />
					<circle cx={leftX} cy={cy + 2} r={7} fill="#111111" />
					<circle cx={rightX} cy={cy + 2} r={7} fill="#111111" />
				</g>
			);
		case 'half':
			return (
				<g>
					<circle cx={leftX} cy={cy} r={r} fill="#FFFFFF" stroke="#111111" strokeWidth={5} />
					<circle cx={rightX} cy={cy} r={r} fill="#FFFFFF" stroke="#111111" strokeWidth={5} />
					<rect x={leftX - r - 4} y={cy - r - 6} width={r * 2 + 8} height={r} fill="#C9CED6" />
					<rect x={rightX - r - 4} y={cy - r - 6} width={r * 2 + 8} height={r} fill="#C9CED6" />
					<circle cx={leftX} cy={cy + 6} r={8} fill="#111111" />
					<circle cx={rightX} cy={cy + 6} r={8} fill="#111111" />
				</g>
			);
		case 'dots':
			return (
				<g fill="#111111">
					<circle cx={leftX} cy={cy} r={6} />
					<circle cx={rightX} cy={cy} r={6} />
				</g>
			);
		case 'star':
			return (
				<g fill="#FFD54F" stroke="#111111" strokeWidth={3}>
					<path d={`M ${leftX} ${cy - 22} L ${leftX + 6} ${cy - 6} L ${leftX + 22} ${cy - 4} L ${leftX + 9} ${cy + 7} L ${leftX + 13} ${cy + 22} L ${leftX} ${cy + 13} L ${leftX - 13} ${cy + 22} L ${leftX - 9} ${cy + 7} L ${leftX - 22} ${cy - 4} L ${leftX - 6} ${cy - 6} Z`} />
					<path d={`M ${rightX} ${cy - 22} L ${rightX + 6} ${cy - 6} L ${rightX + 22} ${cy - 4} L ${rightX + 9} ${cy + 7} L ${rightX + 13} ${cy + 22} L ${rightX} ${cy + 13} L ${rightX - 13} ${cy + 22} L ${rightX - 9} ${cy + 7} L ${rightX - 22} ${cy - 4} L ${rightX - 6} ${cy - 6} Z`} />
				</g>
			);
		case 'round':
		default:
			return (
				<g>
					<circle cx={leftX} cy={cy} r={r} fill="#FFFFFF" stroke="#111111" strokeWidth={5} />
					<circle cx={rightX} cy={cy} r={r} fill="#FFFFFF" stroke="#111111" strokeWidth={5} />
					<circle cx={leftX} cy={cy + 2} r={10} fill="#111111" />
					<circle cx={rightX} cy={cy + 2} r={10} fill="#111111" />
					<circle cx={leftX - 4} cy={cy - 4} r={4} fill="#FFFFFF" />
					<circle cx={rightX - 4} cy={cy - 4} r={4} fill="#FFFFFF" />
				</g>
			);
	}
}

function FaceBrows({
	face,
	cx,
	cy,
}: {
	face: SvgFaceParams;
	cx: number;
	cy: number;
}) {
	const gap = 52;
	const w = 34;
	const leftX = cx - gap;
	const rightX = cx + gap;
	const stroke = { stroke: '#111111', strokeWidth: 7, fill: 'none', strokeLinecap: 'round' as const };
	switch (face.brows) {
		case 'raised':
			return (
				<g {...stroke}>
					<path d={`M ${leftX - w / 2} ${cy + 4} Q ${leftX} ${cy - 14} ${leftX + w / 2} ${cy + 4}`} />
					<path d={`M ${rightX - w / 2} ${cy + 4} Q ${rightX} ${cy - 14} ${rightX + w / 2} ${cy + 4}`} />
				</g>
			);
		case 'angry':
			return (
				<g {...stroke}>
					<path d={`M ${leftX - w / 2} ${cy - 8} L ${leftX + w / 2} ${cy + 8}`} />
					<path d={`M ${rightX + w / 2} ${cy - 8} L ${rightX - w / 2} ${cy + 8}`} />
				</g>
			);
		case 'sad':
			return (
				<g {...stroke}>
					<path d={`M ${leftX - w / 2} ${cy + 8} L ${leftX + w / 2} ${cy - 8}`} />
					<path d={`M ${rightX + w / 2} ${cy + 8} L ${rightX - w / 2} ${cy - 8}`} />
				</g>
			);
		case 'worried':
			return (
				<g {...stroke}>
					<path d={`M ${leftX - w / 2} ${cy + 4} Q ${leftX} ${cy - 12} ${leftX + w / 2} ${cy + 4}`} />
					<path d={`M ${rightX - w / 2} ${cy + 6} L ${rightX + w / 2} ${cy - 6}`} />
				</g>
			);
		case 'flat':
			return (
				<g {...stroke}>
					<path d={`M ${leftX - w / 2} ${cy} L ${leftX + w / 2} ${cy}`} />
					<path d={`M ${rightX - w / 2} ${cy} L ${rightX + w / 2} ${cy}`} />
				</g>
			);
		case 'neutral':
		default:
			return (
				<g {...stroke}>
					<path d={`M ${leftX - w / 2} ${cy} Q ${leftX} ${cy - 8} ${leftX + w / 2} ${cy}`} />
					<path d={`M ${rightX - w / 2} ${cy} Q ${rightX} ${cy - 8} ${rightX + w / 2} ${cy}`} />
				</g>
			);
	}
}

function FaceMouth({
	face,
	cx,
	cy,
}: {
	face: SvgFaceParams;
	cx: number;
	cy: number;
}) {
	const stroke = { stroke: '#111111', strokeWidth: 6, fill: 'none', strokeLinecap: 'round' as const };
	switch (face.mouth) {
		case 'open-smile':
			return (
				<g>
					<path d={`M ${cx - 42} ${cy} Q ${cx} ${cy + 52} ${cx + 42} ${cy} Q ${cx} ${cy + 10} ${cx - 42} ${cy} Z`} fill="#7A1F1F" stroke="#111111" strokeWidth={5} />
					<ellipse cx={cx} cy={cy + 30} rx={20} ry={10} fill="#E53935" />
				</g>
			);
		case 'laugh':
			return (
				<g>
					<path d={`M ${cx - 48} ${cy} Q ${cx} ${cy + 64} ${cx + 48} ${cy} Q ${cx} ${cy + 12} ${cx - 48} ${cy} Z`} fill="#7A1F1F" stroke="#111111" strokeWidth={5} />
					<ellipse cx={cx} cy={cy + 36} rx={24} ry={12} fill="#E53935" />
				</g>
			);
		case 'frown':
			return (
				<path d={`M ${cx - 30} ${cy + 14} Q ${cx} ${cy - 14} ${cx + 30} ${cy + 14}`} {...stroke} />
			);
		case 'open-small':
			return <ellipse cx={cx} cy={cy + 6} rx={14} ry={18} fill="#7A1F1F" stroke="#111111" strokeWidth={5} />;
		case 'o':
			return <ellipse cx={cx} cy={cy + 6} rx={22} ry={26} fill="#7A1F1F" stroke="#111111" strokeWidth={5} />;
		case 'flat':
			return <path d={`M ${cx - 28} ${cy} L ${cx + 28} ${cy}`} {...stroke} />;
		case 'wavy':
			return <path d={`M ${cx - 32} ${cy} Q ${cx - 16} ${cy - 10} ${cx} ${cy} Q ${cx + 16} ${cy + 10} ${cx + 32} ${cy}`} {...stroke} />;
		case 'sleep':
			return <ellipse cx={cx} cy={cy + 4} rx={10} ry={12} fill="#7A1F1F" stroke="#111111" strokeWidth={4} />;
		case 'grin':
			return (
				<path d={`M ${cx - 40} ${cy} Q ${cx} ${cy + 34} ${cx + 40} ${cy} L ${cx + 40} ${cy - 6} Q ${cx} ${cy + 20} ${cx - 40} ${cy - 6} Z`} fill="#FFFFFF" stroke="#111111" strokeWidth={5} />
			);
		case 'tongue':
			return (
				<g>
					<path d={`M ${cx - 36} ${cy} Q ${cx} ${cy + 40} ${cx + 36} ${cy} Q ${cx} ${cy + 8} ${cx - 36} ${cy} Z`} fill="#7A1F1F" stroke="#111111" strokeWidth={5} />
					<ellipse cx={cx} cy={cy + 26} rx={16} ry={12} fill="#E53935" />
				</g>
			);
		case 'smile':
		default:
			return <path d={`M ${cx - 32} ${cy} Q ${cx} ${cy + 26} ${cx + 32} ${cy}`} {...stroke} />;
	}
}
