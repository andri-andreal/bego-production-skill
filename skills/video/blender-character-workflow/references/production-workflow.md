# Character production and validation workflow

## 1. Inputs and goals

For a new character model, run [the nine-view workflow in the skill entry point](../SKILL.md#first-modeling-step-generate-nine-view-references) first: 8 horizontal directions plus directly above, with no view from directly below by default. Move on to the alignment and production steps below only after generation and checks are complete. Reuse existing acceptable references, and do not regenerate them for local model repairs.

Create a short task record: target character, primary reference, scope of work, intended use (static, animation, printing, and so on), objects to preserve, and expected delivery format. Stage criteria depend on the intended use; do not assume every character needs rigging or a watertight mesh.

Classify the references: original image, user-approved image, generated fill-in image, human inference. A view named "front" or "side" does not mean its camera is known or its geometry consistent. Compare how the eye line, nose base, mouth line, chin, and top of the head relate across images. When they conflict, choose a primary reference first and use the other views as style or volume constraints. Conflicts that affect the character's identity need the user's choice; ordinary hidden areas can be reasonably filled in and recorded.

Keep the source image, and record cropping and uniform scaling for the alignment copy. Comparison images must not stretch the render on its own to force a match. You may generate fill-in images to help discussion, but added views still need a geometric consistency check.

## 2. Baseline and tools

Check the available Blender executable, version, add-on/connection status, and existing projects. Read an old script's input dependencies and write paths before running it, so it does not overwrite a manual version. Do not save a file in the UI while a background process is writing to it.

Suggested setup, according to project needs: directories for original references, imported assets, production scripts, versioned projects, renders, and check reports. For each substantive iteration, record the input version, the goal of the change, the fixed camera, the output path, and what was observed. Do not save only the last good-looking screenshot.

When adapting a template, check eye and mouth edge flow, head volume, UVs, materials, and the target use. Procedural primitives can serve for proportion rough models; when a refined face is needed, use template deformation, local retopology, or sculpting according to where it fails. Parametric methods are not forbidden as such, but they need a representation and feedback that suit the target style.

Record the actual method accurately: manually estimated cross-sections, handwritten depth fields, and reference projection must not be described as trained-model inference or automatic multi-view optimization. To judge whether a method for reconstructing real people suits anime-style characters, check its shape priors and actual output; using a face template does not by itself justify claiming that a particular reconstruction algorithm was applied.

## 3. Cameras and rough form

Set up consistent axes, units, frame, and reference boards first. When aligning front and side views, align recognizable landmarks first and record the projection type and parameters. An orthographic camera suits approximately orthographic reference art; photographs or illustrations with obvious perspective need focal length and perspective taken into account. Do not modify the head to cancel out a camera error.

Look at the skull, cheekbones and cheeks, jaw, chin, and feature spacing first. Compare front, side, and roughly 30–45° three-quarter views on a grey model. Use the three-quarter view for quantitative comparison only when there is a corresponding source image that can be aligned; otherwise use it to check surface continuity, volume, and occlusion.

Solve proportions at the low-density stage. Subdivision increases smoothness; it does not automatically improve the face shape. Keep same-camera renders from before and after each change, and check whether improving one view damages others.

For head shells built from cross-sections or depth fields, also check the side curve where the chin closes toward the underside: even with a correct front silhouette and a closed mesh, there can still be a backward curl or an overhanging bulge. Do not wait until the full hairstyle and complete high-quality image set are output before checking the face as a grey model. Changing only depth locally can preserve an already aligned orthographic front position, but does not guarantee that the perspective or three-quarter appearance stays the same; also re-check adjacent attachments and any new distortion in the original UVs. Closing with an arc is only one option to try; if a new bulge appears, go back to the baseline, and do not treat it as a universal fix.

Resampling or voxel remeshing can be used to clean up static surfaces, but keep the original head and its painted UVs first, then decide whether to adopt the result from front, side, and three-quarter grey models. After transferring UVs by nearest surface, re-check actual sampling, the checker pattern, and the values; a successful transfer does not guarantee semantic alignment or freedom from distortion. Smoothing handles only undulations within its range of influence. It cannot prove that the chin proportions and side closure are reasonable, nor justify claiming animation-ready topology.

When fixing deep hollows around the nose and mouth or a pointed chin, also check the jaw width from the front, so that "continuous and soft" does not turn into a round, chubby face. Where necessary, control lower-face width and central side depth separately, and verify the ear position. Keep the corrected baseline; later hair changes should not alter the face shape along the way. A cross-section head shell can be one representation for static shaping; animation use still needs separate verification of topology and deformation.

When a grey model shows banding or creases, first distinguish problems of the actual surface, the normals, and the material. If banding remains when the mesh is already smooth-shaded, has no custom normals, and has consistent winding across shared edges, check the low-frequency form, vertex layout, and deformation transitions instead of repeatedly enabling smoothing or adding subdivisions.

## 4. Complete face

| Area | Relationships to check | Typical failures |
|---|---|---|
| Eyes | Eye-surface/eyeball depth, upper and lower eyelid thickness, closed eye corners, brows and lashes seated on the surface | Decals floating on the face, eyelid gaps, collapse when turned to the side |
| Eyebrows | Arc, tapered inner and outer ends, thickness in the middle, and occlusion by the bangs | Uniform thick lines, floating, geometric brow lines doubling with brow lines in the hair texture |
| Nose | Volume transition from bridge to tip and base | Looks like the source from the front but is a flat plate or a spike from the side |
| Mouth | Lip seam, mouth corners, connection between the lips and the surrounding area | Floating lines, degenerate coincident endpoints, a gap still visible when the mouth is closed |
| Jaw | Continuous transition from cheeks to chin; check the junction only when a neck is included | Widened front, creases, jagged edges, intersections, or visible openings |
| Ears | Seated ear root, ear rim, recessed concha, earlobe, and side thickness | Only an ellipsoid or a front decal, a concha that bulges outward, floating off the head |

A stylized eye surface can be enough for static presentation, but that does not justify claiming eyeballs that can rotate or eyes that can close. If animation is needed, add gaze, eyelid deformation, and mouth interior structure consistent with the style, and test the actual deformation.

After modifying the surface or topology, realign brows, lashes, eyelids, lips, nose pads, and other attachments to the final evaluated surface; old analytic depths or old projection targets may no longer be valid. When seating by ray casting, check hits and layer clearance, and check silhouettes and intersections from the front, side, and three-quarter views; do not simply push parts forward along a single camera direction. Preserve assembly connections, and when fixing embedded nose pads also verify their supports.

In procedural work, preferably have the eye surfaces, lid margins, brows, and lashes all reference the same final face-surface function or projection target, so none of them uses outdated depths. When replacing low-resolution eye textures, take stock of the eyeliner, lashes, and eye corners baked into them, and explicitly rebuild the ones still needed. Check the materials actually assigned to the eyes; an image in the packed list does not mean it is still in use. A procedural iris avoids pixelation, but the added detail is design; eye shape, iris proportions, and expression still need comparison with the source image. Nose-tip cues and mouth lines must also be checked from the side, so that small spheres or thick lines do not form new spikes.

## 5. Hair and materials

Establish the hairline, bangs silhouette, and the volume of the crown and back of the head first, then split into main strands and small strands. Check root direction, occlusion between layers, tip thickness, and the sideburn connection; repeated strands of equal width easily look like uniform banding.

Hair can use curves, solid strands, or hair cards, chosen by style and performance needs. For static hair cards, check the back side, transparency sorting, and the silhouette at oblique angles. Plan root constraints, collisions, and necessary simplification only when simulation is needed.

Projecting the original art through UVs can help color alignment, but its built-in light and shadow hides incorrect surfaces. Keep at least one set of face views with a neutral material and the hair hidden. Low-resolution crops, such as the eyes, cannot regain detail that was never there by being enlarged.

Choose structural fixes according to the visible problem, and do not use one character's strand count, parting, or parameters as a universal template:

| Visible problem | Check and fix first | How to re-check |
|---|---|---|
| Cap brim, roots cut off in a straight line | Whether the whole strand cross-section is buried in the scalp shell; leave room for half the thickness and connect the hair whorl to the side and back roots | Front, side, back, and untextured hair; raising only the centerline may still pierce the shell |
| Straight line across the forehead and exposed skin triangles at the temples | Occlusion under the bangs, root coverage at the sideburns; stagger the lower layer's edge to follow the main strands | Close-ups and three-quarter views; do not hide the gap by lowering a whole ring of straight cap brim |
| Wide blades, curtain-like back hair, repeated hooked ends | Main strand direction, width variation, long and short layers, gaps, and left-right differences in the reference | Verify front, side, and back volume with a few main strands first, then add accompanying fine strands; random lengths and more equal-width lines are no substitute for design |
| Long hair visible from the front but not enough volume from the side | How depth from the back of the head to the hair ends varies with height, and occlusion between inner and outer layers | Fixed side camera; deform strands, outlines, and highlight geometry together so details do not float away |
| Cat ears as hard triangles from the front and thin sheets from the side | Concha thickness and orientation; after rotating, re-check the outward flare of the ear root and the overall silhouette | Look at front and side together; seat the inner ear and fur tufts on the final ear-shell surface |
| Ear fur like repeated white flakes | Continuous tuft body, direction, and silhouette first, then fine fur tips | Close-up and side view; reseat after ear-shell changes. Projections with no hit must be diagnosed, not given an arbitrary depth |
| Hair clips like round rods, ahoge that vanishes from the side | Thin extrusion with a moderate bevel, curve depth | Compare the accessory cross-section and both views; when the reference includes artistic adjustments, record the 3D compromise |

For static illustration recreation — choosing between procedural materials and local UVs from the original art, preserving soft light and blush, and tracking down white background and color exposed between layers — see [Static illustration finish and occlusion diagnosis](static-illustration-finish.md).

Design local highlight bands and occlusion shadows only after root intersections, silhouettes, and negative space are fixed. Longitudinal noise is not the strand organization seen in the reference. Distinguish intentional strand layering from abnormal poke-through, and do not claim that a multi-layer hairstyle is completely free of self-intersection or a printable solid.

## 6. Full-body and animation extension

This section gives working guidance for extending by intended use. The current public package includes no end-to-end validated full-body or animation case, so do not claim on this basis that rigging, animation, or target-engine compatibility has been verified.

In a complete character task, establish height proportions, torso, limbs, hands and feet, and pose first, then make clothing and accessories; reference planes and shoulder/collar pieces do not count as a body. For clothing, check thickness, layering, and overlap with the body. Real-world scale, UV layout, texture specs, mesh budget, and export format depend on the target platform.

When animation is needed, prepare deformation-friendly topology, bones, weights, and expressions. Test at least neck rotation and shoulder, elbow, and knee bending, plus any blinking, gaze, and mouth movement requested; check for intersections after deformation. Export requirements must be met by actually exporting and then reading the file back or verifying it in the target tool, not only by confirming that the file exists.

For printing, verify closure, wall thickness, and similar requirements separately; hair-card boundaries of a real-time character and a printable solid cannot share one "all passed" verdict.

## 7. Three kinds of validation evidence

| Category | Evidence to check | What it does not show |
|---|---|---|
| Appearance | Actual fixed-camera renders, silhouette, feature proportions, grey models, and three-quarter observation | A few close key points do not mean overall likeness |
| Project | File reopens, dependencies available, finite coordinates, degenerate faces, abnormal edges, normals, and necessary overlap checks | Passing mesh checks does not mean the character looks good or is watertight |
| Use | Actual tests such as static multi-angle presentation, specified motions, and target-format read-back | Passing static checks does not mean animation, printing, or every engine will work |

Metric reports record: reference and version, camera, frame, measured area, sample count, alignment assumptions, and whether the measurement was taken on the original mesh, the modifier-evaluated mesh, or the final render.

For intersection checks, list object pairs according to actual risk, and state whether evaluated-surface intersection, point sampling, or a centerline test was used. A strand centerline outside the head shell does not prove that the whole strand, with its radius, is clear; limited sampling can also miss small protrusions. When actual clearance must be verified, include cross-section, thickness, and modifier results, and combine this with looking at the problem views. List intentional joins such as ear roots and nose pads separately. Do not write zero hits for several object pairs as zero clipping across the whole assembly; likewise, a closed head shell does not mean that all hair cards are watertight.

Measure silhouettes on the final render or the modifier-evaluated result; base vertices or a central cross-section can be used for diagnosis but cannot replace the visible silhouette. A few manually fitted points may come directly from modeling constraints, so near-zero error shows only that the constraint was implemented. Keep other views, silhouette areas not involved in the fit, and overall visual observation, so that fitting error is not mistaken for independent validation.

Even when the pixel error on a few manual samples is very small and limited mesh checks pass, the overall silhouette, style, and character identity may still not match the reference. Do not set such numbers as universal likeness thresholds, and do not claim quantified recreation accuracy without public, reviewable evaluation data.

## 8. Iterating, delivering, and stopping

In each round, write down the most important visible problem first, then change the corresponding structure, render the same view, and compare improvements and regressions. When a core problem does not change, re-check the camera, input consistency, and geometric method, and if necessary go back to the rough form or change the template; do not treat the number of versions as progress.

Maintain the open fixes and preservation constraints of the current request, and distinguish "implemented", "visually re-checked", "project check passed", and "appearance accepted by the user". When the user has asked for other issues to be completed, do not stop because one is fixed; a later request for a local adjustment also does not mean the user has accepted all of the earlier likeness. Checks should be proportionate to the change: a standalone neck removal needs only verification of the deletion, the preserved objects, and the relevant views, not a rebuild of the whole character.

At the end, save the project from an explicit version, pack the required textures, and reopen it to check. Tell the user the current scope, what was actually completed, what was verified, and what gaps remain. Use accurate states such as "rough model", "shaping checkpoint", "static delivery", or "animation verified", and do not take a file name of `final` or `restored` as grounds for success.

Stop production when the user calls a halt or asks for cleanup. Before cleaning up, check for related tasks still running and for open projects; handle only the authorized scope, prefer recoverable moves with original paths recorded, and verify what remains of the project. Renders, logs, and scripts that are kept are historical evidence, and the docs must state whether the native project still exists.
