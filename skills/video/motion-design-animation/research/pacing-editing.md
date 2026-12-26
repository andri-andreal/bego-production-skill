# Pacing & Editing — Scene Length, Beat Sync, Transitions, Hook, Captions

Sources: Remotion docs (interpolate/spring/Transition); GSAP docs
(timelines, easing); Motion Design School (dynamic timing); Kurzgesagt /
explainer pacing practice (constant gentle motion, one hero action per
scene); vertical-video safe-zone research. All timings at **30 fps**,
episode target **90–120 s**, 1080×1920.

## 1. Episode architecture (90–120 s)
| Block | Duration | Scenes | Job |
|---|---|---|---|
| Hook | 0–3 s | Scene 1 (partial) | Stop the swipe — see §4 |
| Setup | 3–30 s | Scenes 1–2 | Place, problem, mood |
| Escalation | 30–75 s | Scenes 3–5 | Complication, rain, effort, setback |
| Turn | 75–95 s | Scene 6 | "PLOT TWIST!" / realisation |
| Payoff | 95–110 s | Scene 7 | Closing quote, warm end card |
| CTA | 110–120 s | End card hold | Follow @yourbrand, next episode |

- **Scene length:** 10–18 s per scene (7 scenes + CTA in ~105 s ≈ 13 s avg).
  A scene under 8 s feels rushed unless it is the punch card (3–5 s).
  A scene over 20 s needs an internal cut (shot-size change) at ~10 s or
  the audience's attention decays.
- **One idea per scene.** If a scene needs two sentences to describe, split it.
- **The 3-beat rule per scene:** (1) enter/establish (2–3 s), (2) the action
  or line (5–8 s), (3) the reaction/hold (2–4 s, 12–18 frame stillness).
  Cutting before beat 3 throws the emotion away.

## 2. Beat sync — music & movement on a grid
- **120 BPM = 0.5 s per beat = 15 frames per beat at 30 fps.**
  General formula: `framesPerBeat = 30 × 60 / BPM`.
  | BPM | s/beat | frames/beat (30 fps) |
  |---|---|---|
  | 90 | 0.667 | 20 |
  | 100 | 0.60 | 18 |
  | **120** | **0.50** | **15** |
  | 128 | 0.469 | 14 |
  | 140 | 0.429 | 13 |
- **What syncs to the beat:** cuts, punch-card pops, footfalls in a walk,
  camera push-in *starts*, caption word changes on stressed words.
  **What does NOT sync:** dialogue (voice leads; music follows), blinks,
  breathing, rain.
- **Walk = beat:** a normal walk is 15 f/step = exactly 1 beat at 120 BPM.
  That is not a coincidence to waste — a walking scene at 120 BPM with
  footfalls on the beat feels inevitable. At other tempos, do not force it;
  a footfall 2 frames off the beat is worse than no sync at all.
- **Implementation:** define `BEAT = 15` (frames) as a constant. Key
  events at `frame = BEAT × n` (optionally offset by a fixed 2–3 frames so
  the *visual* peak lands on the beat — motion peaks read 1–2 frames after
  the key). In Remotion: `const beat = (n) => n * 15;`.
- **Downbeat vs upbeat:** cuts and pops on downbeats (beats 1 and 3 of a
  4-beat bar); secondary motion (hair, cloth) can peak on upbeats.
- **Tempo changes:** if the music has a rubato / ambient section (no clear
  beat), stop beat-syncing and sync to the *voice* instead — stressed words
  every ~0.5 s are the new grid. Never sync to a beat the audience cannot hear.

## 3. Transitions
| Transition | Spec (30 fps) | Use |
|---|---|---|
| **Hard cut** | 0 frames | Default — 90% of transitions |
| **Cross-dissolve** | **0.45 s = 13–14 frames**, ease-in-out opacity | Time passing, memory, day→night, mood shift |
| **Fade to/from black** | 0.5 s (15 f) | Episode open (0.3 s) and close only |
| **Dip to white** | 0.3 s (9 f) | The realisation / plot-twist flash — once per episode |
| **Match cut** | 0 frames, same shape/position across the cut | Umbrella → sun, puddle → sky (use sparingly) |

- **Dissolve implementation (Remotion):** overlap the outgoing and
  incoming scenes by 13 frames; `opacityOut = interpolate(frame, [0,13],[1,0])`,
  `opacityIn = interpolate(frame, [0,13],[0,1])`, both ease-in-out.
  Never dissolve for longer than 0.6 s — it reads as a mistake, not a mood.
- **Never use:** wipes, spins, slides, glitch, zoom-bursts. They fight the
  premium calm tone and date the video instantly.
