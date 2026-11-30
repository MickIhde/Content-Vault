import numpy as np, wave
from scipy.signal import butter, lfilter, fftconvolve
sr = 44100
rng = np.random.default_rng(7)
PENT = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]

class Mix:
    def __init__(self, T):
        self.T = T; self.n = int(sr * T)
        z = lambda: np.zeros((2, self.n))
        self.b = {"drum": z(), "mus": z(), "fx": z(), "rev": z()}
        self.kicks = []
    def put(self, sig, t, g=1.0, pan=0.0, bus="fx", send=0.0):
        i = int(t * sr)
        if i >= self.n or i + len(sig) <= 0: return
        if i < 0: sig = sig[-i:]; i = 0
        j = min(self.n, i + len(sig)); s = sig[:j - i]
        a = (pan + 1) * np.pi / 4
        self.b[bus][0, i:j] += s * g * np.cos(a); self.b[bus][1, i:j] += s * g * np.sin(a)
        if send: self.b["rev"][0, i:j] += s * send * np.cos(a); self.b["rev"][1, i:j] += s * send * np.sin(a)
    def put2(self, l, r, t, g=1.0, bus="fx", send=0.0):
        i = int(t * sr)
        if i >= self.n: return
        j = min(self.n, i + len(l))
        self.b[bus][0, i:j] += l[:j - i] * g; self.b[bus][1, i:j] += r[:j - i] * g
        if send: self.b["rev"][0, i:j] += l[:j - i] * send; self.b["rev"][1, i:j] += r[:j - i] * send
    def render(self, path, duck=0.65, gaps=(), rev_gain=0.55, tail=0.5):
        ts = np.arange(self.n) / sr
        d = np.ones(self.n)
        if self.kicks:
            k = np.array(sorted(self.kicks)); idx = np.searchsorted(k, ts, "right") - 1
            dt = np.where(idx >= 0, ts - k[np.maximum(idx, 0)], 9.0)
            d = 1 - duck * np.exp(-dt / 0.13) * (dt < 0.6)
        ir_n = int(1.7 * sr); x = np.arange(ir_n) / sr
        irs = []
        for _ in range(2):
            ir = rng.standard_normal(ir_n) * np.exp(-x * 3.2)
            b, a = butter(1, 5500 / (sr / 2)); ir = lfilter(b, a, ir)
            irs.append(ir * 0.012)
        rev = np.stack([fftconvolve(self.b["rev"][c], irs[c])[:self.n] for c in range(2)])
        out = self.b["drum"] + self.b["mus"] * d + self.b["fx"] + rev * rev_gain
        for g0, g1 in gaps:
            m = (ts >= g0) & (ts < g1); out[:, m] *= 0.04
        out = np.tanh(out * 1.25) / np.tanh(1.25)
        out *= np.minimum(1, (self.T - ts) / tail)
        out /= max(1e-9, np.max(np.abs(out))) / 0.8
        with wave.open(path, "wb") as wf:
            wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(sr)
            wf.writeframes((out.T * 32767).astype(np.int16).tobytes())

def lp(z, fc, o=2):
    b, a = butter(o, min(fc, 20000) / (sr / 2)); return lfilter(b, a, z)
def hpf(z, fc, o=2):
    b, a = butter(o, fc / (sr / 2), "high"); return lfilter(b, a, z)
def ax(d): return np.arange(int(d * sr)) / sr
def noise(d): return rng.standard_normal(int(d * sr))

def kick(m, t, g=1.0):
    x = ax(0.42); ph = 2 * np.pi * np.cumsum(48 + 150 * np.exp(-x * 32)) / sr
    s = np.sin(ph) * np.exp(-x * 7.5) + 0.5 * np.sin(2 * np.pi * 48 * x) * np.exp(-x * 5)
    c = np.zeros(len(x)); c[:int(0.004 * sr)] = hpf(noise(0.004), 1500)[:int(0.004 * sr)] * 0.6
    m.put(np.tanh((s + c) * 1.6) * 0.9, t, g, 0, "drum"); m.kicks.append(t)
