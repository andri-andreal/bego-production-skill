# 12 Principles of Animation — Programmatic Implementation

Source lineage: Thomas & Johnston, *Disney Animation: The Illusion of Life* (1981);
Lasseter, "Principles of Traditional Animation Applied to 3D Computer Animation"
(SIGGRAPH 1987); Animation Mentor tutorial by Don Kim (2025); AlanBeckerTutorials
*12 Principles of Animation (Official Full Series)*. All timings below are at
**30 fps** unless stated — 1 frame = 33.3 ms. At 24 fps divide frame counts by 1.25.

Global rule: never use linear interpolation for organic motion. Default to
`Easing.bezier(0.16, 1, 0.3, 1)` (ease-out) for entrances and
`Easing.bezier(0.5, 0, 0.75, 0)` / `power3.in` for exits. In Remotion always
`extrapolateLeft/Right: 'clamp'`.

## 1. Squash and Stretch
- **What:** Deform shape to show weight/flexibility while preserving apparent volume.
- **Implement:** Volume-preserving scale: `scaleX * scaleY ≈ 1` (2D).
  Impact squash: `scaleX = 1.25, scaleY = 0.80` over 2–3 frames, recover over
  6–9 frames with a spring. Airborne stretch: `scaleX = 0.85, scaleY = 1.18`
  along the velocity axis. Remotion:
  `spring({frame, fps, config:{damping: 12, stiffness: 180}})` for the recovery;
  `Easing.back(1.7)` for a snappy pop.
  GSAP: `gsap.to(el, {scaleY: 0.8, scaleX: 1.25, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out"})`.
- **Mistake:** Squashing without stretching (volume visibly changes), or
  squashing on both axes at once — the character looks deflated, not heavy.
- **Mascot:** Mascot lands after a jump: squash 3 frames on contact, stretch
  1.15× as he pushes off. A soft, sad mascot squashes 1.35×; a stiff, proud
  one only 1.10×.

## 2. Anticipation
- **What:** A small opposite move before the main action, so the audience can
  read what is coming.
- **Implement:** Anticipation = 15–25% of the main action's duration and
  10–20% of its amplitude, in the opposite direction. Jump: crouch 6–9 frames
  (scaleY 0.88, y +6 px) then jump 12–15 frames. Head turn: glance 3–4 frames
  before the 8-frame turn. Punch-card reveal ("PLOT TWIST!"): wind back
  4 frames (scale 0.92, rotate −3°) then pop in 6 frames.
- **Mistake:** Anticipation as long as the action itself — it reads as
  hesitation. Or no anticipation on fast actions, so the move appears from nowhere.
- **Mascot:** Before pointing at the end-card quote, mascot leans back
  5 frames, arm cocked, then points in 7 frames.

## 3. Staging
- **What:** Present one idea so it is unmistakably clear — clear silhouette,
  one action at a time, camera/framing serving the idea.
- **Implement:** One hero per shot. Hero occupies ≥30% of frame height and
  sits on a rule-of-thirds intersection (see `cinematography.md`). Background
  contrast: hero luminance ≥ 1.8× background luminance at the silhouette edge.
  Freeze secondary motion (idle amplitude ×0.3) during a key line. Test: squint
  / blur the frame — the hero's silhouette must still read in <1 s.
- **Mistake:** Two characters talking at once, or a busy background the same
  value as the character, so the eye has nowhere to land.
- **Mascot:** Sad scene: mascot alone, centred-left third, rain lines behind
  him at 20% opacity, nothing else moving except rain.

## 4. Straight Ahead vs Pose to Pose
- **What:** Two workflows. Straight-ahead: frame-by-frame in order (fluid,
  unpredictable). Pose-to-pose: block key poses first, then in-betweens
  (controlled, plannable).
- **Implement:** Default to pose-to-pose in code: define keyframes as
  `interpolate(frame, [f0, f1, f2], [v0, v1, v2])` with explicit easing per
  segment. Use straight-ahead only for chaotic secondary motion (hair, cloth,
  rain splash): generate it procedurally, e.g. `y = A * sin(frame * 0.35 + phase)`
  with decaying amplitude. Never mix the two on the same property.
