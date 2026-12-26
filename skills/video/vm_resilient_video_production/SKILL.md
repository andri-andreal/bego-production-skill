---
name: vm_resilient_video_production
description: Build long videos on a VM that can restart at any time so work survives, installs stay in place, and renders finish.
---

# Build Videos That Survive a VM Restart

## Keep everything in the workspace

- Store every input, script, voiceover, caption file, renderer, and tool install under `<workspace>` because only that directory survives a VM replacement.

- Install command line tools under `<workspace>/tools` and never rely on a global install because a global install disappears when the VM is replaced.

- Use the workspace copy of Codex at `your Codex install` and the workspace copy of Claude at `claude` for command work.

- Point `TMPDIR` and every frame cache into the workspace because `/tmp` is wiped on a restart and holds only 512 MB.

- Keep no working file in `/tmp` that you cannot recreate in seconds.

## Checkpoint before each long step

- Generate the voiceover once, save it under the episode folder, and never regenerate it to retry a render.

- Transcribe the voiceover and save the captions beside it before you build any scene.

- Save the script, the storyboard, and every sprite path in the episode folder before you start rendering.

- Check that each saved file is larger than zero bytes before you use it because a restart can leave a zero byte file behind.

- Record the last completed step in a short status file in the episode folder so a new session can resume without asking the user what happened.

## Render directly in short bounded runs

- Render long videos yourself in the foreground instead of handing a long render to a background agent that can die mid render.

- Render one scene at a time when a full render takes more than a few minutes so a restart loses at most one scene.

- Join finished scenes with FFmpeg instead of re-rendering the whole video after one scene fails.

- Extract the first and last frames of a rendered file and view them before you report a delivery.

- Allow at most two re-renders of one scene and record the specific fix between them instead of re-rendering blindly.

## Recover after a restart

- List the episode folder first after a restart and mark each file as present, zero bytes, or missing before you regenerate anything.

- Reuse every surviving voiceover, caption file, script, and rendered scene and regenerate only what is missing or zero bytes.

- Re-check the executable bit on helpers in the workspace after a restart and run a helper with `python3` when its executable bit is gone.

- Re-check that each installed tool still runs from its workspace path before you start a new render.

- Tell the user what survived, what was lost, and what you will rebuild before you rebuild it.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Split a long video into per-scene renders and join them when a single render keeps dying.

- Keep the fast PIL and FFmpeg per-frame path for iteration and save the Remotion render for the final pass.

- Confirm the first deliverable with the user before a long build when the brief is large so a restart does not waste a full unscoped render.
