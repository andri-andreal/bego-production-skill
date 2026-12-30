---
name: threejs-realistic-scene-presets
description: Build realistic Three.js scenes for short vertical video with an 11-preset polish stack, honest approximations, demo-versus-story presentation modes, CPU/SwiftShader render budgeting, resumable segment rendering, face-still checks and locked serial assets. Use for programmatic 3D scenes, technique demos and story episodes rendered in headless Chrome.
---

# Three.js Realistic Scene Presets

## The 11-preset polish stack

Apply these as one named preset stack so a scene can be reproduced, compared and
debugged preset by preset. Toggle them individually while developing; ship them
as a stack.

| # | Preset | Implementation | Honest approximation | Render cost | Weakness on a phone |
|---|---|---|---|---|---|
| 1 | Procedural Noise | GLSL value/fbm noise in the fragment shader for surface variation, dirt and breakup | Noise pattern repeats at large scale; keep frequency high and amplitude low | Low | Invisible if too subtle; banding if too strong |
| 2 | Bump Mapping | Perturb normals from a procedural height field or a generated bump texture | No silhouette change; grazing angles expose the flat surface | Low | Reads as texture, not relief, in close-up |
| 3 | Roughness Map | Per-pixel roughness from noise/texture so highlights break up instead of mirroring | Single roughness value per texel; no anisotropy | Low | Wet/glossy differences shrink at small size |
| 4 | Ambient Occlusion | Baked vertex AO, SSAO pass, or contact-shadow discs under objects | SSAO halos and leaks; baked AO cannot react to moving objects | Medium (SSAO) to low (baked) | Corners may just look dirty rather than deep |
| 5 | Directional Shadow | One shadow-casting directional light with a tight shadow camera and PCF soft filtering | Single cascade; edges soften or alias outside the frustum | Medium | Shadow acne/shimmer is very visible in motion |
| 6 | Subsurface Scattering | Wrap lighting plus a backlight/translucency term on skin, wax, leaves | Not true volumetric SSS; no thickness map unless you fake one | Low | Skin can look waxy or sunburned if overdone |
| 7 | Planar Reflection | Mirrored render target for floors, wet asphalt, water, glass | Reflects only what the mirrored camera sees; rough surfaces need blur you may not have | High (scene rendered twice) | Perfect mirror reads fake; dim and tint it |
| 8 | Fresnel Rim | View-angle rim term for edge light on characters and props | Uniform rim ignores local occlusion | Low | Halo look if the rim color fights the scene light |
| 9 | Distance Fog | Linear or exponential fog matched to the background color | Fog color is flat; sky gradients need manual matching | Low | Washes out contrast in the far plane |
| 10 | Emissive Bloom | UnrealBloom-style pass or a cheap two-pass blur composite over emissive areas | Threshold bloom blooms bright diffuse too, not only emissives | Medium to high | Halos around captions and UI if they are in the same pass |
| 11 | ACES Tone Mapping | ACES filmic tone mapping with exposure tuned per scene, sRGB output | Desaturates saturated brand colors; compensate in materials | Low | Reds/oranges shift; check skin tones after enabling |

## Demo mode versus story mode

- Decide the presentation mode before building and state it in the proposal. Approving the technique is not approving the demo presentation layer.

- Demo or tutorial mode may reveal presets one by one with before/after toggles and numbered technique chips or labels. The reveal is the content.

- Story or narrative mode ships fully polished from the first frame to the end: every preset on, no reveal transitions, no technique chips, no labels. Frame-check the start, middle and end for leaked demo furniture before preview.

## Budget the render before committing

- Assume CPU-only headless Chrome with SwiftShader until proven otherwise: no GPU, few cores, limited RAM. A realistic 1080x1920 frame with MSAA can cost many seconds; a 90 second episode is thousands of frames and hours of wall time. Say that up front.

- Time a sample of frames at the target settings first, then estimate the full render from the measured rate. Report frame count, resolution, MSAA level and estimated duration in the message that starts the build.

- Choose resolution honestly. Native 1080x1920 when the sample rate allows it; otherwise render 720x1280 and upscale with a quality filter, and disclose the upscale in the delivery message instead of presenting it as native.

- Keep one render worker when RAM is tight. Parallel workers that swap or die on memory cost more time than they save.

- Render in resumable segments with frames checkpointed into the project folder in batches, plus a progress file with stage, frames done against total, and update time. A VM restart should lose at most one batch, never the episode.

- Check disk headroom before a long render and estimate frames plus master plus preview against it. A full quota blocks renders and even log writes; surface the cleanup choice before building, and delete only agreed intermediates.

## Faces before the long render

- Render face stills for every main character before committing hours to a full render, including a smile close-up. Check for uncanny teeth, a scary or stiff smile, doll-like eyes and faces that blur together between characters.

- Prefer a closed-mouth smile or smirk over a toothy close-up. Fix the face in stills, where it costs minutes, not after the episode render.

- Keep people full body when the story is about people, with distinct faces, hair and wardrobe per character, and varied camera angles instead of one static setup.

## Lock serial assets

- Give every character a fixed ID and lock the face morph, hair, skin tone, height, proportions, signature wardrobe colors and signature props in a reusable asset library. Recurring sets and camera presets live in the same library.

- Keep a written continuity tracker per part: who appeared, what they wore and carried, which sets were used, and which story seeds are planted. Reuse the locked assets every part so identity survives across a long series.

## QC the finished scene

- Extract a contact sheet plus the first and last frames and view them before reporting delivery. Check character consistency across cuts, wardrobe and prop continuity, hands and fingers intersecting props or bodies, wall clocks and signs agreeing with the story time, and captions clear of faces.

- Disclose the compromises in the delivery message: render resolution versus upscale, which presets are approximations (subsurface scattering, ambient occlusion and bloom especially), and any defect that could change approval.

- Score the cut and name the defects behind the score. Fix anything below your quality gate before scheduling unless the user explicitly approves that exact cut.

## Available connectors

- Use your agent's connector and skill search to find other connectors and related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and connect it through your agent's custom connector setup, or build a custom connector.

## Alternatives for better results

- Keep the preset stack in one shared module with per-scene exposure and fog settings, so a new scene starts polished instead of re-deriving the stack.

- Save the demo-mode toggle build beside the story build; the same scene proves the technique in a tutorial and carries a narrative episode without the chips.
