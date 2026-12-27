---
name: blender-character-workflow
description: Create or repair editable Blender characters from character reference art. Covers nine-view references, reference alignment, face and hair shaping, multi-view validation, and optional extension to full body and rigging. Use for recreating anime-style characters, building complete faces, and delivering character project files. Not for generating standalone 2D portraits or for unrelated Blender scenes.
license: MIT
---

# Blender Character Workflow

> Local install: read [references/local-vm.md](references/local-vm.md) first — Blender path, headless Cycles-CPU-only rendering, nine-view substitutes for the missing `imagegen` skill, and scope limits on this machine.

Work toward the user's chosen reference and intended use. Deliver a project that actually opens, plus render evidence that shows how close the likeness is and what the model is usable for. A prototype, a static character, and an animated character are different scopes of completion. Never infer that the likeness was achieved from the fact that a script ran successfully.

Local improvements, a file that reopens, and geometric consistency checks do not mean the user has accepted the overall likeness. When the user asks for a detailed recreation, a rough model that has only the main identifying features is still an intermediate result, and a better look gained from source-image textures does not prove that hidden structure is correct. Do not promise a "perfect recreation".

## Getting started

- Read the project notes, then check the source image, approved references, existing models, textures, scripts, and the actual Blender version. Look at the image content first; do not model from file names or text descriptions in the conversation alone.
- If a conversation reference does not include the image, try reading the original conversation and known project assets. If the target image is still unavailable, ask the user to resend it; do not switch to a different character on your own.
- Determine the scope from the request. When only repairing the face, leave the unrelated body and hair alone; enter the full-body stage only for a complete character. If the intended use is unclear and affects topology, rigging, or delivery format, ask about that one item while continuing asset checks that do not depend on the answer. State any reasonably assumed scope; no reply does not mean the user has agreed to drop parts visible in the source image.
- Keep updating the current scope and the list of open fixes as feedback arrives. "Head and hair" does not automatically include the neck; remove parts the user has explicitly said they do not want. Preserve constraints such as a face shape the user has corrected, and after fixing one item continue with the other requested issues.
- Work in a new version by default and preserve the user's manual edits. If a new reference changes the character, start a separate version chain and do not carry over the old character's features.
- When only logging actions, doing a retrospective, or updating the skill, do not regenerate, modify, or switch the Blender project. Keep project paths, parameters, and historical evidence in the project docs, and write reusable judgment into the skill.

## First modeling step: generate nine-view references

When starting a new character model from a source image, first generate and check 9 separate reference images, then move on to reference alignment and geometry. If a checked, acceptable nine-view set already exists for the same character and version, reuse it and fill in only the missing views; do not regenerate the whole set for a local model repair. If the user explicitly adjusts the view scope, follow the user. Updating only the skill or docs does not trigger image generation.

- One horizontal view every 45°: front 0°, front-left 45°, left 90°, back-left 135°, back 180°, back-right 225°, right 270°, front-right 315°; plus one top view from directly above, 9 images in total. Do not generate a view from directly below by default.
- Left and right are the character's own: in the left view the nose tip points screen-right, and in the right view it points screen-left. The top-view camera looks straight down from directly above, with the character's front facing the bottom of the frame; a front view with the head bowed is not a substitute for the top view.
- Read the imagegen skill and view the source image first, then use the built-in image generation tool with a separate call for each view. All views reference the same source image and the same character constraints, keeping face shape, facial features, hairstyle, colors, expression, and the current scope of work; when making only the head and hair, do not add a neck or body.
- Use a consistent white background, square frame, complete silhouette, and margins; horizontal views require the same scale, camera height, and orthographic projection. Check each image's actual direction, cropping, and character features, then compare silhouettes, key points, and hair-strand structure across images. Fix clearly wrong views first; do not accept them by file name alone.
- Keep the source image as the primary reference, and mark hidden structure at the sides, back, and top as design completion. Generated images are not geometrically calibrated; where they conflict, the source image wins, and record what has to be unified during modeling. Do not treat them as strictly consistent 3D projections.
- Save the 9 separate images, source image, view names, prompts, and provenance in a dedicated version directory inside the project, with an index for viewing them one by one. Continue modeling once the reference check is done; finishing the reference images does not end the modeling task.

## Production and validation

