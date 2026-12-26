"""One-take move library — pure functions of absolute film time.

Every move is a pure function of time returning plain numbers (offsets,
scales, opacities, rects). No I/O, no randomness on the render path, no
PIL or browser dependency: the renderer applies the numbers to its own
layers. Calling the same move with the same time twice returns the same
numbers — that is what makes seeking and motion blur possible.

Curves are chosen by their measured t80 (time to reach 80% of the move),
not by feel:
  - expo_out / expo_in_out: snaps, t80 ~0.23 — landings, hits, stamps
  - smoothstep (sstep): the default S-curve, t80 ~0.7 — gentle moves
  - sine_in_out: t80 ~0.7 — camera follows
  - spring (damped harmonic, closed form): t80 depends on zeta/omega;
    zeta 0.5, omega 12 gives a lively settle with one visible overshoot
Never use one ease everywhere: a film where every move is the same
symmetric S-curve reads as one soft blur, however good each shot is.
"""

import math

# ---------------------------------------------------------------- curves


def clamp(v, lo=0.0, hi=1.0):
    return lo if v < lo else hi if v > hi else v


def lerp(a, b, f):
    return a + (b - a) * f


def smoothstep(v):
    """S-curve. t80 ~0.7. The default for gentle moves."""
    v = clamp(v)
    return v * v * (3 - 2 * v)


def sine_in_out(v):
    """t80 ~0.7. Camera follows and slow glides."""
    v = clamp(v)
    return 0.5 - 0.5 * math.cos(math.pi * v)


def cubic_in_out(v):
    v = clamp(v)
    if v < 0.5:
        return 4 * v * v * v
    return 1 - ((-2 * v + 2) ** 3) / 2


def expo_out(v):
    """Snap. t80 ~0.23. Landings, stamps, hits."""
    v = clamp(v)
    return 1.0 if v >= 1.0 else 1 - 2 ** (-10 * v)


def expo_in_out(v):
    """Snap in, snap out. Whip pans and camera snaps to a landing."""
    v = clamp(v)
    if v == 0.0 or v == 1.0:
        return v
    if v < 0.5:
        return (2 ** (20 * v - 10)) / 2
    return (2 - 2 ** (-20 * v + 10)) / 2


def back_out(v, s=1.70158):
    """Overshoot on arrival. Pops, badges, stamps."""
    v = clamp(v)
    c3 = s + 1
    return 1 + c3 * (v - 1) ** 3 + s * (v - 1) ** 2


def spring(v, zeta=0.5, omega=12.0):
    """Damped harmonic step response, closed form.

    v is normalised time (0..1 maps to 0..~1/omega seconds of ringing).
    Returns 0 at v=0 and settles at 1. zeta < 1 overshoots; zeta = 1 is
    critically damped. Use omega to set the speed, zeta the bounce.
    """
    if v <= 0:
        return 0.0
    t = v * 6.0 / omega  # ~6/omega seconds covers the settle (e^-4.2 residual)
    if zeta >= 1.0:
        return 1 - math.exp(-omega * t) * (1 + omega * t)
    wd = omega * math.sqrt(1 - zeta * zeta)
    e = math.exp(-zeta * omega * t)
    return 1 - e * (math.cos(wd * t) + (zeta / math.sqrt(1 - zeta * zeta)) * math.sin(wd * t))


def t80(curve, samples=400):
    """Measure a curve's t80 (first v where curve(v) >= 0.8), by sampling."""
    for i in range(samples + 1):
        if curve(i / samples) >= 0.8:
            return i / samples
    return 1.0


def seg(t, t0, dur, curve=smoothstep):
    """Progress of a move starting at t0 lasting dur seconds.

    0 before t0, curve((t - t0) / dur) inside, 1 after. Pure.
    """
    if dur <= 0:
        return 1.0 if t >= t0 else 0.0
    return curve((t - t0) / dur)


def pulse(t, t0, t1, ramp=0.4, curve=smoothstep):
    """A bump that rises at t0, holds, and falls at t1. 0 outside."""
    return seg(t, t0, ramp, curve) * (1 - seg(t, t1 - ramp, ramp, curve))


# ------------------------------------------------------------- determinism


