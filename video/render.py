import sys, os, subprocess
from PIL import Image, ImageDraw, ImageFont

W, H, FPS, S = 1920, 1080, 30, 2
DARK = (20, 19, 23)
LIGHT = (237, 237, 237)
INK = (58, 58, 58)
ACC = (106, 79, 200)
ACC_DARK = (75, 50, 160)
GREEN = (27, 107, 58)
EMPTY = (245, 245, 245)
OUT = (222, 222, 222)
FD = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts") + "/"
WN = {"Regular": 400, "Medium": 500, "SemiBold": 600, "Bold": 700}
_fc = {}


def font(w, size):
    k = (w, size)
    if k not in _fc:
        fam = "Lexend" if (w in ("Bold", "SemiBold") and size >= 44) else "Outfit"
        _fc[k] = ImageFont.truetype(f"{FD}{fam}-{WN[w]}.ttf", int(size * S))
    return _fc[k]


def flen(s, f):
    return f.getlength(s) / S


def mix(a, b, t):
    t = max(0.0, min(1.0, t))
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def cl(x):
    return max(0.0, min(1.0, x))


def eo(x):
    x = cl(x)
    return 1 - (1 - x) ** 3


def eio(x):
    x = cl(x)
    return x * x * x * (x * (x * 6 - 15) + 10)


def prog(t, a, b):
    return cl((t - a) / (b - a))