def snare(m, t, g=1.0, pan=0):
    x = ax(0.25); n = hpf(noise(0.25), 1200) * np.exp(-x * 16)
    tn = np.sin(2 * np.pi * (185 + 60 * np.exp(-x * 40)) * x) * np.exp(-x * 22)
    m.put(n * 0.7 + tn * 0.6, t, g * 0.7, pan, "drum", 0.12)
def clap(m, t, g=1.0):
    for d, a in ((0, 0.6), (0.011, 0.6), (0.022, 0.7)):
        x = ax(0.22); m.put(lp(hpf(noise(0.22), 900), 7000) * np.exp(-x * 20), t + d, g * a * 0.55, 0, "drum", 0.18)
def hat(m, t, g=0.1, pan=0.2, open_=False):
    d = 0.22 if open_ else 0.05; x = ax(d)
    m.put(hpf(noise(d), 7000) * np.exp(-x * (14 if open_ else 70)), t, g, pan, "drum")
def tom(m, t, f=140, g=0.5):
    x = ax(0.35); ph = 2 * np.pi * np.cumsum(f * (1 + 0.8 * np.exp(-x * 25))) / sr
    m.put(np.sin(ph) * np.exp(-x * 9), t, g, 0, "fx", 0.1)
def sub(m, t, f, d, g=0.3):
    x = ax(d); s = np.tanh(np.sin(2 * np.pi * f * x) * 2.2) * np.minimum(1, x / 0.004) * np.exp(-x * (2.8 / max(d, 0.1)))
    m.put(s, t, g, 0, "mus")
def saw(f, d, fc=2500, det=(0.994, 1.0, 1.006)):
    x = ax(d); s = sum(((f * dd * x) % 1) * 2 - 1 for dd in det) / len(det)
    return lp(s, fc)
def stab(m, t, notes, d=0.28, g=0.1, fc=3200, pan=0):
    x = ax(d); env = np.minimum(1, x / 0.003) * np.exp(-x * 9)
    for i, f in enumerate(notes): m.put(saw(f, d, fc) * env, t, g, pan + (i - 1) * 0.25, "mus", 0.25)
def pluck(m, t, f, d=0.3, g=0.1, pan=0, send=0.3, fc=4500):
    x = ax(d); m.put(saw(f, d, fc, (0.997, 1.003)) * np.minimum(1, x / 0.002) * np.exp(-x * 11), t, g, pan, "mus", send)
def bell(m, t, f, d=1.2, g=0.12, pan=0, send=0.5):
    x = ax(d); s = sum(a * np.sin(2 * np.pi * f * r * x) * np.exp(-x * dc) for r, a, dc in ((1, 1, 3), (2.76, .35, 5), (5.4, .2, 8), (8.93, .1, 12)))
    m.put(s * np.minimum(1, x / 0.002), t, g, pan, "fx", send)
def chord_bell(m, t, notes, g=0.13, step=0.045, d=1.5):
    for i, f in enumerate(notes): bell(m, t + i * step, f, d, g, pan=-0.5 + i * 0.35)
def riser(m, t0, t1, g=0.35):
    d = t1 - t0; x = ax(d); u = x / d
    n = hpf(noise(d), 1500) * u ** 2.2
    s = np.sin(2 * np.pi * np.cumsum(180 * (1 + 9 * u ** 2)) / sr) * u ** 2.5 * 0.5
    m.put((n * 0.6 + s) * np.minimum(1, (d - x) / 0.01 + 1e-9), t0, g, 0, "fx", 0.15)
def revcrash(m, t_end, d=0.9, g=0.3):
    x = ax(d); u = x / d; n = hpf(noise(d), 3500) * u ** 3
    m.put(n, t_end - d, g, 0, "fx", 0.1)
def crash(m, t, g=0.3):
    x = ax(1.6); m.put(hpf(noise(1.6), 4500) * np.exp(-x * 2.6), t, g, 0, "fx", 0.35)
