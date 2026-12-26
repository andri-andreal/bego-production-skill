/**
 * motion-design-animation — generic jointed SVG humanoid rig
 *
 * A character-agnostic rig for NON-mascot characters: torso/head/limbs as
 * separate SVG segments with pivots at shoulder / elbow / hip / knee /
 * ankle. Drive it with LimbAngles from src/motion/motions.ts.
 *
 * Correct proportions (the documented standard):
 *  - head = 1/7.5 of total height
 *  - legs = 50% of total height (thigh 25%, shin 25%)
 *  - arms reach to mid-thigh
 *  - neck is a short segment, never a stick
 *
 * ----------------------------------------------------------------------
 * POSTURE_CHECKLIST — documented mistakes from this project's history.
 * Check every new character against this list before rendering:
 *  1. Head too big: the old rig used head = 1/4.3 of height. Correct is
 *     1/7.5. A 1/4.3 head reads as a child/chibi, not an adult.
 *  2. Stick neck: the old rig had a 44px neck — a visible pole between
 *     head and shoulders. The neck must be short (<= 0.5 head heights)
 *     and mostly hidden behind the chin/shoulders.
 *  3. X-legs / crossing legs: the old walk cycle let the legs cross
 *     mid-step (knees passing each other). Legs must stay on their own
 *     side of the body midline; the planted foot never crosses over.
 *  4. Umbrella pole through the face: props must be layered BEHIND the
 *     head/body or held clearly to the side. In the rain scene the
 *     umbrella pole passed through the middle of the face — check prop
 *     layering in every frame, not just the key pose.
 *  5. Foot slide: the planted foot must stay pinned to the ground while
 *     the body moves over it (see walk/run in src/motion/motions.ts).
 *     Scrub frame by frame: if the planted foot drifts, the stride or
 *     root speed is wrong.
 *  6. Flat puppet: vary ink outline weight, add a ground shadow, and
 *     give the torso/head slight counter-rotation against the hips.
 * ----------------------------------------------------------------------
 *
 * NOTE: the speech-bubble mascot does NOT use this rig — it is chibi by
 * design (bubble ~50% of height, no neck/torso). Do not "fix" the mascot
 * to fit these proportions.
 */
import React from 'react';
import type { ExpressionName, LimbAngles } from '../types';
import { faceForExpression } from '../expressions';
import type { SvgFaceParams } from '../expressions';

export interface RigColors {
	skin: string;
	shirt: string;
	pants: string;
	shoes: string;
	hair: string;
	outline: string;
}

export const DEFAULT_RIG_COLORS: RigColors = {
	skin: '#F2C89B',
	shirt: '#7FB8F5',
	pants: '#2E3440',
	shoes: '#FFFFFF',
	hair: '#1F2430',
	outline: '#111111',
};

export interface RigProps {
	/** Total character height in px. Default 400. */
	height?: number;
	/** Joint angles in degrees (from the motion library). */
	limbAngles?: Partial<LimbAngles>;
	/** Expression for the face. Default 'neutral'. */
	expression?: ExpressionName;
	/** Palette override. */
	colors?: Partial<RigColors>;
	/** Ground shadow under the feet. Default true. */
	shadow?: boolean;
	/** Jump height in px — shadow shrinks/fades as it grows. Default 0. */
	jumpHeight?: number;
}