class Canvas:
    def __init__(self, bg):
        self.bg = bg
        self.im = Image.new("RGB", (W * S, H * S), bg)
        self.d = ImageDraw.Draw(self.im)

    def c(self, color, a=1.0):
        return mix(self.bg, color, a)

    def rr(self, x0, y0, x1, y1, r, fill, a=1.0, outline=None):
        if a <= 0:
            return
        self.d.rounded_rectangle([x0 * S, y0 * S, x1 * S, y1 * S], radius=r * S, fill=self.c(fill, a),
                                 outline=self.c(outline, a) if outline else None, width=int(2 * S) if outline else 0)

    def ell(self, cx, cy, r, fill, a=1.0):
        if a <= 0:
            return
        self.d.ellipse([(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S], fill=self.c(fill, a))

    def text(self, x, y, s, f, fill, a=1.0, anchor="la"):
        if a <= 0:
            return
        self.d.text((x * S, y * S), s, font=f, fill=self.c(fill, a), anchor=anchor)

    def out(self):
        return self.im.reduce(S)


def icon(cv, cx, cy, size, a=1.0):
    if a <= 0:
        return
    k = size / 40.0
    x0, y0 = cx - size / 2, cy - size / 2
    cv.rr(x0, y0, x0 + size, y0 + size, 10 * k, ACC, a)
    sw = 2.75 * k
    W_ = (255, 255, 255)
    cv.d.rounded_rectangle([(x0 + 9 * k - sw / 2) * S, (y0 + 11.5 * k - sw / 2) * S,
                            (x0 + 31 * k + sw / 2) * S, (y0 + 28.5 * k + sw / 2) * S],
                           radius=(6 * k + sw / 2) * S, outline=cv.c(W_, a), width=int(sw * S))
    pts = [(15, 20.25), (18.5, 23.75), (25, 17)]
    for u, v in zip(pts, pts[1:]):
        cv.d.line([(x0 + u[0] * k) * S, (y0 + u[1] * k) * S, (x0 + v[0] * k) * S, (y0 + v[1] * k) * S],
                  fill=cv.c(W_, a), width=int(sw * S))
    for u in pts:
        cv.ell(x0 + u[0] * k, y0 + u[1] * k, sw / 2, W_, a)


def wordmark(cv, cx, cy, fs, a=1.0, dy=0):
    f = font("Bold", fs)
    tw = flen("Safeslot", f)
    isz = fs * 1.15
    gap = fs * 0.25
    total = isz + gap + tw
    x0 = cx - total / 2
    icon(cv, x0 + isz / 2, cy + dy, isz, a)
    cv.text(x0 + isz + gap, cy + dy + fs * 0.03, "Safeslot", f, INK, a, "lm")


# ---------------------------------------------------------------- S1: Chaos
MSG = [
    ("Jan", "Wer kommt Donnerstag zum Training?", "L"),
    ("Petra", "Ich kann erst ab 19 Uhr", "L"),
    ("Tom", "Welcher Donnerstag?", "L"),
    ("Du", "Ich frag mal rum", "R"),
    ("Lisa", "Wer nimmt mich mit?", "L"),
    ("Jan", "Dann lieber Freitag?", "L"),
    ("Petra", "Freitag geht nicht", "L"),
    ("Basti", "Hat jemand die Halle gebucht?", "L"),
    ("Du", "Moment, ich schau nach", "R"),
    ("Tom", "Bin raus", "L"),
    ("Lisa", "Hä? Wer kommt jetzt?", "L"),
]
INTV = [0.7, 0.6, 0.55, 0.5, 0.45, 0.4, 0.35, 0.3, 0.27, 0.25]
T_MSG = [0.4]
for _i in INTV:
    T_MSG.append(T_MSG[-1] + _i)
JIT = [0, 25, -20, 0, 35, -30, 15, -10, 0, 30, -25]


def s1(t):
    cv = Canvas(DARK)
    dim = 1 - 0.88 * eio(prog(t, 5.2, 5.8))
    cv.text(460, 90, "Training Donnerstag", font("SemiBold", 34), (233, 231, 238), dim, "lm")
    cv.text(460, 128, "Vereinschat", font("Regular", 24), (130, 130, 140), dim, "lm")
    n = min(47, 3 + int(44 * eio(prog(t, 0.4, 5.0))))
    pf = font("Bold", 28)
    label = f"{n} ungelesen"
    pw = flen(label, pf) + 48
    cv.rr(1460 - pw, 62, 1460, 118, 28, (200, 60, 50), dim)
    cv.text(1460 - pw / 2, 90, label, pf, (255, 255, 255), dim, "mm")

    nf, tf = font("SemiBold", 22), font("Medium", 34)
    gap, bottom = 22, 930
    hs = [(20 + 24 + 8 + 38 + 20) if m[0] != "Du" else (20 + 38 + 20) for m in MSG]
    p = [eo(prog(t, T_MSG[i], T_MSG[i] + 0.35)) for i in range(len(MSG))]
    cum = 0.0
    bots = [0.0] * len(MSG)
    for i in range(len(MSG) - 1, -1, -1):
        bots[i] = bottom - cum
        cum += (hs[i] + gap) * p[i]
    for i, (name, txt, side) in enumerate(MSG):
        if p[i] <= 0:
            continue
        top = bots[i] - hs[i]
        a = p[i] * cl((top - 120) / 140) * dim
        w = max(flen(txt, tf), flen(name, nf) if name != "Du" else 0) + 56
        if side == "L":
            x0 = 460 + JIT[i]
        else:
            x0 = 1460 + JIT[i] - w
        col = (42, 41, 48) if side == "L" else (47, 40, 80)
        cv.rr(x0, top, x0 + w, bots[i], 30, col, a)
        if name != "Du":
            cv.text(x0 + 28, top + 20 + 12, name, nf, (150, 150, 162), a, "lm")
            cv.text(x0 + 28, top + 20 + 24 + 8 + 19, txt, tf, (238, 238, 240), a, "lm")
        else:
            cv.text(x0 + 28, top + 39, txt, tf, (245, 245, 247), a, "lm")
    a = eo(prog(t, 5.6, 6.2)) * (1 - prog(t, 6.6, 7.0))
    cv.text(960, 540 + (1 - eo(prog(t, 5.6, 6.2))) * 20, "Kennst du das?", font("Bold", 130), (245, 245, 247), a, "mm")
    return cv.out()


# ---------------------------------------------------------------- S2: Satz
def s2(t):
    cv = Canvas(DARK)
    a1 = eo(prog(t, 0.2, 0.9)) * (1 - prog(t, 3.4, 4.0))
    a2 = eo(prog(t, 1.6, 2.3)) * (1 - prog(t, 3.4, 4.0))
    cv.text(960, 470 + (1 - eo(prog(t, 0.2, 0.9))) * 24, "Vereinsleben ist schön.", font("Bold", 104), (245, 245, 247), a1, "mm")
    cv.text(960, 610 + (1 - eo(prog(t, 1.6, 2.3))) * 24, "Die Orga drumherum nicht.", font("Bold", 104), (140, 140, 150), a2, "mm")
    return cv.out()


# ---------------------------------------------------------------- S3: Reveal
def s3(t):
    cv = Canvas(DARK)
    r = 1160 * eio(prog(t, 0.0, 1.0))
    if r > 0:
        cv.d.ellipse([(960 - r) * S, (540 - r) * S, (960 + r) * S, (540 + r) * S], fill=LIGHT)
    cv.bg = LIGHT
    out = 1 - prog(t, 3.6, 4.0)
    a = eo(prog(t, 0.9, 1.6)) * out
    wordmark(cv, 960, 470, 170, a, (1 - eo(prog(t, 0.9, 1.6))) * 30)
    a2 = eo(prog(t, 1.6, 2.3)) * out
    cv.text(960, 660 + (1 - eo(prog(t, 1.6, 2.3))) * 20, "Deine Vereine, endlich synchron.", font("Medium", 56), (110, 108, 102), a2, "mm")
    return cv.out()


# ---------------------------------------------------------------- S4: Demo
PEOPLE = ["Jan", "Petra", "Tom", "Lisa", "Basti", "Mia"]
DAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]
LONG = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"]
TIMES = {3: "19:00", 1: "18:30", 5: "10:00"}
AV = [
    [0, 1, 0, 1, 1, 1, 0],
    [1, 1, 0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0, 0, 0],
    [0, 0, 1, 1, 0, 1, 1],
    [1, 0, 0, 1, 1, 0, 0],
    [0, 1, 0, 0, 0, 1, 0],
]
CNT = [sum(AV[r][c] for r in range(6)) for c in range(7)]
TOP = sorted(range(7), key=lambda c: (-CNT[c], c))[:3]
MUTED = (94, 94, 94)
CELL_W, CELL_H, CG = 170, 78, 12
GX, GY = 460, 330


