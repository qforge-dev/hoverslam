"""Cut a square, muted, seamless background loop out of a video.

    python3 landing/scripts/video-loop.py SRC START SECONDS CROP_X CROP_Y CROP_SIDE OUT_STEM [POSTER_AT]

CROP_* are pixels in the source. The last FADE seconds are crossfaded into the first ones, so the loop
has no visible cut. Writes OUT_STEM.webm, OUT_STEM.mp4 and OUT_STEM.jpg (poster, POSTER_AT seconds into
the loop, default the middle). Needs numpy and ffmpeg.
"""

import subprocess
import sys

import numpy as np

SIZE = 960
FPS = 30
FADE = 0.6


def main() -> None:
    src, start, dur, cx, cy, side, out = sys.argv[1:8]
    poster_at = float(sys.argv[8]) if len(sys.argv) > 8 else float(dur) / 2
    total = float(dur) + FADE
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-ss", start, "-t", f"{total}", "-i", src, "-an",
         "-vf", f"crop={side}:{side}:{cx}:{cy},scale={SIZE}:{SIZE}:flags=lanczos,fps={FPS}",
         "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
        capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.uint8).reshape(-1, SIZE, SIZE, 3).astype(np.float32)
    fade = round(FADE * FPS)
    body, tail = v[: len(v) - fade].copy(), v[len(v) - fade:]
    w = ((np.arange(fade) + 1) / (fade + 1))[:, None, None, None]
    body[:fade] = tail * (1 - w) + body[:fade] * w
    frames = body.clip(0, 255).astype(np.uint8)

    pipe = ["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{SIZE}x{SIZE}", "-r", str(FPS), "-i", "-"]
    data = frames.tobytes()
    subprocess.run(["ffmpeg", "-v", "error", "-y", *pipe, "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "40",
                    "-row-mt", "1", "-pix_fmt", "yuv420p", f"{out}.webm"], input=data, check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", *pipe, "-c:v", "libx264", "-preset", "slow", "-crf", "27",
                    "-pix_fmt", "yuv420p", "-movflags", "+faststart", f"{out}.mp4"], input=data, check=True)
    k = min(round(poster_at * FPS), len(frames) - 1)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{SIZE}x{SIZE}",
                    "-i", "-", "-frames:v", "1", "-q:v", "4", f"{out}.jpg"], input=frames[k].tobytes(), check=True)
    print(f"{len(frames) / FPS:.1f} s")


if __name__ == "__main__":
    main()
