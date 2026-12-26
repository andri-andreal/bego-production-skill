# Lip Sync — Phonemes, Visemes, Whisper Timing, Bahasa Indonesia

Sources: Rhubarb Lip Sync (Daniel S. Wolf, open source, MIT) mouth-shape set
A–H + X; Adobe Character Animator viseme guidance; Azure / Amazon Polly /
Meta (Oculus) Lipsync viseme tables; NumberAnalytics "The Art of Lip Sync";
InteractivePrimer lip-sync pipeline. Whisper word timings are the input in
this project's pipeline (faster-whisper word-level timestamps).

## 1. Phoneme vs viseme — the many-to-one collapse
- A **phoneme** is a unit of *sound* (~40 in English, ~30 in Indonesian).
- A **viseme** is a unit of *visible mouth shape*. Sounds that differ only
  in voicing or tongue position (invisible from outside) share one viseme.
- ~40 phonemes → **9–15 visemes**. You do not need 40 mouth shapes; you
  need ~9 clear ones, and the audience's brain fills in the rest.
- **Rule: animate visemes, not letters.** The letter "c" is /k/ or /s/
  depending on the word — map from sound, never from spelling.

## 2. The mouth-shape set (9 shapes — Rhubarb A–H + X)
Draw each shape as a distinct, readable mouth at the shot's framing. At
1080×1920 with the head ~250 px tall, the mouth is ~40–60 px wide — shapes
must differ in jaw drop and lip rounding, not in fine detail.

| Code | Shape | Jaw / lips | Sounds (English) | Sounds (Bahasa Indonesia) |
|---|---|---|---|---|
| **X** | Rest / closed-neutral | Lips gently closed, relaxed | Silence, pauses | Silence, pauses |
| **A** | Closed, lips pressed | Lips fully together | P, B, M | P, B, M |
| **B** | Slightly open, teeth near | Small opening, teeth almost meet | Most consonants; neutral vowels | Most consonants; schwa /ə/ |
| **C** | Open, lips spread | Jaw half-open, corners pulled back | E, EH ("bed"), IH ("sit") | E ("besok"), I ("istirahat") |
| **D** | Wide open | Jaw fully dropped, tall opening | A, AH ("father", "cat") | A ("apa", "mata") — the commonest vowel |
| **E** | Rounded, mid | Lips rounded, medium opening | O, OW ("go"), ER | O ("tolong", "pohon") |
| **F** | Small round / pursed | Lips pushed forward, small circle | U, OO, W ("you", "food") | U ("untuk", "duduk"), W ("waktu") |
| **G** | Teeth on lip | Upper teeth on lower lip | F, V | F, V ("maaf", "aktivitas") |
| **H** | Tongue raised | Tongue visible behind upper teeth | L ("long"), TH | L ("lelah", "selalu"); R is near-neutral, use B |

Notes:
- **Indonesian is viseme-friendly:** 5 pure vowels (A I U E O) map cleanly
  onto D / C / F / C / E, and there are no diphthong-heavy reductions like
  English. The main work is the consonant closures (A, G) and the open
  vowels (D).
- **D (wide open A) is the hero shape in Indonesian** — "a" is the most
  frequent vowel. Make D the biggest, most open shape; if D and C look
  alike, the whole line reads as mumbling.
- **H is optional at this framing.** If the mouth is < 50 px wide, merge H
  into B — the tongue is not readable and the extra shape adds noise.
- **F vs E:** F is a *smaller, more projected* circle than E. If they look
  identical, shrink F's opening by 30% and push the lips 4 px forward.

## 3. Whisper → viseme pipeline (this project)
Input: faster-whisper word-level segments, e.g. 23 word-level timed
segments for Episode 06. Whisper gives **word** timings, not phonemes —
so the pipeline is word → letters/sounds → viseme, not phoneme-perfect.

```
1. Whisper word segments: [{word, start, end}]  (seconds, 2-decimal)
2. For each word, split into syllables by vowel (A/I/U/E/O).
   Each syllable gets one dominant viseme = its vowel (D/C/F/C/E),
   with consonant visemes (A/G/B) inserted at syllable onsets:
   "istirahat" → I(C) - S(B) - TI(C) - RA(D) - HAT(D, ends T→B)
3. Frame conversion: frame = round(time × 30).
   A word 0.42 s long starting at 1.20 s → frames 36–49 (13 frames).
4. Assign viseme keys at syllable centres, NOT at syllable starts:
   keyFrame = round((syllableStart + syllableEnd) / 2 × 30).
   The mouth should be *at* the shape when the sound peaks.
5. Blend between keys over 2–3 frames (ease-in-out). Never cut.
   Hold a viseme a minimum of 2 frames — a 1-frame shape is invisible
   and reads as a flicker.
6. Drop weak syllables: if a syllable is < 0.08 s (2–3 frames), skip its
   consonant and let the vowel carry it. The mouth cannot reach every
   extreme at natural speech speed.
```