def caption(cv, num, txt, a):
    if a <= 0:
        return
    cv.ell(190, 120, 34, ACC, a)
    cv.text(190, 121, str(num), font("Bold", 36), (255, 255, 255), a, "mm")
    cv.text(250, 120, txt, font("SemiBold", 58), INK, a, "lm")


def check(cv, cx, cy, p, col, a=1.0):
    if a <= 0:
        return
    pts = [(-16, 2), (-4, 14), (18, -12)]
    segs = [(pts[0], pts[1]), (pts[1], pts[2])]
    tot = 2.0 * p
    for i, (u, v) in enumerate(segs):
        q = cl(tot - i)
        if q <= 0:
            continue
        x1, y1 = cx + u[0], cy + u[1]
        x2, y2 = x1 + (v[0] - u[0]) * q, y1 + (v[1] - u[1]) * q
        cv.d.line([x1 * S, y1 * S, x2 * S, y2 * S], fill=cv.c(col, a), width=int(9 * S))
        cv.ell(x1, y1, 4.5, col, a)
        cv.ell(x2, y2, 4.5, col, a)


def s4(t):
    cv = Canvas(LIGHT)
    fo = 1 - prog(t, 8.6, 9.0)
    # captions
    c1 = eo(prog(t, 0.0, 0.5)) * (1 - prog(t, 4.3, 4.7))
    c2 = eo(prog(t, 4.8, 5.2)) * (1 - prog(t, 6.8, 7.2))
    c3 = eo(prog(t, 7.2, 7.6))
    caption(cv, 1, "Alle tragen ein, wann sie Zeit haben.", c1 * fo)
    caption(cv, 2, "Safeslot findet den besten Termin.", c2 * fo)
    caption(cv, 3, "Einmal bestätigen. Fertig.", c3 * fo)

    # grid
    ga = (1 - prog(t, 4.4, 4.9)) * fo
    if ga > 0:
        gin = eo(prog(t, 0.3, 0.8))
        for c in range(7):
            x = GX + c * (CELL_W + CG)
            cv.text(x + CELL_W / 2, GY - 30, DAYS[c], font("SemiBold", 30), MUTED, gin * ga, "mm")
        for r in range(6):
            y = GY + r * (CELL_H + 10)
            cv.text(160, y + CELL_H / 2, PEOPLE[r], font("Medium", 36), INK, eo(prog(t, 0.4 + r * 0.08, 0.7 + r * 0.08)) * ga, "lm")
            rs = 0.9 + r * 0.42
            for c in range(7):
                x = GX + c * (CELL_W + CG)
                col = EMPTY
                if AV[r][c]:
                    q = eo(prog(t, rs + c * 0.04, rs + c * 0.04 + 0.25))
                    col = mix(EMPTY, ACC, q)
                cv.rr(x, y, x + CELL_W, y + CELL_H, 18, col, gin * ga, OUT if col == EMPTY else None)
        ty = GY + 6 * (CELL_H + 10) + 2
        cv.text(160, ty + 35, "Zeit haben", font("Medium", 30), MUTED, eo(prog(t, 3.6, 4.0)) * ga, "lm")
        for c in range(7):
            x = GX + c * (CELL_W + CG)
            q = eo(prog(t, 3.6 + c * 0.05, 3.9 + c * 0.05))
            best = CNT[c] == max(CNT)
            cv.rr(x, ty, x + CELL_W, ty + 70, 18, ACC_DARK if best else EMPTY, q * ga, None if best else OUT)
            cv.text(x + CELL_W / 2, ty + 36, str(CNT[c]), font("Bold", 38), (255, 255, 255) if best else INK, q * ga, "mm")

    # cards
    x0, x1, ch = 460, 1460, 150
    for i, c in enumerate(TOP):
        ca = eo(prog(t, 5.0 + i * 0.2, 5.5 + i * 0.2))
        if i > 0:
            ca *= 1 - prog(t, 7.0, 7.5)
        ca *= fo
        if ca <= 0:
            continue
        y = 270 + i * 180
        if i == 0:
            y = 270 + (450 - 270) * eio(prog(t, 7.0, 7.7))
        y += (1 - eo(prog(t, 5.0 + i * 0.2, 5.5 + i * 0.2))) * 30
        conf = eio(prog(t, 7.3, 7.7)) if i == 0 else 0
        if i == 0:
            bg = mix(ACC, GREEN, conf)
            tc = (255, 255, 255)
            dot_on, dot_off = (255, 255, 255), (165, 150, 226)
            sub = (228, 223, 246)
        else:
            bg, tc = EMPTY, INK
            dot_on, dot_off = ACC, (214, 214, 214)
            sub = MUTED
        cv.rr(x0, y, x1, y + ch, 30, bg, ca, OUT if i > 0 else None)
        cy = y + ch / 2
        cv.ell(x0 + 70, cy, 30, (255, 255, 255) if i == 0 else (225, 225, 225), ca)
        cv.text(x0 + 70, cy + 1, str(i + 1), font("Bold", 32), bg if i == 0 else INK, ca, "mm")
        cv.text(x0 + 130, cy - 24, f"{LONG[c]}, {TIMES[c]} Uhr", font("SemiBold", 46), tc, ca, "lm")
        dotsa = ca * (1 - conf)
        for k in range(6):
            cv.ell(x0 + 142 + k * 34, cy + 32, 11, dot_on if k < CNT[c] else dot_off, dotsa)
        if i == 0:
            cv.text(x0 + 130, cy + 32, "Alle 6 sind benachrichtigt", font("Medium", 30), (255, 255, 255), ca * conf, "lm")
        ra = ca * (1 - conf)
        cv.text(x1 - 50, cy - 10, f"{CNT[c]} von 6", font("Bold", 56), tc, ra, "rm")
        cv.text(x1 - 50, cy + 36, "haben Zeit", font("Medium", 26), sub, ra, "rm")
        if i == 0 and conf > 0:
            cv.ell(x1 - 90, cy, 44, (255, 255, 255), ca * conf)
            check(cv, x1 - 90, cy, eo(prog(t, 7.5, 8.0)), GREEN, ca * conf)
    return cv.out()