- **Cut on action:** the cut lands 1–2 frames *after* the gesture peak, so
  the motion carries the eye across. Cutting exactly on the peak feels early.
- **Audio bridge:** let the outgoing scene's ambient (rain) run 6–9 frames
  under the incoming scene — it glues the cut. Cut the *picture* on the
  beat, let the *sound* overlap.

## 4. The hook — first 3 seconds
The swipe decision happens in ~1.5 s. The hook must deliver, in order:
1. **Frame 0–6 (0–0.2 s):** the most striking image already on screen —
   no fade-in from black longer than 0.3 s, no logo, no "Episode 06" card.
2. **Frame 6–30 (0.2–1 s):** the hook line (caption + voice) — the
   contradiction or question. E.g. "When life doesn't give you a break…"
   with the mascot already mid-action (walking in rain, not standing still).
3. **Frame 30–90 (1–3 s):** motion + a reason to stay — a camera push-in
   starts, rain moves, the mascot does something unexpected (umbrella flips).
- **Hook rules:** one sentence, ≤ 8 words on screen; the character is
  *moving* in frame 1 (a static first frame = a thumbnail, not a video);
  no scene-setting wide shot as the opener (geography can wait 3 seconds);
  the hook line is the *title* of the episode's idea, not a greeting.
- **Test:** show the first 3 s muted to someone who has not seen it. If
  they cannot say what the video is about, rewrite the hook.

## 5. Caption timing (karaoke)
Input: Whisper word-level timings (see `lip-sync.md`). Captions and lip
sync share the same timing source — they must agree, or the viewer reads
one word while hearing another.
- **Word on screen:** the word appears (highlighted) **at its Whisper
  start time, minus 0–1 frame** — captions lead the audio by ≤ 1 frame,
  never trail it. A caption 3+ frames late feels broken.
- **Word duration on screen:** `frames = round((wordEnd − wordStart) × 30)`,
  minimum 3 frames (0.1 s) — shorter words get held to 3 frames and the
  next word is delayed, never overlapped.
- **Words per caption group:** 2–4 words per line, 1–2 lines. A new group
  starts at a phrase boundary (comma, clause), not mid-phrase. Group
  changes should coincide with a breath or a 0.15 s+ gap where possible.
- **Highlight:** exactly one word highlighted at a time (see
  `color-lighting.md`); the highlight moves word-by-word, not in a smooth
  sweep. The *pop* of the highlight change is a beat — time it to the
  stressed word.
- **Caption fade:** words fade in over 2 frames, out over 2 frames at group
  change. No word should pop in with 0 frames (harsh) or fade over > 4
  frames (laggy).
- **Reading speed:** max ~3 words/second for comfortable reading
  (~180 wpm). The Episode 06 VO runs ~2.2 words/s — captions are
  comfortable. If a line exceeds 3.5 words/s, split the caption group and
  let the voice run ahead of the text for one beat rather than cramming.
- **Silence:** during pauses > 0.5 s, captions clear (no stale text hanging).
  The empty frame is the beat — hold it 12–18 frames.
- **Caption vs lip-sync agreement check:** scrub 5 random words — the
  highlighted caption word and the mouth viseme must match the same word.

## 6. Pacing within a scene — the energy curve
- **Energy per scene (0–10):** Hook 8 → Setup 4 → Escalation 6–7 → Turn 9
  (punch card) → Payoff 3 (quiet, warm) → CTA 5. The payoff is *quieter*
  than the setup — contrast is what makes the quote land.
- **Stillness is a pacing tool.** A 12–18 frame hold with only breathing
  + rain moving, after a sad line, is worth more than any camera move.
  Budget: at least one deliberate hold per scene.
- **Speed ramps:** a walk that accelerates into a run ramps over 15–20
  frames (step duration 15 → 9 f), never in one cut. A slow-down ramps
  over 20–30 frames.
- **Do not fill every second.** If the VO pauses, let the picture pause.
  Filling a pause with a new camera move or a new prop reads as nervousness.

## 7. Edit QA checklist
- [ ] First frame is already moving; hook line lands by frame 30
- [ ] Every scene 10–18 s (punch card 3–5 s); episode 90–120 s total
- [ ] Cuts on beats / stressed words / gesture peaks; no mid-syllable cuts
- [ ] Dissolves only 0.45 s, only for time/mood shifts; ≤ 2 per episode
- [ ] One deliberate hold (12–18 f) per scene
- [ ] Captions: 2–4 words/line, highlight = one word, leads audio ≤ 1 f
- [ ] Caption and mouth agree on 5 spot-checked words
- [ ] Walk footfalls on the beat where music is 120 BPM
- [ ] Energy curve: turn = loudest, payoff = quietest
- [ ] Final 3 s: end card + CTA, no new information after the quote
