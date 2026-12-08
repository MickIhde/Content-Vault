import os
import numpy as np
from sfx import Mix, lp, hpf, ax, noise, sr
import render4 as R4

PENT = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]
def sine_env(f, d, att=0.004, dec=6.0, h2=0.12):
    x = ax(d); s = np.sin(2 * np.pi * f * x) + h2 * np.sin(2 * np.pi * f * 2 * x)
    return s * np.minimum(1, x / att) * np.exp(-x * dec)
def glass(m, t, f, d=0.9, g=0.08, pan=0.0, send=0.5):
    m.put(sine_env(f, d, 0.003, 4.5, 0.18), t, g, pan, "fx", send)
def mallet(m, t, f, g=0.09, pan=0.0):
    x = ax(0.5); s = (np.sin(2 * np.pi * f * x) + 0.3 * np.sin(2 * np.pi * f * 4 * x) * np.exp(-x * 40)) * np.exp(-x * 9) * np.minimum(1, x / 0.002)
    m.put(s, t, g, pan, "fx", 0.45)
def thump(m, t, f=52, g=0.6, d=0.7):
    x = ax(d); ph = 2 * np.pi * np.cumsum(f * (1 + 1.2 * np.exp(-x * 35))) / sr
    s = np.sin(ph) * np.exp(-x * (5.0 / d * 1.4)) * np.minimum(1, x / 0.003)
    m.put(lp(s, 400), t, g, 0, "drum", 0.12); m.kicks.append(t)
def swell(m, t0, t1, g=0.1):
    d = t1 - t0; x = ax(d); u = x / d
    n = lp(hpf(noise(d), 600), 3500) * u ** 2.5
    s = np.sin(2 * np.pi * np.cumsum(200 + 900 * u ** 2) / sr) * u ** 2.5 * 0.25
    m.put((n * 0.5 + s) * np.minimum(1, (d - x) / 0.03 + 1e-9), t0, g, 0, "fx", 0.2)
def air(m, t, d=0.7, g=0.07, ltr=True):
    x = ax(d); u = x / d; s = lp(hpf(noise(d), 500), 2500) * np.sin(np.pi * np.clip(u, 0, 1)) ** 2
    pn = u if ltr else 1 - u
    m.put2(s * np.cos(pn * np.pi / 2), s * np.sin(pn * np.pi / 2), t, g, "fx", 0.25)
def pad(m, t, notes, d=2.6, g=0.045):
    x = ax(d); env = np.minimum(1, x / 0.7) * np.minimum(1, (d - x) / 0.9)
    for i, f in enumerate(notes):
        s = (np.sin(2 * np.pi * f * x) + np.sin(2 * np.pi * f * 1.002 * x) + 0.4 * np.sin(2 * np.pi * f * 2 * x))
        m.put(lp(s, 1400) * env, t, g, -0.4 + 0.4 * i, "mus", 0.4)
def triad(m, t, notes, g=0.075, d=2.2, step=0.06):
    for i, f in enumerate(notes): glass(m, t + i * step, f, d, g, -0.5 + i * 0.3, 0.6)
def tick(m, t, g=0.04):
    x = ax(0.03); m.put(hpf(noise(0.03), 5000) * np.exp(-x * 120), t, g, 0, "drum")

CH = [[110, 164.81, 220, 261.63], [87.31, 130.81, 174.61, 220], [130.81, 196, 261.63, 329.63], [98, 146.83, 196, 246.94]]
ROOT = [55, 43.65, 65.41, 49]
def bed(m, t0, t1, t_full):
    beat = 0.5; bar = 2.0
    nb = int((t1 - t0) / bar) + 1
    for b in range(nb):
        tb = t0 + b * bar; ci = b % 4
        if tb >= t1 - 0.3: break
        if tb >= t_full - 0.01:
            pad(m, tb, CH[ci], 2.8, 0.05)
            x = ax(1.6); s = np.sin(2 * np.pi * ROOT[ci] * x) * np.minimum(1, x / 0.01) * np.exp(-x * 1.6)
            m.put(s, tb, 0.22, 0, "mus")
        for bt in (0, 2):
            tt = tb + bt * beat
            if tt >= t1 - 0.2: continue
            thump(m, tt, 50, 0.38 if tt >= t_full else 0.28, 0.35)
        if tb >= t_full - 0.01:
            for k in range(8):
                tt = tb + k * 0.25
                if tt < t1 - 0.2: tick(m, tt, 0.02 + 0.012 * (k % 2 == 0))

