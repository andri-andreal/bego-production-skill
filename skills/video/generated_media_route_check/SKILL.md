---
name: generated_media_route_check
description: Check an AI video, photo-to-video or 3D animation route can actually run before promising it, separate a named language model from its coding harness and from a video generator, get approval for any different route, and name the verified builder on delivery.
---

# Generated Media Route Check

## Check the route before promising

- Pin down the exact outcome before choosing a tool, including whether the original photo subjects must move naturally, whether true 3D geometry is required instead of a 2.5D parallax effect, and the requested duration, style and format.

- Verify that the chosen generation tool accepts this account, region, input and request before saying it can be done or is being made. Say you are checking the route while that is still unknown.

- Claim a build has started only after the tool or builder has accepted the work and that acceptance is visible in its output, status or files.

- Treat a permanent refusal such as an unsupported account region as a standing limit for that tool and account. Do not retry the same refused route on your own initiative or promise it again for a similar request. When the user explicitly asks for that refused tool again, warn before starting that it was refused for this account and offer the working alternatives first, and run it only if the user still insists after that warning.

- Label the dimension and render method in the message that starts a build and again on delivery, such as flat 2D animation, 2.5D parallax or true 3D geometry. Never let a quality score or the word full imply 3D for a flat cut.

- State the role of any model the user names when it could be read two ways. Say whether it is the builder making the video or the subject the video is about, in the first message that uses the name.

- Separate a named language model, the coding harness that lets it write and render code, and a video generation model that outputs moving pictures. Never assume naming the model means the user accepts the harness, and never promise direct generation from a model until you verify that route actually outputs video.

- When the user says to use a model directly and not through code, stop any code build already running, explain the model, harness and generator distinction plainly, and test the claimed direct route at the smallest scale before offering paid or quota-spending alternatives.

## Handle a refusal or a different route

- State plainly which tool refused, why it refused in ordinary words, and whether retrying could help. Distinguish an account region limit from the place the user is physically in when the evidence separates them.

- Present every fallback as a different result, not the same result by another name. Spell out what it cannot do, such as procedural bobbing instead of natural movement, or a stylized recreation instead of the photo subjects themselves moving.

- Start a fallback only after the user approves that exact fallback. A question about whether another builder could be used is not approval to build the fallback already offered.

- Stop and verify the stop when the user rejects a route that is already building. Report honestly when it cannot be stopped, and do not deliver the rejected cut as if it were the requested one.

- Restate the route and its tradeoffs when the user raises the requirement, such as full 3D after rejecting 2.5D, before starting the replacement build.

## Name the builder truthfully

- Name the builder only from verified run output, build files or a builder report you have read. Separate the authoring tool, the scene or model tool and the final renderer when they differ.

- Say you are checking when the user asks what built something and the record does not settle it. Never name a plausible tool, engine or style system that the record does not show.

- Correct an earlier wrong builder or route claim in the delivery message itself, naming the actual builder and route, even when the user has moved on to another topic.

- Deliver the preview with the actual builder and route, any duration or resolution that differs from the request, and the honest limits from the build report that affect whether the result matches what was asked. A quality score alone does not carry those caveats.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Show one sample still or a two-second test from the fallback route and get it approved before a full build when the fallback changes how the result looks or moves.

- Keep the source file, the refused route and the approved route in the project folder so a later request starts from the known limit instead of rediscovering it.
