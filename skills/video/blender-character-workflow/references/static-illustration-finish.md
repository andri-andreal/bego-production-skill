# Static illustration finish and occlusion diagnosis

Applies when the user stresses "recreate it with the look of the source image", soft light, and blush, or chooses a static head with local textures from the original art. It is a production option, not a pipeline every character must use. When relighting, animation, or real-time export is needed, first confirm that baked light and shadow and transparent hair cards suit the intended use.

## 1. First determine where the gap comes from

Tie feedback to specific relationships in the source image instead of a vague "add detail":

- Form: main strand direction, hair whorl position, tip length, front-to-back volume, brow shape, and ear outline.
- Material: hair color layers, edges of light and dark areas, iris structure, blush extent and transition.
- Occlusion: whether the bangs cover the brow line, how much of the ears shows, whether the inner layer pokes through the outer one.

List the main deviations under the same framing first, then choose the matching method. Equal-width hair cards with longitudinal noise and a uniform ring highlight usually cannot replace the strand organization in the source image. Even when colors and identifying elements are close, the result may still be only a rough model; if the user keeps pointing out missing items, validation should continue, and an earlier description of the work as complete must not be treated as a constraint.

## 2. Choosing a material representation

| Desired result | Available method | Limits to state or check |
|---|---|---|
| Stylized character that responds to lighting | Editable procedural materials, painted base color, and geometric detail | Check the actual lighting response; do not describe newly designed irises or highlights as recovered from the source image |
| Static presentation in the style of a single image | Trace strands to build surfaces, then give each part fixed UVs, preserving the original art's color detail | Light and shadow already in the source stay in the material; a front likeness cannot prove that side and back structure is correct |
| Back/side hair absent from the source image | Complete the geometry manually, using local textures confirmed to be hair or separate fill-in painting | Record inferred areas; repeated sampling exposes repeated highlights and strand divisions, so look at the back |

These can be mixed, for example skin with soft lighting and procedural blush, and hair and irises with local UVs from the original art. When using generation to fill in textures, also read the image generation skill and keep provenance; when no new image is needed, use the existing references directly and do not add unnecessary dependencies.

## 3. Making and debugging local UVs

Trace the left and right boundaries of the main strands in the source image and build continuous surfaces with depth, then choose thickness, subdivision, or hair cards according to static needs. Tracing plus manual depth is not automatic 3D reconstruction. Separation of fine strands and tips should be carried by silhouettes and necessary geometry; one wide surface must not carry the entire hairstyle.

After tracing the left and right boundaries, first determine which points correspond on the same cross-section. For areas whose silhouette is defined by height, such as straight-cut bangs, sample adjacent boundaries at common heights; pairing them by each curve's own normalized arc length can join different heights into one row and create rectangular skin gaps or slanted cut edges. Keep the fine gaps at the ends that the reference requires, and verify real coverage with an opaque neutral material and from the front and three-quarter views.

Fix the UVs to their corresponding strands, so the texture moves with the surface when the camera rotates. A temporary camera projection can help build UVs, but do not let the material keep depending on the current viewing direction, and do not render the whole portrait plane as if it were the model.

Check the region each surface actually samples:

- Vertex UVs that land in the hair color do not guarantee safe sampling inside the face. If points are individually moved to nearby dark pixels, interpolation inside the face may still cross the face, eyes, or white background; check the whole UV face and the interpolation path. Where necessary, build a safe sampling region that is continuous along the hair flow, and verify the subdivided surface. Narrowing the sampling region compresses or simplifies detail from the original art, so also check strand proportions and explain the trade-off.
- Back hair cannot blindly use a fixed rectangle; the same pixel column may be white background at the top of the head and hair only further down.
- When alpha is used to remove white background or light-colored overflow, the threshold applies only to the reference that was checked. White hair, light blond hair, and strong highlights may be removed by mistake; where needed, use a dedicated mask or fix the UVs/silhouette, and do not generalize a particular RGB channel threshold.
- In the dark-hair case with local UVs from a single image, front sampling of skin color or white background was used only for the transparency mask or trimming of the corresponding front-facing area; it must not be used to cut away the sides and back of a wrap-around surface. Color mixing must also exclude these invalid source pixels; changing only the final alpha can still blend the white background into gray streaks. Check masks against the actual sampling region, and do not copy that case's color channel threshold.
- Alpha can fix a texture's background. It cannot fix the head shell poking through, back hair passing in front of the front layer, or real gaps between surfaces. With several transparent layers, also check the side view, occlusion order, and the current renderer's transparency behavior.
- If a surface edge cuts straight through a main strand painted in the texture, blunt ends, doubled images, or broken lines appear. Adjust how strand boundaries, geometry, and UVs correspond; do not merely cover it with a highlight.
- Eyes and ears may likewise sample only their own local regions. If eyeliner or brow lines exist in both the texture and new geometry, check for duplication. "Brow lines visible through the hair" in an illustration is a stylistic compromise, not evidence of correct attachment.

