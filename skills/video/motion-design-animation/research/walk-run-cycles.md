# Walk & Run Cycles — Poses, Timing, Weight, Foot-Slide Prevention

Sources: Richard Williams, *The Animator's Survival Kit* (four poses);
AlanBeckerTutorials walk-cycle tutorial; Animperia / Island Class walk-cycle
guides; Blender walk-cycle references (24-frame standard); Rive
walk-cycle notes (1 s default loop). All timings converted to **30 fps**.

## 1. The four key poses (one step)
A full cycle = **two steps** (left + right), same four poses mirrored.
Pose order within one step:

| Pose | What happens | Body height | Key visual |
|---|---|---|---|
| **Contact** | Front heel strikes, toes up ~25°; back foot on toes, about to lift. Legs widest apart. | Mid | Stride length is set here |
| **Down** | Front leg takes weight, knee bends, body sinks. Back foot leaves ground. | **Lowest** (−6–10% of leg length) | Weight is visible here |
| **Passing** | Support leg straight under body; free leg swings past it, knee bent, foot lifted clear of ground. Arms pass the body. | Mid, rising | Highest pendulum speed |
| **Up** | Support leg pushes off toes, body at highest. Swinging leg reaches forward for next contact. | **Highest** (+4–6%) | Push-off energy here |

Hip-height wave: **low at Down, high at Up, mid at Contact and Passing**.
That wave — not the legs — is what sells weight. Amplitude: normal walk
±12–20 px at 1080×1920 (character ~700 px tall); heavy character ±25 px;
sneaky/tired walk: reduce to ±6 px and lower the whole wave.

## 2. Timing — frames per step at 30 fps
Convert from the 24 fps standard (12 frames/step = normal walk at 24 fps)
by ×1.25:

| Gait | Frames / step (30 fps) | Full cycle (2 steps) | Steps / s | Feels like |
|---|---|---|---|---|
| Slow / tired / sneaking | 20–25 | 40–50 f (1.3–1.7 s) | 1.2–1.5 | Heavy, sad, exhausted |
| Normal walk | **15** | **30 f (1.0 s)** | 2.0 | Default |
| Brisk walk | 10–12 | 20–24 f (0.7–0.8 s) | 2.5–3.0 | In a hurry, cheerful |
| Run | **9** | **18 f (0.6 s)** | 3.3 | Running |
| Sprint | 6–7 | 12–14 f (0.4–0.5 s) | 4.3–5.0 | Urgent, cartoon chase |

Task brief note: "walk ~0.5 s/step at 30 fps" = 15 frames/step — the normal
walk above. "Run ~0.3 s" = 9 frames/step.

Key-pose placement (normal walk, 15 f/step, step starts frame 0):
Contact f0, Down f4, Passing f8, Up f12, next Contact f15.
(At 24 fps the classic is 1/4/7/10/13; the 30 fps version spaces them
0/4/8/12/15 — even 3–4 frame gaps, easier to interpolate.)
Run (9 f/step): Contact f0, Down f2, Passing f5, Up f7, next Contact f9.
Do NOT space keys evenly in a run — Down comes fast (impact), Passing is
the long airborne stretch.

**Loop rule:** the last frame of the cycle is the frame *before* the first
frame repeats. Render frames 0–29 for a 30-frame cycle; frame 30 = frame 0
is not rendered, or the loop stutters with a doubled contact frame.

## 3. Legs — joint angles per pose (side view, degrees from vertical)
| Pose | Front hip | Front knee | Front ankle | Back hip | Back knee |
|---|---|---|---|---|---|
| Contact | +25° fwd | 5° (near straight) | +25° toe-up | −20° back | 15° |
| Down | +10° | **35–50° bent** | 0° flat | −10° | 40° (lifting) |
| Passing | 0° (under body) | 10° | 0° | +5° swinging | **60–70° bent, foot tucked** |
| Up | −10° | 15° | −20° toe-down (push) | +20° fwd | 30° (reaching) |

Hard rules:
- **Knee never locks at 0° during Down** — a straight support leg reads as
  a robot. Minimum 25° bend at Down even for a stiff character.
- **Knee bend at Passing 60–70°** (v2 demo measured 62° — correct).
  Less than 45° and the foot drags; more than 80° and it reads as a march.
- **Heel lifts before toes.** At push-off the heel leaves first, the ball
  of the foot is last to leave. A foot that lifts flat looks like a flipper.
- **Flat foot plants.** The planted foot is flat on the ground for the
  whole Down→Passing window; no rocking unless the character is tired.

## 4. Weight transfer & balance
- The body's centre of mass must stay over (or moving toward) the support
  foot. At Contact the mass is *between* the feet; at Down it is over the
  front foot; at Passing it is over the support foot only.
- **Hip sway (side-to-side):** hips shift 6–10 px toward the support side
  at Down, back through centre at Passing. In pure side view this is a
  subtle rotation (pelvis tilt ±3–5°); in ¾ view it is a visible lateral shift.
- **Torso counter-rotation:** shoulders rotate opposite to hips by 5–8°.
  Hips forward on the left → shoulders forward on the right. Without this
  the walk reads as a stiff board.
- **Head:** stays level and stable — the head counter-moves against the hip
  bob so the eyeline does not bounce. Head vertical movement ≤ 30% of hip
  bob. (v2 demo kept the head stable — keep that.)
