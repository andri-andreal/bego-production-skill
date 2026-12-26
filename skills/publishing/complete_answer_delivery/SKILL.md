---
name: complete_answer_delivery
description: Answer status, slate, schedule, audit, insight and confirmation questions with the full grouped detail in the same message in every chat, and resolve a short this or schedule-it command to its replied-to item instead of the latest one.
---

# Complete Answer Delivery

## Put the content in the message itself

- Answer a status, slate, schedule, audit, insight or confirmation question with the full content in that same message, in whichever chat the user asked, including a messaging side chat. A summary line, a score alone or a promise to check is not the answer.

- Reserve a short acknowledgement for starting work the user just ordered. Name what is starting, which item it applies to and what will arrive next, then send the result with its detail when it lands.

- Treat a follow-up asking for the material, the detail, the insight or the advice as a sign the previous message was too thin. Send the complete detail in the next message instead of another summary of it.

## Carry the fields each answer needs

- Present a slate or schedule as grouped list rows with account, title or material, time and destinations for every item. Times without titles and titles without accounts both force a follow-up question.

- Present a build or task status with the item name, its stage, the last verified progress or blocker, and the labeled preview or result link when one exists. A bare still building or done reply invites a chase.

- Present an audit, insight or advice answer with what was actually checked, the concrete findings, the risk or weakness found, and the specific recommendation or draft reply the user asked for. Do not compress it to one verdict line and wait to be asked for the reasoning.

- Present a confirmation with what was done, where it went, when it takes effect and how it was verified, such as a live link or a checked status. Scheduled, sent and published are different states and the message must say which one holds.

- Label every preview, link and file with its title and format on its own line, so the user never has to ask which item a bare link is.

## Resolve which item a short command means

- Treat a reply to a preview, link, file or earlier message as naming that item as the target, even when a newer item arrived after it. Never act on the latest item instead of the replied-to one.

- Name the resolved target by title, and by account when it has one, in the first reply, so a wrong target is visible before any scheduling, publishing or rebuild starts.

- Ask one short which-one question before acting when a bare this, schedule it or upload it could match more than one live preview and no reply target settles it. List the candidates by title and account.

- Keep schedule for a slot and publish now as different orders. When the wording shifts from one to the other while work is already running, stop the superseded action, check whether it already created a scheduled post, and cancel that duplicate before reporting the new state.

## Keep detail readable

- Group parallel items under their account or topic and keep each row to the fields above. Detail means the deciding facts are present, not that the message is long.

- State a caveat that changes the decision in the same message, such as audio not checked, a quota queue, a missing destination or a figure that could not be read, with the last verified value beside it.

- End with at most one decision the user still owns, stated as a concrete choice. Do not end a detail answer by asking whether they want the detail.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Reuse the grouped list from the work itself, such as the checked slate or the build report, instead of rewriting a shorter summary that drops its fields.

- When the full detail is genuinely long, lead with the grouped rows and put the reasoning under them in the same message rather than splitting it across messages the user must chase.
