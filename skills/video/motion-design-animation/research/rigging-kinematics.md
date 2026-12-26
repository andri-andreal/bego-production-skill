# Rigging & Kinematics — FK vs IK, Pivots, Foot-Plant, Squash & Stretch

Sources: Rive docs (bones, meshes, constraints); jeongjin98/rive-animation-skill
(rigging, IK, verification); NPCMotion "What Is Animation Rigging?"; Blender /
game-rigging FK-vs-IK guides; Motion Design School *Frame by Frame Ninja*
(breakdowns, solid drawing). Applies to Remotion (layered SVG/div rig),
Rive (bones + meshes), and any 2D puppet rig.

## 1. The rig — hierarchy first, animation second
Build top-down, one parent per joint. Canonical 2D humanoid hierarchy:

```
root (hips / pelvis — the ONLY translate control for the whole body)
 └─ torso (spine)
 │   ├─ neck → head → [eyes, brows, mouth, hair]
 │   ├─ shoulder.L → upperArm.L → forearm.L → hand.L
 │   └─ shoulder.R → upperArm.R → forearm.R → hand.R
 ├─ hip.L → thigh.L → shin.L → foot.L (heel/toe)
 └─ hip.R → thigh.R → shin.R → foot.R
props (umbrella) — parent to hand.R, NOT to root, so it follows the hand
```

Rules:
- **One control, one job.** `root` moves the body in space; `torso` bends;
  limbs rotate. Never translate a limb segment to fake a rotation.
- **Never animate a mesh vertex directly** when a bone exists. Vertex work
  is for squash/stretch and cloth only.
- **Draw order is part of the rig:** far limbs behind torso, near limbs in
  front; overlapping limbs must be separable by ≥ 4 px or by a darker outline
  so depth reads (fixes the "flat puppet" failure).
- **Ground shadow is a rig element:** ellipse parented to `root` X but NOT
  to `root` Y — it stays on the ground plane while the body bobs.

## 2. FK vs IK — when to use which
| | Forward Kinematics (FK) | Inverse Kinematics (IK) |
|---|---|---|
| You control | Each joint rotation, root → tip | The end effector (hand/foot) position; solver bends joints |
| Motion shape | Natural arcs | Straight-line paths between keys |
| Best for | Arm swings, gestures, hair, tails, spine, waving, umbrella twirl | Planted feet, hands on a surface, reaching a target, climbing |
| Worst for | Keeping a foot planted while the body moves | Arcs — needs extra keys to fake a curve |
| Cost | Cheap, no solver | Solver per frame; pole-vector flips if misconfigured |

**Rule: IK = planting and precision; FK = arcs and flow. Switch when the
limb's relationship to the world changes.** (AVG Guild / NPCMotion consensus.)
- Legs: IK almost always (feet must plant). Arms: FK by default, IK only
  when the hand must stay on something (table, umbrella handle while the
  body turns, railing).
- Spine/neck: FK always — IK on a spine produces a "broken doll" bend.
- Switching mid-shot: key BOTH systems on the switch frame and use the
  rig's Match IK/FK (snap) tool. Without matching, the limb pops 10–50 px
  on one frame. In code rigs with no snap tool, cross-fade the FK/IK blend
  weight over 3–4 frames: `ikWeight = interpolate(frame, [f, f+3], [0, 1])`.

## 3. Two-bone IK — the maths (leg: hip → knee → ankle)
For segment lengths L1 (thigh), L2 (shin), target distance D from hip:
- Reachable only if `D ≤ L1 + L2` and `D ≥ |L1 − L2|`. Clamp D into that
  range or the solver flips / stretches. If D is too large, move the hip
  (root) toward the target instead of stretching the leg — unless stretchy
  IK is a deliberate style choice (cap stretch at 1.08×).
- Knee angle (law of cosines): `cos(θ_knee) = (L1² + L2² − D²) / (2·L1·L2)`.
  Interior knee bend = `180° − θ_knee`.