- **Heavy vs light:** heavy = deeper Down sink (+50% bob), slower Down
  (Down pose held 1–2 frames longer), arms hang lower. Light/happy = higher
  Up (+50%), bouncier bob, arms swing wider.

## 5. Arms — opposition and swing
- **Opposition is law:** left leg forward → right arm forward, and vice
  versa. Same-side arm+leg = a "zombie / puppet" read, the most common
  beginner error.
- Arm swing amplitude: shoulder rotation ±20–30° (normal), ±10° (tired),
  ±40° (brisk/happy). Elbow: slightly bent always (10–20°); the elbow
  leads the swing, the hand trails 2 frames behind the elbow.
- Arms swing on an arc (shoulder pivot), not a straight line — hand path
  is a pendulum arc of radius = arm length.
- Hands: relaxed, slightly cupped; a clenched fist changes the read to
  anger/determination — use deliberately.
- Holding a prop (umbrella): the prop arm swings ≤ 10° (it is occupied);
  the free arm swings normally. Asymmetry is correct here — do not force
  symmetry.
- Run: arms pump, elbows bent 70–90°, hands drive forward/back (not across
  the body), swing amplitude ±35–45°.

## 6. The bob curve — how to build it
Hip Y over one step (15 frames), in px relative to mid-height (character
~700 px, leg ~180 px):
```
frame:  0    2    4    6    8   10   12   14   15
pose:   C         D         P         U        C
hipY:   0   −4  −14   −8    0   +6  +12   +6    0
```
(negative = lower.) Build it as a smooth curve through those points —
`interpolate` with ease-in-out per segment, NOT linear between keys, or
the bob looks like a triangle wave. Formula alternative:
`hipY = −A·cos(2π·t) + B·sin(4π·t)` style double-frequency wave, tuned so
the Down dip is deeper than the Up peak (Down −14 vs Up +12: the dip is
always deeper — gravity).
- **Bob is NOT a sine wave.** A pure sine is too symmetrical; real walks
  sink fast into Down and rise slowly into Up. Weight the curve: 40% of
  the step to fall, 60% to rise.
- Head bob = hip bob × 0.3, phase-shifted 1 frame late.
- **Never** animate bob with a separate loop that drifts out of phase with
  the legs. Drive bob and legs from the *same* frame counter.

## 7. Run cycle — what changes vs walk
- **Airborne phase:** both feet off the ground between toe-off and next
  contact (frames ~5–8 of a 9-frame step). A run with no airborne phase
  is a fast walk.
- **Body lean:** torso leans forward 10–15° (vs 3–5° in a walk).
- **Contact:** lands on the ball of the foot, not the heel (heel strike in
  a run reads as stomping). Foot angle at contact: −10° (toe-down).
- **Arms:** pump (see §5), elbows 70–90°.
- **Bob amplitude:** larger (±20–30 px) and sharper — the body is a
  bouncing ball with a flight phase.
- **Timing:** 9 f/step at 30 fps; Down is only 2 frames — do not linger.

## 8. Foot-slide prevention checklist
(See also `rigging-kinematics.md` §6 — this is the walk-specific version.)
- [ ] Planted foot world position identical at Contact key and lift-off key
- [ ] Root X moves linearly at `stepLength / stepFrames` per frame
- [ ] Step length consistent: `stepLength = rootSpeed × stepDuration`.
  Check: if the character crosses 1080 px in 90 frames at 15 f/step, that
  is 6 steps → stepLength = 180 px. If the drawn stride is 140 px, the
  foot MUST slide 40 px/step — fix the stride or the speed, not the foot.
- [ ] Heel → flat → heel-lift → toe-off roll present (ankle +25° → 0° → −30°)
- [ ] Frame-by-frame scrub of the contact window: planted foot moves ≤ 1 px
- [ ] Passing foot clears the ground by ≥ 15 px (no dragging)
- [ ] No foot crosses the body's centre line in side view (the v1 defect:
  legs crossing mid-step — keep a ≥ 8 px gap between the shins at Passing,
  or separate them with outline/draw-order)
- [ ] Loop point: last frame = first frame − 1 step of progress; no doubled contact
- [ ] Ground shadow tracks the *planted* foot, offset ≤ 6 px

## 9. Walk-cycle recipe (Remotion, 30 fps, normal walk)
```
STEP = 15 frames; CYCLE = 30 frames
keys (step 1, right leg lead):
  f0  Contact R: hipR +25°, kneeR 5°, ankleR +25°; hipL −20°, kneeL 15°
  f4  Down:     hipR +10°, kneeR 40°, ankleR 0°;  hipL −10°, kneeL 40°
  f8  Passing:  hipR 0°,   kneeR 10°;               hipL +5°,  kneeL 65°
  f12 Up:       hipR −10°, kneeR 15°, ankleR −20°; hipL +20°, kneeL 30°
  f15 Contact L (mirror of f0, legs swapped)
  f19 Down L, f23 Passing L, f27 Up L, f30 = f0 (not rendered)
hips:  y = bob curve (§6); x = linear, stepLength/15 per frame
arms:  shoulder opposite to same-side leg, ±25°, elbow 15°, hand trails 2f
head:  y = bob × 0.3, 1 frame late; rotation ±2° counter to torso
```
Personality variants (same keys, different numbers): sad/tired — STEP 20,
bob ±8 px, lean +5° fwd, arms ±10°; happy/brisk — STEP 11, bob ±22 px,
arms ±40°, Up hold +1 frame.
