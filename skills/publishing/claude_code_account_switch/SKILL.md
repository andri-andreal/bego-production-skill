---
name: claude_code_account_switch
description: Switch the workspace Claude Code install to a different account by verifying logout, capturing the fresh login link from the waiting process, and verifying the new login before resuming work.
---

# Claude Code Account Switch

## Confirm the switch before logging out

- Confirm whether the user wants a different account or a fresh login to the same account before you log anything out. Say plainly that a usage limit belongs to the account, so logging back into the same account does not reset it.

- Use the workspace install at `claude` for every auth command, since a global install does not survive a VM replacement.

- Check the current state first with `claude auth status --json`, and report only whether an account is signed in and its plan type when that is verified. Keep account identifiers out of the reply unless the user needs one to tell accounts apart.

- Pause or checkpoint any build that depends on the signed in account before you log out, and tell the user that work waits until the new login finishes.

## Log out and verify before starting the login

- Run `claude auth logout` only after the user confirms the switch, then run `auth status --json` again and verify the signed out state from its output before you start a login. Never start the login on an unverified logout.

- Start one login process with `claude auth login --claudeai` in a session whose output you can read while it waits and whose input you can still write to. The command prints the authorize link to its output and then waits for the code the user gets after authorizing, so a fire and forget background run leaves the link buried in output nobody reads.

- Read that process output on your first check and send the authorize link to the user in the message that reports the login is ready. Never announce that the link is being fetched and then wait for the process to finish, because the process does not finish until the user authorizes.

- Keep exactly one login process waiting at a time. Starting a second one while the first still waits leaves two live links and no way to know which process a returned code belongs to.

## Recover a missing or dead link at once

- Treat the user asking where the link is as the instruction to read the waiting process output immediately and send the link from it, or to restart the login fresh when no link is there. Never answer that the link is still being fetched without having just checked the output.

- Say plainly when the login process produced no link or has died, verify the signed out state again before blaming the link step, and start one fresh login process. A logout that never completed can leave the login with no usable link to give.

- Never resend a link from an earlier, killed or interrupted login process, and never reuse one from before a VM restart, since the waiting process dies with the machine and its link is dead. Generate a fresh link and say the old one no longer works.

## Finish and verify the new login

- Tell the user to authorize with the account they want to switch to, and that the code shown afterwards goes only into the waiting login process. Pass a code the user supplies to that process exactly once through its input, and never store it, repeat it back or write it into a file, note or log.

- Verify the result with `auth status --json` after the code is accepted before you report the switch done, and name only the verified plan type. When the code is rejected or the process has died, start one fresh login and send its new link instead of asking the user to reuse the same code.

- Resume the paused build only after the verified login, and tell the user the build is running again under the new account. When the build cannot resume, say what state it was left in instead of reporting the switch as the finished task.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Wait for the stated limit reset instead of switching when the reset lands sooner than a switch, a fresh login and a resumed build would.

- Switch accounts between builds rather than during one when the timing is flexible, so no render is paused halfway and no checkpoint recovery is needed.