# ---------------------------------------------------------------- S5: Outro
def s5(t):
    cv = Canvas(LIGHT)
    fo = 1 - prog(t, 4.7, 5.0)
    ao = 1 - prog(t, 2.5, 3.0)
    ain1 = eo(prog(t, 0.3, 1.0))
    ain2 = eo(prog(t, 1.2, 1.9))
    cv.text(960, 410 + (1 - ain1) * 24, "Vom Gruppenchat-Chaos", font("Bold", 118), INK, ain1 * ao, "mm")
    cv.text(960, 560 + (1 - ain2) * 24, "zur Ruhe.", font("Bold", 118), ACC, ain2 * ao, "mm")
    a3 = eo(prog(t, 3.0, 3.7)) * fo
    wordmark(cv, 960, 450, 130, a3, (1 - eo(prog(t, 3.0, 3.7))) * 24)
    a4 = eo(prog(t, 3.5, 4.2)) * fo
    cv.text(960, 610, "Kostenlos bis 25 Mitglieder · safeslot.de", font("Medium", 52), MUTED, a4, "mm")
    a5 = eo(prog(t, 3.9, 4.5)) * fo
    cv.text(960, 690, "Gehostet in der EU · DSGVO-konform", font("Regular", 34), (140, 140, 140), a5, "mm")
    return cv.out()