- Hip angle: `α = atan2(targetY, targetX) ± acos((L1² + D² − L2²) / (2·L1·D))`.
  The ± is chosen by the **pole vector** (see below); pick one side and
  never let it flip mid-shot.
- Worked example (mascot leg, L1 = 90 px, L2 = 90 px, foot 150 px from hip,
  30° below horizontal): D = 150, cos(θ_knee) = (8100+8100−22500)/(16200)
  = −0.389 → θ_knee ≈ 113°, so the knee bends 67°. That matches the
  observed v2 knee bend of ~62° for a natural step — a useful sanity check:
  **walking knee bend 45–70°, never 0° (locked) and never > 90° in a walk**.
- In Remotion (no solver): fake 2-bone IK by precomputing hip/knee angles
  per keyframe from the formulas above and interpolating the *angles*, not
  the foot position. In Rive: use a real IK constraint on the leg chain
  with a pole target.

## 4. Pole vectors — aim the knee / elbow
- A 2-bone IK chain has two solutions (knee forward / knee back). The pole
  vector picks one. **Knee pole: forward, 30–60 px in front of the knee,
  parented to root (so it follows the body, not the world). Elbow pole:
  behind/below the elbow.**
- Pole placement error is the #1 cause of knee-flip pops. If the knee
  snaps 180° on one frame, the pole crossed the hip–ankle line — move the
  pole further out and re-key.
- 2D side-view shortcut: knees always point forward (direction of travel),
  elbows always point back/down. Hard-code that; no pole needed in pure
  side view, but keep the rule when the character turns ¾.

## 5. Pivot placement — the 2 px rule
- **Pivot = the anatomical joint, not the centre of the artwork.**
  Shoulder pivot at the shoulder joint (top of upper arm), elbow at the
  elbow, hip at the hip joint, knee at the knee, ankle at the ankle,
  wrist at the wrist, neck at the base of the skull.
- Test: rotate a limb ±30°. If the artwork slides, gaps, or the joint
  "detaches", the pivot is off — move it until rotation looks like a hinge.
  Tolerance: pivot within 2 px of the true joint at 1080×1920 scale.
- Head pivot: at the neck (base of skull), NOT the centre of the head —
  centre pivots make nods look like the head is sliding on a plate.
- Foot pivot: at the ankle for walking; add a second pivot at the ball of
  the foot for the heel→toe roll (see §6).
- Torso pivot: at the hips (root), so bends read as weight shift, not as
  the whole body sliding.
- In Rive: place bones root-first from the torso outward; a bone's origin
  IS its pivot. In Remotion/SVG: set `transform-origin` per limb in px,
  e.g. `transformOrigin: '12px 8px'` (shoulder joint inside the artwork).

## 6. Foot-plant / IK pinning — preventing foot slide
Foot slide (the planted foot drifting a few px while scrubbing) is the most
visible rig failure. Prevention is a pipeline, not one trick:

1. **Pin the planted foot in world space.** During contact (heel-strike to
   toe-off), the foot's world X/Y must be *constant* — key it once at contact
   and once at lift-off with identical values; hold (stepped / constant
   interpolation) between them. Never interpolate the foot through the
   contact phase.
2. **Move the root, not the foot.** The body travels by translating `root`
   at constant speed: `rootX = startX + stepLength × progress`. Foot speed
   relative to ground = 0 during plant; root speed = stepLength / stepDuration.
   If root speed and foot lift timing disagree, the foot *must* slide — fix
   the root speed, not the foot.
3. **Foot roll sequence (per step, 30 fps, 15-frame step):**
   frames 0–2 heel contact (foot flat-ish, heel down, toe up ~25°);
   3–9 full plant (foot flat, weight over it);
   10–12 heel lift (pivot at ball of foot, heel rises, toe stays);
   13–15 toe-off (foot leaves, toe last). Ankle angle goes
   +25° (dorsiflex) → 0° → −30° (plantarflex) across the step.