Worked example — "ketika hidup nggak kasih waktu" (Episode 06 line):
```
word      time        frames  visemes (keyed at syllable centres)
ketika    0.00–0.45   0–14    K(B) E(C) TI(C) KA(D)
hidup     0.45–0.80   14–24   HI(C) DUP(F→A on P)
nggak     0.80–1.10   24–33   NGGA(D) K(B)
kasih     1.10–1.45   33–44   KA(D) SIH(C)
waktu     1.45–1.85   44–56   WA(D) K(B) TU(F)
```
Note the closures: the P in "hidup" and K in "nggak/waktu" are the moments
the audience can *check* — a missed P/B/M closure is the most noticeable
lip-sync error there is.

## 4. Timing rules
- **Mouth leads audio by 1–2 frames.** Place the viseme key 1–2 frames
  *before* the Whisper timestamp. Viewers read the mouth first; a mouth
  that trails the audio feels late, a mouth 1–2 frames early feels in sync.
  (Shift the whole mouth track −1 frame at 30 fps as a starting point,
  then judge by eye with audio playing.)
- **Hit the closures.** P/B/M (A shape) and F/V (G shape) must be exact:
  the closed shape must be genuinely held for ≥ 2 frames on the sound.
  If in doubt, prioritise closures over vowels.
- **Hold vowels, pass through consonants.** A stressed vowel holds 4–8
  frames at its full shape; an unstressed consonant is a 2-frame pass-through
  on the way to the next vowel. The face never fully reaches every shape —
  it aims at the stressed ones.
- **Do not shape every sound.** At ~5 syllables/second, several sounds
  arrive within a handful of frames. Key the stressed syllables and the
  closures; let weak syllables be implied by the in-betweens.
- **Pauses:** mouth returns to X (rest) over 3–4 frames when a pause is
  > 0.25 s. For shorter gaps (< 0.15 s) stay in a neutral B — the mouth
  does not have time to close and reopen.
- **Coarticulation (smear):** real mouths blend — the shape for a sound
  is influenced by its neighbours. Implement by blending 2–3 frames
  between keys (never a hard cut) and by letting the jaw (the slow part)
  lag the lips by 1 frame: `jaw(t) = lips(t − 1 frame)`.
- **End of line:** mouth closes to X over 4–6 frames after the last word
  ends; do not freeze on the last vowel.

## 5. Layering — the mouth is not the performance
- **Jaw:** drives the open/close (D/C shapes). Jaw rotation 0–12° from
  rest; D = 12°, C = 7°, B = 2°, A = 0° (closed).
- **Lips:** drive rounding/spreading (E/F vs C). Lips are a separate layer
  from the jaw so rounding can happen while the jaw is open.
- **Eyebrows/eyes:** raise brows 2–4 px on stressed words and questions;
  blink every 3–5 s (never mid-word on a stressed syllable — it reads as
  a flinch). Eye direction follows the thought, not the mouth.
- **Head:** micro-nods (2–3°, 6–8 frames) on stressed words; a slow head
  tilt on a sad line. Head motion must be *slower* than the mouth or the
  face looks like it is chewing.
- **Breath:** a 0.5–1 s inhale (chest scale 1.02×, mouth slightly open B)
  before a long line. Without it, long lines feel breathless.

## 6. Common mistakes
| Mistake | Why it fails | Fix |
|---|---|---|
| Flappy puppet (mouth opens/closes per word, same shape) | No viseme variety | Use the 9-shape set; vowels must differ |
| Mouth trails audio | Feels dubbed | Shift mouth track −1 to −2 frames |
| Every phoneme keyed | Flicker, mechanical | Key stressed syllables + closures only; min 2 f/shape |
| Hard cuts between shapes | No coarticulation | Blend 2–3 frames, ease-in-out |
| Closed mouth never fully closes on P/B/M | Most checkable error | Hold A for ≥ 2 frames, verify by scrubbing |
| Mouth moves but face is dead | No performance | Add brows, blink, head micro-motion |
| Lip sync on a wide shot | Shapes unreadable < 40 px | At wide framing, simplify to open/close (jaw only) + head motion |
| Using spelling, not sound | "c" = /k/ or /s/ | Map from phonetics; test with Indonesian minimal pairs (e.g. "kasih" vs "kasi") |

## 7. QA checklist
- [ ] Watch with sound OFF: can you read the stressed words from the mouth?
- [ ] Watch with sound ON, eyes on the mouth: closures (P/B/M, F/V) land on the sound
- [ ] Scrub the 3 loudest words: mouth is at the vowel shape at the syllable centre
- [ ] No shape held for only 1 frame (flicker check)
- [ ] Pauses > 0.25 s return to X; short gaps stay in B
- [ ] Mouth leads audio by 1–2 frames (shift and re-check)
- [ ] Brows/blink/head present but subordinate to the mouth
