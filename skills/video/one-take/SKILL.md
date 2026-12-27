---
name: one-take
description: Make short motion films as ONE continuous take on the PIL pipeline — one virtual camera over one world, every beat growing out of the one before, 180-degree-shutter motion blur, and an oracle that measures continuity before a human watches. Use for tech-news videos and any narrated explainer where the current card-stack format reads like a slideshow. Not for long-form edits or multi-scene dramas.
---

# one-take

A motion film that never cuts to the next slide: every beat grows out of
the one before, one continuous camera, continuity measured by an oracle.
Built for our own PIL renderer on a CPU-only machine — no browser, no
WebGL, no third-party code. All code in this skill is original;
the method was informed by published references on
continuous-take motion (see "Method notes" at the end), never copied
from them.

## When this skill, and when not

- A narrated explainer or news video (30–60 s) where the card-stack
  format reads like a slideshow — **yes**. This is a tech-news format.
- A launch / teaser / intro clip where one idea carries the whole film
  — **yes**.
- A film whose beats are genuinely separate scenes with no shared
  element — **no**. If nothing can survive a boundary, say so and use
  the card format instead of faking a carry.
- Long-form editing of existing footage — **no**.
- A film that needs real 3D — **no** (the CPU rasterizer path is a
  separate tool; this skill is 2D world + camera).

## The idea in one paragraph

One world, bigger than the frame. One camera that moves through it and
never cuts. At every boundary between beats, something on screen
survives and visibly becomes the next beat: a line becomes a pipeline,
a block morphs into a shield, two rows slide together into a badge, a
badge shrinks into a question mark. The camera chases the carrier, so
the viewer never has to re-find the picture. The presenter (robot,
captions, side panel) sits in screen space, fixed, while the world
moves behind them. The film is a pure function of time — seek to any
time, get the same frame — so motion blur is a real integral over the
open shutter, not a filter.

## The protocol — in this order, no skipping

### 1 · Deconstruct the reference before touching anything

Measure the film you are replacing (or the reference you want the feel
of) in numbers: beat lengths and their variation, how much of it is
dead still, where the cuts are, how fast the fastest move is (px/frame
at 30 fps). Write the numbers down. A film built without measuring
comes out on a uniform cadence — twice in a row, in our experience.

### 2 · Concept — three central ideas before any beat sheet

A concept is one sentence about the *picture*, not the product: the
single idea the film is made of. Write three that differ in that idea
— not three stories told with the same cards:

- **one element transforms through everything** — a line is the
  timeline, the pipeline spine, the shield outline, the question mark;
- **one camera move through scale** — start tight on the hook, pull
  out to the whole story, dive into the one detail that matters;
- **a chain reaction** — every beat is the collision that starts the
  next;
- **a before/after split** — the same beats as a slideshow on one side
  and carried on the other, until the carried side wins.

For each: the hook frame, what carries every boundary, what it rules
out, and its look (palette, stage, camera grammar). Show the three and
let the user pick. Never default to the previous film's look: palette,
stage, camera grammar and transitions are chosen fresh every time.

### 3 · Beat sheet — rhythm *and* carry

Write the chosen concept as a beat sheet: `t · beat · what moves ·
what is still · what carries into the next beat · camera`.

**Rhythm.** Vary beat lengths by ≥ 4× (a 0.25 s hit next to a 2.5 s
hold). Beat-length coefficient of variation ≥ 0.25 or the film is a
metronome. At least 25% of the film dead still (camera truly still —
a slow push is not a rest), with at least one rest ≥ 1 s. One story,
not a catalogue. Small elements, big ground.

