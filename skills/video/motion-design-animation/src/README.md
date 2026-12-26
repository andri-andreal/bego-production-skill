# motion-design-animation

Reusable character animation system for Remotion (4.x) — sprite-based
characters (the grey speech-bubble mascot) and a generic jointed SVG
humanoid rig. Every function is pure and deterministic: same frame in,
same transform out. No `Math.random`, no `Date.now`.

## Layout

| Module | What it does |
|---|---|
| `types.ts` | `ExpressionName` (19), `MotionName`, `Pose`, `EasingName`, `MotionConfig`, `FrameTransform`, `LimbAngles`, `WordTiming` |
| `easing.ts` | Power/back/elastic/bounce easings, `springValue()` (Remotion spring with `gentle` / `snappy` / `bouncy` presets), `anticipation()` and `followThrough()` helpers |
| `character/Mascot.tsx` | Sprite-based mascot: expression sprite swap, 8-frame walk cycle, auto-blink, breathing, squash & stretch, ground shadow, plus a pure-SVG fallback mascot |
| `character/Rig.tsx` | Jointed SVG humanoid (head 1/7.5, legs 50%, arms to mid-thigh), pivots at shoulder/elbow/hip/knee/ankle, `GroundShadow`, and the `POSTURE_CHECKLIST` of documented past mistakes |
| `motion/motions.ts` | 17 motions returning per-frame transforms: idle, walk, run, jump, sit, sleep, wakeUp, talk, wave, point, think, type, celebrate, dance, fall, lookAround, pickUp — plus `applyMotion()` and `blendTransforms()` |
| `expressions.ts` | 19 expressions → mascot sprite file + SVG face params (eyes/brows/mouth) + body language + floating symbol |
| `lipsync.ts` | Whisper word timings → viseme mouth timeline (A/E/I/O/U/M/B/F), 1–2 frame lead, vowel holds |
| `camera.ts` | `pushIn`, `pan`, `parallax`, deterministic `shake`, shot presets, `cameraToTransform()` |

## Quick start

```tsx
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Mascot, walk, idle, applyMotion } from './src';

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Walk for the first 60 frames, then idle.
  const t = frame < 60
    ? walk(frame, fps, { speed: 1, stride: 60 })
    : idle(frame, fps);

  return (
    <div style={{
      transform: `translate(${t.x}px, ${t.y}px) rotate(${t.rotation}deg)
        scale(${t.scaleX}, ${t.scaleY})`,
    }}>
      <Mascot expression="happy" walkFrame={t.walkFrame} />
    </div>
  );
};
```

## Mascot sprites

Sprites live in `<episode>/mascot/sprites/` (8 expressions +
8 walk frames). In a Remotion project, copy them into `public/sprites/` and
pass `assetBase="/sprites"` (or a `staticFile()` URL) to `<Mascot>`. The
default `assetBase` points at the source directory on disk. If sprites are
unavailable, pass `useFallback` for the pure-SVG mascot (approximation only).

Do not change the mascot's identity: grey speech bubble, ~50% of total
height, no neck/torso/human proportions, white Mickey gloves, big white
sneakers. Expression changes only via eyes/brows/mouth + floating symbols.

## Foot-slide prevention (walk / run)

The stance foot's local x moves linearly from +stride/2 to −stride/2 while
the root advances at exactly `stride × stepsPerSecond`, so the foot's world
x stays constant during stance. Hip angles are derived from foot position,
not keyframed. Keep the stance knee nearly straight (≤ 8°) — a bent stance
knee shortens the leg and breaks the pin. See the header comment in
`motion/motions.ts`.

## Lipsync

```ts
import { buildMouthTimeline, mouthOpenAtFrame } from './src';
const timeline = buildMouthTimeline(whisperWords, fps, { leadFrames: 2 });
const open = mouthOpenAtFrame(timeline, frame); // 0..1
```

## Camera

```tsx
import { pushIn, shotPreset, combineCamera, cameraToTransform } from './src';
const cam = combineCamera(shotPreset('medium'), { scale: pushIn(frame, { to: 1.15 }) });
<div style={{ transform: cameraToTransform(cam) }}>…</div>
```

## Typecheck

```bash
npm install        # installs typescript (devDependency)
npx tsc --noEmit   # tsconfig.json at the skill root
```

The example Remotion project in `examples/remotion/` shows a minimal
composition wiring the mascot to the walk + idle motions.
