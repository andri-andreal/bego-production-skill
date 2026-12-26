#!/usr/bin/env python3
"""Original procedural background-music synth (stdlib only, no API key).

Generates a royalty-free instrumental bed as 44.1 kHz stereo WAV.
Moods: calm, horror, upbeat, pixel, tech, cinematic.
Usage: bgm.py --mood pixel --duration 40 --out bgm.wav [--bpm 132] [--seed 7]
"""
import argparse, math, random, struct, wave

SR = 44100

# chord progressions as midi note lists (root position triads + colour tone)
MOODS = {
    "calm":      dict(bpm=72,  wave="pad",    arp=0.35, bass=0.30,
                      chords=[[57,60,64,71],[53,57,60,65],[48,55,60,64],[55,59,62,67]]),
    "cinematic": dict(bpm=66,  wave="pad",    arp=0.18, bass=0.42,
                      chords=[[45,52,57,60],[40,47,52,55],[41,48,53,57],[43,50,55,59]]),
    "horror":    dict(bpm=54,  wave="drone",  arp=0.10, bass=0.55,
                      chords=[[38,45,50,56],[38,44,50,56],[36,43,48,54],[38,45,50,57]]),
    "upbeat":    dict(bpm=118, wave="pluck",  arp=0.55, bass=0.45,
                      chords=[[48,55,60,64],[43,50,55,59],[45,52,57,60],[41,48,53,57]]),
    "pixel":     dict(bpm=140, wave="square", arp=0.65, bass=0.50,
                      chords=[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]]),
    "tech":      dict(bpm=112, wave="saw",    arp=0.60, bass=0.48,
                      chords=[[45,52,57,60],[41,48,53,56],[48,55,60,63],[43,50,55,58]]),
}

def freq(midi): return 440.0 * 2 ** ((midi - 69) / 12)

def osc(kind, phase):
    s = math.sin(phase)
    if kind == "square":
        return 0.6 if s >= 0 else -0.6
    if kind == "saw":
        return s + 0.35 * math.sin(2 * phase) + 0.15 * math.sin(3 * phase)
    if kind == "pluck":
        return s + 0.4 * math.sin(2 * phase)
    return s + 0.25 * math.sin(2 * phase)  # pad / drone

def render(mood, duration, bpm, seed):
    cfg = MOODS[mood]; rng = random.Random(seed)
    n = int(duration * SR)
    left = [0.0] * n; right = [0.0] * n
    beat = 60.0 / bpm; bar = beat * 4
    chords = cfg["chords"]

    def add(start, dur, midi, amp, kind, pan=0.0, attack=0.01, decay_pow=1.0):
        f = freq(midi); s0 = int(start * SR); s1 = min(n, int((start + dur) * SR))
        lg = amp * (1 - max(0.0, pan)); rg = amp * (1 + min(0.0, pan))
        for i in range(s0, s1):
            t = (i - s0) / SR
            env = min(1.0, t / attack) * max(0.0, 1 - t / dur) ** decay_pow
            v = osc(kind, 2 * math.pi * f * t) * env
            left[i] += v * lg; right[i] += v * rg

    bar_i = 0
    while bar_i * bar < duration:
        chord = chords[bar_i % len(chords)]; t0 = bar_i * bar
        # pad / drone bed for the whole bar
        for j, m in enumerate(chord):
            add(t0, bar * 1.02, m + 12, 0.10, "pad", pan=-0.4 + 0.27 * j,
                attack=bar * (0.35 if mood in ("horror", "cinematic") else 0.12),
                decay_pow=0.4)
        # bass on beats
        for b in range(4):
            if mood == "horror" and b % 2 == 1:
                continue
            add(t0 + b * beat, beat * 0.95, chord[0], cfg["bass"] * 0.35,
                "pad", attack=0.008, decay_pow=1.6)
        # arpeggio eighth notes
        steps = 8
        order = list(range(len(chord))) + list(reversed(range(len(chord))))
        for s in range(steps):
            if rng.random() > 0.92 and mood in ("calm", "horror"):
                continue
            m = chord[order[s % len(order)]] + 24
            if mood == "horror":
                m += rng.choice([0, 0, 6, 13])  # tritone / minor-9th colour
            add(t0 + s * bar / steps, bar / steps * 1.6, m,
                cfg["arp"] * 0.16, cfg["wave"],
                pan=-0.5 + s / (steps - 1), attack=0.005, decay_pow=2.2)
        # pixel/tech hat ticks
        if mood in ("pixel", "tech", "upbeat"):
            for s in range(8):
                st = t0 + s * bar / 8; s0 = int(st * SR)
                for i in range(s0, min(n, s0 + int(0.03 * SR))):
                    v = rng.uniform(-1, 1) * 0.05 * (1 - (i - s0) / (0.03 * SR))
                    left[i] += v; right[i] += v
        bar_i += 1

    # global fade in/out + peak normalize
    peak = max(1e-9, max(max(abs(x) for x in left), max(abs(x) for x in right)))
    gain = 0.89 / peak
    frames = bytearray()
    for i in range(n):
        t = i / SR
        fade = min(1.0, t / 0.4, max(0.0, (duration - t) / 1.2))
        for ch in (left[i], right[i]):
            v = max(-1.0, min(1.0, ch * gain * fade))
            frames += struct.pack("<h", int(v * 32767))
    return bytes(frames)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mood", default="calm", choices=sorted(MOODS))
    ap.add_argument("--duration", type=float, default=40.0)
    ap.add_argument("--bpm", type=float, default=None)
    ap.add_argument("--seed", type=int, default=7)
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    bpm = a.bpm or MOODS[a.mood]["bpm"]
    data = render(a.mood, a.duration, bpm, a.seed)
    with wave.open(a.out, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(data)
    print(f"wrote {a.out}: mood={a.mood} bpm={bpm:g} duration={a.duration:g}s seed={a.seed}")

if __name__ == "__main__":
    main()
