"""Cut the viewer's sound clips from public-domain and CC0 recordings.

    uv run python scripts/make_sounds.py RAW_DIR

RAW_DIR holds the downloaded originals (see SOURCES); clips are written to ../public/sounds/. Every clip is
normalised to the same RMS loudness, so the levels in packages/viewer/src/audio.ts mean the same thing for each.
"""

import json
import subprocess
import sys
from pathlib import Path

import numpy as np

SR = 48000
TARGET_RMS_DB = -20.0
OUT = Path(__file__).resolve().parent.parent.parent / "public" / "sounds"

SOURCES = {
    "f9_padmics.wav": {
        "title": "SpaceX CLPS IM-2 Live Launch Coverage - Pad Mic 1 (1), Pad Mic 2 (2)",
        "author": "NASA Kennedy Space Center",
        "license": "Public domain (work of NASA, US federal government)",
        "url": "https://commons.wikimedia.org/wiki/File:SpaceX_CLPS_IM-2_Live_Launch_Coverage_-_Pad_Mic_1_(1),_Pad_Mic_2_(2)_(KSC-20250226-AU-ILW01-0002-SpaceX_CLPS_IM-2_Live_Launch_Coverage_PadMic-1_PadMic-2).wav",
    },
    "fh_causeway_lz2.mp3": {
        "title": "NASA's Nancy Grace Roman Space Telescope Launch - NASA Causeway (CH1), Landing Zone 2 (CH2)",
        "author": "NASA Kennedy Space Center",
        "license": "Public domain (work of NASA, US federal government)",
        "url": "https://commons.wikimedia.org/wiki/File:NASA%27s_Nancy_Grace_Roman_Space_Telescope_Launch_-_NASA_Causeway_(CH1),_Landing_Zone_2_(CH2)_(KSC-20260830-AU-RTD01-0001-Roman_Space_Telescope_Live_Launch_Coverage_CH1_Causeway_CH2_Landing_Zone_2-M26246).mp3",
    },
    "explosions.ogg": {
        "title": "Explosions-LS100155.ogg",
        "author": "Fg2 (Wikimedia Commons)",
        "license": "Public domain (released by the author)",
        "url": "https://commons.wikimedia.org/wiki/File:Explosions-LS100155.ogg",
    },
    "rocket_engine_loop.wav": {
        "title": "rocket engine",
        "author": "theMinesAreShakin (OpenGameArt)",
        "license": "CC0",
        "url": "https://opengameart.org/content/rocket-engine",
    },
}


def load(path: Path, start: float = 0.0, duration: float | None = None, channel: int | None = None) -> np.ndarray:
    """Mono float32 at SR from any format ffmpeg reads."""
    cmd = ["ffmpeg", "-v", "error", "-ss", str(start)]
    if duration:
        cmd += ["-t", str(duration)]
    cmd += ["-i", str(path), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"]
    x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
    return (x.mean(1) if channel is None else x[:, channel]).astype(np.float64)


def soft_clip(x: np.ndarray) -> np.ndarray:
    """Round off the flat tops of an overloaded microphone so they read as power, not distortion."""
    return np.tanh(x * 1.2) / np.tanh(1.2)


def lowpass(x: np.ndarray, hz: float) -> np.ndarray:
    """A gentle one-pole low-pass, run forwards and backwards (no phase shift)."""
    a = np.exp(-2 * np.pi * hz / SR)
    for _ in range(2):
        y = np.empty_like(x)
        acc = 0.0
        for i, v in enumerate(x):
            acc = (1 - a) * v + a * acc
            y[i] = acc
        x = y[::-1]
    return x


def normalise(x: np.ndarray, db: float = TARGET_RMS_DB) -> np.ndarray:
    x = x - x.mean()
    rms = np.sqrt((x**2).mean())
    x = x * (10 ** (db / 20) / rms)
    peak = np.abs(x).max()
    return x / peak * 0.98 if peak > 0.98 else x


def loop(x: np.ndarray, crossfade: float = 1.5) -> np.ndarray:
    """A seamless loop: the tail is crossfaded (equal power) into the head."""
    n = int(crossfade * SR)
    body, tail = x[:-n].copy(), x[-n:]
    t = np.linspace(0, np.pi / 2, n)
    body[:n] = body[:n] * np.sin(t) + tail * np.cos(t)
    return body


def fades(x: np.ndarray, fade_in: float = 0.005, fade_out: float = 0.3) -> np.ndarray:
    x = x.copy()
    a, b = int(fade_in * SR), int(fade_out * SR)
    if a:
        x[:a] *= np.linspace(0, 1, a)
    if b:
        x[-b:] *= np.linspace(1, 0, b) ** 2
    return x


def write(name: str, x: np.ndarray, note: str, sources: list[str]) -> dict:
    OUT.mkdir(parents=True, exist_ok=True)
    pcm = np.clip(x, -1, 1).astype(np.float32).tobytes()
    subprocess.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-y",
            "-f",
            "f32le",
            "-ar",
            str(SR),
            "-ac",
            "1",
            "-i",
            "-",
            "-b:a",
            "128k",
            str(OUT / name),
        ],
        input=pcm,
        check=True,
    )
    print(f"{name:28s} {len(x) / SR:5.1f}s  {(OUT / name).stat().st_size / 1024:6.0f} KB  {note}")
    return {"file": name, "seconds": round(len(x) / SR, 2), "note": note, "sources": sources}


