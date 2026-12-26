---
name: social_publishing_slot_count_amendment
description: Corrects the social publishing skill so scheduling verifies exactly the approved number of posts per account and slot, same day platform upload quota risk is counted before stacking mirrors, and publication is verified instead of assumed from scheduling.
---

# Scheduled Slot Count Check

## Count the slot, not just the post

- Apply this correction whenever you schedule, replace, or verify a scheduled social post.

- List every post already scheduled for the target account and time before you create a new or replacement post, and keep each post id you find.

- Give the scheduling step to one owner only. Never let two parallel workers each create the post for the same account and slot.

- Compare the post ids across every report that comes back for the same slot before you relay any of them. Treat two different post ids claimed as scheduled for one slot as a duplicate until a live list proves otherwise.

## Verify the approved count before reporting

- After creating or replacing a post, list the scheduled posts for that account and time again instead of reading back only the new post id.

- Count the scheduled posts per account and destination at that time. Report the slot as verified only when the count matches what the user approved, which is one post unless the user asked for more.

- Check that the post being replaced reads as canceled in the same list, and that no second scheduled post carries the same title or media at that time.

- Report the kept post id, the account, the time, and the count you found, so the verification claim shows its scope.

## Verify it actually published

- Treat scheduled as a plan, never as published. When you report what runs today or tonight, and at the first check after a slot time, read the live status and permalink for each destination before saying a post is out or due out.

- Count the uploads already made and scheduled on the same platform account that day, including mirror and extra posts, before stacking more posts or a long form video on that account. Warn about a daily upload quota risk and propose spacing or priority order before committing the stack. State an exact quota only when a live source shows it.

- Report a publish failure in one message with what did not publish, the platform cause in plain words, what used the quota or caused the block, the retry or reset time when known, which upcoming posts are affected, and the proposed move. A one line cause that needs two follow up questions is not a failure report.

## Handle a duplicate at once

- Tell the user in the same turn when the count is above what was approved, naming every post id at the slot and whether their title, media, and destinations match.

- Ask which post to keep before canceling one, unless the user has already told you to keep one and remove the rest.

- Cancel only the extra post id, then list the slot again and confirm the kept post is still scheduled and the count is back to the approved number.

- Say plainly when you cannot list the slot, and qualify the result as unverified instead of repeating a worker report as verified.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Record the approved post id in the episode or campaign folder after scheduling, so a later rebuild or replacement starts from the one live id instead of creating a second post.

- Reuse the slot count check for a whole day of scheduled posts before reporting a slate as verified, grouped by account.
