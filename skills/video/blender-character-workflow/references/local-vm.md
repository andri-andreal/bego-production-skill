# Local VM addendum (Muse machine, verified 2026-12-19)

Upstream: https://github.com/icesixgod/awesome-astra-blender-characters
(MIT, skill `blender-character-workflow`, cloned at
`<workspace>/tools/awesome-astra-blender-characters/`). This copy lives in
`<workspace>/custom-skills/blender-character-workflow/` so it survives VM
replacement; `~/.agents/skills/` (Codex) and `~/.claude/skills/` (Claude Code)
symlink to it. Re-create symlinks after a VM replacement:

```bash
ln -sfn <workspace>/custom-skills/blender-character-workflow ~/.agents/skills/blender-character-workflow
ln -sfn <workspace>/custom-skills/blender-character-workflow ~/.claude/skills/blender-character-workflow
```

## Blender on this machine

- Binary (not on PATH): `<workspace>/tools/blender/blender-4.5.17-linux-x64/blender`
  (Blender 4.5.17 LTS, verified `--version`).
- Headless only: `blender -b --factory-startup -noaudio --python script.py -- args`.
  No GUI, no viewport screenshots, no Blender MCP — drive everything via
  `bpy` scripts and judge results from rendered stills (contact sheets).
- **Render engine: Cycles CPU only.** Eevee and Workbench fail headless here
  (no GPU/libEGL), verified 2026-12-19. Cycles CPU rendered 256×256 @16
  samples in ~2.3 s. For grey-model multi-view checks use 512×512, 16–32
  samples, denoising on; reserve higher samples for final stills. A full
  1080×1920 frame at production quality took 45–52 s/frame in earlier tests —
  character *stills and turntable checks* are fine, character *video* is not;
  use the Wrong Nebula pipeline (Sculta/Hullyeah/BoneDry/Jolteon) or MiniMax
  H3 for moving characters.
- Helper: `scripts/multiview_grey.py` renders front / left / right /
  three-quarter / top grey-model views from a `.blend` (or a built-in test
  head) with fixed ortho cameras — use it for the skill's grey-model gate
  instead of improvising cameras each time.
- Env check: `scripts/check_env.sh` prints Blender version + engine test.

## Nine-view references without `imagegen`

The upstream skill assumes an `imagegen` skill; it is not installed here.
Substitutes, in order of preference:

1. Muse image generation/editing (media tools) — one call per view, same
   reference image + character constraints, per upstream rules.
2. MiniMax image generation via `mcode` Matrix connector (paid, shared weekly
   quota — ration; ~14% weekly per 40 s H3 video, images much cheaper but not
   free). Only with user go-ahead.
3. Reduced scope with user agreement: front + side + three-quarter only,
   hidden structure marked as design completion (upstream allows adjusting
   view scope explicitly; never silently).

## Scope limits for brand videos

- Upstream is anime/static-illustration head-and-hair focused; full body,
  rigging, animation, printing have guidance but no end-to-end validation.
  Do not promise animated characters from this skill alone — pair with
  BoneDry rigging or H3 if motion is needed.
- Skill text here is an English translation; the upstream original is Chinese.
  Keep invocation name `blender-character-workflow`.
- License MIT for skill/docs/scripts; character reference art rights are
  separate — original characters only for brand videos.
