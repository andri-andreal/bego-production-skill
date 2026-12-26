# Cinematography — Shots, Composition, Camera, Cutting (1080×1920)

Sources: LibreTexts "Video Composition" (rule of thirds, 180° rule, headroom);
HSM University VIS-101 Lesson 11 (composition in motion, vertical video);
GenHQ "68 Essential Filmmaking Principles"; Meta/Google vertical safe-zone
specs via Mellow/WaveVision/Cutroom research (Nov 2026); Motion Design
School *Frame by Frame Ninja* (camera moves).

Canvas: **1080 × 1920, 9:16, 30 fps.** All px values are on that canvas.
Thirds grid: vertical lines at x = 360 and x = 720; horizontal lines at
y = 640 and y = 1280.

## 1. Shot types — scale ladder (character ~700 px tall in frame)
| Shot | Framing | Height in frame | Use in Si Random Quotes |
|---|---|---|---|
| Extreme wide / establishing | Whole environment, character < 25% | < 480 px | Scene 1: rainy street, mascot small — sets mood |
| Wide | Head to toe + space around | 700–900 px | Walking / travelling shots |
| Medium (waist-up) | Waist to head | 500–650 px | Default dialogue shot |
| Medium close-up | Chest to head | 350–500 px | Emotional lines, sad scenes |
| Close-up | Head + shoulders | 250–350 px | Punchline, closing quote, tears |
| Extreme close-up | Eyes / mouth only | < 150 px | One beat max per episode (e.g. eye welling up) |
| Insert | Object only (umbrella, phone, quote card) | — | Punch card "PLOT TWIST!", end card |

Rule: **establish wide, then go closer as emotion rises.** Never open on
a close-up (no geography) and never stay wide for a sad line (no face).
Cut size change per cut: ≥ 1 step on the ladder (wide → medium is fine;
medium → medium-close-up feels like a mistake — it is the 30° rule, §4).

## 2. Rule of thirds & composition
- Place the **eyes on the top horizontal third line (y = 640)** for
  medium/close-up dialogue. Place the hero on a vertical third (x = 360
  or 720), never dead centre unless the shot is deliberately symmetrical
  (end card, punch card — symmetry = importance / finality).
- **Headroom:** 40–80 px above the head in a medium shot. More than 120 px
  reads as "lost / small"; less than 20 px risks cropping when the head bobs.
- **Look room / nose room:** space in front of the face on the side the
  character looks toward: ≥ 150 px. A face 60 px from the edge it looks
  toward feels trapped.
- **Lead room:** a walking character needs ≥ 200 px of empty frame ahead
  of them in the direction of travel, and less behind.
- **Balance:** if the hero is on the left third, put a secondary element
  (lamp, tree, rain streak) on the right third — otherwise the frame tips.
- **Horizon:** in 9:16, put the horizon on the lower third (y = 1280) for
  sky/mood, or the upper third (y = 640) for ground/action. Never centre it.
- **Clean background:** nothing behind the head that looks like it grows
  out of it (pole, branch, sign edge). The umbrella-pole-through-face defect
  is a composition failure as much as a rig failure — check the background
  layer against the head bounding box every frame of a move.
- **Silhouette test:** at thumbnail size the hero's outline must read in 1 s.

## 3. The 180-degree rule
- Draw an imaginary **axis of action** through two characters (or along
  the direction of travel). Keep the camera on ONE side of it for the whole
  scene. Cross it and the characters swap sides / look the same way — the
  audience loses geography instantly.
- Same for movement: a character walking left→right in shot 1 must walk
  left→right in shot 2, unless the audience sees them turn, or shot 2 is a
  neutral shot (walking toward/away from camera, on the axis).
- Legal ways to cross: (a) move the camera across the line *in a continuous
  shot* so the audience sees it happen; (b) cut to a neutral shot on the
  line, then cross; (c) cross deliberately for disorientation (one beat,
  e.g. the plot-twist moment — and only there).
- In Si Random Quotes most scenes are single-character, so the axis is the
  **direction of travel / eyeline**. Keep the mascot's walk direction and
  eyeline consistent across cuts within a scene.

## 4. The 30-degree rule & eyeline match
- Two consecutive shots of the same subject must differ by **≥ 30° in
  camera angle** (or ≥ 1 shot size), or the cut reads as a jump / glitch.
- Shot/reverse-shot: two speakers framed at the same size, mirrored
  (A left looking right, B right looking left), eyelines just off-lens and
  matching in height. Eyeline mismatch (one looks up, one looks level)
  breaks the conversation.
- Match on action: cut *during* a movement (hand rising, head turning),
  not before or after it — the motion carries the viewer across the cut.

## 5. Camera movement — push-in, pan, parallax
Camera moves must be **motivated** (following emotion or action) and
**slow** — a fast unmotivated move in a 90-second reflective piece reads
as panic. All moves ease in-out; never linear.

