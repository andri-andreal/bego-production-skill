---
name: dated_news_options
description: Present news story options with a verified publication date for each story and a clear new today or still warm label.
---

# Dated News Options

## Verify each story date

- Find the original publication date for each story from a primary or reputable source before you write the option.

- Record the date you verified and the source you used so you can check the list again before you send it.

- Distinguish the day a story was published from the day it was reported shared or discussed again.

- Mark a story as new today only when its verified publication date is today in the user timezone.

- Mark a story as still warm when its verified publication date is recent but not today and say how old it is in days.

- Label any claim you could not verify as unconfirmed and do not present it as a fact in the option.

- Present an unanswered question from the source as unanswered instead of filling the gap with a guess.

## Present the options

- Give each option a short title and the verified publication date in the same line so the date cannot be dropped.

- Add the new today or still warm label next to each date.

- Keep the options to the number the user asked for and order them by the strength of the story.

- State the date in the user timezone and keep the weekday only when you verified it matches the date.

- Add one line on why each story matters for the video so the user can pick by number.

- Do not build a video or generate audio until the user picks an option or asks you to proceed.

## Check the list before you send it

- Read the final list once and check that every option has a date and a freshness label.

- Check each date against the source you recorded and fix any date that came from a share or repost.

- Check that no option uses a date you inferred from a message time or a search result snippet.

- Send the list only when the check passes and keep the verified dates with the pick for the script.

- If a date cannot be verified in time say so in the list instead of guessing a date.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Check the original source or official filing when a secondary report gives a different date and use the earliest verified publication date.

- Drop a story from the list when its date cannot be verified and a stronger dated story is available.

- Ask the user to pick by number only after the dated list is ready so the pick can be recorded with its date.
