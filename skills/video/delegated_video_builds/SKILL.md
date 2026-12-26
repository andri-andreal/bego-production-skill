---
name: delegated_video_builds
description: Delegate video rendering to the named builder, verify it actually ran, check its usage limit, and report builder, quota and status without being chased.
---

# Delegated Video Builds

## Delegate the render

- Follow this skill over the render it yourself line in vm_resilient_video_production for who renders a video. That skill still governs workspace storage, checkpointing, and restart recovery, and its foreground rule is met by running the delegated builder in bounded foreground runs you monitor, never as an unmonitored background agent.

- Delegate every video build and rebuild to Claude Code at `claude` by default instead of rendering with your own renderer. Use another builder such as Codex or MiniMax Code only when the user directs that test or switch.

- For a non-interactive Claude Code run, pass `--permission-mode acceptEdits` and `--allowedTools "Bash,Read,Write,Edit,Glob,Grep"` after the prompt so it does not stall asking for file and tool permissions.

- Close standard input for every background or non-interactive builder run, with `</dev/null` or the equivalent for that runner, so a builder waiting for input cannot hang silently instead of building. This applies to Codex and any other command line builder, not only Claude Code.

- Write the build brief to a file in the episode folder under `<workspace>` before you start so the brief, inputs, and outputs survive a VM restart.

- Run the delegated build in bounded foreground runs and checkpoint each finished scene so a restart loses at most one scene.

- Never silently substitute your own renderer when the delegated build fails or stalls. Tell the user what failed and ask before changing the rendering route.

## Verify it actually ran

- Check the delegated run output and the episode folder for new or changed files before you claim the build started, progressed, or finished.

- Treat silence from a delegated build as unknown, not as death or success. Check the live process and output files before you stop, restart, or report on it.

- Verify progress before you call a build rendering or progressing. Check recent evidence such as process activity, the output log timestamp and new or changed files. A live process with no activity and no new output is stalled or unknown, never rendering, so investigate, restart it correctly or report the stall plainly.

- Extract the first and last frames of the rendered file and view them before you report a delivery.

- Name the builder and model in the message that starts a build and again in the delivery message, without waiting for the user to ask. When the builder changes mid build, name the new builder and the reason in that same message.

- Correct the record at once if a build used a different route than the one requested.

## Check the builder limit before it bites

- Check the actual usage limit before a long build and when the user asks whether the limit is safe. Capture the token and usage figures from the builder log or usage screen as part of finishing every build, so the delivery message already carries them and a token question is never answered not recorded. Never infer that the limit is safe from the absence of an error so far.

- For Claude Code, enter the interactive session from `claude` and type `/usage`. Read the five hour percentage, the weekly percentage, both reset times and whether usage credits are on.

- For MiniMax Code, read `/usage` in the interactive mcode session. Read the weekly and five hour percentages, the reset time and the untouched credit balance.

- Warn the user before starting when the remaining window plainly risks a cutoff mid build, and offer the choice of waiting for the reset or switching builder. Start on the route the user picks.

- Report usage as one set of facts together. Name what was built, the builder and model, the token total with cache separated from fresh input and output when the log shows it, and the weekly percentage before and after with the change between them.

- Say plainly in that same message when a figure cannot be read, such as a usage screen reporting itself unavailable, and give the last verified figure beside it. Never send a bare token total with no weekly change, no builder and no named build.

## Report status without being chased

- State the queue order and what is building now when more than one video is in progress.

- Send a short status update at each build milestone and whenever a build stalls, fails, or finishes, without waiting for the user to ask.

- Answer a status question with the build name, its stage and the last verified progress or blocker in that same message. A bare still rendering or still building reply is not a status report and invites the next chase.

- Send the direct labeled preview link in the same message that reports a finished video, and resend it at once when the user asks where it is.

- Confirm which video and which format a correction applies to before you rebuild when more than one build is in flight.

- Work the one build the user points at when several are in flight and they say this one first or focus on this. Do not interleave other builds, proposals or slate questions into that thread until it is delivered or the user switches.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Sample the first episode or first video of a new format and get it approved before you queue the rest of the batch.

- Split a long delegated build into per-scene runs and join the finished scenes when a single run keeps dying.
