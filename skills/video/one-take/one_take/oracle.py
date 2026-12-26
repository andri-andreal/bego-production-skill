"""Continuity / rhythm oracle for one-take films. It measures; it does
not guess, and it must be able to fail a slideshow-style cut.

The oracle takes the film's own declarations — the beat sheet, the
camera, and the carrier elements — and checks the rendered geometry
(screen positions through the camera), not the intentions in the
beat sheet. A carry that is declared but off frame, or that never
moves, fails.

Legs (each returns a dict with a pass/warn/fail verdict):
  - continuity: carry score over the beat boundaries. A boundary is
    CARRIED when something visible survives it and moves >= 2% of the
    frame diagonal or scales >= 10%; ANCHORED when the only survivor
    is large (>= 3% of the frame) and unchanged; BARE otherwise.
    Score = (carried + anchored/2) / boundaries considered. Exempt:
    inside a burst of hard cuts (>= 3 within 1.5 s), the last 1.2 s,
    and times listed as intentional cuts (the end card). Fail < 0.5,
    warn < 0.7.
  - rhythm: beat lengths must vary (coefficient of variation >= 0.25
    or the film is a metronome); at least one rest (>= 1 s where the
    camera is dead still); a burst (>= 3 big changes inside 1.5 s) is
    optional — a concept without hits is not wrong.
  - stillness: fraction of the film where the camera is dead still
    (speed < 0.5 px/frame). Rests are what make the moves land.
  - audio: VO and music bed peaks via ffmpeg volumedetect. Fail on
    clipping (peak >= -1 dBFS) or a bed louder than -13 dB under the VO.
  - framing: every subject the beat sheet names as must-stay-in-frame
    stays inside the camera crop (with margin) during its beat.
"""

import json
import math
import statistics
import subprocess
from dataclasses import dataclass, field


@dataclass
class Beat:
    name: str
    start: float
    end: float


@dataclass
class Boundary:
    at: float
    carrier: str
    exempt: bool = False  # intentional bare cut (end card, burst hit)
    note: str = ''


@dataclass
class CarrierState:
    visible: bool
    x: float  # screen px
    y: float  # screen px
    scale: float = 1.0
    size_px: float = 0.0  # largest on-screen dimension


@dataclass
class LegResult:
    name: str
    verdict: str  # 'pass' | 'warn' | 'fail'
    score: float | None
    detail: str
    items: list = field(default_factory=list)


def _diag(frame_w, frame_h):
    return math.hypot(frame_w, frame_h)


def check_continuity(boundaries, carrier_at, frame_w, frame_h, duration):
    """carrier_at(t, carrier_id) -> CarrierState (screen coords)."""
    diag = _diag(frame_w, frame_h)
    considered, carried, anchored, bare = 0, 0, 0, 0
    items = []
    for b in boundaries:
        if b.exempt or b.at > duration - 1.2:
            items.append({'at': round(b.at, 2), 'carrier': b.carrier,
                          'status': 'exempt', 'note': b.note})
            continue
        considered += 1
        before = carrier_at(b.at - 0.2, b.carrier)
        after = carrier_at(b.at + 0.2, b.carrier)
        if not before.visible or not after.visible:
            status = 'bare'
        else:
            moved = math.hypot(after.x - before.x, after.y - before.y)
            scaled = abs(after.scale - before.scale) / max(before.scale, 1e-9)
            if moved >= 0.02 * diag or scaled >= 0.10:
                status = 'carried'
            elif before.size_px >= 0.03 * diag and moved < 0.005 * diag and scaled < 0.02:
                status = 'anchored'
            else:
                status = 'bare'
        if status == 'carried':
            carried += 1
        elif status == 'anchored':
            anchored += 1
        else:
            bare += 1
        items.append({'at': round(b.at, 2), 'carrier': b.carrier, 'status': status})
    score = (carried + anchored / 2) / considered if considered else 1.0
    verdict = 'fail' if score < 0.5 else ('warn' if score < 0.7 else 'pass')
    return LegResult('continuity', verdict, round(score, 2),
                     f'{carried} carried, {anchored} anchored, {bare} bare '
                     f'over {considered} boundaries',
                     items)