# ---------------------------------------------------------------- S4b: Funktionen
GREEN_CHIP = ((220, 239, 226), GREEN)
RED_CHIP = ((251, 213, 213), (180, 35, 24))
GRAY_CHIP = ((228, 228, 228), MUTED)
AMBER_CHIP = ((253, 236, 203), (138, 82, 0))


def chip(cv, xr, y, label, cols, a):
    if a <= 0:
        return
    f = font("Medium", 26)
    w = flen(label, f) + 40
    cv.rr(xr - w, y - 25, xr, y + 25, 25, cols[0], a)
    cv.text(xr - w / 2, y + 1, label, f, cols[1], a, "mm")


def s4b(t):
    cv = Canvas(LIGHT)
    fo = 1 - prog(t, 7.4, 8.0)
    cv.text(160, 120, "Alles, was dein Verein plant, an einem Ort.", font("Bold", 56), INK, eo(prog(t, 0.0, 0.5)) * fo, "lm")
    titles = [("Antworten", "mit einem Tipp"), ("Treffen mit", "Warteliste"), ("Arbeitsstunden ohne", "Excel-Tabelle")]
    for i in range(3):
        st = 0.3 + i * 0.3
        ca = eo(prog(t, st, st + 0.5)) * fo
        if ca <= 0:
            continue
        x0 = 160 + i * 540
        y0 = 260 + (1 - eo(prog(t, st, st + 0.5))) * 30
        cv.rr(x0, y0, x0 + 520, y0 + 560, 36, EMPTY, ca, OUT)
        tf = font("SemiBold", 40)
        cv.text(x0 + 40, y0 + 62, titles[i][0], tf, INK, ca, "lm")
        cv.text(x0 + 40, y0 + 116, titles[i][1], tf, INK, ca, "lm")
        xr = x0 + 480
        if i == 0:
            cv.text(x0 + 40, y0 + 215, "Training", font("Bold", 34), INK, ca, "lm")
            cv.text(xr, y0 + 215, "Do 18:30", font("Medium", 28), MUTED, ca, "rm")
            q = eo(prog(t, 2.2, 2.7))
            n = 19 if t >= 2.2 else 18
            cv.rr(x0 + 40, y0 + 260, xr, y0 + 274, 7, (228, 228, 228), ca)
            cv.rr(x0 + 40, y0 + 260, x0 + 40 + 440 * (18 + q) / 24, y0 + 274, 7, ACC, ca)
            cv.text(x0 + 40, y0 + 315, f"{n} von 24 haben geantwortet", font("Medium", 28), MUTED, ca, "lm")
            press = prog(t, 2.0, 2.2) * (1 - prog(t, 2.4, 2.7))
            cv.rr(x0 + 40, y0 + 390, x0 + 270, y0 + 470, 24, mix(ACC, (20, 10, 60), 0.3 * press), ca)
            cv.text(x0 + 155, y0 + 431, "Ich bin dabei", font("SemiBold", 30), (255, 255, 255), ca, "mm")
            cv.rr(x0 + 290, y0 + 390, xr, y0 + 470, 24, (228, 228, 228), ca)
            cv.text((x0 + 290 + xr) / 2, y0 + 431, "Kann nicht", font("SemiBold", 30), INK, ca, "mm")
            cv.text(x0 + 40, y0 + 515, "Live für Organisatoren.", font("Regular", 28), (120, 120, 120), ca, "lm")
        elif i == 1:
            cv.text(x0 + 40, y0 + 215, "Doppel-Slot · 0 frei", font("Medium", 30), MUTED, ca, "lm")
            for r, nm in enumerate(["Tom", "Lisa"]):
                yy = y0 + 285 + r * 100
                cv.rr(x0 + 40, yy - 40, xr, yy + 40, 24, (232, 232, 232), ca)
                cv.text(x0 + 70, yy + 1, nm, font("SemiBold", 34), INK, ca, "lm")
            sw = eio(prog(t, 3.0, 3.3))
            chip(cv, xr - 20, y0 + 285, "Zugesagt", GREEN_CHIP, ca * (1 - sw))
            chip(cv, xr - 20, y0 + 285, "Abgesagt", RED_CHIP, ca * sw)
            sw2 = eio(prog(t, 3.6, 3.9))
            chip(cv, xr - 20, y0 + 385, "Warteliste", GRAY_CHIP, ca * (1 - sw2))
            chip(cv, xr - 20, y0 + 385, "Zugesagt", GREEN_CHIP, ca * sw2)
            cv.text(x0 + 40, y0 + 480, "Lisa rückt nach.", font("SemiBold", 32), GREEN, ca * eo(prog(t, 3.9, 4.4)), "lm")
            cv.text(x0 + 40, y0 + 523, "Automatisch.", font("Regular", 28), (120, 120, 120), ca * eo(prog(t, 3.9, 4.4)), "lm")
        else:
            cv.text(x0 + 40, y0 + 215, "Lena Hoffmann · 2 Std.", font("Bold", 32), INK, ca, "lm")
            cv.text(x0 + 40, y0 + 260, "Saison 2026", font("Medium", 28), MUTED, ca, "lm")
            sw = eio(prog(t, 4.4, 4.7))
            chip(cv, xr, y0 + 345, "Wartet auf den Vorstand", AMBER_CHIP, ca * (1 - sw))
            chip(cv, xr, y0 + 345, "Bestätigt", GREEN_CHIP, ca * sw)
            if sw > 0:
                cv.ell(x0 + 70, y0 + 440, 28, GREEN, ca * sw)
                check(cv, x0 + 70, y0 + 440, eo(prog(t, 4.6, 5.1)), (255, 255, 255), ca * sw)
                cv.text(x0 + 115, y0 + 440, "Vom Vorstand freigegeben", font("SemiBold", 28), INK, ca * sw, "lm")
            cv.text(x0 + 40, y0 + 515, "Oder per Gebühr ausgleichen.", font("Regular", 28), (120, 120, 120), ca * eo(prog(t, 5.2, 5.7)), "lm")
    return cv.out()