def main(raw: Path) -> None:
    clips = []
    # Engine near: the overloaded Falcon 9 pad mic at full thrust, softened.
    near = soft_clip(load(raw / "f9_padmics.wav", 163, 14.5, channel=1))
    clips.append(
        write(
            "engine_near.mp3", normalise(loop(lowpass(near, 7000))), "Merlin roar at the pad, loop", ["f9_padmics.wav"]
        )
    )
    # Engine far: Falcon Heavy climbing away from the NASA Causeway microphone, with its crackle.
    far = load(raw / "fh_causeway_lz2.mp3", 3175, 13.5, channel=0)
    clips.append(
        write(
            "engine_far.mp3",
            normalise(loop(soft_clip(far))),
            "rocket roar from a distance, loop",
            ["fh_causeway_lz2.mp3"],
        )
    )
    # Low rumble layer under both.
    rumble = load(raw / "rocket_engine_loop.wav")
    clips.append(
        write("engine_rumble.mp3", normalise(loop(rumble, 0.8)), "low rumble, loop", ["rocket_engine_loop.wav"])
    )
    # Ignition: the start transient and the climb to full thrust at the pad.
    ign = soft_clip(load(raw / "f9_padmics.wav", 122.8, 4.6, channel=0))
    clips.append(
        write("ignition.mp3", normalise(fades(ign, 0.002, 1.2), -16), "engine start and ramp-up", ["f9_padmics.wav"])
    )
    # Sonic boom: the first boom of the returning Falcon Heavy side boosters.
    boom = soft_clip(load(raw / "fh_causeway_lz2.mp3", 3534.8, 3.6, channel=0))
    clips.append(
        write(
            "sonic_boom.mp3",
            normalise(fades(boom, 0.002, 1.0), -14),
            "returning booster's sonic boom",
            ["fh_causeway_lz2.mp3"],
        )
    )
    # Landing burn heard from afar: double booms and the burn rolling off.
    land = soft_clip(load(raw / "fh_causeway_lz2.mp3", 3538.7, 14.0, channel=0))
    clips.append(
        write(
            "landing_burn_far.mp3",
            normalise(fades(land, 0.002, 3.0), -16),
            "booster landing burn from afar",
            ["fh_causeway_lz2.mp3"],
        )
    )
    # Explosion: the boom's shock front, real outdoor blasts, and a long roar falling away.
    n = int(7.0 * SR)
    mix = np.zeros(n)
    shock = boom[: int(1.6 * SR)]
    mix[: len(shock)] += shock * 1.0
    blasts = load(raw / "explosions.ogg", 0.0, 5.5)
    mix[int(0.05 * SR) : int(0.05 * SR) + len(blasts)] += normalise(blasts, -18)[: n - int(0.05 * SR)]
    tail = soft_clip(load(raw / "fh_causeway_lz2.mp3", 3190, 7.0, channel=0))
    tail = lowpass(tail, 900)[: n - int(0.3 * SR)] * np.linspace(1, 0, n - int(0.3 * SR)) ** 1.5
    mix[int(0.3 * SR) :] += normalise(tail, -16)
    clips.append(
        write(
            "explosion.mp3", normalise(fades(soft_clip(mix), 0.001, 2.0), -14), "booster exploding", list(SOURCES)[:3]
        )
    )
    (OUT / "credits.json").write_text(json.dumps({"sources": SOURCES, "clips": clips}, indent=1))


if __name__ == "__main__":
    main(Path(sys.argv[1]))
