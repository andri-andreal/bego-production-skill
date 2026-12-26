"""Virtual camera over a larger world canvas — one camera, never a cut.

The world is bigger than the frame (typically 1.5x wide, several frames
tall). The camera is a crop window into that world: a focus point (x, y),
a zoom, and a rotation. Keys say where the camera is at a time and which
curve gets it there; the feel of an operator comes from three layers on
top: a hand (a slow two-sine float, zero in the holds), shakes on the
landings, and a far lattice to slide against.

Rules the camera follows here:
  - Chase, don't follow: key the subject ~0.1 s ahead on sine_in_out
    to follow it; key the landing point before a snap on expo_in_out
    to whip to it.
  - Zoom is interpolated in log space, never linearly (a linear zoom
    feels like it accelerates through the middle).
  - The hand is zero in the holds: a floating camera is never dead
    still, and the rests are what make the moves land.
  - A camera that reframes on every beat is a metronome. Move it
    because the story moves, not because the beat changed.
  - Deterministic: camera_at(t) twice gives the same camera.

Screen coordinates: the frame is (fw, fh) pixels; the camera focus is
the world point at the frame centre. crop_window(t) returns the world
rect the frame shows, so the renderer crops and resizes it.
"""

import math

from .moves import clamp, lerp, smoothstep, sine_in_out, expo_in_out, rng


def _curve(name):
    return {'sstep': smoothstep, 'sine': sine_in_out,
            'expo': expo_in_out}.get(name, smoothstep)


class VirtualCamera:
    """A keyed camera over a world of size (world_w, world_h)."""

    def __init__(self, world_w, world_h, frame_w, frame_h, keys,
                 hand_amp=6.0, hand_env=None, hits=()):
        """keys: [{'t', 'x', 'y', 'zoom', 'rot', 'curve'}, ...] sorted by t.
        hand_env: f(t) -> 0..1, the hand's amplitude envelope (0 in holds).
        hits: [(t, amp, decay), ...] landing shakes."""
        self.world_w = world_w
        self.world_h = world_h
        self.frame_w = frame_w
        self.frame_h = frame_h
        self.keys = sorted(keys, key=lambda k: k['t'])
        self.hand_amp = hand_amp
        self.hand_env = hand_env or (lambda t: 0.0)
        self.hits = list(hits)

    def _base(self, t):
        """Keyed position without hand or shake."""
        keys = self.keys
        if t <= keys[0]['t']:
            k = keys[0]
            return k['x'], k['y'], k['zoom'], k.get('rot', 0.0)
        if t >= keys[-1]['t']:
            k = keys[-1]
            return k['x'], k['y'], k['zoom'], k.get('rot', 0.0)
        for i in range(len(keys) - 1):
            a, b = keys[i], keys[i + 1]
            if a['t'] <= t <= b['t']:
                span = b['t'] - a['t'] or 1e-9
                u = (t - a['t']) / span
                f = _curve(b.get('curve', 'sine'))(u)
                x = lerp(a['x'], b['x'], f)
                y = lerp(a['y'], b['y'], f)
                # log-space zoom: a zoom from 1 to 2 spends as long
                # doubling 1->1.4 as 1.4->2.
                za, zb = max(a['zoom'], 1e-6), max(b['zoom'], 1e-6)
                zoom = math.exp(lerp(math.log(za), math.log(zb), f))
                rot = lerp(a.get('rot', 0.0), b.get('rot', 0.0), f)
                return x, y, zoom, rot
        k = keys[-1]
        return k['x'], k['y'], k['zoom'], k.get('rot', 0.0)

    def at(self, t):
        """Full camera at time t: {'x', 'y', 'zoom', 'rot'} (world units)."""
        x, y, zoom, rot = self._base(t)
        e = self.hand_env(t) * self.hand_amp
        if e:
            x += e * (math.sin(1.7 * t) + 0.6 * math.sin(2.9 * t + 1)) / zoom
            y += e * (math.sin(1.3 * t + 2) + 0.5 * math.sin(3.3 * t)) / zoom
        for th, amp, decay in self.hits:
            if t < th:
                continue
            dt = t - th
            env = math.exp(-dt / decay)
            x += amp * env * math.sin(2 * math.pi * 27 * dt + rng(int(th * 100)) * 6.28) / zoom
            y += amp * env * math.sin(2 * math.pi * 27 * 1.13 * dt + rng(int(th * 100) + 5) * 6.28) / zoom
            rot += 0.004 * amp * env * math.sin(2 * math.pi * 19 * dt)
        return {'x': x, 'y': y, 'zoom': zoom, 'rot': rot}

    def crop_window(self, t):
        """World rect the frame shows: (x0, y0, w, h). Rotation is
        ignored here — the renderer applies it if rot is non-zero."""
        c = self.at(t)
        w = self.frame_w / c['zoom']
        h = self.frame_h / c['zoom']
        return (c['x'] - w / 2, c['y'] - h / 2, w, h)

    def project(self, t, wx, wy):
        """World point -> screen point at time t."""
        c = self.at(t)
        return ((wx - c['x']) * c['zoom'] + self.frame_w / 2,
                (wy - c['y']) * c['zoom'] + self.frame_h / 2)

    def unproject(self, t, sx, sy):
        """Screen point -> world point at time t."""
        c = self.at(t)
        return ((sx - self.frame_w / 2) / c['zoom'] + c['x'],
                (sy - self.frame_h / 2) / c['zoom'] + c['y'])

    def project_box(self, t, box):
        """World rect (x, y, w, h) -> screen rect (x, y, w, h)."""
        x0, y0 = self.project(t, box[0], box[1])
        x1, y1 = self.project(t, box[0] + box[2], box[1] + box[3])
        return (x0, y0, x1 - x0, y1 - y0)

    def speed(self, t, dt=1 / 30):
        """Camera travel in screen px per frame at time t (focus + zoom)."""
        a, b = self.at(t - dt / 2), self.at(t + dt / 2)
        dx = (b['x'] - a['x']) * b['zoom']
        dy = (b['y'] - a['y']) * b['zoom']
        dz = abs(math.log(b['zoom'] / a['zoom'])) * self.frame_w / 2
        return math.hypot(dx, dy) + dz

    def is_still(self, t, threshold=0.5):
        """True when the camera is effectively dead still (a rest)."""
        return self.speed(t) < threshold


def screen_travel(cam_a, cam_b, frame_w, frame_h):
    """How far the frame's corners move between two cameras, in px.
    The camera's share of a frame's total on-screen motion."""
    corners = [(0, 0), (frame_w, 0), (0, frame_h), (frame_w, frame_h)]
    worst = 0.0
    for sx, sy in corners:
        ax = (sx - frame_w / 2) / cam_a['zoom'] + cam_a['x']
        ay = (sy - frame_h / 2) / cam_a['zoom'] + cam_a['y']
        bx = (ax - cam_b['x']) * cam_b['zoom'] + frame_w / 2
        by = (ay - cam_b['y']) * cam_b['zoom'] + frame_h / 2
        worst = max(worst, math.hypot(bx - sx, by - sy))
    return worst
