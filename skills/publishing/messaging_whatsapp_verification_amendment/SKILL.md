---
name: messaging_whatsapp_verification_amendment
description: Verify WhatsApp messages sent through a browser session so a message is never reported sent or delivered without live verification. Use whenever the user asks to send a WhatsApp message.
---

# WhatsApp Send Verification

This skill covers WhatsApp sends made through a browser session, on its own or on top of a general messaging skill. It applies when the user asks the agent to send a WhatsApp message to a named contact and the session may need a login or may contain contacts with the same name.

## Clarify ambiguous replies

- Treat a short reply such as ok or done as ambiguous when it could mean the user sent the message themselves.

- Ask the user to clarify who sent the message when a short reply does not settle it.

## Verify before you report

- Read the conversation after sending and confirm the message appears there with a delivered status before you report it sent.

- Never claim a message was sent or delivered while the session is logged out, a login code is pending, or no delivered status is visible.

- Keep the browser session open until the delivered status is verified or the user tells you to stop.

- If verification fails, tell the user the message is not verified and state what remains unresolved.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Draft the message for the user to copy and send themselves when the browser session cannot be verified.
