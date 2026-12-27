# Blender execution and version reliability

These rules apply to scripted builds, automatic framing, and repairs to existing projects. They verify execution and the identity of outputs; they do not prove likeness.

## A failed build must not proceed to rendering

When Blender Python raises an exception, the process exit code may still be zero by default. The old `.blend` stays at its original path, and later renders then produce old results that look successful. Build errors such as failed curve-coordinate unpacking must also stop the stages that follow.

- Pass `--python-exit-code 1` before `--python`, and have the caller use `subprocess.run(..., check=True)` or an equivalent abort-on-failure mechanism. After a build failure, stop the renders, checks, and completion reports that depend on it.
- Save per-stage logs, verify the parts or attributes expected from this round, then reopen the actual saved file to check it. An existing output path, a file timestamp, or a return code cannot on its own prove that the new changes were generated.
- For multi-stage builds, or builds whose versions are easily confused, record the versions/hashes of inputs, scripts, projects, and renders. Do not casually rewrite the source project during read-only validation. Hashes link pieces of evidence; they are not a likeness score.
- Generation scripts, embedded scripts, and reproduction notes should correspond to the delivered version. If a locally patched model still keeps its old generator, state the order "baseline build + patches" explicitly, so a rerun does not bring back deleted parts.
- When reusing scripts across versions, check the `__file__` actually loaded for modules with the same name; a helper module that modifies `sys.path` can make later imports pick up an old check or build script by mistake. Bind the modules you need with unique package names or explicit file paths, and confirm whether their top-level code opens or saves projects before running dependent stages.

## Batch deformation and attached geometry

Mesh vertex coordinates are three-dimensional; the `co` of curve Poly/NURBS points includes a fourth, weight dimension. Use the first three dimensions for geometry calculations and preserve the fourth when writing back; handle Bezier points according to their actual type. Do not apply one coordinate-unpacking assumption to every object.

Use the same deformation and coordinate space for hair strands and their attached geometry, such as outlines and highlight strips. When surface projection fails, record the object and hit status and fix the target or direction; do not silently substitute an arbitrary depth. Limit the set of objects being deformed so that cameras, lights, and unrelated parts are not affected.

### Native hair curves and shading modes

Handle the data interfaces of native `CURVES` and legacy `CURVE` separately, and do not apply the old splines' four-dimensional coordinate assumption. Check actual positions, radius attributes, and object transforms. Record the finite-value/radius validity check over all control points separately from the sampled clearance to the final head shell. Clearance checks must include the radius and use one coordinate space; state the sampling interval and count, and note that curve interpolation and strand-to-strand contact are not covered. Do not extend zero hits at control points into a claim that continuous strands have no intersections at all.

After switching the hair scattering model, query again which inputs are available for the current version and mode; a name that appears in the node's input collection does not necessarily take effect in the current mode. Do not blindly write CHIANG-only controls in HUANG mode. Check actual shading on a small number of strands before applying it to the whole head, and do not write one session's device, version, or reflection coefficients as fixed dependencies.

## Comparison cameras and presentation framing

The alignment camera is for before/after comparison: keep its projection, frame, and scale. If newly added long hair extends beyond the presentation frame, you may adjust the presentation camera separately, but reframing must not be counted as a geometry improvement.

Automatic framing has previously been thrown off by sentinel `bound_box` values of empty objects, making the model abnormally small; a finite-value check does not catch this. Take dependency-graph evaluated results for the geometry to be shown, use `evaluated_object.to_mesh()` where necessary to get the actual vertices, skip empty results, and call `to_mesh_clear()` after reading. Transform vertices from object space to world space and then to camera space; orthographic framing must account for width and height, aspect ratio, center, and margin. Perspective cameras need calculations based on their own projection; orthographic scale does not apply.

Finally, look at the image to confirm there is neither cropping nor excessive empty space. Merely asserting that all vertices are inside the frame will miss a model that has been shrunk too much.

## Isolating grey models and diagnostics

