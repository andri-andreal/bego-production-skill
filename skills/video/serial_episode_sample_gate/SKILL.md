---
name: serial_episode_sample_gate
description: Gate a new video series or new visual style on an approved episode 1 sample, with a real story synopsis, a verified searchable style name and visible people, before building the remaining episodes.
---

# Serial Episode Sample Gate

## Present the story before building

- Give a synopsis as the story itself when the user asks what a proposed series is about or asks for a synopsis, covering the premise, the central conflict, how it escalates and how it ends.

- Add an episode breakdown only after that story synopsis, or when the user asks for the episode list itself. A title, a one line premise or an episode list alone does not answer a synopsis request.

- Confirm the story before recommending a style or starting a build when the series is new, unless the user has already chosen both, so style work never runs ahead of a story the user has not accepted.

## Choose a style the user can find and judge

- Check which styles the account and its currently running or scheduled series already use before recommending one, and leave a style already in use out of the options unless the user asks to reuse it.

- Verify each recommended style in the actual style catalog or local install before naming it, and give the exact searchable gallery display name together with its slug when the two differ. Never present a slug as the gallery name.

- Describe what the viewer will actually see in each option, including whether people appear full body, as silhouettes, in first person point of view, or not at all, and whether the scene is mostly empty space. A style name alone does not let the user judge fit for a story about people.

- Stop and recheck the catalog when the user cannot find a named style, and correct the name before any build starts. Do not build in a style whose identity is still unresolved.

## Build episode 1 as the sample

- Build only episode 1 first whenever the series, the style or the builder route is new to the account, even when the user says to build all episodes. Say plainly before starting that episode 1 is the sample and the rest wait for approval of its preview.

- Treat approval of the story, the style name or the plan as approval to make the sample only. It is not approval of the rendered style, and it does not release the remaining episodes.

- Skip the sample gate only when the user explicitly waives it after being told the remaining episodes would be built before the rendered style is approved. A general instruction to build everything is not that waiver.

- Name the builder up front before the sample build starts. When the usual builder is unavailable or has hit a limit, say so and get approval for the substitute route before building, instead of letting the user discover the substitution by asking.

- Redo only the episode 1 sample when the user rejects the style, keeping any approved voice or script assets. When a batch was built under an explicit waiver, ask before rebuilding or deleting the later episodes, unless the user has already ordered it.

## Check and send the sample

- Extract and view frames from the start, middle and end of episode 1 before sending the preview, and confirm the people the narration names are clearly visible in the way the chosen style promised.

- Hold the sample as failing when a story about people renders as empty rooms, an empty point of view corridor or a small silhouette, unless the user approved that treatment knowingly. Report the gap and fix the sample instead of presenting it as ready.

- Confirm the finished sample still matches the approved synopsis and style description, and name any drift in the delivery message rather than relying on a quality score to carry it.

- Send the checked episode 1 preview with the exact gallery style name, the builder that actually rendered it and the honest limits of that cut, then wait for the user to approve both the story and the rendered style before building episode 2 onward.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Show one still in each style beside the episode 1 sample when two styles are close, so the user compares rendered people and framing instead of names.

- Keep the approved episode 1 frames, gallery name, slug and builder in the series folder so later episodes and rebuilds match the sample the user actually approved.