const NEUTRAL_LIMBS: LimbAngles = {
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

/**
 * Jointed humanoid. Origin is the centre of the feet (ground line);
 * the character is drawn upward (negative y). All pivots are nested <g>
 * transforms so a rotation at the shoulder moves the whole arm.
 *
 * Segment lengths (fractions of total height H):
 *  head 1/7.5, neck 0.04H, torso 0.30H, thigh 0.25H, shin 0.25H,
 *  upper arm 0.17H, forearm 0.15H (hand reaches mid-thigh).
 */
export const Rig: React.FC<RigProps> = ({
	height = 400,
	limbAngles = {},
	expression = 'neutral',
	colors = {},
	shadow = true,
	jumpHeight = 0,
}) => {
	const H = height;
	const a: LimbAngles = { ...NEUTRAL_LIMBS, ...limbAngles };
	const c: RigColors = { ...DEFAULT_RIG_COLORS, ...colors };

	const headH = H / 7.5;
	const headR = headH / 2;
	const neckH = H * 0.04;
	const torsoH = H * 0.3;
	const thighH = H * 0.25;
	const shinH = H * 0.25;
	const upperArmH = H * 0.17;
	const forearmH = H * 0.15;
	const hipY = -(thighH + shinH); // hip joint height above ground
	const shoulderY = hipY - torsoH;
	const headCenterY = shoulderY - neckH - headR + headH * 0.1;
	const shoulderX = H * 0.075;
	const hipX = H * 0.055;
	const torsoW = H * 0.16;
	const limbW = Math.max(6, H * 0.028);

	const face: SvgFaceParams = faceForExpression(expression);
	const width = H * 0.5;

	return (
		<svg
			width={width}
			height={H}
			viewBox={`${-width / 2} ${-H} ${width} ${H}`}
			style={{ display: 'block', overflow: 'visible' }}
		>
			{shadow && (
				<GroundShadow
					width={H * 0.42}
					jumpHeight={jumpHeight}
					y={0}
				/>
			)}

			{/* ---- LEGS (pivot at hip) ---- */}
			<g transform={`translate(${-hipX} ${hipY}) rotate(${a.hipL})`}>
				<rect x={-limbW / 2} y={0} width={limbW} height={thighH} rx={limbW / 2} fill={c.pants} stroke={c.outline} strokeWidth={2} />
				<g transform={`translate(0 ${thighH}) rotate(${a.kneeL})`}>
					<rect x={-limbW / 2} y={0} width={limbW} height={shinH} rx={limbW / 2} fill={c.pants} stroke={c.outline} strokeWidth={2} />
					<g transform={`translate(0 ${shinH}) rotate(${a.ankleL})`}>
						<ellipse cx={limbW * 0.4} cy={2} rx={limbW * 1.5} ry={limbW * 0.55} fill={c.shoes} stroke={c.outline} strokeWidth={2} />
					</g>
				</g>
			</g>
			<g transform={`translate(${hipX} ${hipY}) rotate(${a.hipR})`}>
				<rect x={-limbW / 2} y={0} width={limbW} height={thighH} rx={limbW / 2} fill={c.pants} stroke={c.outline} strokeWidth={2} />
				<g transform={`translate(0 ${thighH}) rotate(${a.kneeR})`}>
					<rect x={-limbW / 2} y={0} width={limbW} height={shinH} rx={limbW / 2} fill={c.pants} stroke={c.outline} strokeWidth={2} />
					<g transform={`translate(0 ${shinH}) rotate(${a.ankleR})`}>
						<ellipse cx={limbW * 0.4} cy={2} rx={limbW * 1.5} ry={limbW * 0.55} fill={c.shoes} stroke={c.outline} strokeWidth={2} />
					</g>
				</g>
			</g>

			{/* ---- TORSO + HEAD (pivot at hip, spine lean) ---- */}
			<g transform={`translate(0 ${hipY}) rotate(${a.spine})`}>
				<rect
					x={-torsoW / 2}
					y={-torsoH}
					width={torsoW}
					height={torsoH}
					rx={torsoW * 0.25}
					fill={c.shirt}
					stroke={c.outline}
					strokeWidth={2}
				/>
				{/* Neck: short, mostly hidden behind the chin */}
				<rect
					x={-headR * 0.35}
					y={-torsoH - neckH + 2}
					width={headR * 0.7}
					height={neckH}
					fill={c.skin}
					stroke={c.outline}
					strokeWidth={2}
				/>
				{/* Head (pivot at neck base) */}
				<g transform={`translate(0 ${-torsoH - neckH}) rotate(${a.neck})`}>
					<circle cx={0} cy={-headR + headH * 0.1} r={headR} fill={c.skin} stroke={c.outline} strokeWidth={2} />
					{/* Hair cap */}
					<path
						d={`M ${-headR} ${-headR * 0.9 + headH * 0.1} A ${headR} ${headR} 0 0 1 ${headR} ${-headR * 0.9 + headH * 0.1} L ${headR} ${-headR * 0.2 + headH * 0.1} Q 0 ${-headR * 0.7 + headH * 0.1} ${-headR} ${-headR * 0.2 + headH * 0.1} Z`}
						fill={c.hair}
					/>
					<RigFace face={face} headR={headR} headCY={-headR + headH * 0.1} />
				</g>

				{/* ---- ARMS (pivot at shoulder) ---- */}
				<g transform={`translate(${-shoulderX} ${-torsoH + headH * 0.15}) rotate(${a.shoulderL})`}>
					<rect x={-limbW / 2} y={0} width={limbW} height={upperArmH} rx={limbW / 2} fill={c.shirt} stroke={c.outline} strokeWidth={2} />
					<g transform={`translate(0 ${upperArmH}) rotate(${a.elbowL})`}>
						<rect x={-limbW / 2} y={0} width={limbW} height={forearmH} rx={limbW / 2} fill={c.skin} stroke={c.outline} strokeWidth={2} />
						<circle cx={0} cy={forearmH + limbW * 0.4} r={limbW * 0.6} fill={c.skin} stroke={c.outline} strokeWidth={2} />
					</g>
				</g>
				<g transform={`translate(${shoulderX} ${-torsoH + headH * 0.15}) rotate(${a.shoulderR})`}>
					<rect x={-limbW / 2} y={0} width={limbW} height={upperArmH} rx={limbW / 2} fill={c.shirt} stroke={c.outline} strokeWidth={2} />
					<g transform={`translate(0 ${upperArmH}) rotate(${a.elbowR})`}>
						<rect x={-limbW / 2} y={0} width={limbW} height={forearmH} rx={limbW / 2} fill={c.skin} stroke={c.outline} strokeWidth={2} />
						<circle cx={0} cy={forearmH + limbW * 0.4} r={limbW * 0.6} fill={c.skin} stroke={c.outline} strokeWidth={2} />
					</g>
				</g>
			</g>
		</svg>
	);
};

/** Simple face for the rig head, driven by the expression face params. */
function RigFace({
	face,
	headR,
	headCY,
}: {
	face: SvgFaceParams;
	headR: number;
	headCY: number;
}) {
	const eyeY = headCY - headR * 0.05;
	const eyeGap = headR * 0.55;
	const eyeR = headR * 0.16;
	const mouthY = headCY + headR * 0.45;
	const mouthW = headR * 0.5;
	const stroke = { stroke: '#111111', strokeWidth: 2.5, fill: 'none', strokeLinecap: 'round' as const };

	const eyes =
		face.eyes === 'closed' || face.eyes === 'happy-arc' ? (
			<g {...stroke}>
				<path d={`M ${-eyeGap - eyeR} ${eyeY} Q ${-eyeGap} ${eyeY + eyeR * 0.8} ${-eyeGap + eyeR} ${eyeY}`} />
				<path d={`M ${eyeGap - eyeR} ${eyeY} Q ${eyeGap} ${eyeY + eyeR * 0.8} ${eyeGap + eyeR} ${eyeY}`} />
			</g>
		) : (
			<g>
				<circle cx={-eyeGap} cy={eyeY} r={eyeR} fill="#FFFFFF" stroke="#111111" strokeWidth={2} />
				<circle cx={eyeGap} cy={eyeY} r={eyeR} fill="#FFFFFF" stroke="#111111" strokeWidth={2} />
				<circle cx={-eyeGap} cy={eyeY} r={eyeR * 0.55} fill="#111111" />
				<circle cx={eyeGap} cy={eyeY} r={eyeR * 0.55} fill="#111111" />
			</g>
		);

	const mouth =
		face.mouth === 'frown' ? (
			<path d={`M ${-mouthW} ${mouthY + 6} Q 0 ${mouthY - 8} ${mouthW} ${mouthY + 6}`} {...stroke} />
		) : face.mouth === 'flat' ? (
			<path d={`M ${-mouthW} ${mouthY} L ${mouthW} ${mouthY}`} {...stroke} />
		) : face.mouth === 'o' || face.mouth === 'open-small' ? (
			<ellipse cx={0} cy={mouthY} rx={mouthW * 0.45} ry={mouthW * 0.6} fill="#7A1F1F" stroke="#111111" strokeWidth={2} />
		) : face.mouth === 'laugh' || face.mouth === 'open-smile' ? (
			<path d={`M ${-mouthW} ${mouthY} Q 0 ${mouthY + mouthW * 0.9} ${mouthW} ${mouthY} Q 0 ${mouthY + 4} ${-mouthW} ${mouthY} Z`} fill="#7A1F1F" stroke="#111111" strokeWidth={2} />
		) : (
			<path d={`M ${-mouthW} ${mouthY} Q 0 ${mouthY + mouthW * 0.7} ${mouthW} ${mouthY}`} {...stroke} />
		);

	return (
		<g>
			{eyes}
			{mouth}
			{face.blush && (
				<>
					<ellipse cx={-eyeGap - eyeR} cy={mouthY - 4} rx={eyeR} ry={eyeR * 0.55} fill="#E8A0A8" opacity={0.8} />
					<ellipse cx={eyeGap + eyeR} cy={mouthY - 4} rx={eyeR} ry={eyeR * 0.55} fill="#E8A0A8" opacity={0.8} />
				</>
			)}
		</g>
	);
}

/* ------------------------------------------------------------------ */
/* Ground shadow                                                       */
/* ------------------------------------------------------------------ */

export interface GroundShadowProps {
	/** Shadow width in px at rest. */
	width?: number;
	/** Jump height in px — shadow shrinks and fades as the character rises. */
	jumpHeight?: number;
	/** Vertical position (y in the parent SVG / px in HTML). Default 0. */
	y?: number;
	/** Base colour. Default soft blue (matches the mascot's disc). */
	color?: string;
}

/**
 * Elliptical ground shadow. Scale/opacity follow jump height so the
 * character reads as leaving the ground: at jumpHeight 0 it is full size
 * and 0.5 opacity; it bottoms out at 0.4x size / 0.2 opacity.
 * In HTML contexts use the same math on a <div> (see Mascot.tsx).
 */
export const GroundShadow: React.FC<GroundShadowProps> = ({
	width = 160,
	jumpHeight = 0,
	y = 0,
	color = '#5B9BE6',
}) => {
	const scale = Math.max(0.4, 1 - jumpHeight / 400);
	const opacity = Math.max(0.2, 0.5 - jumpHeight / 600);
	return (
		<ellipse
			cx={0}
			cy={y}
			rx={(width / 2) * scale}
			ry={(width / 2) * 0.18 * scale}
			fill={color}
			opacity={opacity}
		/>
	);
};
