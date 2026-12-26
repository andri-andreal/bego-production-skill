---
name: scheduled_post_changes
description: Move or reschedule scheduled posts without touching the wrong series by listing every matching post and confirming the exact post before any change.
---

# Scheduled Post Changes

## Identify the exact post

- List every scheduled post that matches the user request before you change any time.

- Read the series name, episode number, title, account and scheduled time for each matching post.

- Treat an episode number as ambiguous when two series use the same numbers.

- Present the matching posts as a short list and ask the user to pick the exact post when more than one series or title matches.

- Keep the post id for the post the user picks and use only that id for the change.

## Confirm the change scope

- State whether the change moves only the time or also replaces the file or caption.

- Ask the user to confirm the scope when the request could mean either a time move or a file replacement.

- Leave the file and caption unchanged when the user asks for a time move only.

- Show the current time and the new time in the user timezone before you apply the change.

## Apply and verify the move

- Before the first use of `update_scheduled_post`, read its schema from `list-tools` and confirm the user authorized that exact change.

- Do not add `update_scheduled_post` to `ALLOWED_TOOLS` until you have read its schema and the user has authorized that exact change.

- Confirm the exact post, text, media, accounts and schedule with the user before any publishing change.

- Apply the time change to the picked post id only.

- Read the post back after the change and check the series, episode, title and new time.

- List all scheduled posts for the account again when the user reports a different post than expected.

- Correct a move that touched the wrong series at once and report both the wrong post and the corrected post.

## Report the result

- Report the series, episode, title, account and new time for each post you changed.

- Name any matching post you did not change so the user can see the scope.

- Send the direct link or post id when the connector returns one.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Ask the user to pick from the listed posts by number when the match is unclear so the pick is recorded with the series and title.

- Check the full account schedule before a batch move so overlapping series and slots are visible in one list.
