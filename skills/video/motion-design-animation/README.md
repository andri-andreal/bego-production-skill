# Motion Design and Character Animation — Usage

Skill home: `<workspace>/custom-skills/motion-design-animation/`

## For another agent: start here

1. Read `SKILL.md`, then `knowledge-base/lessons-learned.md` (do not repeat its mistakes).
2. Read the research file for the technique you need (`research/`).
3. Import the system from `src/index.ts` (TypeScript/Remotion) or reuse `render_all.py` for fast PIL-based iteration.
4. Fill in `templates/storyboard.md` before building.
5. Render, then run the quality gate with `tools/evaluate.py` and score honestly. Target 90/100.

## Layout

- `SKILL.md`, `skill.yaml` — the skill itself.
- `research/` — 8 docs, 12,798 words (12 principles, rigging/FK/IK, walk/run, lip sync, cinematography, colour/lighting, pacing, sources).
- `src/` — TypeScript/Remotion system (2,482 lines, `tsc --noEmit` clean): `types.ts`, `easing.ts`, `character/Mascot.tsx`, `character/Rig.tsx`, `motion/motions.ts`, `expressions.ts`, `lipsync.ts`, `camera.ts`, `index.ts`, plus `src/README.md` and `examples/remotion/src/MascotWalkScene.tsx`.
- `exercises/` — rendered L1-L7 videos (720x1280, 30 fps) + `EVALUATION.md` with scores; L8 is `<workspace>/episode-07/episode-07-mascot.mp4` (55 s, evaluated 84/100, checks in `exercises/l8-checks/`).
- `render_all.py` — fast PIL+ffmpeg exercise renderer (all 7 exercises in ~70 s on CPU-only).
- `tools/evaluate.py` — frame extraction, contact sheet, 100-point scorecard.
- `templates/storyboard.md` — per-shot storyboard template.
- `knowledge-base/lessons-learned.md` — mistakes, fixes, patterns, evaluation results.
- `frames/` — inspection frames and contact sheets for L1-L7.

## Rendering on this machine

- CPU-only (4 vCPU, 7.7 GB RAM). Keep renders short; 720x1280 for exercises, 1080x1920 for finals.
- `/tmp` is only 512 MB: set `TMPDIR` and all frame caches inside the workspace (e.g. `TMPDIR=$PWD/.cache python3 render_all.py l1`).
- Remotion 4.0.548: `<workspace>/remotion-studio`. HyperFrames 0.10.10: `<workspace>/hyperframes-studio` (2 workers; fix Chrome cache with `chmod go-w <home>` + `hyperframes browser ensure --force` if refused).
- Voiceover: your TTS provider and voice, async flow + poll. Generate once; never regenerate to retry. Captions: faster-whisper in `<workspace>/tools/whisper-venv`, word timestamps, cleaned to the script.

## Known gaps (honest)

- Only L3 of L1-L7 hit the 90/100 target; L8 scored 84. See `knowledge-base/lessons-learned.md` for the per-exercise fixes still open.
- `src/` components typecheck and pass a smoke test but were never visually rendered to frames; the SVG fallback mascot and the jointed rig proportions are unconfirmed visually.
- Exercises were rendered with PIL+ffmpeg, not the Remotion/HyperFrames CLIs; a CLI-based render pass is still untested for this skill.
- Mascot blink in `Mascot.tsx` is a whole-sprite vertical squash (no closed-eye sprite exists); run-phase foot-pin math is finite-output checked only.
- The transparent-BG re-render of Episode 07 (`episode-07-mascot-v2.mp4`) was in progress by a separate agent and did not exist at the time of writing.
