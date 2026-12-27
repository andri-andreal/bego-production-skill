# Motion Design and Character Animation — Usage

Skill home: `<workspace>/custom-skills/motion-design-animation/`

## For another agent: start here

1. Read `SKILL.md`, including its list of common mistakes.
2. Read the research file for the technique you need (`research/`).
3. Import the system from `src/index.ts` (TypeScript/Remotion).
4. Fill in `templates/storyboard.md` before building.
5. Render, then run the visual quality gate in `SKILL.md` and score honestly. Target 90/100.

## Layout

- `SKILL.md` — the skill itself.
- `research/` — 8 docs, 12,798 words (12 principles, rigging/FK/IK, walk/run, lip sync, cinematography, colour/lighting, pacing, sources).
- `src/` — TypeScript/Remotion system (2,482 lines, `tsc --noEmit` clean): `types.ts`, `easing.ts`, `character/Mascot.tsx`, `character/Rig.tsx`, `motion/motions.ts`, `expressions.ts`, `lipsync.ts`, `camera.ts`, `index.ts`, plus `src/README.md`.
- `templates/storyboard.md` — per-shot storyboard template.

## Rendering on this machine

- CPU-only (4 vCPU, 7.7 GB RAM). Keep renders short; 720x1280 for exercises, 1080x1920 for finals.
- `/tmp` is only 512 MB: set `TMPDIR` and all frame caches inside the workspace (e.g. `TMPDIR=$PWD/.cache`).
- Remotion 4.0.548: `<workspace>/remotion-studio`. HyperFrames 0.10.10: `<workspace>/hyperframes-studio` (2 workers; fix Chrome cache with `chmod go-w <home>` + `hyperframes browser ensure --force` if refused).
- Voiceover: your TTS provider and voice, async flow + poll. Generate once; never regenerate to retry. Captions: faster-whisper in `<workspace>/tools/whisper-venv`, word timestamps, cleaned to the script.

## Known gaps (honest)

- The original practice renders are not included here. Of eight, only one hit the 90/100 target; the full 55 s episode scored 84.
- `src/` components typecheck and pass a smoke test but were never visually rendered to frames; the SVG fallback mascot and the jointed rig proportions are unconfirmed visually.
- Those practice renders were made with PIL+ffmpeg, not the Remotion/HyperFrames CLIs; a CLI-based render pass is still untested for this skill.
- Mascot blink in `Mascot.tsx` is a whole-sprite vertical squash (no closed-eye sprite exists); run-phase foot-pin math is finite-output checked only.
