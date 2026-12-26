---
name: social_publishing_slate_check_amendment
description: Corrects the social publishing skill so suggestions check the existing slate, chosen slots are explained with destinations and bound to any date stated in the content, extras are offered at the earliest extra time, and tomorrow gaps are reported with proposed fills.
---

# Content Slate Schedule Check

## Check the current slate first

- Apply this correction whenever you suggest material, fill empty slots, present or confirm what is planned for one or more social accounts, or list the accounts themselves.

- Find the connector that holds the scheduled posts with `muse.connector_search`, read its doc, and list the posts already scheduled or currently publishing for every account in scope before you suggest anything new.

- Cover the target day and the neighbouring days when a topic could repeat across them, such as a launch video scheduled tonight and a suggestion for tomorrow.

- Compare each suggestion against the scheduled titles and topics, work already in production, and posts that ran recently for that account.

- Drop a suggestion that duplicates scheduled or running content unless the user asked for a follow up, and name the collision when you drop it.

- Say plainly when you cannot read the schedule and qualify the suggestions as unchecked instead of presenting a slot as empty.

- State the account you assumed when a request for material does not name one and more than one account is active, or ask which account the user means.

## Choose and explain the slot

- Apply this correction whenever you pick a slot the user did not name, including a bare instruction to schedule a finished post.

- Tell the user the chosen day and time in the report, and say why that slot. Name what occupies the nearer slots for that account, including mirror accounts that are already full when no mirror is added.

- Separate baseline fills from extras. Fill an empty baseline slot with evergreen material stocked ahead, and treat a post the user just commissioned outside that stocked baseline as an extra that can run at the earliest sensible extra time, such as the next morning, on top of the baseline.

- Never park such an extra in a far empty baseline slot days later without first offering the nearer extra time and naming what already runs then. Commit the far slot only when the user picks it.

- State the destination accounts explicitly, including when a post goes to one account only, so the user never has to ask where it will post.

- Extract any date, prices as of date, sale window or deadline stated inside the content itself before choosing the slot. A post that states its figures as of a named day publishes that day, and moving it later means rewriting the stated date and rechecking the figures first, never scheduling it a day late with the old date still in the video.

## Present the slate by account

- Present the slate as a list grouped by account so the user can read it account by account.

- Show the scheduled time in the user timezone beside each scheduled post and keep scheduled posts separate from new suggestions.

- Name every account in scope that has nothing scheduled and nothing suggested, so an empty account is never left for the user to discover.

- Distinguish why an account is empty instead of listing every gap as simply empty. Separate no material exists, a preview or draft is ready but unscheduled, the post is scheduled on some accounts with a mirror missing, and the account is intentionally empty under its cadence. Name the ready material beside an unscheduled gap.

- When you report a day's slate or confirm scheduling for accounts on a daily cadence, check the next day's coverage for every account in the same pass. Present tomorrow's gaps classified the same way as today's, with a brainstormed fill proposed for each gap, so the user approves fills instead of discovering in the evening that most accounts have nothing for tomorrow.

- Carry the full grouped list in the same message that confirms scheduling or answers what is scheduled. Show account, title, time and destination accounts for each post. A summary that everything is scheduled except a few accounts is not the list and forces a follow up.

- Group an account inventory by platform with the account handle or name under each platform, and give the count per platform when the total matters. Do not answer a what accounts question with brand names alone.

- End with the exact accounts and slots that still need a decision from the user.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Offer one strong suggestion per empty account first and add extra options only when the user asks, so approval stays a short pick by account and slot.

- Reuse a scheduled topic for a different account only when the angle is adapted to that account and the reuse is stated in the list.