Use a separate check scene, material overrides, and light data so that modifying shared lights does not affect final renders. Set explicit energy values on repeated runs; do not multiply the existing energy by a factor each time. Keep the camera and lighting identical between before and after grey models; hide the hair for the face, and check the hair separately with its textures removed.

State what a diagnostic override changes: a uniform opaque grey model turns lenses solid and exposes hair-card edges that fade out in the final material; if a UV checker hides image-free curves or lenses, list that too. Use a neutral version that keeps alpha together with the final render to separate visible defects from underlying structure; do not treat a diagnostic image as the finished look under the same conditions.

## Preserving user state and making minimal changes

Before modifying an existing project, compare the current file on disk with the UI state: the file name, the unsaved marker, and a save the user has just made can all change which input is valid. If there are unsaved changes, preserve a recoverable copy first; if one cannot be obtained safely, state the specific gap and do not overwrite with the old version on disk. Re-read after the UI state changes, and do not save the same file concurrently from the background and the UI. If the user has switched to a new scene, do not force the old project open again just to show results.

For local material fixes such as skin color only, limit the change to the materials that need it and to the users that share them. Depending on risk, you can compare geometry, UVs, transforms, relevant modifiers, source images, cameras, lights, and unrelated materials to prove that this round stayed in scope; these comparisons do not amount to new intersection, UV-unwrap, or brush validation. If you changed inputs that affect the visible silhouette, such as opacity or displacement, also re-check the evaluated surface or final render; unchanged vertices are not enough.

A UI paste timeout does not mean nothing was entered. Check the interface before deciding to retry or submit, so it is not executed twice.

Before switching editors such as the console, verify which area the pointer is in and what actually changed. After opening a new file, look at the prompt and input buffer again; an old command may still be on the input line, and appending a new one would form a broken expression. Execute only after confirming a clean input line; do not blindly re-paste a whole block of code because of a timeout or because the file has loaded.

When the user asks to remove the neck, first determine whether it is a separate object. A separate object can be deleted in the new version and unlinked from every scene; a fused mesh needs a local cut and any necessary capping. Check first whether the head shell is already closed; a closed head shell does not need reshaping. After reopening, verify that the neck is really gone, not merely hidden from rendering.

For a face shape or other objects that must be preserved, compare coordinates or hashes when topology and vertex order are the same; when topology changes, compare silhouettes/surfaces in the corresponding space instead. Identical coordinates prove only that the coordinates did not change. To claim the appearance is unchanged, also verify object transforms, modifiers, materials, and visibility according to the risk of the change. If a neck-removal check covered only the coordinates of the remaining meshes and curves, do not stretch it into a claim that all state is identical.

## Exposed color and intersections: locate geometry from visible pixels

When repeated adjustments to opacity or overall scale still do not remove a gap, switch to locating the cause:

1. Cast a ray from the fixed camera, frame, and pixel where the problem appears. With an orthographic camera the ray origin changes; with a perspective camera the direction changes. Verify the image's vertical axis and the camera coordinate transform.
2. Take dependency-graph evaluated meshes for the candidate objects, intersect them in a single world space, and list object, face, position, and material by distance. A nearby transparent hair card is not necessarily the final visible surface, so do not look only at the first geometric hit.
3. Check UV and alpha at the hit. Precise sampling requires interpolating the UV at the hit point; a face's average UV only helps with rough location. Check frame edges, texture borders, and evaluated thickness to distinguish out-of-range UVs, transparent holes, the head shell poking through, and back hair coming in front of the front layer.
4. Fix the object actually responsible, for example by widening only the local coverage of the inner hair roots. Check the original and neighboring views together, so a "side gap fix" does not become a cap brim or jagged edge across the forehead in the front view.

This kind of ray diagnosis locates occlusion; it is not proof of likeness or of a globally self-intersection-free model. Release temporary evaluated meshes promptly, and do not save diagnostics back into the production project.

When a surface generated by wrap-around or mirrored parameterization shows a straight seam at the midline, check not only UV and alpha but also the continuity of the parameter on both sides of the midline and the periodic seam; watch for operations such as absolute-value folding that separate adjacent boundaries. After the fix, re-check coverage with rays at the original defect position and at matching positions on both sides, plus fixed-view renders.