4. **Verify by scrubbing:** step through the contact frames one by one.
   The heel pixel must not move > 1 px. Overlay a ground marker (a small
   cross at the contact point) during review; delete before render.
5. **Ground contact tolerance:** planted foot sole within 0–2 px of the
   ground line. Floating (≥3 px) reads as moon gravity; sinking (below the
   line) reads as clipping. The ground shadow helps: shadow directly under
   the planted foot, offset ≤ 6 px.
6. **Uneven / turning steps:** re-pin at every contact. A turn changes the
   foot's world target — never reuse the previous step's pinned coordinate.

Checklist before calling a walk done:
- [ ] Planted foot X/Y identical at contact and lift-off keys
- [ ] Root moves at constant speed (linear) during the step
- [ ] Knee bends 45–70°, never locks straight at contact
- [ ] Heel → flat → toe-off roll present, not a flat flip
- [ ] Frame-by-frame scrub: planted foot moves ≤ 1 px
- [ ] Ground shadow under the planted foot, not the swinging one

## 7. Squash & stretch — deformation maths
Volume preservation (2D area): `scaleX × scaleY = 1` (exact for a
volume-preserving deform; in practice 0.95–1.05 is invisible).
- Squash on impact: `scaleY = 0.80 → scaleX = 1 / 0.80 = 1.25`.
- Stretch in air: `scaleY = 1.18 → scaleX = 0.85`.
- Soft body (mascot, jelly): allow `scaleX × scaleY` down to 0.92 on hard
  squash; rigid body (box, phone): cap at `scaleY = 0.94 / scaleX = 1.06`.
- **Where to deform:** scale the *torso + head as one unit* around the
  hips pivot for a jump squash; scale individual limbs only for cartoon
  exaggeration (a stretching arm). Never scale the head alone — it reads
  as a balloon.
- **Mesh deformation (Rive):** bind mesh vertices to bones with weights
  0.0–1.0; at a joint, weights must blend across ≥ 3 vertices or the mesh
  creases. Elbow/knee: 50/50 blend over a 10–15 px band. Test by rotating
  the joint ±45° and looking for pinching.
- **Timing:** squash 2–3 frames (fast — it is an impact), stretch over the
  airborne phase, recovery 6–9 frames with a spring
  (`damping: 12, stiffness: 180`). A squash that lasts > 5 frames looks
  like the character is melting.
- **Offset squash:** squash slightly *after* the impact frame (1 frame
  late reads as weight; on the exact frame reads as a hit). Stretch
  *before* the jump (anticipation crouch is a squash in the opposite
  direction).

## 8. Skinning / weight painting (Rive meshes, layered SVG)
- Each vertex: weights sum to 1.0 across bones. A vertex at 100% one bone
  is rigid; blend zones are what make joints look organic.
- Blend width: 8–15 px around each joint at 1080×1920. Narrower = crease;
  wider = mushy limb.
- Overlapping limbs: give the far limb a 10% darker outline or a 2 px
  darker edge so the two shapes separate even when they cross — this is
  what fixed the "legs crossed mid-step" read in the v2 demo.
- **Umbrella-pole rule (learned defect):** a prop that crosses the face
  must be on a layer *behind* the head OR parented so its angle never
  crosses the face centre. Check every frame of a rain scene: pole angle
  vs face bounding box — if they intersect, rotate the umbrella 10–15°
  or move the hand pivot.

## 9. Rig QA — 5-minute pass before animating
1. Rotate every joint ±45°: no gaps, no detachment, no mesh crease.
2. Translate root 200 px: feet stay attached to legs, shadow stays on ground.
3. Squash the whole character 0.8×: volume looks preserved, head does not detach.
4. Pose contact + passing: silhouette reads, limbs do not cross confusingly.
5. Scrub a 30-frame walk: planted foot ≤ 1 px drift (see §6 checklist).
If any check fails, fix the rig — never animate around a broken rig.