SCENES = {"s1": (7.0, s1), "s2": (4.0, s2), "s3": (4.0, s3), "s4": (9.0, s4), "s4b": (8.0, s4b), "s5": (5.0, s5)}


def render(name):
    dur, fn = SCENES[name]
    n = int(round(dur * FPS))
    tmp = f"{os.environ.get('BRAND_DIR', os.path.dirname(os.path.abspath(__file__)))}/out/{name}.tmp.mp4"
    dst = f"{os.environ.get('BRAND_DIR', os.path.dirname(os.path.abspath(__file__)))}/out/{name}.mp4"
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
           "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast",
           "-pix_fmt", "yuv420p", "-r", str(FPS), tmp]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for i in range(n):
        pr.stdin.write(fn(i / FPS).tobytes())
    pr.stdin.close()
    rc = pr.wait()
    if rc == 0:
        os.rename(tmp, dst)
    return name, rc


def preview():
    shots = [("s1", 5.0), ("s1", 6.2), ("s3", 0.5), ("s3", 2.4),
             ("s4", 3.9), ("s4", 5.9), ("s4", 8.0), ("s5", 1.8), ("s5", 4.0)]
    for k, (n, t) in enumerate(shots):
        SCENES[n][1](t).save(f"/home/claude/brand/prev/{k}_{n}_{t}.png")
    files = sorted(os.listdir("/home/claude/brand/prev"), key=lambda f: int(f.split("_")[0]))
    for sheet, grp in enumerate([files[0:4], files[4:8], files[8:9]]):
        im = Image.new("RGB", (1920, 1080), (128, 128, 128))
        for j, f in enumerate(grp):
            fr = Image.open(f"/home/claude/brand/prev/{f}").resize((960, 540))
            im.paste(fr, ((j % 2) * 960, (j // 2) * 540))
        im.save(f"/home/claude/brand/prev/sheet{sheet}.png")


if __name__ == "__main__":
    if sys.argv[1] == "preview":
        preview()
    else:
        from multiprocessing import Pool
        names = sys.argv[1:] or list(SCENES)
        with Pool(2) as p:
            for r in p.imap_unordered(render, names):
                print(r, flush=True)