def rng(seed):
    """Deterministic pseudo-random in [0, 1) from an integer seed.

    Sin-hash: stable across runs and processes. Use for jitter, grain
    and shake seeds — never math.random on the render path.
    """
    x = math.sin(seed * 127.1 + 311.7) * 43758.5453
    return x - math.floor(x)


def shake(t, t_hit, amp=6.0, decay=0.35, freq=28.0, seed=1):
    """Decaying deterministic shake after a hit. Zero before t_hit.

    Returns {'x', 'y', 'rot'} in pixels / radians. The two axes use
    different seeds so the shake does not move on a diagonal.
    """
    if t < t_hit:
        return {'x': 0.0, 'y': 0.0, 'rot': 0.0}
    dt = t - t_hit
    env = math.exp(-dt / decay)
    return {
        'x': amp * env * math.sin(2 * math.pi * freq * dt + rng(seed) * 6.28),
        'y': amp * env * math.sin(2 * math.pi * freq * 1.13 * dt + rng(seed + 7) * 6.28),
        'rot': 0.004 * amp * env * math.sin(2 * math.pi * freq * 0.71 * dt),
    }


def spline(knots, t):
    """Hermite spline through [{'t', 'x', 'y'}] knots. Returns (x, y).

    Used for the hand path and any carrier path. Knots must be sorted
    by t. Outside the range it clamps to the end knots.
    """
    if not knots:
        return (0.0, 0.0)
    if t <= knots[0]['t']:
        return (knots[0]['x'], knots[0]['y'])
    if t >= knots[-1]['t']:
        return (knots[-1]['x'], knots[-1]['y'])
    for i in range(len(knots) - 1):
        a, b = knots[i], knots[i + 1]
        if a['t'] <= t <= b['t']:
            u = (t - a['t']) / (b['t'] - a['t']) if b['t'] > a['t'] else 0.0
            u = u * u * (3 - 2 * u)
            return (lerp(a['x'], b['x'], u), lerp(a['y'], b['y'], u))
    return (knots[-1]['x'], knots[-1]['y'])


# -------------------------------------------------------------- entrances


def word_rise(t, t0, dist=36, zeta=0.5, omega=14.0):
    """A word lands: spring rise and scale, opacity leads the spring so
    it never reads as a fade. Returns {'op', 'y', 's'}."""
    p = seg(t, t0, 0.45, lambda v: spring(v, zeta, omega))
    op = clamp((t - t0) / 0.12)
    return {'op': op, 'y': dist * (1 - p), 's': 0.86 + 0.14 * p}


def letter_drop(t, t0, i, stagger=0.055, dist=120, squash=0.35):
    """Wordmark letters drop; speed flattens each on landing, the spring
    restores it. Returns {'op', 'y', 'sx', 'sy'}."""
    lt = t0 + i * stagger
    p = seg(t, lt, 0.5, lambda v: spring(v, 0.45, 16.0))
    land = seg(t, lt + 0.32, 0.18)
    sy = 1 - squash * (1 - p) * (1 - land) - 0.12 * math.sin(min(1.0, max(0.0, (t - lt - 0.32) / 0.18)) * math.pi) * land
    return {'op': clamp((t - lt) / 0.1), 'y': dist * (1 - p), 'sx': 1 + 0.12 * (1 - p), 'sy': max(0.5, sy)}


def pop_in(t, t0, rise=24, s0=0.8, dur=0.45):
    """A card springs up. Returns {'op', 's', 'dy'}."""
    p = seg(t, t0, dur, back_out)
    return {'op': clamp(p * 1.5), 's': max(0.05, s0 + (1 - s0) * p), 'dy': rise * (1 - p)}


def lift_out(t, t1, dur=0.4, dist=60):
    """Lifts, grows a touch and leaves. Returns {'op', 'dy', 's'}."""
    p = seg(t, t1, dur, smoothstep)
    return {'op': 1 - p, 'dy': -dist * p, 's': 1 + 0.06 * p}


def mask_rise(t, t0, i, stagger=0.1, dist=40):
    """Lines rise into place from behind a clip. Returns {'y', 'visible'}."""
    lt = t0 + i * stagger
    p = seg(t, lt, 0.4, lambda v: spring(v, 0.6, 14.0))
    return {'y': dist * (1 - p), 'visible': p > 0}


