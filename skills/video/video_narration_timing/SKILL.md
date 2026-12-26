---
name: video_narration_timing
description: Align narration to visuals in fixed duration videos and add narration to an existing dialogue video without covering the original conversation.
---

# Video Narration Timing

## Budget the narration before you render

- Generate the voiceover first and measure its total duration before you build any visual timeline.

- Compare the total voiceover duration with the time actually available for narration and keep a small margin for the opening and closing beats. In a video that already has dialogue, that available time is the non-dialogue sections only, not the full runtime.

- Cut narration words or extend the video duration when the voiceover total exceeds the video duration.

- Never trim pauses or silence between sentences to force a long voiceover into a short video.

- Never speed up the voiceover to fit the duration.

## Align each segment to its visual

- Transcribe the voiceover and record the start and end time of every narration segment.

- Place each segment only over the visual it describes and start it only after that visual appears on screen.

- Play the voiceover as one continuous track with a single small offset only when the segments do not need separate placement and no original dialogue has to stay clean.

- Use a 0.5 second offset after a visual change before its narration starts when a single track fits the video.

- Never let a segment cross into the next visual or start while the previous visual is still on screen.

## Add narration to a video that already has dialogue

- Map the existing dialogue and conversation segments with their start and end times before writing any added narration.

- Place added narration only over non-dialogue sections. Never talk over, duck under or caption over the original talking parts unless the user explicitly asks for that treatment.

- Keep the original dialogue at full volume and leave its wording, on-screen text and closing card intact when the request is only to add narration.

- Treat a dialogue stretch as intentional content, not a silent gap to fill. The gap rules below apply to narrated sections, not to conversation the viewer is meant to hear clean.

- Report the dialogue window you protected, with its times, in the delivery message so the user can check that no narration covers it.

## Check gaps and overlaps before delivery

- List every segment with its start time, its end time, and the visual it belongs to before the final render.

- Reject the timeline when any segment overlaps another segment or starts before its matching visual.

- Check the waveform for silent gaps in narrated sections and flag any music only gap longer than 0.5 seconds.

- Fill a flagged gap in a narrated section with a short narration line that matches the visual or move the visual to meet the narration. Never fill an original dialogue stretch this way.

- Check the final mix by listening to the voiceover against the visuals and record any segment that still leads or lags its visual.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Split a crowded visual into two shorter visuals when one narration segment covers two ideas.