When production starts, read [Production and validation workflow](references/production-workflow.md) and use the parts that match the current stage; not every stage has to be run.
When using generation scripts, batch deformation, or automatic framing, or when modifying an existing project, also read [Blender execution and version reliability](references/blender-reliability.md), which also covers checks of parametric midlines and periodic seams.
When the user stresses the source image's look, silky hair, UV alignment, lighting, grayish or pale skin, or blush, or when handling local UVs or transparent hair-card edges, read [Static illustration finish and occlusion diagnosis](references/static-illustration-finish.md). Use its methods as needed for grayish-skin diagnosis, image-texture UV validation, fine-strand hair finish, and the transition from crown to long hair.
When refining the look of the eyes, use that document's layered "eye surface, iris, and lenses" diagnosis; for hair roots and the back-of-head junction, first isolate the support surface, inner layer, and fine strands. For native curve checks, shading-mode inputs, and live viewport problems, see the execution reliability document.
During successive hair-finish fixes, follow that document's "hair finish correction loop": locate the responsible surface and texture before deciding on a change, keep a usable baseline, and separate adopted, rejected, and still-unverified experiments.
When bangs show regular gaps, sideburns pick up skin color, or the top view shows a central hole and radial stretching, focus on that document's guidance on boundary sampling, in-face UV interpolation, and pole structure.

1. Complete the nine-view generation and checks above first, then record reference sources, visible information, filled-in content, and unknown areas; check whether the views contradict each other.
2. Align references and cameras, saving units, axes, frame, crop, projection type, and key points; treat views with unknown angles as approximate references.
3. Prefer reusing a head template that suits the character's style, whose source permits the use, and that is actually editable. Build a low-detail face shape and feature volumes first, check the front, side, and three-quarter views, then add density.
4. For a complete face, cover the eyeballs/eye surfaces, eyelids and eye corners, brows and lashes, nose, lip seam and mouth area, chin, and ears; build the neck junction only when a neck is included. The mouth interior, teeth, gaze, closed eyes, and expressions depend on the intended use.
5. Before investing in the full hairstyle and materials, check the rough face form using front, side, and three-quarter grey models with the hair hidden, paying special attention to how the underside of the chin closes and to side-view depth. Source-image projection and baked shadows are no substitute for a geometry check.
6. Extend to body, clothing, accessories, and rigging according to the user's scope. If the face is not up to standard, do not add full-body detail to cover the core problem; if the user explicitly prioritizes the full body, follow that order and report the state of the face.
7. After re-checking the key local views, output the delivery multi-views from the same explicitly saved project version, and report visual likeness, mesh/asset validity, and fitness for use separately. State the objects, methods, and uncovered parts of UV and intersection checks, and report only checks that were actually run.

If a round of shaping does not improve the main problem, determine whether the cause is conflicting references, the camera, the template structure, or the modification method, and change the method where necessary before iterating again. Do not keep adding subdivisions or tweaking parameters without comparing actual renders. When reliable input is missing or the tools are not capable enough, state the specific gap, keep the reusable results, and do not fake completion.

## Choosing tools

- Use Blender Python/CLI for batch building, parameter changes, rendering, packing, and checks; use an available UI tool or structured interface for interactive viewing, sculpting, and the final open check.
- Check connectivity first. An unconnected MCP does not mean Blender is unavailable; if a local CLI works, just continue. Do not write one machine's install path or one particular version as a general dependency.
- When reference art needs filling in or textures need generating, use the image generation capability currently available and read the corresponding skill. Keep provenance and prompts, and mark newly added design; filled-in images cannot serve as measured evidence of hidden geometry.
- This skill does not include an image generation service or the `imagegen` skill. If a new character lacks nine views and the environment has no such capability, state the specific gap and ask the user to supply references or adjust the view scope; you may continue with asset checks, but do not fake completed references. If acceptable references already exist, or the work is only a local model repair, continue with work that does not depend on image generation.
- After a UI paste times out, check whether the input has already appeared before deciding to retry, so it is not executed twice. Confirm UI state, CLI exit code, existence of output, and actual content separately.

## Delivery and cleanup

A production delivery contains the current `.blend`, actual render comparisons, necessary check results, and a short explanation. After packing, reopen the final file and confirm the state of textures, cameras, editable objects, and modifiers. Make commitments only for verified uses; if animation has not been tested, do not call it an animation-ready character.

When the user asks for cleanup, stop the related write tasks, list the projects and backups of the currently authorized project, prefer moving them to the trash while keeping a recovery list, and verify leftovers and the currently open scene. Establish whether to clean up the native `.blend`/numbered backups or the whole generated directory; carry out requests with a clear scope directly, without asking for confirmation again. Do not let cleaning up one project expand into deleting other projects, original references, software, or asset packs. Update project paths in the docs that are no longer valid.