- **Mistake:** Pose-to-pose with evenly spaced keys — reads robotic. Vary
  spacing: keys clustered at slow-in/out, sparse in the fast middle.
- **Mascot:** Walk and dialogue = pose-to-pose (keys at contact/down/passing/up).
  Umbrella wobble in wind = straight-ahead sine + noise.

## 5. Follow Through and Overlapping Action
- **What:** Parts keep moving after the main body stops; parts start/stop at
  different times. Drag: a loose part lags behind its parent.
- **Implement:** Delay each child by 2–4 frames relative to its parent, with
  amplitude decaying ×0.6 per level. Hair/clothes: parent stops at frame F;
  child overshoots to F+3, settles by F+10 with
  `spring({config:{damping: 8, stiffness: 120}})`. Arm swing after a stop:
  arm continues 4–6° past, returns in 8 frames. Chain rule:
  `childAngle(t) = parentAngle(t − 3 frames) * 0.7`.
- **Mistake:** Everything stopping on the same frame (the "freeze" look), or
  follow-through with the same amplitude as the main move (floppy puppet).
- **Mascot:** Mascot stops walking: body stops frame 0, head settles +2,
  hair +4, umbrella tip +6 frames, each with decreasing overshoot.

## 6. Slow In and Slow Out
- **What:** Real motion accelerates out of a pose and decelerates into the
  next; more frames at the ends, fewer in the middle.
- **Implement:** This is easing. Standard: `Easing.bezier(0.42, 0, 0.58, 1)`
  (ease-in-out) for moves between poses; `Easing.out(Easing.cubic)` for
  entrances; `Easing.in(Easing.cubic)` for exits. Rule of thumb: first and
  last 25% of a move cover only ~10% of the distance each. In GSAP:
  `"power2.inOut"` (general), `"power3.out"` (entrance), `"power3.in"` (exit).
  Never `ease: "none"` on a character limb.
- **Mistake:** Linear moves (constant speed) — the single most common cause
  of "stiff / robotic" feedback. Also easing *into* a fast impact (should be
  accelerating, i.e. ease-in only, no slow-out before a hit).
- **Mascot:** Arm raise to point: 12 frames, ease-out — fast start, soft
  landing, 2-frame hold at the top.

## 7. Arcs
- **What:** Living motion follows curved paths, not straight lines.
- **Implement:** Any limb tip, head, or thrown object must travel on an arc.
  Quantify: add a perpendicular offset of 8–15% of the straight-line distance
  at the midpoint. Head turn: rotate on an arc — translate the head along a
  circular path of radius = neck length, never slide it linearly. Ball toss:
  parabola `y = y0 − v·t + 0.5·g·t²`, with `g ≈ 1800 px/s²` at 1080×1920 scale
  (tune so a 0.6 s toss peaks ~300 px). In Remotion, drive x linearly and y
  with a separate eased interpolate to fake the arc.
- **Mistake:** Linear `translate(x, y)` on a hand/head — reads mechanical
  even when the timing is right. Fix by splitting x and y easings.
- **Mascot:** Mascot waves: hand tip traces a 40 px-radius arc, elbow leads,
  wrist trails 2 frames behind.

## 8. Secondary Action
- **What:** A smaller action that supports the main action and adds depth —
  never one that competes with it.
- **Implement:** Amplitude ≤30% of the main action; timing offset 2–5 frames
  after the main beat. While walking (main): arm swing + head bob + blink
  (secondary). While speaking (main): eyebrow raise on stressed words,
  hand gesture on the punchline. Kill secondary action entirely during the
  3-second hook and during the closing quote — the words are the action there.
- **Mistake:** Secondary action as big or as fast as the main action; two
  secondary actions at once (blinking + gesturing + head-bobbing on one line).
- **Mascot:** Mascot delivers "delayed does not mean defeated": main = voice
  + mouth; secondary = one slow fist-clench on "defeated", nothing else.

## 9. Timing
- **What:** The number of frames an action takes. Timing *is* weight, mood,
  and personality: more frames = heavier / slower / sadder; fewer = lighter /
  faster / happier.