### UV validation of image textures

- When the user requires all textures to use UVs, take stock of the images the final materials actually use and the UVs assigned to them, and check the coordinate links and whether each image contributes to the final output. Record packed reference images, spare roughness maps, and active textures separately; a file that exists does not prove that a material is using it.
- Check UV layers, face-corner values, zero-area UV triangles, and the agreed atlas or UDIM range. The end caps of closed tubular parts are easily mapped to a point or line; locate the responsible faces and unwrap them locally, keeping the existing painted UVs. If the paint layout really must change, plan and verify the color transfer first, and avoid a select-all re-unwrap that misaligns the textures.
- Once the values are valid, also look at the actual UV face layout and a checker with direction markers, checking compression, direction, and seams at hair roots, fine tips, bends, and the crown pole. Zero out-of-range and zero degenerate faces does not mean no stretching; the shape of squares on screen is also affected by surface orientation and perspective, so judge it together with the surface-to-UV correspondence.
- Shared strip textures may overlap islands on purpose, but explain which strands are affected by editing one image; this is not the same as a painting atlas where each strand has its own area. List solid-color curves without images separately, and do not write "all images use UVs" as "every strand can be painted independently through UVs".
- Report the level actually checked: base mesh or evaluated result, checker, exact island-overlap check, actual brush test. When brush behavior needs verification, test-paint on a copy of the diagnostic image and then restore it; do not write items that were not run as passed.

## 4. Front and back layers, hair roots, and head shell

Check surface clearance first, then adjust materials:

| Symptom | Common candidate causes | Corresponding treatment |
|---|---|---|
| A different color patch suddenly appears in the front view | Back hair crosses in front of front hair; source-image sampling out of range | Isolate front and back layers, check actual depth and UVs, fix the responsible object |
| Fine zipper pattern or flickering | Adjacent surfaces nearly coplanar, depth conflict | Adjust actual layer clearance and each strand's curvature; do not cover it with material noise |
| Small patch of exposed skin at the side of the forehead | Inner layer does not cover the head shell, or alpha removed pixels that should be kept | Untextured/isolated check; where necessary, locate the hit object with a camera ray |
| Cap brim, straight edge, or toothed edge on the forehead after closing a gap | Inner layer too large, ending over an area that should show skin | Fix only local coverage and the hairline; do not enlarge or lower the whole ring |
| Side strand bends abruptly | Position or slope of the piecewise depth function is discontinuous | Smooth the volume transition, and check attached fine lines, thickness, and adjacent layers together |