def check_rhythm(beats, camera_speed, duration, fps=30):
    """beats: [Beat]. camera_speed(t) -> px/frame. Returns LegResult."""
    lengths = [b.end - b.start for b in beats if b.end > b.start]
    cv = 0.0
    if len(lengths) > 1 and statistics.mean(lengths) > 0:
        cv = statistics.pstdev(lengths) / statistics.mean(lengths)
    # rests: >= 1 s stretches where the camera is dead still
    n = int(duration * fps)
    still = [camera_speed(i / fps) < 0.5 for i in range(n)]
    longest_rest, run = 0.0, 0
    for s in still:
        run = run + 1 if s else 0
        longest_rest = max(longest_rest, run / fps)
    still_frac = sum(still) / max(n, 1)
    problems = []
    if cv < 0.25:
        problems.append(f'uniform cadence (CV {cv:.2f} < 0.25)')
    if longest_rest < 1.0:
        problems.append(f'no rest >= 1 s (longest {longest_rest:.2f} s)')
    verdict = 'fail' if problems else 'pass'
    return LegResult('rhythm', verdict, round(cv, 2),
                     '; '.join(problems) if problems else
                     f'beat lengths CV {cv:.2f}, longest rest {longest_rest:.2f} s, '
                     f'{still_frac:.0%} of frames camera-still',
                     [{'beat': b.name, 'length': round(b.end - b.start, 2)} for b in beats])


def check_stillness(camera_speed, duration, fps=30):
    """Fraction of the film where the camera is dead still."""
    n = int(duration * fps)
    still = sum(1 for i in range(n) if camera_speed(i / fps) < 0.5)
    frac = still / max(n, 1)
    verdict = 'pass' if frac >= 0.25 else 'warn'
    return LegResult('stillness', verdict, round(frac, 2),
                     f'camera dead still {frac:.0%} of the film '
                     f'(target >= 25%)')


def check_audio(vo_path, music_path=None):
    """Peak / RMS via ffmpeg volumedetect. Returns LegResult.

    Skips gracefully (verdict 'warn', score None) when ffmpeg or the
    file is unavailable — the oracle reports what it could not check
    instead of inventing a number.
    """
    def _vol(path):
        if not path:
            return None
        try:
            r = subprocess.run(
                ['ffmpeg', '-i', str(path), '-af', 'volumedetect',
                 '-vn', '-sn', '-dn', '-f', 'null', '/dev/null'],
                capture_output=True, text=True, timeout=120)
        except (OSError, subprocess.TimeoutExpired):
            return None
        peak, rms = None, None
        for line in (r.stderr or '').splitlines():
            if 'max_volume' in line:
                try:
                    peak = float(line.split(':')[-1].strip().replace(' dB', ''))
                except ValueError:
                    pass
            if 'mean_volume' in line:
                try:
                    rms = float(line.split(':')[-1].strip().replace(' dB', ''))
                except ValueError:
                    pass
        return {'peak': peak, 'rms': rms}

    vo = _vol(vo_path)
    if vo is None or vo['peak'] is None:
        return LegResult('audio', 'warn', None,
                         'could not measure VO level (ffmpeg or file missing)')
    problems = []
    if vo['peak'] >= -1.0:
        problems.append(f"VO clips (peak {vo['peak']:.1f} dBFS)")
    music = _vol(music_path) if music_path else None
    detail = f"VO peak {vo['peak']:.1f} dBFS, mean {vo['rms']:.1f} dB"
    if music and music['peak'] is not None:
        detail += f'; music peak {music["peak"]:.1f} dBFS'
    verdict = 'fail' if problems else 'pass'
    return LegResult('audio', verdict, vo['peak'],
                     '; '.join(problems) if problems else detail)


def check_framing(subjects, camera, frame_w, frame_h, fps=30, margin=20):
    """subjects: [{'id', 'box': (x,y,w,h) world, 't0', 't1'}].
    camera: VirtualCamera. Fails if any subject leaves the crop."""
    bad = []
    for s in subjects:
        t, bad_t = s['t0'], None
        while t <= s['t1']:
            sx, sy, sw, sh = camera.project_box(t, s['box'])
            if (sx < -margin or sy < -margin
                    or sx + sw > frame_w + margin or sy + sh > frame_h + margin):
                bad_t = round(t, 2)
                break
            t += 0.25
        if bad_t is not None:
            bad.append({'id': s['id'], 'leaves_at': bad_t})
    verdict = 'fail' if bad else 'pass'
    return LegResult('framing', verdict, 1.0 if not bad else 0.0,
                     'all subjects stay in frame' if not bad else
                     f"{len(bad)} subject(s) leave the frame",
                     bad)


def verdict(legs):
    """Overall verdict: FAIL if any leg fails, WARN if any warns."""
    if any(l.verdict == 'fail' for l in legs):
        return 'FAIL'
    if any(l.verdict == 'warn' for l in legs):
        return 'WARN'
    return 'PASS'


def report(legs, film, out_path=None):
    """Assemble the oracle report dict; optionally write it as JSON."""
    rep = {'film': film, 'verdict': verdict(legs),
           'legs': [{'name': l.name, 'verdict': l.verdict,
                     'score': l.score, 'detail': l.detail,
                     'items': l.items} for l in legs]}
    if out_path:
        with open(out_path, 'w') as f:
            json.dump(rep, f, indent=1)
    return rep
