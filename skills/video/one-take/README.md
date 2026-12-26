# one-take — a one-continuous-take motion-film skill

One continuous take. No cuts between beats: every beat grows out of
the one before it, and one virtual camera moves through the whole
film. A slideshow with dissolves is not a one-take; the oracle will
fail it.

All code here is original, written from scratch for our own PIL
renderer. Nothing is copied from any other motion-film tool. The
method was informed by reading other people's write-ups, not by
reusing their code.

## Files

- `SKILL.md` — the protocol and hard rules. Read it before building
  a film.
- `one_take/moves.py` — pure functions of time: curves (smoothstep,
  expo_out, sine_in_out, spring, back_out), entrances, carries
  (`morph_rect` etc.), contact and shake. Every move takes `t` and
  returns a transform. No hand-rolled eases without measured curves;
  the measured t80 of each curve is in its docstring.
- `one_take/camera.py` — `VirtualCamera` over a world larger than the
  frame (e.g. a 1620×6800 world for a 1080×1350 frame). Keyframed
  pan/zoom/rotation with log-space zoom, hand float, landing shakes.
  `at(t)` is deterministic: same `t` gives the same frame.
- `one_take/blur.py` — 180°-shutter motion blur: N sub-frames per
  output frame, averaged in linear light. `adaptive_samples`
  chooses N from the camera's speed so neighbouring copies stay
  ~6 px apart (a smear, not ghosts). Default is 1 sub-frame for
  stills; the final render uses adaptive sampling. The screen-space
  presenter layer (robot, captions) is rendered once per frame, not
  per sub-frame.
- `one_take/oracle.py` — the checker. Five legs: continuity (carry
  score — does something visible survive each beat boundary?),
  rhythm (beat lengths vary, rests exist), stillness (the camera
  rests), audio (no clipping), framing (subjects stay in the crop).
  It must be able to fail a slideshow: a film with hard cuts scores
  0.00 on continuity.

## Build order (the protocol in short)

1. Reference numbers — measure the film being replaced (beat lengths,
   fastest move, carry score).
2. Three concepts — pick one idea that carries the whole film.
3. Beat sheet — five or so beats, each boundary naming its carrier
   (the thing that survives it) and the camera move.
4. Compose — build the world, lay the beats out, key the camera.
5. Render stills — check every beat for overlaps, clipped text, and
   carry visibility. Fix the camera or the timing, not the stills.
6. Oracle — run it. Continuity ≥ 0.7, all legs pass.
7. Human review — the oracle cannot see taste. A person watches the
   stills (and the render) before anything ships.

## Rules that matter most

- **Carry rule.** Every boundary names what survives it. If nothing
  survives, it is a cut, and a cut that is not the end card fails.
- **Camera rule.** One camera, never a cut. A push-in must stay in
  sync with what it follows — lengthening a push-in without moving
  its destination desyncs it from the carrier (the camera arrives
  before the thing it follows, and the carrier leaves the frame).
  Shorten the travel instead: aim the destination short of the
  subject's centre.
- **Pop timing vs the camera.** Content must not pop while the card
  is low on screen from a push-in — it lands under the caption box.
  Delay the pop until the camera has pulled back enough.
- **A carrier the camera follows perfectly never moves on screen**,
  so the carry is invisible. The carrier must outrun the camera.
- **Legibility.** No text smaller than the film's minimum, no text
  under the caption box, no "Scene" labels.

## Reference implementation

The first test film is the Anthropic your brand video, rebuilt as a
one-take:

- Beat sheet: `<workspace>/anthropic-delay/ONETAKE_BEAT_SHEET.md`
- Renderer: `<workspace>/anthropic-delay/render-onetake.py`
  (`--stills`, `--oracle`; the full render is `python3
  render-onetake.py full` — run it in the foreground, it takes
  several minutes)
- Stills: `<workspace>/anthropic-delay/checks-onetake/`
- Oracle report: `<workspace>/anthropic-delay/oracle-report.json`
  (final: PASS, continuity 1.00, rhythm CV 0.36, stillness 63%,
  audio VO peak -1.1 dBFS, framing 1.0)

It reuses the v3 inputs (script, VO, word timings, robot assets with
the fixed pointing, captions machinery) and keeps the dark
near-black + terminal-green look, robot bottom-right, karaoke captions
bottom-left, LIVE side panel. World 1620×6800, five beats stacked
vertically, camera keys in `CAM_KEYS` in the renderer.

## Related skills

- `motion-design-animation` — the move and expression libraries this
  skill builds on (springs, entrances, squash-and-stretch). One-take
  is distinct: it is about continuity across beats, not about how a
  single character moves.
- `video_narration_timing` — VO-first timing; the voice-over is
  generated and measured before any visual is built.
