# Colour & Lighting — Si Random Quotes Palette, Shadow, Caption Readability

Style reference: premium cinematic 2D cartoon; flat vector with soft
gradients (Kurzgesagt family — deep tinted grounds, warm saturated accents,
rounded shapes, no photoreal texture); NOT a copy of any channel's
characters or exact designs. Palettes below are the project's own,
specified for Episode 06/07.

## 1. The three looks — one per time-of-day
| Look | When | Sky / background | Key light | Mood |
|---|---|---|---|---|
| **Dusty blue / lavender day** | Scenes 1–4 (day, rain) | Dusty blue `#7C93B8` → lavender `#B9A8C9` gradient, desaturated | Cool soft daylight, slightly overcast | Calm, reflective, a little tired |
| **Deep navy night** | Late scenes, rain at night | Deep navy `#16233F` → `#0E1830`, stars/rain | Warm practical light (lamp `#FFB46B`) as the only warm source | Lonely, then hopeful |
| **Warm peach end card** | Closing quote + CTA | Warm peach `#FFC9A3` → `#FF9E7D` gradient | Warm, even, no shadows | Warm payoff, "a bad chapter doesn't mean a bad story" |

Rules:
- **One palette per scene, never two.** A scene that drifts from day to
  night mid-shot breaks the mood; change palettes only on a cut (or a
  0.45 s dissolve).
- **Max 5–6 hues per scene + one dark.** More hues = muddy. The day look:
  dusty blue, lavender, slate, warm skin/peach accent, white.
- **Backgrounds are never pure black/white:** darkest `#0E1830`, lightest
  warm off-white `#F7F1E8`. Pure #000/#FFF crush detail and fight captions.
- **60-30-10:** 60% dominant (sky/ground), 30% secondary (buildings, clothes),
  10% accent (umbrella, quote card, CTA button). The accent is the *only*
  fully saturated colour in the frame.

## 2. Palette — exact values (use these hex codes)
```
DAY — dusty blue / lavender
  sky top       #7C93B8   sky bottom    #B9A8C9
  distant bldg  #8A9BB5   mid bldg      #6E7FA3
  ground/puddle #5A6B8C   rain streak   #FFFFFF @ 25%
  mascot skin   #F2C9A0   mascot shirt  #E8E4DA (warm off-white)
  mascot pants  #4A5A78   umbrella      #E85D3D (accent — warm coral red)
  hair          #3A2E28

NIGHT — deep navy
  sky top       #16233F   sky bottom    #0E1830
  distant bldg  #1E2F52   mid bldg      #24365E
  ground        #101A2E   lamp glow     #FFB46B (radial, warm)
  rain streak   #AFC4E8 @ 30%
  mascot shirt  #D8D2C4   umbrella      #E85D3D (same accent — continuity)

END CARD — warm peach
  bg top        #FFC9A3   bg bottom     #FF9E7D
  card          #FFF6EC   quote text    #2B2118 (near-black warm)
  accent/CTA    #E85D3D   secondary     #7C5A3A
```
- **Accent continuity:** the umbrella `#E85D3D` is the same in day and
  night — it is the visual thread through the episode. The CTA button
  reuses it on the end card.
- **Do not copy Kurzgesagt's palette** (`#FFD166`, `#F4A261` yellows,
  `#0B0E2A` ground) — same *family* (dark ground + warm accent), different
  values. The values above are the project's own.

## 3. Lighting & shadow — flat 2D, but with direction
- **One light direction per scene, stated in the shot list.**
  Day: top-left, 45°. Night: lamp, low-right. End card: even, no direction.
  Every shadow and highlight must agree with it — a shadow pointing the
  wrong way is visible in one frame.
- **Ground shadow:** ellipse under the character, black @ 20–28% opacity,
  blur 8–12 px, offset 4–8 px *away* from the light. It scales with the
  jump: shadow scale 1.0 on the ground → 0.7 and opacity 12% at jump peak
  (further from ground = smaller + lighter). Shadow *never* detaches from
  the ground line.
- **Contact shadow:** a second, smaller, darker ellipse (black @ 35%)
  directly under each planted foot — sells the foot-plant (see rigging).