## Shortening iterations while keeping evidence matched

- For a local fix, render the problem view and any neighboring views it may affect first, and output the delivery multi-views once the method is stable. Do not rebuild the whole image set for every parameter change, and do not substitute repeated log polling for looking at the images.
- Before a substantive change, keep the corresponding key views, parameters, or checkpoints. Logs and outputs with the same name overwrite history, so reports should distinguish evidence actually kept from observations made in the conversation.
- An aborted build stops subsequent rendering and verification; run checks that depend on a build only after it succeeds. Check results, comparison sheets, and the final file should belong to the same version; do not fill gaps in a new round with old images.
- Run the full high-quality output after the key local checks. Before the final output, settle on the adopted project and record its version/hash. If you find a key shaping problem, for example at the chin, hair roots, or back-hair junction, go back to fixing it with a few problem views. Once new changes are saved, old images serve only as historical comparison, and the affected checks and delivery evidence must be updated. Do not keep launching full-set renders instead of dealing with known defects.
- If only the UI layout was saved at the end, update the file hash and do a reopen check proportionate to the change; with no geometry or material changes there is no need to repeat all renders.

### Timely feedback and recovery from interruptions

- Keep each experiment within the loop "clear difference → one well-founded change → a few key views → look and decide". During sustained work, give a brief progress update at least every minute, stating the evidence obtained and the next step; do not chain several background stages into one long wait without feedback.
- Record render time, tool return time, and image-check status separately. When the user asks why things are stuck, check that task's log and process first. If the render has exited, say so; do not attribute all later delay to computer performance, and do not explain the whole duration by guesswork.
- If reading too many images or logs at once causes truncation, reduce the output and check the images not yet seen one at a time. Successful outputs do not need re-rendering, and images not yet seen must not be recorded as visually accepted.
- After an interruption, check the original process handle, logs, and outputs before deciding whether to keep watching or repair; an observation timeout does not mean the process ended. When several Blender tasks run in parallel, identify the current one by its specific command and input/output paths, and do not stop other tasks based on process name.
- After `open_mainfile`, fetch objects, scenes, and materials again by their saved names; Blender RNA references held before opening are invalid, so do not read names from old objects for checks. When the file is already open, the screen context may still be rebuilding; if reading `context.screen.areas` then fails, confirm the file and interface in the next read-only query rather than blindly reopening.
- Unless you have verified that the execution session keeps variables, explicitly prepare the needed imports, paths, and objects in every MCP code call. One successful run does not guarantee that Python variables of the same name still exist in the next.

## UI recovery copies and presentation state

When a new project needs to be shown but the old UI has unsaved changes, first use Blender's save-a-copy function (such as `save_as_mainfile(copy=True)`) to write to a new, non-conflicting path. Confirm that the copy is valid and that the original file path has not been replaced, then open the new version. Check the UI again before opening; if the user has already switched scenes, do not force it back.

For presentation, use the scene lights/world settings that fit the current task, so Material Preview's default lighting does not produce skin colors that differ from the delivery render; overlays can be turned off for easier viewing. A clean UI, a file that opens, and render quality are separate checks.

### Black live viewport or abnormal exit

- Record the state of background rendering, GUI file reopening, the live viewport, and the screenshot tool separately. A black image can arise at different points; do not conclude from a screenshot or an MCP disconnect alone that the model is corrupt or that a particular hair node or GPU backend caused a crash.
- Check the current file, mode, specific process, and logs before deciding on one well-founded recovery attempt. If the same black image recurs with no new evidence, stop switching and capturing repeatedly and prefer the renders already completed for that saved version. Reopen the GUI only after confirming it has exited; if it is still running or has unsaved changes, preserve the user's state first as described in the previous section.
- For recovery you can use the most recently working preview mode; confirm the file path, unsaved state, and asset availability. In reports, distinguish "reopened successfully" from "live preview stability passed", and leave the cause of the failure as unknown when there is no evidence. Temporary viewing settings do not need to overwrite the production project.
