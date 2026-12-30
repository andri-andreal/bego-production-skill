---
name: scoped_media_cleanup
description: Delete media from a scheduler or storage service only in the exact batch the user approved, honor a narrowed scope immediately, and verify no scheduled post lost its media. Use before any bulk media cleanup, storage-full swap, or test deletion.
---

# Scoped Media Cleanup

## Agree the batch before deleting

- Inventory the candidates first and present the exact count, total size, age range and selection rule, such as oldest first and not used by any scheduled or published post. Delete nothing until that batch is the one the user approved.

- Treat a test cleanup as the smallest batch that proves the route works. Agree its count with the user, and never let a test grow into a general clear-out.

- Exclude anything a scheduled post still uses, anything recently uploaded that a pending swap may need, and anything whose only copy lives in the service being cleaned. Name what was excluded and why.

- Check storage headroom before uploading a large replacement file, so a full store is found before the swap is promised rather than at upload time. Offer deleting replaced media, upgrading storage, or a smaller file as explicit choices, and never compress away quality silently to fit.

## Honor a narrowed scope at once

- Forward any narrowing instruction, such as not many or test only, to the running cleanup immediately and pause further deletions until the worker confirms the new limit. Acknowledging the limit in chat while the original batch keeps deleting does not honor it. Report how many were already deleted before the stop landed, and resume only under the newly agreed count.

- Never turn one approved cleanup into a standing auto-delete rule. Propose such a rule only as a separate decision, and record it only when the user approves that rule itself.

## Verify and report

- Verify after deletion that no scheduled post lost its media and that the deleted items are actually gone, then report the count, total size freed, remaining storage and what was deliberately kept.

- Explain storage terms in plain words when the user asks, such as the full-quality file queued for publishing against the small preview file, before asking them to choose a cleanup.

## Available connectors

- Use your agent's connector and skill search to find other connectors and related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Delete replaced versions at swap time, once the replacement is verified in the scheduled post, instead of letting superseded masters accumulate until storage blocks an upload.

- Keep a local copy list of what was deleted, with sizes and dates, so a mistaken deletion can be restored from the workspace where a copy exists.