- **Form shading (2D):** two tones max per shape — base + one darker
  same-hue tone on the shadow side (multiply, 12–18% darker), plus one
  soft highlight (white @ 25–40%) on the light side. No gradients *inside*
  a character shape except the sky and the lamp glow — flat shapes + one
  shade = the premium cartoon look. Kurzgesagt uses 2-stop gradients per
  shape; this project uses flat + shade, which is cheaper to keep consistent.
- **Rim light (night):** a 3–5 px warm edge (`#FFB46B` @ 60%) on the
  lamp side of the character. One rim only — it separates the character
  from the navy background without a black outline.
- **Rain:** streaks are *light*, not dark — white/blue-white @ 20–30%,
  2 px wide, 30–60 px long, angled 10–15° (wind). Rain in front of the
  character is brighter/larger (foreground layer, 1.3× parallax); rain
  behind is dimmer. Puddle reflections: flip the lamp/character colours
  at 15% opacity with a horizontal squash (scaleY 0.3) — cheap and effective.
- **No black outlines on everything.** Outlines: darker same-hue, 2–3 px,
  only on the hero character and hero props. Background shapes: no outline.
  Varied ink (thicker on the shadow side, 3 px vs 2 px) adds the hand-drawn
  premium feel — this was part of the v2 rig improvement.

## 4. Contrast for caption readability
Captions are karaoke word-highlighted, burned into the video. They must
survive the busiest background (rain + buildings).

- **Caption style:** bold rounded sans (Poppins Bold / Nunito ExtraBold
  family), white `#FFFFFF` text, **dark pill behind it** — a rounded
  rectangle, black @ 55–65% opacity, padding 16 px horizontal / 10 px
  vertical, corner radius 18 px. Never bare white text on a light sky.
  Alternative where the pill fights the design: white text + 3 px black
  stroke @ 70% + soft drop shadow (0, 4 px, 8 px blur, black @ 50%).
- **Contrast ratio:** white on the 60%-black pill over the lightest
  background (lavender `#B9A8C9`) ≈ 7:1 — passes WCAG AAA for large text.
  Bare white on lavender is ~2.2:1 — fails. **Test every caption
  background: if the pill is removed, the text must still pass 4.5:1.**
- **Active word highlight:** current word in accent `#FFD166` (warm
  yellow, readable on the dark pill) or `#FFB46B`; upcoming words white
  @ 85%; spoken words white @ 55% (dimmed). One highlighted word at a time.
- **Size:** caption text 44–54 px at 1080×1920 (cap height ~32 px),
  2 lines max, 2–4 words per line. Smaller than 40 px is unreadable on a
  phone at arm's length.
- **Position:** y 1150–1250 (see `cinematography.md` safe areas). Never
  over the character's face; if the character is low in frame, move the
  caption pill to y 1080–1150 — but never below y 1250.
- **Hook / title text:** larger (64–84 px), same pill rule, placed
  y 300–500. Punch card ("PLOT TWIST!"): 96–110 px, accent background
  `#E85D3D`, white text, elastic pop (see 12-principles).
- **End-card quote:** 56–64 px, `#2B2118` on `#FFF6EC` card — dark on
  light, ratio ~12:1. No pill needed on the card itself.

## 5. Colour QA checklist
- [ ] One palette per scene; palette change only on a cut/dissolve
- [ ] ≤ 6 hues per scene; accent is the only fully saturated colour
- [ ] Light direction stated and consistent (shadows agree)
- [ ] Ground shadow present, scales with jump height
- [ ] Character separates from background: luminance ratio ≥ 1.8× at the silhouette edge (or rim light at night)
- [ ] Caption pill present; contrast ≥ 4.5:1 even without the pill
- [ ] Active word highlight is exactly one word, colour distinct from body text
- [ ] Umbrella `#E85D3D` identical in every scene (continuity check)
- [ ] No pure #000 / #FFF in the frame (except caption text white)
- [ ] Colour-blind check: the story beat must not depend on red-vs-green alone (the red umbrella is an accent, never the *only* signal — pair it with shape/position)