def type_on(t, t0, text, cps=38):
    """Typing at a steady rate, caret solid while typing.
    Returns {'n', 'done', 'caret'}; n = characters shown."""
    n = int(max(0.0, (t - t0)) * cps)
    n = min(n, len(text))
    done = n >= len(text)
    caret = (not done) and (int((t - t0) * 2) % 2 == 0)
    return {'n': n, 'done': done, 'caret': caret}


def tick(t, tl):
    """A checkbox pops from 0.8 when its line is reached.
    Returns {'on', 's'}."""
    on = t >= tl
    s = 0.8 + 0.2 * seg(t, tl, 0.25, back_out) if on else 0.8
    return {'on': on, 's': s}


def fly_through(t, t0, hold=0.9, dist=900):
    """A screen flies in, holds, flies out. Returns
    {'visible', 'x', 's', 'op'}."""
    inn = seg(t, t0, 0.5, expo_out)
    out = seg(t, t0 + hold + 0.5, 0.5, expo_in_out)
    x = dist * (1 - inn) - dist * out
    return {'visible': inn > 0 and out < 1, 'x': x, 's': 0.85 + 0.15 * inn, 'op': inn * (1 - out)}


# ---------------------------------------------------------------- carries


def morph_rect(t, t0, t1, A, B, curve=smoothstep):
    """One rect becomes another. A, B = (x, y, w, h, radius).

    Interpolates position, size and corner radius on the same curve,
    so a card can become a shield, a badge, a window. Returns
    {'x', 'y', 'w', 'h', 'r', 'cx', 'cy', 'p'} with p the progress.
    This is the carry that makes a boundary read as one element
    changing, not one scene replacing another.
    """
    p = seg(t, t0, t1 - t0, curve)
    x = lerp(A[0], B[0], p)
    y = lerp(A[1], B[1], p)
    w = lerp(A[2], B[2], p)
    h = lerp(A[3], B[3], p)
    r = lerp(A[4], B[4], p)
    return {'x': x, 'y': y, 'w': w, 'h': h, 'r': r,
            'cx': x + w / 2, 'cy': y + h / 2, 'p': p}


def iris(t, t0, t1, cx, cy, r_max):
    """A circle opens from a point until it covers the frame.
    Returns {'r', 'covered'}."""
    p = seg(t, t0, t1 - t0, expo_out)
    return {'r': r_max * p, 'covered': p >= 1.0}


def zoom_through(t, t0, t1, target, frame, curve=expo_in_out):
    """Log-space push until the target fills the frame.

    target = (x, y, w, h) in world coords, frame = (fw, fh) in screen
    px. Returns {'s', 'tx', 'ty'}: the scale and translation that put
    the target's centre on the frame centre at scale s.
    """
    p = seg(t, t0, t1 - t0, curve)
    s0, s1 = 1.0, min(frame[0] / target[2], frame[1] / target[3])
    s = math.exp(lerp(0.0, math.log(max(s1, 1.0)), p))
    cx, cy = target[0] + target[2] / 2, target[1] + target[3] / 2
    return {'s': s, 'tx': frame[0] / 2 - cx * s, 'ty': frame[1] / 2 - cy * s}


def hop(t, t0, t1, frm, to, height=120):
    """An arc from one slot to the next. Land it with impact().
    Returns {'x', 'y'}."""
    p = seg(t, t0, t1 - t0, sine_in_out)
    return {'x': lerp(frm[0], to[0], p),
            'y': lerp(frm[1], to[1], p) - height * 4 * p * (1 - p)}


def gather(t, t0, t1, i, n, frm, to, stagger=0.08, arc=80):
    """The cast travels on fanned arcs into a cluster.
    Returns {'x', 'y', 'rot'}."""
    lt = t0 + i * stagger
    p = seg(t, lt, (t1 - t0) - i * stagger, sine_in_out)
    spread = (i - (n - 1) / 2) * arc
    return {'x': lerp(frm[0], to[0], p) + spread * (1 - p),
            'y': lerp(frm[1], to[1], p) - abs(spread) * 0.4 * (1 - p),
            'rot': spread * 0.002 * (1 - p)}