def impact(m, t, g=1.0, f=62):
    x = ax(1.8)
    boom = np.sin(2 * np.pi * np.cumsum(f * (1 + 1.4 * np.exp(-x * 14))) / sr) * np.exp(-x * 2.2)
    n = lp(noise(1.0), 1800) * np.exp(-x[:int(sr)] * 5)
    s = boom; s[:len(n)] += n * 0.5
    m.put(np.tanh(s * 1.8) * 0.9, t, g, 0, "drum", 0.3); m.kicks.append(t)
    crash(m, t, 0.18 * g)
def whoosh(m, t, d=0.5, g=0.22, ltr=True):
    x = ax(d); u = x / d; s = hpf(noise(d), 400) * np.sin(np.pi * np.clip(u, 0, 1)) ** 1.4
    s = lp(s, 800) + lp(s, 6000) * 0.3
    pn = u if ltr else 1 - u
    m.put2(s * np.cos(pn * np.pi / 2), s * np.sin(pn * np.pi / 2), t, g, "fx", 0.2)
def snare_roll(m, t0, t1, g=0.7):
    t = t0; step = (t1 - t0) / 2.0
    while t < t1 - 0.01:
        snare(m, t, g * (0.3 + 0.7 * (t - t0) / (t1 - t0)))
        step = max(0.04, step * 0.82); t += step
def sparkle(m, t, n=8, base=1200, g=0.08):
    for i in range(n): bell(m, t + i * 0.05, base * (1 + 0.12 * i), 0.5, g, pan=(-1) ** i * 0.5, send=0.4)
def sweep_up(m, t0, t1, f0=300, f1=1500, g=0.12, ticks=14):
    d = t1 - t0; x = ax(d); u = x / d
    s = np.sin(2 * np.pi * np.cumsum(f0 + (f1 - f0) * u ** 1.6) / sr) * np.minimum(1, x / 0.01) * np.minimum(1, (d - x) / 0.05 + 1e-9)
    m.put(s, t0, g, 0, "fx", 0.25)
    for i in range(ticks): pluck(m, t0 + i * d / ticks, 600 + i * 80, 0.1, 0.06, (-1) ** i * 0.4, 0.2)

CH = [[220, 261.63, 329.63], [174.61, 220, 261.63], [261.63, 329.63, 392], [196, 246.94, 293.66]]
BASS = [55, 43.65, 65.41, 49]

def bed(m, t0, t1, t_logo, t_snare):
    # t0: kick begins; t_logo: full groove; t_snare: backbeat+hats
    beat = 0.5; s16 = beat / 4
    t = t0
    while t < t1 - 0.2:
        kick(m, t, 1.0 if t >= t_logo else 0.85); t += beat
    bar = 4 * beat; nb = int((t1 - t0) / bar) + 1
    for b in range(nb):
        tb = t0 + b * bar; ci = b % 4
        for st in (0, 3, 6, 10, 12):
            tt = tb + st * s16
            if tt >= t1 - 0.1: break
            sub(m, tt, BASS[ci] * (2 if st in (6, 12) else 1), 0.2, 0.26 if tt >= t_logo else 0.15)
        if tb + bar > t_logo - 0.01:
            for st in (0, 3, 6, 10, 13):
                tt = tb + st * s16
                if tt >= t_logo and tt < t1 - 0.1: stab(m, tt, CH[ci], 0.26, 0.085, 3000 + 800 * (st == 0))
            for st in range(16):
                tt = tb + st * s16
                if tt >= t_logo and tt < t1 - 0.1:
                    f = [CH[ci][(st * 5 // 3) % 3] * 2, CH[ci][(st // 2) % 3] * 4][st % 2]
                    pluck(m, tt, f, 0.16, 0.05 + 0.02 * (st % 4 == 0), (-1) ** st * 0.5, 0.35, 6000)
        for st in range(16):
            tt = tb + st * s16
            if tt < t_snare or tt >= t1 - 0.1: continue
            hat(m, tt, [0.1, 0.035, 0.06, 0.035][st % 4])
            if st % 4 == 2: hat(m, tt, 0.05, -0.3, True)
        for bt in (1, 3):
            tt = tb + bt * beat
            if t_snare <= tt < t1 - 0.1: clap(m, tt, 0.9); snare(m, tt, 0.55)