For the ray-location method, see [execution reliability](blender-reliability.md#exposed-color-and-intersections-locate-geometry-from-visible-pixels). Before enlarging the inner layer, check the evaluated surfaces of the head shell, hair roots, and front strands; a root centerline on the outside does not mean the whole cross-section is outside.

When a parametric crown shows a central hole, repeated partings, or star-shaped stretching, check pole topology, intersecting roots, and UVs separately. When a ring-shaped surface is closed at the top, it can be reorganized into a continuous crown with a shared pole, so that several groups of roots do not each converge into overlapping degenerate top rings; keep inner layers that still provide occlusion. The crown and the strands below should use the same fixed coordinate basis to join the hair flow, and the sampling region must exclude the forehead and background. A colored top view verifies hair flow; top, oblique overhead, and side views in a neutral material verify closure and junctions. If a straight-cut root edge floats outside the crown, it forms a cap brim; you can adjust real layer clearance and curvature in a local connecting band so its upper and lower edges tuck into the neighboring layers, then check intersections and silhouette. The central error disappearing does not mean every junction is seamless.

## 5. Soft light, blush, and small features

The skin's soft shading, base color, and blush should be independently adjustable. Tie the blush to final surface coordinates or UVs and control its extent with a continuous gradient; it should stay seated in both close-ups and three-quarter views. Add faint texture and small highlights on the nose tip and lips according to the reference; thin surface marks should not become spikes from the side.

When mixing emissive stylized shading, solid shading, and lights, fix color management, exposure, and world lighting first, then test-render with a small amount of solid-shading contribution. Overexposure washes out blush and highlights; find the source that is too bright first, and do not keep deepening the red to compensate. Light power, mix ratios, and skin color parameters depend on model scale and scene; do not copy values from one successful run.

Build the arc and thickness variation of the eyebrows from the source image, and check how the outer ends relate to the bangs. For the ears, build the root, outer rim, recessed concha, earlobe, and necessary inner ridges according to how visible they are; dark color in a texture is not an actual recess. Grey models and three-quarter views are needed to confirm attachment and volume.

### Grayish or pale skin: separate brightness from color first

- "Deathly pale" may also come from a lack of warmth and saturation, so do not attribute it directly to overexposure or emission. First verify the active skin nodes, image color spaces, display transform, and preview environment, then fix the camera, lights, world, and exposure and change only one type of factor at a time. If the material has emission, first compare a version with its contribution reduced; if the improvement is small, check skin color on its own. Do not change overall exposure, lights, and all materials at once at the start, which leaves the diagnosis without a basis.
- When the original texture and UVs are already aligned and the goal is only to adjust skin color, add a clearly named multiply or saturation control after the image color and before the skin shader input, preserving the original blush and local color distribution. If the material uses both base color and emission color, verify both inputs so that old and new skin colors are not mixed. There is no need to re-unwrap UVs or overwrite the source image for this. The color space of the node calculation must match expectations, and specific RGB, saturation, and emission values stay in the project parameters.
- Take stock of the materials on the head, eyelids, and duplicated lip parts. Adjust shared skin together; harmonize separate lips while keeping their original local pink. Check the junction with the ears only when they are visible, and do not mechanically apply the same multiply color to irises, eye whites, glasses, and hair.
- Compare the cheeks, nose, and lip area in front and three-quarter close-ups first, then output side or detail images proportionate to the change. Check whether gray has turned into too red, too orange, or muddy shadows, and whether color patches appear on the eyelids; keep the bright skin tone the source image needs. Do not record areas hidden by hair in a screenshot as visually checked, and do not let a few color images stand in for face-shape or animation validation.

### Refining the eyes: eye surface, iris, and lenses

- Compare eye shape, iris center, upper and lower lid occlusion, and eye-white proportion first, then adjust color and highlights. Confirm surface depth with a three-quarter close-up; the look of the eyes cannot be fixed just by enlarging the iris or boosting emission.
- Even with valid values, local iris UVs from the source image may still sample neighboring skin, eyelids, or lashes, producing light patches along the lower edge and an irregular boundary. Look at the entire sampling region the eye surface actually covers, and align the left and right eyes separately. When tightening the UVs, preserve pupil position and pattern proportions, and re-check in a close-up with the real material. A report of zero out-of-range UVs cannot replace this step.
- When the character wears glasses, keep a with-lens/without-lens comparison using the same camera and lighting. If the problem exists in both, continue by examining iris sampling or the eye-surface material, and do not keep adjusting the lenses and overall brightness. Once the source is confirmed, adjust that layer's color, emission contribution, or optical response.
- Highlights painted in the source image can be used for a static style, but record that they are fixed to the texture; when eye rotation or relighting is needed, verify highlights and gaze separately, and do not infer animation readiness from a static convex eye surface.

## 6. Look at three results separately before delivery

- Color fixed-camera comparison: judge whether hair flow, materials, brows and eyes, ears, and blush are closer to the primary reference.
- Face grey model with hair hidden: judge the volume of brows, ears, eye surfaces, and face. A full material override removes details painted into textures, such as eyeliner, so state the purpose of the check.
- Hair in a neutral material: remove the original art's color and baked shading. Hair cards may keep alpha to show the actual visible edges; where necessary, turn alpha off as well to check the underlying mesh, and make the difference between the two clear.

Finally, reopen the file and verify assets and the scope of changes. In the report, state separately which improvements come from geometry, which come from original-art textures, and which side and back areas are inferred. Without a side reference, do not invent likeness metrics for the side; grey models, finite coordinates, and file hashes cannot replace a judgment of appearance.

## 7. Hair finish correction loop

In each round, compare the source image with the current fixed-camera render, pick the specific difference with the greatest impact, and write down candidate causes, the verification method, and the features to preserve. Keep a usable baseline; save experiments separately, and decide to adopt or reject them after actually looking at the images. Later fixes start from the adopted baseline; do not assume the highest version number is the best version. Clearly mark "not yet tried", so that a planned method is not written up as proven experience.

### Seams, doubled images, and sampling boundaries

- First give suspected adjacent parts temporary, distinct solid colors while keeping the original transparency masks, to find out which part a visible straight edge belongs to; where necessary, turn off the masks or use rays. A straight edge may come from the side of a front hair card rather than from the side hair root that appears next to it. Do not let the diagnostic scene overwrite the production project.
- Separately generated front, side, and back textures may depict different main strands. Cross-blending their colors produces double lines and doubled highlights, while switching to a hard cut produces color patches. Prefer unifying surface boundaries, strand design, and fixed UVs; a single atlas can carry continuous areas, but an atlas does not in itself guarantee that seams disappear. Do not hide inconsistencies by making the material switch hair flow with the viewing direction.
- An opacity gradient only softens edges. When both layers have their own line work, the gradient area still mixes two hair flows; if a structural boundary still cuts through a main strand, adjust the boundary and the corresponding texture. Check the front silhouette and three-quarter view, and do not conclude it is fixed just because the straight edge has become fainter.
- Verify image channels and actual pixels: a checkerboard painted into RGB is not alpha. Lowering the background-removal threshold may expose the checkerboard or white background as white spots on the face; also watch for light purple highlights and white fur being removed by mistake. A threshold applies only to the sampling region that was checked.
- After editing or generating a UV atlas, check it piece by piece: silhouette, the opening for the face, edge margins, and whether it is still aligned with the original UVs. Generated results may change the shape of the bangs, so even when the style is similar, white edges, black edges, or out-of-range sampling can appear. Adopt only areas that align acceptably, and keep the original texture or realign for the rest.

### Strands and local fur flow

- Build long-hair UVs along the strand length, and check width, cross-section, and texture direction. Longitudinal fine lines add surface detail but cannot fix equal-width, curtain-like main strands, repeated hooked ends, or unreasonable gaps; do not use denser lines in place of main strand organization.
- For large gaps in the inner layer, check the relationship between strand centerlines and adjacent layers first. If the intent is only to draw a group of strands together, avoid scaling all vertices directly, which squeezes the strand cross-sections into thin ropes. When shaping the ends, control centerline curvature and cross-section taper separately, and preserve width and long and short layers; straightening all ends uniformly may turn them into a row of spikes. Attached outlines and highlights deform along with them.
- Ear fur and long hair flow differently. Reusing longitudinal long-hair UVs directly on a few triangles may produce slanted stripes and a stiff folded-paper look, and hiding stray lines does not supply the missing tuft volume. Compare the ear outline, concha, white-fur coverage, and direction to decide whether a local texture and surface rebuild are needed. Local UVs from the original art still need a side-thickness check and cannot be accepted from the front texture alone.

### Fine-strand finish and the crown-to-long-hair transition

- Translate "silky and layered" into main strand silhouettes and negative space, the transition between roots and support surface, the direction and spacing of fine strands, and finally how they catch the light. Check curvature, width, and taper with a few continuous long arcs first, then lay down accompanying fine strands. A high spline count, smooth shading, and the absence of bump/displacement nodes do not prove that the silhouette is fair or the hair natural.
- When generating back-of-head hair flow parametrically, have the support surface and fine strands share one continuous direction from parting to crown to long hair. When side hair is adapted to a new outer volume, move its accompanying fine strands with it, and match changes in tip length too, so the support surface does not stick out through gaps. For local changes to the ends, preserve roots and silhouettes that are already stable.
- When crown strands and hanging long hair are generated in separate segments, check tangents, coverage, actual spacing, and root cross-sections at the junction. Uniform meridian lines may form a ring band, and a uniform fan may crowd together dense pointed roots; matching the total counts of the two groups is not the same as matching density per unit of surface area. Boundary control points that meet also do not mean visible strands cover the seam. Check it together with radius, interpolated direction, and adjacent guide lines; where necessary, carry the strands smoothly into the neighboring hair flow and taper them, and do not simply pile on thick lines to fill the seam.
- When a cap-shell look, horizontal light-dark lines, or large grayish bright areas appear, view the support surface, native strands, and inner layer separately with the same camera and lighting, then run hide/show comparisons on the candidate layer. First determine whether the cause is the base layer's edge showing, insufficient strand coverage, or reflection contribution. If an opacity experiment brings no visible improvement, go back to the baseline and do not stack more fade nodes. Check the top, back, three-quarter, and root close-ups before the full delivery batch.
- Adding fine strands fixes only the areas they actually cover. After widening the receiving surface or burying the roots, still check for hard support edges, raised ledges, and the crown-to-long-hair junction; a transparent fade can only soften edges. If a back-hair replacement damages areas that were previously fine, keep the compatible parts and reject the regressed experiment, and do not write up a scheme that was not adopted as proven experience.
- Once the geometry is stable, use the current materials and lights to check whether highlights run continuously along the hair flow and whether large metallic-looking areas or scattered glints appear. If native strands are the source of the grayish brightness, adjust reflection, transmission, and roughness for the current scattering model, and check which inputs actually take effect in that mode; do not darken the support surface and overall lighting along with them. More fine lines or brighter highlights are not automatically more realistic; keep judging by the main strands and light-dark organization of the source image, and do not treat specific parameters as a universal recipe.
