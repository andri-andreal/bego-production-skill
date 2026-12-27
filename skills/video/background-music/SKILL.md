---
name: background-music
description: Generate and mix royalty-free background music (BGM) for short videos — procedural synth bed in calm, horror, upbeat, pixel/chiptune, tech, or cinematic mood, ducked under voice-over with ffmpeg. Use when a video needs background music, a music bed, horror ambience, or chiptune backing and no licensed track is supplied. No API key, no downloads, stdlib Python only.
---

# background-music

Original in-house skill. The bed is synthesized locally, so it is
royalty-free and safe for commercial brand videos. Never substitute a
downloaded/copyrighted track unless the user supplies it or its
licence is verified.

## Generate a bed

```bash
python3 ~/.claude/skills/background-music/scripts/bgm.py \
  --mood pixel --duration 40 --out bgm.wav
```

- Moods: `calm` (calm explainers), `horror` (horror stories), `upbeat`, `pixel` (chiptune square arp, retro/RPG stories), `tech` (tech HUD/news), `cinematic`.
- `--duration` = exact video length in seconds; the script fades in
  0.4 s and out over the last 1.2 s, peak-normalized.
- `--bpm` and `--seed` optional; same seed = same bed (reproducible
  rebuilds). Change seed for a variation, not the whole arrangement.
- Output is 44.1 kHz stereo WAV. Convert/mux with ffmpeg as needed.

## Mix under voice-over (ducking)

BGM must sit *under* narration, never fight it. Sidechain-duck it:

```bash
ffmpeg -i video.mp4 -i vo.wav -i bgm.wav -filter_complex \
 "[2:a]volume=0.35[bg];[bg][1:a]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=300[duck];[1:a][duck]amix=inputs=2:duration=first:normalize=0[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -shortest out.mp4
```

Rules learned in production:
- Voice-over stays one continuous track at +0.5 s offset; never speed
  it up or trim pauses to fit music. Music adapts to VO, not reverse.
- Final loudness about -14 LUFS for IG/TikTok/YouTube Shorts; check
  with `ffmpeg -i out.mp4 -af loudnorm=print_format=json -f null -`.
- Horror: keep a silence dropout just before the last line / question
  card, then a stab or boom on the card — scarier than constant drone.
- No BGM swell over the hook's first spoken words; fade in under them.
- End card cuts in exactly when VO says the brand name; let the bed
  resolve/fade there, not mid-phrase.

## Verify before delivery

1. `ffprobe` duration matches the video; no clipping (peak < 0 dBFS).
2. Listen-check levels: VO clearly intelligible over the bed on a
   phone speaker; bed audible in pauses.
3. Report mood, bpm, seed, and file path with the video report.

## Install / reinstall (VM is replaced; only <workspace> survives)

Keep the canonical copy of this folder in a directory that survives, shown
below as `<skills-dir>`. Install into Claude Code with:

```bash
ln -sfn <skills-dir>/background-music ~/.claude/skills/background-music
```
