"""Build the Falcon 9 card's background loop from SpaceX's CC0 photos of the CRS-8 droneship landing.

    python3 landing/scripts/falcon-9-loop.py SRC_DIR OUT_STEM

SRC_DIR holds the photos named as in SHOTS (sources in landing/CREDITS.md). Writes OUT_STEM.webm,
OUT_STEM.mp4 and OUT_STEM.jpg (poster): a square, muted loop with a slow push-in on each shot and short
crossfades between them. Needs Pillow and ffmpeg.
"""

import subprocess
import sys
from pathlib import Path

from PIL import Image

SIZE = 960
FPS = 30
FADE = 0.35  # seconds of crossfade between shots

# (file, seconds, centre x, centre y, crop side as a fraction of the short edge at start, at end)
SHOTS = [
    ("aerial-approach", 2.4, 0.53, 0.40, 0.75, 0.55),  # high over the ocean, engine lit
    ("aerial-touchdown", 2.2, 0.50, 0.66, 0.70, 0.58),  # touching down on the droneship
    ("deck1", 0.55, 0.50, 0.62, 1.00, 0.99),  # the deck camera's burst, about 1 s apart
    ("deck2", 0.55, 0.50, 0.62, 0.99, 0.98),
    ("deck3", 0.55, 0.50, 0.62, 0.98, 0.97),
    ("deck4", 0.70, 0.50, 0.62, 0.97, 0.96),
    ("landed", 2.0, 0.48, 0.52, 0.95, 0.82),
    ("aerial-landed", 2.4, 0.50, 0.55, 0.75, 0.62),
]


def frame(img: Image.Image, cx: float, cy: float, side: float) -> Image.Image:
    w, h = img.size
    s = side * min(w, h)
    x0 = min(max(cx * w - s / 2, 0), w - s)
    y0 = min(max(cy * h - s / 2, 0), h - s)
    return img.resize((SIZE, SIZE), Image.Resampling.BICUBIC, box=(x0, y0, x0 + s, y0 + s))


def ease(t: float) -> float:
    return t * t * (3 - 2 * t)


def shot_frames(src: Path, name: str, dur: float, cx: float, cy: float, a: float, b: float) -> list[Image.Image]:
    img = Image.open(src / f"{name}.jpg").convert("RGB")
    n = round((dur + FADE) * FPS)
    return [frame(img, cx, cy, a + (b - a) * ease(i / max(n - 1, 1))) for i in range(n)]


def main() -> None:
    src, out = Path(sys.argv[1]), Path(sys.argv[2])
    shots = [shot_frames(src, *s) for s in SHOTS]
    fade = round(FADE * FPS)
    frames: list[Image.Image] = []
    # Each shot overlaps the next by FADE; the last one fades into the first so the loop has no seam.
    for k, cur in enumerate(shots):
        body = cur[: len(cur) - fade]
        if k > 0:
            prev_tail = shots[k - 1][-fade:]
            body = [Image.blend(prev_tail[i], body[i], (i + 1) / (fade + 1)) for i in range(fade)] + body[fade:]
        frames += body
    tail = shots[-1][-fade:]
    frames[:fade] = [Image.blend(tail[i], frames[i], (i + 1) / (fade + 1)) for i in range(fade)]

    raw = b"".join(f.tobytes() for f in frames)
    pipe = ["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{SIZE}x{SIZE}", "-r", str(FPS), "-i", "-"]
    subprocess.run(["ffmpeg", "-v", "error", "-y", *pipe, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "38",
                    "-row-mt", "1", "-pix_fmt", "yuv420p", f"{out}.webm"], input=raw, check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", *pipe, "-c:v", "libx264", "-preset", "slow", "-crf", "26",
                    "-pix_fmt", "yuv420p", "-movflags", "+faststart", f"{out}.mp4"], input=raw, check=True)
    poster = SHOTS.index(next(s for s in SHOTS if s[0] == "aerial-touchdown"))
    shot_frames(src, *SHOTS[poster])[0].save(f"{out}.jpg", quality=78, optimize=True, progressive=True)
    print(f"{len(frames) / FPS:.1f} s, {len(frames)} frames")


if __name__ == "__main__":
    main()
