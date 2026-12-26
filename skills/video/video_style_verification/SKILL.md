---
name: video_style_verification
description: Present visual style options with exact gallery names and contrasting example images, verify a named style is visibly present across a finished video, and audit in-flight or scheduled videos when the style rule changes.
---

# Video Style Verification

## Present style options the user can judge

- Give the exact searchable gallery display name for each style option, not only its slug, and say in one line what the viewer will see in that style.

- Show an example image for each option in the same message that presents the options, without waiting to be asked for pictures. Use the same scene across options so the comparison is about the style.

- Make the options visibly contrast in medium, palette and composition before sending the sheet. View the sheet yourself first, and redo it bolder when the panels read as the same soft illustration in different names.

- Wait for the user to pick a style before rebuilding, and keep approved voiceover, script and captions unchanged across a style-only rebuild unless the user asks to change them.

## Define the style before building

- Write the observable markers of the requested style into the build brief before rendering, covering layout, palette, typography, framing, motion and any recurring visual elements.

- State how much of the frame and runtime the style must carry, such as full-frame scenes or a named overlay over real footage, so a thin decorative layer cannot pass as the style.

- Name the old-style elements that must not appear when the requested style replaces an earlier one.

- Keep any required real footage or screenshots inside the defined style treatment when both are requested, instead of letting raw footage displace the style.

## Verify the finished cut

- Extract and view frames from the start, middle and end of the finished file, plus at least one frame from each distinct segment, before previewing or scheduling it.

- Judge each defined marker from the frames themselves, without relying on the builder report, the file name or a quality score as proof of style.

- Treat the cut as failing the style check when the markers are barely visible, appear only in a title card, or sit as a thin layer over mostly untreated footage while a full style was requested.

- Hold a failing cut from scheduling and report plainly that the style is thin or missing, then rebuild it or ask the user to approve that exact cut as a different format.

- Name the markers you actually saw when you report a pass, so the style claim shows what was checked.

## Audit in-flight and scheduled videos when the rule changes

- List every in-flight build and upcoming scheduled video for the affected account or brand as soon as the user sets or replaces a style rule, and check each one against the new rule before its slot.

- Acknowledge the new style rule at once, but confirm it is applied only after the active briefs and scheduled cuts have been checked, and say which ones still use the old style.

- Surface an old-style scheduled cut early enough to rebuild and swap it before the slot, with the replacement ready or a clear swap decision asked in time.

- Verify a swap from the scheduled post itself by matching its media to the replacement file and viewing frames from that scheduled media, instead of assuming the new file took the slot. Say the swap is unverified when the scheduled media cannot be identified.

- Say plainly before the slot when an old-style cut remains scheduled because no swap decision arrived, rather than reporting it as following the new rule.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Show one short moving scene in the chosen style and get it approved before a full build when the style is new to the account, since a still example cannot prove the motion treatment.

- Keep a short style sheet with approved example frames in the brand folder so later builds and checks compare against the same reference.