- **Implement (30 fps):** Blink 3–4 frames down, 5–6 up. Head turn 8–12.
  Step 12–18 (see `walk-run-cycles.md`). Jump up 12–15, hang 3, land 3.
  Punch-card pop 5–7 frames. Emotional beat hold: 12–18 frames of stillness
  after a sad line before cutting. Heavy object lift: 24–30 frames;
  light object: 8–10. Formula: `frames ≈ 30 × sqrt(massFactor) × distanceFactor`.
- **Mistake:** Same duration for every move (metronome animation), or timing
  copied from 24 fps references without converting (24-frame move at 30 fps
  plays 20% fast).
- **Mascot:** Tired mascot after the ankle injury: every move ×1.5 duration,
  holds ×2. Same rig, different timing — the personality changes.

## 10. Exaggeration
- **What:** Push poses, timing, and squash beyond realism for clarity and
  entertainment. Realism without exaggeration reads flat; exaggeration
  without a real base reads random.
- **Implement:** Multiply the realistic value by 1.3–1.8×. Real head tilt
  8° → animated 12–15°. Real squash 1.10× → 1.25×. Real anticipation crouch
  4 px → 8 px. Cap: never exceed the point where the silhouette breaks
  (limbs crossing the body outline unintentionally, face features leaving
  the head). For Si Random Quotes (premium, not slapstick): use 1.3×.
- **Mistake:** Exaggerating everything equally (noise), or exaggerating the
  wrong thing — e.g. a huge arm swing on a quiet, sad line.
- **Mascot:** "PLOT TWIST!" card: scale overshoot to 1.18× (spring
  `damping: 10, stiffness: 200`), rotate −4° → +2°, hold 6 frames. One
  exaggerated beat per scene, maximum.

## 11. Solid Drawing / Solid Posing
- **What:** Forms feel three-dimensional, with weight, balance, and volume,
  even in flat 2D. In code: consistent construction, correct pivots, no
  volume loss.
- **Implement:** Build the character from volumes (head = sphere, torso =
  tapered cylinder), not flat cut-outs. Keep a model sheet: front/side
  proportions, joint positions in px. Check every key pose: (a) centre of
  mass over the support foot, (b) line of action is one clean C- or S-curve
  through the body, (c) no limb shorter than its model-sheet length by >5%
  unless foreshortened deliberately. Add a ground shadow (ellipse, blur,
  opacity 0.25) — it grounds the volume instantly.
- **Mistake:** Limbs changing length between poses (rubber-hose error),
  feet floating 2–3 px above the ground line, torso twisting without the
  hips counter-rotating.
- **Mascot:** Mascot's line of action: a single C-curve from head through
  spine to the planted foot in every standing pose; check it before keying.

## 12. Appeal
- **What:** The character/scene is pleasing to look at — charm, simplicity,
  clear communication, magnetism. Not "cute": a villain can have appeal.
- **Implement:** Checklist per shot: (1) silhouette readable in 1 s at
  thumbnail size; (2) face: eyes ≥ 12 px apart, catchlight present, brows
  readable; (3) ≤ 3 colours on the character + 1 accent; (4) asymmetry:
  one arm/eyebrow slightly different — perfect symmetry reads dead;
  (5) rounded shapes dominate (corner radius ≥ 8 px on major forms).
  If a shot fails 2+ checks, restage it — do not add detail.
- **Mistake:** Adding detail (extra lines, props, textures) to fix a boring
  shot. Appeal comes from shape and pose, not decoration.
- **Mascot:** Mascot design rule: big round head (55% of body height),
  dot eyes + one catchlight each, small body, oversized umbrella — one
  memorable silhouette, recognisable at 120 px tall in a feed.

## Quick reference — default numbers (30 fps)
| Move | Frames | Easing / spring |
|---|---|---|
| Entrance (slide/fade) | 12–18 | `power3.out` / bezier(0.16,1,0.3,1) |
| Exit | 8–12 | `power3.in` |
| Punch-card pop | 5–7 | spring damping 10, stiffness 200 |
| Blink | 3 down / 5 up | linear down, ease-out up |
| Head turn | 8–12 | ease-in-out |
| Anticipation | 15–25% of main move | ease-in (slow start) |
| Follow-through settle | 8–12 after stop | spring damping 8–12 |
| Hold after emotional line | 12–18 | — |