| Move | Implementation (30 fps) | When to use |
|---|---|---|
| **Push-in** (slow zoom) | Scale 1.00 → 1.06–1.10 over the scene (2–4 s), `Easing.bezier(0.42,0,0.58,1)`; or translate the camera layer. Max 10% or it feels like a zoom lens, not a dolly. | Emotional escalation, closing quote, realisation beat |
| **Pull-out** | Scale 1.08 → 1.00 over 2–3 s | Reveal, loneliness, scene end |
| **Pan** | Translate background+character X by 40–120 px over 2–4 s, ease-in-out | Following a walk (pan WITH the character, keeping them on a third), revealing a location |
| **Tilt** | Vertical pan, same numbers | Looking up at rain / down at a puddle |
| **Parallax** | Layers move at different rates: foreground 1.0×, midground 0.5×, background 0.25×, sky 0.1× the camera move. Formula: `layerX = camX × depthFactor`. | Every travelling / walking shot — depth without 3D |
| **Handheld / breathing** | Subtle sine: `x = 3·sin(frame·0.08)`, `y = 2·sin(frame·0.11)`, amplitude ≤ 4 px | Intimate / sad scenes only; never on punch cards or end cards |
| **Static** | No move | Punch card, end card, hook (first 3 s) — stillness makes the *character* move read bigger |

- **One camera move per scene, maximum.** A push-in AND a pan in one scene
  competes with the performance.
- **Parallax depth stack for a street scene (back → front):** sky gradient
  (0.05×) → distant buildings (0.2×) → mid buildings/trees (0.5×) →
  ground/puddles (0.8×) → character (1.0×) → foreground rain streaks
  (1.3×, blurred, 30% opacity). Rain in the foreground sells depth for free.
- **Zoom vs dolly:** in 2D code, scaling the whole scene = zoom (flattens);
  scaling background less than foreground = dolly (parallax, keeps depth).
  Prefer the dolly fake: foreground scale 1.06×, background 1.02×.

## 6. Cut rhythm
- **Average shot length in a 90–120 s episode:** 8–15 s per scene, with
  1–2 internal cuts (shot-size change) inside longer scenes. A cut every
  3–4 s feels like a trailer; a single 20 s shot feels like a security camera.
- **Cut on the beat or on the word:** cut at a stressed word, a gesture
  peak, or a music beat — never mid-blink or mid-syllable.
- **Cutting rule of thumb:** if the audience has understood the shot, cut.
  If they have not, hold. The sad beat after a line needs a 12–18 frame
  hold *before* the cut, or the emotion is thrown away.
- **Transitions:** hard cut is the default. Cross-dissolve 0.45 s (13–14
  frames at 30 fps) only for time passing / memory / dream. No wipes,
  no spins, no glitch transitions in this style — they fight the premium
  calm tone. (See `pacing-editing.md` for the dissolve spec.)

## 7. Safe areas — 1080×1920 (Instagram Reels / TikTok / Shorts)
Platform UI covers the frame. Meta's published ad margins: **14% top,
35% bottom, 6% each side**. Converted to 1080×1920:

| Zone | Pixels | What lives there |
|---|---|---|
| Top exclusion | y 0–269 | Profile row, search — no text |
| Bottom exclusion | y 1248–1920 | Username, caption, audio pill, nav — no text |
| Side margins | x 0–65 and 1015–1080 | Cropping on tall screens — no text |
| Right action rail | x 960–1080, y ~1150–1700 | Like/comment/share stack — no faces or text |
| **Text safe box** | **x 65–1015, y 269–1248** | All readable text, hooks, punch cards |
| **Conservative text box** | **x 108–972, y 270–1248** | Use this for captions — survives TikTok + Shorts too |
| Picture safe | x 65–1015, y 270–1536 | Faces, character, props (keep out of right rail below y 1152) |
| Bleed | Anywhere | Backgrounds, decoration, rain |

Practical rules:
- **Karaoke captions: y 1150–1250** (just above the bottom exclusion,
  inside the text safe box). Two lines max, 2–4 words per line.
- **Hook text (first 3 s): y 300–500**, centred, inside x 108–972.
- **End card / closing quote: y 500–1100**, centred — the middle of the
  safe box, where nothing covers it.
- **Character's face:** keep the face centre inside x 108–900, y 300–1150
  (clear of the right rail and the bottom caption zone).
- **Profile-grid crop:** the cover is shown as a 3:4 tile — the centre
  1080×1440 (y 240–1680) is what sells the tap. Keep the hero in it.
- Test: overlay the safe-zone guides on the final render and scrub —
  any text outside the box for ≥ 0.4 s is a fail.

## 8. Shot list template (per scene)
```
Scene N — [one-line idea]
  Shot: [wide/medium/close-up] — hero at [third], eyes y=640
  Camera: [static / push-in 1.00→1.08 / pan L→R 80px / parallax stack]
  Axis: mascot travels [L→R / R→L / toward camera] — consistent with prev. shot
  Safe: face x__–__, captions y 1150–1250, hook y 300–500
  Cut: [hard cut / 0.45s dissolve] to Scene N+1 on [word/gesture/beat]
```
