---
name: video_preview_delivery
description: Deliver a finished video preview as a labeled playable link in the same message as the done report, and explain plainly when an upload approval timeout blocks the link.
---

# Video Preview Delivery

## Send the playable preview with the done message

- Send the playable preview as a link in the same message that reports a video finished, gives its quality score or asks the user to approve it. A score, a title or a promise to upload is not a delivery.

- Label each format on its own line with its title, orientation and duration, such as long landscape or short vertical. Never bundle two formats under one unlabeled score, and when the user asks for one format only, send only that one.

- Verify the preview file exists and matches the exact version you are announcing before you send that message, and name the version in the message when more than one cut exists.

- Use a chat attachment only when the user asks for an attachment or the link route is blocked and the attachment route works. Do not substitute attachments for the link by default, since unlabeled attachments are easy to miss or confuse between formats.

- Put the decision you need and the honest limits of the cut in that same message, such as audio that was not ear checked or a builder substitution. Do not make the user ask for the preview before they can judge those limits.

## Say plainly when an upload approval blocks the preview

- State in the same message when no preview link exists yet because an upload approval timed out, expired or was interrupted, and say that the finished file is ready locally. Never compress that state into a bare question about approving an upload.

- Explain what approving a retry does before you ask for it, including that an approval card will appear and that a Muse storage link opens for anyone who has it and expires. Give the exact reply that starts the retry.

- Distinguish approval to upload a preview for the user to watch from approval to publish or schedule the video on a social account, and name the destination of each. Never let one approval question stand for both.

- Check whether an interrupted upload already arrived before you retry it. When the outcome cannot be established, say so and ask before retrying instead of uploading again blindly.

- Treat the user asking where the preview is as the instruction to resend the labeled link, attach it or start the upload retry at once in that message, instead of telling them it is above, telling them to scroll back or repeating the score. The approval card itself is the approval step, so do not ask for the same approval again in chat first.

## Verify the link you hand over

- Send only the link the upload actually returned, with who can open it and when it expires, in the same message as the finished report.

- Confirm the returned link points at the version you announced when several cuts were uploaded in one batch, and label each link with its version.

- When an upload or its check fails and no attachment route works either, say what remains undelivered instead of reporting the video as delivered.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Encode a smaller preview copy beside the master so the preview link stays quick to open, and send the master only when the user asks for it.

- Upload several finished previews in one batch when several links are needed, so one approval covers them all instead of timing out one file at a time.

- Add a contact sheet or thumbnail beside the playable preview when framing needs judging, never as a substitute for the preview itself.
