---
name: motion-design-animation
description: Professional programmatic character animation and motion design — 12 Principles, rigging/FK/IK, walk/run cycles, lip sync, cinematography, 17 motions, 19 expressions, visual quality gate. Use for any character animation, video, or motion-design task.
---

# Motion Design and Character Animation

## Produce a professional animated video programmatically

- Start from the script, not from the code.
- Read the script and name the emotional arc in one sentence before you draw anything.
- Fill in `templates/storyboard.md` with one row per shot before you build.
- Keep every animation deterministic. Never use `Math.random`, `Date.now`, or time based logic in a rendered frame.
- Render at 30 fps. Use 1080x1920 for final videos and 720x1280 for fast exercise renders.
- Work on a CPU only machine by keeping renders short and pointing `TMPDIR` and every frame cache into the workspace, since `/tmp` is only 512 MB.

## Learn the craft before you animate

- Read `research/12-principles.md` and apply anticipation, squash and stretch, staging, follow through, and easing to every movement.
- Read `research/rigging-kinematics.md` before you build any jointed character.
- Read `research/walk-run-cycles.md` before any walk or run. Pin the stance foot to the ground and bend the knee on the swing leg.
- Read `research/lip-sync.md` before any talking. Map Whisper word timings to visemes and let the mouth lead the audio by 1 to 2 frames.
- Read `research/cinematography.md` for shot choice, safe areas, and camera moves.
- Read `research/color-lighting.md` for the project palettes and caption contrast rules.
- Read `research/pacing-editing.md` for scene length, beat sync, and the 3 second hook rule.
- Record every new technique that works in your project notes. Record failures there too, so the next run does not repeat them.

## Use the character system

- Import from `src/index.ts`. It exports the easing library, the mascot component, the jointed rig, the motion library, the expression library, lip sync, and camera helpers.
- Use `src/character/Mascot.tsx` for the grey speech bubble mascot. It swaps expression sprites, blinks on a deterministic cycle, breathes, and squash stretches. Never give the mascot a neck, a human torso, human proportions, or human clothes.
- Use `src/character/Rig.tsx` for a humanoid character. It uses head 1/7.5 of height, legs 50 percent of height, arms reaching mid thigh, and pivots at shoulder, elbow, hip, knee, and ankle. Read its `POSTURE_CHECKLIST` comment before you render a pose.
- Use `src/motion/motions.ts` for the 17 motions. Each takes frame, fps, and a config with duration, speed, intensity, direction, and expression, and returns a frame transform.
- Use `src/expressions.ts` for the 19 expressions. Each expression sets the face and the body language together, never the face alone.
- Use `src/camera.ts` for push in, pan, parallax, and shot presets. Keep the camera move slower than the character move in the same shot.

## Build the video in order

- Analyse the script and fill in the storyboard.
- Generate the voiceover once with ElevenLabs and never regenerate it to retry. Save it under the episode folder.
- Transcribe it with faster-whisper and clean the wording to match the script exactly.
- Build the scenes from the storyboard, one scene at a time, with the caption pill and headline in place.
- Mix the voiceover with a low ambient music bed in FFmpeg and fade in and out.
- Render a preview, evaluate it with the quality gate below, fix the worst issue, and render again. Allow at most 2 re-renders per exercise or scene.

## Run the visual quality gate

- Never treat a successful render as proof of quality.
- Extract frames with FFmpeg, for example `mkdir -p frames && ffmpeg -i video.mp4 -vf fps=2 frames/%04d.png`, and read every frame yourself.
- Build a contact sheet from those frames and check composition, character consistency, clipping, overlaps, distortion, and text readability.
- Extract consecutive frames around every fast move and check for foot sliding, X legs, and props crossing the face.
- Score the video out of 100 against the checks above, and name the defect behind every point lost. The target is 90.
- If the score is below 90, record the specific fix, apply it, and re-render once. If it still fails, record the gap honestly instead of inflating the score.
- If you could not view a frame, say so. Never fabricate visual verification.

## Use the mascot correctly

- The mascot is a grey speech bubble. The bubble is the head and the body, about 50 percent of total height.
- Its expressions change only through eyes, brows, and mouth, plus symbols such as `?`, `zzz`, and the anger mark.
- Its sprites live in `<episode>/mascot/sprites/`. The transparent re-keyed set belongs in `<episode>/mascot/sprites-transparent/`.
- Animate it by swapping sprites, crossfading expressions, squash and stretch on the bubble, bobbing, and cycling the 8 walk frames. Never bend it with joints.
- Keep its white gloves, white sneakers, and thick black outline. Keep the blue disc only when the scene calls for it, and never leave a white box behind it.

## Know the common mistakes

- A flat puppet with no shading, no overlapping limbs, and no ground shadow.
- A human head at 1/4.3 of height instead of 1/7.5, a 44 px stick neck, and arms that stop at the hip.
- Legs crossing into an X during a walk, and a planted foot sliding frame by frame.
- A prop such as an umbrella pole passing through the face.
- Squash and stretch inverted, so the ball is wide in the air and tall on impact.
- A mascot rendered with a white background box instead of a transparent background.
- Check this list, and the failures in your project notes, before you start a new video.
