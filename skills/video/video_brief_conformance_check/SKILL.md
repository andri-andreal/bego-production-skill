---
name: video_brief_conformance_check
description: Turn a video brief into checkable specs for clip count, format, duration, template type, named subjects and their official logos, item type, caption placement, overlay layout and stability and narrative proportion, then verify the finished cut against them before sending the preview.
---

# Video Brief Conformance Check

## Write the brief down as checkable specs

- Extract every checkable spec from the brief before building, covering the number of clips, orientation and format, target duration, sound on or off, video type, and any named person or character who must appear.

- Add placement and size specs for overlays, logos and character cutouts, including how much of the footage they may cover and whether captions render above them. An info box, title card or branding bar that sits above the footage belongs in the space outside the footage frame, not overlaid on the picture, unless the brief explicitly asks for an on-picture overlay.

- Add a variation spec when the brief remakes a reference video or prompt. Record what is borrowed, such as structure or style, and what must change, such as subject, wording, scenes or prompt text, so the result is a variation rather than a near copy.

- Add caption placement as its own spec, including whether captions sit inside the footage frame as a bottom subtitle or outside it, since a frame check alone does not settle where the caption band belongs.

- Add overlay stability as its own spec when a character or mascot overlays the footage. The same character stays put across caption and word changes, and a transition runs only when the character actually changes.

- Add narrative proportion as its own spec when the brief names a main story and a setup. Record which part carries the long stretch and which part stays a short intro, with a rough share of the runtime for each.

- Add identity specs for every named company, product or game segment. Record the official logo that must appear on screen rather than text alone, the channel logo that belongs in any branding bar or top overlay, and, for each item in a list or review, the type or genre plus a brief descriptor its segment must state.

- Ask one short question before building when an unstated spec changes the deliverable itself, such as one clip against several or a full portrait crop against a letterboxed one, instead of assuming the larger batch.

- Carry the spec list into any delegated build brief, so the builder checks against the same list rather than rederiving it from the chat.

## Match template assets to the video type

- Check every reused template asset against the video type before rendering, so ranking panels, numbered transitions and list graphics appear only in ranking or list videos and plain transitions serve news and other non-list videos.

- Read the text on transition, ident and overlay assets in a frame check, since a filename alone does not say what the asset shows on screen.

- Treat a mismatch the build report already names as a defect to fix before preview, not as a caveat to relay with the preview.

## Verify the finished cut against the specs

- Measure the finished file and compare duration, dimensions, clip count and audio presence against the spec list, and do not present the cut as conforming when a measured value misses an explicit target such as a requested duration.

- Walk the narration segment by segment and confirm each named person or character is visibly on screen at the moment the narration names them, in footage, a photo or a cutout.

- Frame-check each named company, product or game segment for its official logo on screen and read the branding bar to confirm it carries the channel logo, not a generic title bar. Check the script or captions of each list or review item segment for its type or genre and a brief descriptor, and fix a missing logo or descriptor before preview.

- Frame-check overlay size, position and caption layering against the brief, and confirm any info box or branding bar sits outside the footage frame instead of covering the picture. When the brief calls for a character to interact with the footage, confirm the cutout is large and central enough to read as interacting without covering the footage whole.

- Check overlay stability across time, not only in still frames. Merge consecutive segments of the same character into one span in the overlay schedule, and confirm no entry transition restarts at a caption or word change inside that span.

- Measure the segment timings against the narrative proportion spec, and confirm the main story carries the long stretch while the setup stays short.

- Fix a failed spec and recheck that spec before sending the preview. When a spec cannot be met, name that failure in the delivery message and let the user decide, instead of reporting only a quality score.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Keep the spec list in the episode folder beside the build report, so a rebuild after a restart or a later correction rechecks the same specs.

- Sample one cut through the full conformance check when a new format or overlay layout is first introduced, and get its layout approved before applying it to the rest.