def ribbon(t, switches, amp=18, lag=0.12):
    """An elastic rail: panels switch with a ring-out, words lag behind.
    switches = [(t0, index), ...]. Returns {'shift', 'index', 'wobble'}."""
    idx = 0
    t_sw = switches[0][0] if switches else 0.0
    for st, si in switches:
        if t >= st:
            idx, t_sw = si, st
    dt = t - t_sw
    wob = amp * math.exp(-dt * 6) * math.sin(dt * 22) if dt >= 0 else 0.0
    return {'shift': idx, 'index': idx, 'wobble': wob}


def seal(t, t0, t1, turns=1.0):
    """A turning disc grows under a folding cast. Returns {'r', 'rot'}."""
    p = seg(t, t0, t1 - t0, expo_out)
    return {'r': p, 'rot': 2 * math.pi * turns * p}


def staccato(t, items):
    """Hard-cut words for a burst of hits. items = [(t0, word), ...].
    Returns {'word', 'i'}; word is None before the first hit."""
    word, i = None, -1
    for k, (t0, w) in enumerate(items):
        if t >= t0:
            word, i = w, k
    return {'word': word, 'i': i}


# ---------------------------------------------------------------- contact


def impact(t, t_hit, decay=0.35, omega=18.0, sqx=1.25, sqy=0.7):
    """The landing: squash on the hit, ring out. Returns {'r', 'sx', 'sy'}."""
    if t < t_hit:
        return {'r': 0.0, 'sx': 1.0, 'sy': 1.0}
    dt = t - t_hit
    env = math.exp(-dt / decay)
    ring = env * math.sin(omega * dt)
    return {'r': env, 'sx': 1 + (sqx - 1) * ring, 'sy': 1 - (1 - sqy) * ring}


def impact_split(t, t_hit, x, cx, width=400, spread=60, bounce=0.3):
    """Glyphs split by distance from the hit, bounce, rejoin.
    Returns {'dx', 'dy', 'rot'}."""
    if t < t_hit:
        return {'dx': 0.0, 'dy': 0.0, 'rot': 0.0}
    dt = t - t_hit
    d = abs(x - cx) / max(width, 1)
    env = math.exp(-dt / 0.4) * (1 if dt < 0.8 else 0.0)
    return {'dx': spread * d * env * (1 if x >= cx else -1),
            'dy': -bounce * 40 * d * env,
            'rot': 0.05 * d * env * (1 if x >= cx else -1)}


def press(t, tc, depth=0.12):
    """A click: dip, ring, state flip. Returns {'s', 'sq', 'down'}."""
    dip = seg(t, tc, 0.08) * (1 - seg(t, tc + 0.08, 0.25, back_out))
    return {'s': 1 - depth * dip, 'sq': 1 - 0.1 * dip, 'down': dip > 0.5}


def cursor(t, knots, clicks=()):
    """The pointer on the hand spline, shrinking at each click.
    knots = [{'t','x','y'}], clicks = [t, ...]. Returns {'x','y','s'}."""
    x, y = spline(knots, t)
    s = 1.0
    for tc in clicks:
        if abs(t - tc) < 0.14:
            s = 0.84
    return {'x': x, 'y': y, 's': s}


def squash(vx, vy, k=0.02, max_s=1.4):
    """Stretch along the velocity, thin across it. Returns {'ang','sx','sy'}."""
    speed = math.hypot(vx, vy)
    s = min(1 + k * speed, max_s)
    ang = math.atan2(vy, vx) if speed > 0 else 0.0
    return {'ang': ang, 'sx': s, 'sy': 1 / math.sqrt(s)}


def chase(t, keys, zeta=0.7, omega=8.0, delay=0.0):
    """A value that jumps between targets [[t0, v], ...], each jump on
    its own spring, summed in closed form so it seeks. One per axis:
    use it for a width, a box edge, a camera aim that has to follow a
    sequence of targets with lag and settle, without integrating."""
    total = keys[0][1] if keys else 0.0
    for k in range(1, len(keys)):
        t0, v0 = keys[k - 1]
        t1, v1 = keys[k]
        if t < t0 + delay:
            break
        dv = v1 - v0
        v = (t - t0 - delay) / 1.0
        total += dv * spring(min(1.0, max(0.0, v)), zeta, omega)
    return total
