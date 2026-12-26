"""180-degree-shutter motion blur for PIL frames, averaged in linear light.

A screenshot is an instant, so a fast move strobes into sharp copies; a
real camera integrates while its shutter is open. For each output frame
we render several sub-frames across the open shutter (180 degrees = half
a frame interval, centred on the frame time) and average them in linear
light — not a blur filter, which blurs across the motion as much as
along it. A 100 px box moving 167 px/frame leaves a ~170 px streak with
a solid core, which is what a 180-degree shutter predicts.

Rules:
  - Holds are detected and skipped: if the two ends of the shutter are
    identical, the frame is written as is (byte-identical to unblurred).
  - Never integrate across a cut: when the scene changes inside the
    shutter (an end-card cut, a hard hit), only the sub-frames on the
    frame time's side of the cut are averaged.
  - Sample count is adaptive: as many sub-frames as keep neighbouring
    copies ~6 px apart on screen (2..48). Fast moves get more samples,
    slow ones fewer; a still frame gets 1.
  - The screen-space presenter layer (robot, captions) is rendered once
    at the frame time, not per sub-frame: the robot barely moves inside
    1/60 s, and its rasterizer is frame-indexed. The blur belongs to the
    world layer, where the camera and the carries move.
"""

import math

import numpy as np
from PIL import Image

_GAMMA = 2.2


def to_linear(img):
    """sRGB PIL image -> linear-light float32 array (values 0..1)."""
    arr = np.asarray(img.convert('RGB'), dtype=np.float32) / 255.0
    return arr ** _GAMMA


def to_srgb(linear):
    """Linear-light float array (0..1) -> sRGB PIL image."""
    arr = np.clip(linear, 0.0, 1.0) ** (1.0 / _GAMMA) * 255.0
    return Image.fromarray(arr.astype(np.uint8), 'RGB')


def average_frames(frames):
    """Average a list of PIL RGB images in linear light.

    Returns one PIL RGB image. All frames must be the same size.
    """
    if len(frames) == 1:
        return frames[0].convert('RGB')
    acc = None
    for f in frames:
        lin = to_linear(f)
        acc = lin if acc is None else acc + lin
    return to_srgb(acc / len(frames))


def shutter_times(t, fps=30, n=8):
    """Sub-frame times across the open 180-degree shutter.

    The shutter is half a frame interval wide, centred on t. n samples
    evenly spaced, endpoints included.

    (2026-12-06 fix: half was 0.5/fps, so the samples spanned a FULL
    frame interval — a 360-degree shutter, twice the documented 180.
    motion_px/adaptive_samples assume the half-frame travel, so the
    copies landed ~11 px apart and thin text read as 3-4 distinct
    copies instead of a smear. Now the span is 0.5/fps total.)
    """
    half = 0.25 / fps
    if n <= 1:
        return [t]
    return [t - half + (2 * half) * i / (n - 1) for i in range(n)]


def adaptive_samples(motion_px, gap=6.0, min_n=2, max_n=48):
    """How many sub-frames keep neighbouring copies ~gap px apart.

    motion_px = farthest on-screen travel inside the shutter.
    A still frame needs 1; a 600 px/frame move needs ~48.
    """
    if motion_px <= gap:
        return 1
    return max(min_n, min(max_n, math.ceil(motion_px / gap) + 1))


def frames_identical(a, b):
    """Cheap hold test: True when two frames are byte-identical."""
    return a.size == b.size and a.tobytes() == b.tobytes()


def render_blurred(frame_fn, t, fps=30, n=None, motion_px=0.0, cut_at=None):
    """Render one motion-blurred frame.

    frame_fn(t) -> PIL Image. n: explicit sample count (None = adaptive
    from motion_px). cut_at: if a hard cut happens at this time, only
    sub-frames on t's side of the cut are averaged.
    """
    if n is None:
        n = adaptive_samples(motion_px)
    times = shutter_times(t, fps, n)
    if cut_at is not None:
        times = [x for x in times if (x <= cut_at) == (t <= cut_at)]
        if not times:
            times = [t]
    if len(times) == 1:
        return frame_fn(times[0]).convert('RGB')
    first = frame_fn(times[0]).convert('RGB')
    last = frame_fn(times[-1]).convert('RGB')
    if frames_identical(first, last):
        return frame_fn(t).convert('RGB')  # a hold: byte-identical
    frames = [first]
    for x in times[1:-1]:
        frames.append(frame_fn(x).convert('RGB'))
    frames.append(last)
    return average_frames(frames)