**Carry.** At every section boundary, name the thing that survives it
and what it does: a container that becomes the next scene
(`morph_rect`), a stage that opens from the subject, a camera that
pushes into a card until it *is* the scene (`zoom_through`), a cast
that folds into the lockup. If nothing survives, it is a slide change,
whatever the rhythm. Bare cuts belong only to a burst of hits and the
end card. The hand (or the robot's pointing arm) is the cheapest
carrier: keep it on screen across a boundary it caused.

### 4 · Compose — one world, pure functions of time

- Build the world once: a canvas bigger than the frame (typically 1.5×
  wide, as tall as the beats need), every element drawn from pure
  functions of absolute time. No state that accumulates across calls;
  no `random` on the render path (`moves.rng(seed)` for anything
  seeded).
- Draw from `one_take.moves`: entrances (`word_rise`, `pop_in`,
  `type_on`, `tick`), carries (`morph_rect`, `iris`, `zoom_through`,
  `hop`, `gather`, `ribbon`, `seal`), contact (`impact`, `press`,
  `cursor`), and the camera (`one_take.camera.VirtualCamera`).
- Moves from the library, curves chosen by t80: snaps (`expo_out`,
  t80 ~0.23) for landings and stamps; springs for things that should
  ring; smoothstep for gentle moves. One hand-rolled smootherstep
  everywhere makes every move the same soft S-curve.
- The camera is keyed but operated: key the subject ~0.1 s ahead on
  `sine_in_out` to follow it, key the landing point before a snap on
  `expo_in_out` to whip to it, add a hand (slow two-sine float, zero
  in the holds) and `shake` on every landing. Draw a faint lattice
  farther back, or on an empty ground the move does not read.
- The presenter layer (robot, karaoke captions, side panel) is screen
  space, composited after the camera crop. The robot points at the
  content: its right arm (viewer's left), body and head turning left.
- Legibility: when a word or number carries the meaning, the camera
  owes the viewer a readable moment of it — big enough, square enough,
  long enough, not crowded by a second subject. Check with numbers
  (em height in the read window), not by eye.

### 5 · Render — stills first, drafts at 30 fps, blur on the final

- Stills before any render: have your film's renderer output one still
  per beat plus every boundary. Read every still yourself: overlaps, clipped
  text, the carrier visible across each boundary, the robot's arm
  direction, the subject never leaving the frame.
- Drafts at 1080p30 with the shutter off (one sample per frame). No 60 fps
  render before the cut is accepted.
- Final render with the 180° shutter (`one_take.blur`, adaptive
  samples, default 3): each moving frame is several sub-frames across
  the open shutter, averaged in linear light. Holds are detected and
  skipped (byte-identical). Never integrate across a cut.
- Mix the voice-over once at +0.5 s with a low music bed in FFmpeg,
  fade in and out. The VO is generated once and never re-recorded to
  retry; captions come from its word timings.

### 6 · Verify with the oracle before showing a human

Run `one_take.oracle` on the beat sheet, the camera and the carriers.
It fails a film whose beats replace each other (carry score < 0.5),
warns under 0.7, fails uniform cadence, fails a film with no rest, and
fails any subject that leaves the frame. Its numbers are in the beat
sheet file next to the film. If the oracle fails, fix the beat sheet,
not the score.

### 7 · Human review

Show the stills, then the draft. The user judges with their eyes; the
oracle only catches what numbers can catch. Record what was rejected
and why in the film's case notes, so the next film starts where this
one ended.

## Hard rules (each one cost a cut)

- **Never replace a beat — carry it.** Something on screen survives
  every section boundary and visibly moves or scales into the next
  beat. Mutually exclusive scenes are slides even with perfect rhythm.
  The exceptions are a burst of hard-cut hits and the end card.
- **Never cut on a metronome.** Equal beat lengths read as slides no
  matter how good each beat is. Beat-length CV ≥ 0.25.
- **Never let the frame be always in motion.** Rests are what make
  the bursts land. A slow push in a hold is motion, not a rest — keep
  the camera dead still in the holds.
- **One camera, one direction per stretch.** A camera that reframes
  on every beat is a metronome, and alternating sides flips the
  picture's direction each time. Move with a reason: follow the thing
  that turns, or step back along one direction.
- **The cause must be visible.** The robot's pointing arm, or the
  carrier itself, must be on screen when a beat changes. A world
  reacting to nothing reads as a screensaver.
- **Moves from the library, curves chosen by t80.** Never re-derive a
  spring or an ease with fixed constants.
- **Fast moves need the shutter.** Over 80 px/frame without motion
  blur strobes into copies. The default shutter is the fix; a PIL
  Gaussian blur is not.
- **A camera that chases, and never loses the subject.** Declare the
  subjects that must stay in frame; the oracle fails any frame where
  one leaves it. For a snap, key where it lands before it moves.
- **The move serves the information — never the other way round.**
  When the VO names a word or a number, the camera owes the viewer a
  readable moment of it.
- **Small elements, big ground.** Full-bleed footage is the exception
  (one calm hold), not the rule.
- **No particles / confetti / speck bursts.** They read as a template.
  Let the type itself land with squash and wobble if a beat needs a
  flourish.
- **No stock motion-graphics icon vocabulary.** Film-strip cards,
  play-button triangles, picture-placeholder glyphs, gold coins, keys
  for "API", gears, lightning bolts: the clip-art of traditional MG.
  When a beat needs "a clip", "an image" or "money", show the real
  thing from the film or the concept's own material, never the icon.
- **No on-screen "Scene" labels.** Never.
- **Everything deterministic.** Seeking twice to the same time gives
  the same frame. No `random`, no wall-clock, no unseeded noise on the
  render path.
- **Drafts at 30 fps.** No 60 fps render before the cut is accepted.
- **Never copy another skill's code or text.** This skill is original.
  Method references are read for the idea, implemented here from
  scratch.

## Files

| path | what |
|---|---|
| `SKILL.md` | this protocol and the hard rules |
| `one_take/__init__.py` | package entry: `moves`, `camera`, `blur`, `oracle` |
| `one_take/moves.py` | the move library: curves (with measured t80), entrances, carries, contact, `chase`, `spline`, `shake` |
| `one_take/camera.py` | `VirtualCamera`: keyed camera, log-space zoom, hand float, landing shakes, crop/project/screen-travel |
| `one_take/blur.py` | 180°-shutter motion blur: sub-frame sampling, linear-light averaging, adaptive sample count, hold detection, cut guard |
| `one_take/oracle.py` | the acceptance oracle: continuity (carry score), rhythm, stillness, audio levels, framing |
| `README.md` | how to use the skill, and its first film |

## Relationship to motion-design-animation

That skill is the character and craft layer: the 12 principles,
rigging, the mascot, the 17 motions, the 19 expressions, the visual
quality gate. This skill is the *film* layer on top of it: one camera,
one world, carries between beats, the shutter, the oracle. A film uses
both — motion-design-animation for how things move, one-take for how
the beats join. Do not duplicate the motion library here; import what
you need from there and keep this skill about continuity.

## Method notes

The method was informed by reading published writing on
continuous-take motion film (in particular the public OneTake skill's
SKILL.md and its rhythm/composition/motion-library references, read
as method reference only). No code, text, or assets were copied from
it; every line in this skill was written from scratch for the PIL
pipeline on this machine. The numbers in the oracle (carry 0.5/0.7,
rhythm CV 0.25, rest 25%) are our own thresholds, calibrated on our
own films (the Anthropic one-take test film is the first calibration).