def macro(m, name, o):
    if name == "slam":
        thump(m, o + 0.28, 48, 0.7, 0.9); thump(m, o + 0.5, 42, 0.8, 1.0); return
    if name == "logo":
        thump(m, o, 46, 0.75, 1.2); triad(m, o + 0.45, [523.25, 659.25, 783.99, 1046.5], 0.07, 2.4)
        for i in range(5): glass(m, o + 1.0 + i * 0.07, 1318.5 + i * 110, 0.5, 0.025, (-1) ** i * 0.5, 0.6)
        return
    air(m, o, 0.6, 0.07)
    if name == "f1":
        for i in range(6): mallet(m, o + 1.2 + i * 0.2, PENT[i + 1] * (0.5 if i < 0 else 1), 0.07, (-1) ** i * 0.3)
        thump(m, o + 2.4, 60, 0.4, 0.4); triad(m, o + 2.5, [523.25, 659.25, 783.99], 0.075, 2.2)
    elif name == "f2":
        for r in range(5):
            for c in range(0, 7, 2): mallet(m, o + 0.9 + r * 0.2 + c * 0.03, PENT[(r + c) % 6] * 0.5, 0.045, (c - 3) / 5)
        thump(m, o + 2.3, 55, 0.4, 0.4); triad(m, o + 2.5, [440.0, 523.25, 659.25], 0.075, 2.2)
    elif name == "f3":
        thump(m, o + 1.0, 70, 0.35, 0.3); air(m, o + 1.45, 0.4, 0.06, False)
        glass(m, o + 2.1, 783.99, 0.8, 0.07); triad(m, o + 2.35, [523.25, 659.25, 880.0], 0.075, 2.2)
    elif name == "f4":
        n = 12
        for i in range(n): mallet(m, o + 0.8 + i * (1.0 / n), 392 * (1 + i * 0.06), 0.035, (-1) ** i * 0.3)
        glass(m, o + 2.1, 1046.5, 0.8, 0.06); triad(m, o + 2.5, [523.25, 659.25, 987.77], 0.075, 2.2)
    elif name == "f5":
        for i in range(10): tick(m, o + 0.8 + i * 0.09, 0.05)
        thump(m, o + 2.15, 60, 0.4, 0.4); triad(m, o + 2.45, [523.25, 659.25, 783.99], 0.075, 2.0)
    elif name == "proof":
        thump(m, o + 0.05, 48, 0.65, 0.8); thump(m, o + 0.8, 54, 0.7, 0.8)
        pad(m, o + 0.05, [130.81, 196, 261.63], 1.8, 0.05)
    elif name == "cta":
        triad(m, o + 0.4, [523.25, 659.25, 783.99, 1046.5], 0.07, 2.4)
        for i in range(5): glass(m, o + 0.6 + i * 0.07, 1318.5 + i * 110, 0.5, 0.025, (-1) ** i * 0.5, 0.6)
        thump(m, o + 1.1, 46, 0.7, 1.0)
        triad(m, o + 1.6, [523.25, 659.25, 783.99, 1046.5, 1318.5], 0.07, 2.8, 0.05)

import sys
for vid, scenes in [(k, v) for k, v in R4.VIDEOS.items() if k in (sys.argv[1:] or R4.VIDEOS)]:
    total = sum(d for _, d, _ in scenes)
    m = Mix(total)
    offs = []; o = 0.0
    for _, d, _ in scenes: offs.append(o); o += d
    names = [ev[0][2] if ev and ev[0][1] == "macro" else None for _, _, ev in scenes]
    o_slam = offs[names.index("slam")]; o_logo = offs[names.index("logo")]
    x = ax(o_slam); u = x / o_slam
    m.put(np.sin(2 * np.pi * 55 * x) * (0.05 + 0.2 * u ** 2) * np.minimum(1, x / 0.6), 0, 1.0, 0, "mus")
    swell(m, o_slam - 1.4, o_slam - 0.15, 0.12)
    gaps = [(o_slam - 0.14, o_slam - 0.005)]
    thump(m, o_slam, 44, 0.9, 1.3)
    bed(m, o_slam, total, o_logo)
    for (fn, d, ev), off in zip(scenes, offs):
        for t_, kind, arg in ev:
            T_ = off + t_
            if kind == "macro": macro(m, arg, T_)
            elif kind == "slam": thump(m, T_, 50 + 4 * arg, 0.6 + 0.05 * arg, 0.6)
            elif kind == "tick": glass(m, T_, PENT[arg + 2], 0.7, 0.06)
            elif kind == "whoosh": air(m, T_, 0.6, 0.07)
            elif kind == "check":
                mallet(m, T_, PENT[2 + arg % 4], 0.09, 0.2); glass(m, T_ + 0.02, PENT[2 + arg % 4] * 2, 0.7, 0.035)
            elif kind == "step":
                thump(m, T_, 70 + 8 * arg, 0.4, 0.35); glass(m, T_, PENT[1 + arg % 5], 1.0, 0.07)
    m.render(os.path.join(os.environ.get("BRAND_DIR", os.path.dirname(os.path.abspath(__file__))), "out", f"audio_x6_{vid}.wav"), duck=0.3, gaps=gaps, rev_gain=0.18)
    print(vid, total)
