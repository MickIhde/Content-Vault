"""Soundtrack für ein Remotion-Reel: ruhiger Beat, Pad, Swell vor jedem Übergang, Schlag auf dem Übergang.

Nutzt die Klang-Bausteine aus video/sfx.py im Content-Vault-Repo (numpy + scipy).

  python remotion/scripts/sound.py --dur 10 --hits 3.2,7.6 --out sound.wav
  ffmpeg -y -i reel.mp4 -i sound.wav -c:v copy -c:a aac -b:a 192k -shortest reel-sound.mp4

--hits: Sekunden der großen Übergänge (Frame / 30). --seed ändert Tonart und Muster leicht, damit nicht jedes Reel gleich klingt.
"""
import argparse
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "video"))
import sfx  # noqa: E402
from sfx import Mix, ax, hpf, lp, noise, sr  # noqa: E402

ROOTS = [55.0, 58.27, 61.74, 49.0, 51.91]  # A, Bb, B, G, Ab


def pad(m, t, freqs, d, g=0.05):
    x = ax(d)
    env = np.minimum(1, x / 0.8) * np.minimum(1, (d - x) / 0.8)
    for i, f in enumerate(freqs):
        s = sum(np.sin(2 * np.pi * f * k * x + i) / k for k in (1, 2, 3))
        m.put(lp(s, 1800) * env, t, g, (-0.4, 0.4, 0.0)[i % 3], "mus", 0.4)


def swell(m, t0, t1, g=0.12):
    d = max(0.1, t1 - t0)
    x = ax(d)
    u = x / d
    n = lp(hpf(noise(d), 500), 4000) * u ** 2.6
    m.put(n, t0, g, 0, "fx", 0.25)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dur", type=float, required=True)
    ap.add_argument("--hits", default="")
    ap.add_argument("--bpm", type=float, default=112)
    ap.add_argument("--seed", type=int, default=0)
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    hits = [float(h) for h in a.hits.split(",") if h.strip()]
    rng = np.random.default_rng(a.seed)
    root = ROOTS[a.seed % len(ROOTS)]
    minor = [root * 4, root * 4 * 1.189, root * 4 * 1.498]
    beat = 60.0 / a.bpm
    m = Mix(a.dur)
    # Pad über die ganze Länge, Akkord wechselt nach jedem Übergang
    marks = [0.0] + hits + [a.dur]
    for i in range(len(marks) - 1):
        shift = [1.0, 1.122, 0.891, 1.335][i % 4]
        pad(m, marks[i], [f * shift for f in minor], marks[i + 1] - marks[i] + 0.4, 0.045)
    # Beat: Kick auf 1 und 3, Hats auf Achteln, erst ab dem ersten Übergang voll
    first = hits[0] if hits else 0
    t = 0.0
    k = 0
    while t < a.dur - 0.3:
        full = t >= first
        if k % 4 == 0 or (full and k % 4 == 2):
            sfx.kick(m, t, 0.55 if full else 0.35)
        if full and k % 4 == 2 and rng.random() < 0.5:
            sfx.clap(m, t, 0.5)
        sfx.hat(m, t, 0.05 if full else 0.03, 0.25)
        sfx.hat(m, t + beat / 2, 0.035, -0.25)
        if full and k % 2 == 0:
            sfx.sub(m, t, root, beat * 1.8, 0.22)
        t += beat
        k += 1
    # Übergänge: Swell davor, Schlag darauf
    for h in hits:
        swell(m, max(0, h - 0.7), h)
        sfx.kick(m, h, 0.9)
        sfx.clap(m, h, 0.6)
    m.render(a.out)


if __name__ == "__main__":
    main()
