import sys, os, math, subprocess
BRAND = os.environ.get("BRAND_DIR", os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render import Canvas, S, W, H, FPS, DARK, LIGHT, INK, ACC, ACC_DARK, GREEN, EMPTY, OUT, MUTED, mix, cl, eo, eio, prog
from PIL import Image, ImageFont

FDIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts") + "/"
WN = {"Regular": 400, "Medium": 500, "SemiBold": 600, "Bold": 700}
_f = {}
WHITE = (255, 255, 255)
LILAC = (160, 140, 235)
PALE = (228, 223, 246)
RED = (255, 138, 128)
GREY = (228, 228, 228)


def F(fam, w, size):
    size = max(2, int(round(size)))
    k = (fam, w, size)
    if k not in _f:
        _f[k] = ImageFont.truetype(f"{FDIR}{fam}-{WN[w]}.ttf", size * S)
    return _f[k]


def L(w, size):
    return F("Lexend", w, size)


def O(w, size):
    return F("Outfit", w, size)


def tl(s, f):
    return f.getlength(s) / S


def ob(x):
    x = cl(x)
    c1 = 1.70158
    c3 = c1 + 1
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2


def oe(x):
    x = cl(x)
    return 1.0 if x >= 1 else 1 - 2 ** (-10 * x)


def pop(t, t0, d=0.4):
    return max(0.0, ob((t - t0) / d)), cl((t - t0) / 0.1)


def tc(cv, x, y, s, fam, w, size, col, a=1.0, sc=1.0, anchor="mm"):
    if a <= 0 or sc <= 0:
        return
    cv.text(x, y, s, F(fam, w, size * sc), col, a, anchor)


def rrc(cv, cx, cy, w, h, r, fill, a=1.0, sc=1.0, outline=None):
    if a <= 0 or sc <= 0:
        return
    cv.rr(cx - w * sc / 2, cy - h * sc / 2, cx + w * sc / 2, cy + h * sc / 2, r * sc, fill, a, outline)


def shift(im, dx, dy, bg):
    if abs(dx) < 0.5 and abs(dy) < 0.5:
        return im
    out = Image.new("RGB", im.size, bg)
    out.paste(im, (int(dx), int(dy)))
    return out


def shake(t, t0, dur, amp):
    p = (t - t0) / dur
    if p < 0 or p >= 1:
        return 0, 0
    k = amp * (1 - p) ** 2
    return k * math.sin(t * 95), k * math.cos(t * 83) * 0.7


def start(prev, new, t, dur=0.38, stripe=WHITE):
    if t >= dur:
        return Canvas(new)
    cv = Canvas(prev)
    p = oe(t / dur)
    xe = W * (1 - p)
    sw = 110 * (1 - p)
    x1 = min(xe + sw, W)
    cv.d.rectangle([x1 * S, 0, W * S, H * S], fill=new)
    if xe < W:
        cv.d.rectangle([xe * S, 0, x1 * S, H * S], fill=stripe)
    cv.bg = new
    return cv


def burst(cv, cx, cy, t, t0, n, rmin, rmax, cols, dur=0.7, size=14):
    p = (t - t0) / dur
    if p <= 0 or p >= 1:
        return
    for i in range(n):
        ang = 2 * math.pi * i / n + (i % 2) * 0.25
        dist = rmin + (rmax - rmin) * (0.6 + 0.4 * ((i * 7) % 5) / 4) * oe(p)
        r = size * (1 - p) * (0.6 + 0.4 * ((i * 3) % 4) / 3)
        cv.ell(cx + math.cos(ang) * dist, cy + math.sin(ang) * dist, max(1, r), cols[i % len(cols)], 1 - p * p)


def ring(cv, cx, cy, t, t0, r0, r1, col, dur=0.6, w=8):
    p = (t - t0) / dur
    if p <= 0 or p >= 1:
        return
    r = r0 + (r1 - r0) * oe(p)
    cv.d.ellipse([(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S], outline=cv.c(col, 1 - p),
                 width=max(1, int(w * S * (1 - p * 0.6))))


def check(cv, cx, cy, p, col, a=1.0, k=1.0):
    if a <= 0 or p <= 0:
        return
    pts = [(-16 * k, 2 * k), (-4 * k, 14 * k), (18 * k, -12 * k)]
    tot = 2.0 * p
    for i in range(2):
        q = cl(tot - i)
        if q <= 0:
            continue
        u, v = pts[i], pts[i + 1]
        x1, y1 = cx + u[0], cy + u[1]
        x2, y2 = x1 + (v[0] - u[0]) * q, y1 + (v[1] - u[1]) * q
        cv.d.line([x1 * S, y1 * S, x2 * S, y2 * S], fill=cv.c(col, a), width=int(9 * k * S))
        cv.ell(x1, y1, 4.5 * k, col, a)
        cv.ell(x2, y2, 4.5 * k, col, a)


def icon2(cv, cx, cy, size, a=1.0, inv=False):
    if a <= 0 or size <= 1:
        return
    k = size / 40.0
    x0, y0 = cx - size / 2, cy - size / 2
    tile, st = (WHITE, ACC) if inv else (ACC, WHITE)
    cv.rr(x0, y0, x0 + size, y0 + size, 10 * k, tile, a)
    sw = 2.75 * k
    cv.d.rounded_rectangle([(x0 + 9 * k - sw / 2) * S, (y0 + 11.5 * k - sw / 2) * S,
                            (x0 + 31 * k + sw / 2) * S, (y0 + 28.5 * k + sw / 2) * S],
                           radius=(6 * k + sw / 2) * S, outline=cv.c(st, a), width=max(1, int(sw * S)))
    pts = [(15, 20.25), (18.5, 23.75), (25, 17)]
    for u, v in zip(pts, pts[1:]):
        cv.d.line([(x0 + u[0] * k) * S, (y0 + u[1] * k) * S, (x0 + v[0] * k) * S, (y0 + v[1] * k) * S],
                  fill=cv.c(st, a), width=max(1, int(sw * S)))
    for u in pts:
        cv.ell(x0 + u[0] * k, y0 + u[1] * k, sw / 2, st, a)


def chip(cv, xr, y, label, cols, a, size=26, sc=1.0):
    if a <= 0:
        return
    f = O("Medium", size * sc)
    w = tl(label, f) + 40 * sc
    cv.rr(xr - w, y - 25 * sc, xr, y + 25 * sc, 25 * sc, cols[0], a)
    cv.text(xr - w / 2, y + 1, label, f, cols[1], a, "mm")
    return w


GREEN_CHIP = ((220, 239, 226), GREEN)
RED_CHIP = ((251, 213, 213), (180, 35, 24))
GRAY_CHIP = ((228, 228, 228), MUTED)
AMBER_CHIP = ((253, 236, 203), (138, 82, 0))

# ============================================================ timeline
DUR = {"hook": 4.0, "slam": 1.0, "logo": 3.0, "f1": 3.5, "f2": 3.5, "f3": 3.5, "f4": 3.5, "proof": 3.0, "cta": 4.0}
ORDER = ["hook", "slam", "logo", "f1", "f2", "f3", "f4", "proof", "cta"]
OFF = {}
_o = 0.0
for _n in ORDER:
    OFF[_n] = _o
    _o += DUR[_n]
TOTAL = _o

# ============================================================ A: Hook
BUB = [
    ("Wer kommt Donnerstag?", 330, 200), ("Ich kann erst ab 19 Uhr", 1560, 170), ("Welcher Donnerstag?", 300, 430),
    ("Freitag geht nicht", 1660, 420), ("Wer nimmt mich mit?", 360, 700), ("Hat jemand die Halle gebucht?", 1570, 690),
    ("Bin raus", 250, 930), ("Hä? Wer kommt jetzt?", 1500, 940), ("Dann lieber Freitag?", 800, 100),
    ("Moment, ich schau nach", 1290, 1000),
]
BT = [0.15]
for _i in [0.3, 0.28, 0.25, 0.22, 0.2, 0.18, 0.16, 0.14, 0.12]:
    BT.append(BT[-1] + _i)
CNT_T0, CNT_T1, BOOM = 0.3, 2.65, 2.7


def hook(t):
    flash = 0.3 * (1 - prog(t, BOOM, BOOM + 0.15)) if t >= BOOM else 0
    bg = mix(DARK, WHITE, flash)
    cv = Canvas(bg)
    dim = 1 - 0.7 * eio(prog(t, 2.8, 3.2))
    f = O("Medium", 34)
    for i, (txt, cx, cy) in enumerate(BUB):
        s, a = pop(t, BT[i], 0.4)
        w = tl(txt, f) + 60
        rrc(cv, cx, cy + 6 * math.sin(t * 1.5 + i), w, 84, 42, (42, 41, 48), a * dim, s)
        tc(cv, cx, cy + 6 * math.sin(t * 1.5 + i) + 1, txt, "Outfit", "Medium", 34, (233, 231, 238), a * dim, s)
    q = eio(prog(t, CNT_T0, CNT_T1))
    nf = 1 + 46 * q
    n = int(nf)
    pulse = 1 + 0.06 * (1 - (nf - n)) if t < CNT_T1 else 1.0
    boom = prog(t, BOOM, BOOM + 0.3)
    ca = cl((t - 0.2) / 0.15) * (1 - boom)
    sc = pulse * (1 + 0.6 * oe(boom))
    tc(cv, 960, 470, str(n), "Lexend", "Bold", 330, RED, ca, sc)
    tc(cv, 960, 680, "ungelesene Nachrichten", "Outfit", "Medium", 52, (190, 190, 200), ca * (1 - boom), 1.0)
    p = prog(t, 2.85, 3.1)
    if t >= 2.85:
        tc(cv, 960, 540, "Gruppenchat-Chaos?", "Lexend", "Bold", 128, WHITE, cl((t - 2.85) / 0.08), 1 + 0.6 * (1 - oe(p)))
    dx, dy = shake(t, BOOM, 0.5, 22)
    dx2, dy2 = shake(t, 2.85, 0.35, 14)
    return shift(cv.out(), dx + dx2, dy + dy2, bg)


# ============================================================ B: Slam
def slam(t):
    cv = start(DARK, ACC, t, 0.3)
    f = L("Bold", 170)
    w1, w2, sp = tl("Schluss", f), tl("damit.", f), tl(" ", f)
    x0 = 960 - (w1 + sp + w2) / 2
    for s, x, t0 in (("Schluss", x0, 0.28), ("damit.", x0 + w1 + sp, 0.5)):
        if t >= t0:
            p = prog(t, t0, t0 + 0.22)
            tc(cv, x, 540, s, "Lexend", "Bold", 170, WHITE, cl((t - t0) / 0.06), 1 + 0.45 * (1 - oe(p)), "lm")
    dx, dy = shake(t, 0.28, 0.25, 14)
    dx2, dy2 = shake(t, 0.5, 0.25, 18)
    return shift(cv.out(), dx + dx2, dy + dy2, ACC)


# ============================================================ C: Logo
def logo(t):
    cv = Canvas(ACC)
    r = 1250 * eio(prog(t, 0.0, 0.55))
    if r > 0:
        cv.d.ellipse([(960 - r) * S, (540 - r) * S, (960 + r) * S, (540 + r) * S], fill=LIGHT)
    cv.bg = LIGHT if r >= 1100 else mix(ACC, LIGHT, 0.5)
    fs = 150
    f = L("Bold", fs)
    isz = fs * 1.15
    gap = fs * 0.25
    tw = tl("Safeslot", f)
    total = isz + gap + tw
    x0 = 960 - total / 2
    cy = 450
    tile_final = x0 + isz / 2
    move = eio(prog(t, 0.95, 1.35))
    tx = 960 + (tile_final - 960) * move
    size = 250 + (isz - 250) * move
    s, a = pop(t, 0.45, 0.5)
    icon2(cv, tx, cy, size * max(0.01, s), a)
    ring(cv, 960, cy, t, 0.5, 100, 520, ACC, 0.7, 10)
    burst(cv, 960, cy, t, 0.5, 20, 110, 330, [ACC, LILAC, GREEN], 0.8, 16)
    tx0 = x0 + isz + gap
    if t < 2.1:
        for i, ch in enumerate("Safeslot"):
            t0 = 1.35 + i * 0.05
            if t < t0:
                continue
            pp = ob(prog(t, t0, t0 + 0.35))
            xx = tx0 + tl("Safeslot"[:i], f)
            tc(cv, xx, cy + fs * 0.03 + (1 - pp) * 50, ch, "Lexend", "Bold", fs, INK, cl((t - t0) / 0.1), 1.0, "lm")
    else:
        cv.text(tx0, cy + fs * 0.03, "Safeslot", f, INK, 1.0, "lm")
    f2 = L("SemiBold", 64)
    a1, a2 = "Deine Vereine,", "endlich synchron."
    wa, wb, sp = tl(a1, f2), tl(a2, f2), tl(" ", f2)
    xs = 960 - (wa + sp + wb) / 2
    for s_, x, t0, col in ((a1, xs, 2.0, MUTED), (a2, xs + wa + sp, 2.25, ACC)):
        if t >= t0:
            pp = prog(t, t0, t0 + 0.3)
            tc(cv, x, 640 + (1 - oe(pp)) * 30, s_, "Lexend", "SemiBold", 64, col, cl((t - t0) / 0.1), 1.0, "lm")
    return cv.out()


# ============================================================ Features
def feat(t, idx, prev, bg, lines, sub):
    dark = bg == ACC
    cv = start(prev, bg, t, 0.38, WHITE if dark else ACC)
    bl = mix(bg, WHITE, 0.07) if dark else mix(bg, ACC, 0.08)
    for i, (x, y, r) in enumerate([(300, 200, 360), (1650, 900, 420), (1100, 150, 260), (200, 950, 300)]):
        cv.ell(x + 50 * math.sin(t * 0.7 + i * 1.7), y + 40 * math.cos(t * 0.6 + i * 2.3), r, bl)
    ka = cl((t - 0.2) / 0.2)
    for i in range(4):
        cv.ell(150 + i * 36, 150, 10, (WHITE if dark else ACC) if i == idx else mix(bg, (WHITE if dark else INK), 0.25), ka)
    size = min(92, 800 / max(tl(s, L("Bold", 92)) for s in lines) * 92)
    step = size * 1.14
    total = step * len(lines)
    y0 = 540 - total / 2 - 36
    hc = WHITE if dark else INK
    for i, s in enumerate(lines):
        t0 = 0.3 + i * 0.14
        if t < t0:
            continue
        p = prog(t, t0, t0 + 0.25)
        col = (PALE if dark else ACC) if i == len(lines) - 1 else hc
        tc(cv, 140, y0 + step * i + step / 2, s, "Lexend", "Bold", size, col, cl((t - t0) / 0.07), 1 + 0.3 * (1 - oe(p)), "lm")
    ts = 0.3 + len(lines) * 0.14 + 0.1
    if t >= ts:
        tc(cv, 140, y0 + total + 44, sub, "Outfit", "Medium", 40, PALE if dark else MUTED, eo((t - ts) / 0.25), 1.0, "lm")
    return cv, dark


def card(cv, t, cx, cy, w, h, dark, t0=0.25):
    s = ob(prog(t, t0, t0 + 0.5))
    sc = 0.8 + 0.2 * s
    a = cl((t - t0) / 0.15)
    dy = 7 * math.sin(t * 2.2) + (1 - eo(prog(t, t0, t0 + 0.45))) * 50
    sh = mix(cv.bg, (0, 0, 0), 0.14 if dark else 0.08)
    rrc(cv, cx, cy + dy + 14, w, h, 36, sh, a, sc)
    rrc(cv, cx, cy + dy, w, h, 36, EMPTY, a, sc, OUT)
    return cl((t - t0 - 0.35) / 0.2), dy


def f1(t):
    cv, dark = feat(t, 0, ACC, ACC, ["Antworten", "mit einem Tipp."], "Zu- oder absagen, direkt im Treffen.")
    CX, CY, CW, CH = 1390, 540, 760, 560
    ia, dy = card(cv, t, CX, CY, CW, CH, dark)
    y0 = CY - CH / 2 + dy
    tk = [1.2 + i * 0.2 for i in range(6)]
    cnt = 18 + sum(eo(prog(t, k, k + 0.15)) for k in tk)
    done = t > tk[-1] + 0.2
    if ia > 0:
        cv.text(CX - 340, y0 + 70, "Training", O("Bold", 46), INK, ia, "lm")
        cv.text(CX + 340, y0 + 70, "Do 18:30", O("Medium", 34), MUTED, ia, "rm")
        cv.rr(CX - 340, y0 + 130, CX + 340, y0 + 150, 10, GREY, ia)
        cv.rr(CX - 340, y0 + 130, CX - 340 + 680 * cnt / 24, y0 + 150, 10, GREEN if done else ACC, ia)
        msg = "Alle haben geantwortet" if done else f"{int(cnt + 0.001)} von 24 haben geantwortet"
        cv.text(CX - 340, y0 + 195, msg, O("Medium", 36), GREEN if done else MUTED, ia, "lm")
        press = prog(t, 1.0, 1.1) * (1 - prog(t, 1.3, 1.5))
        rrc(cv, CX - 175, y0 + 330, 330, 110, 28, mix(ACC, (20, 10, 60), 0.3 * press), ia, 1 - 0.05 * press)
        tc(cv, CX - 175, y0 + 331, "Ich bin dabei", "Outfit", "SemiBold", 38, WHITE, ia)
        rrc(cv, CX + 175, y0 + 330, 330, 110, 28, GREY, ia)
        tc(cv, CX + 175, y0 + 331, "Kann nicht", "Outfit", "SemiBold", 38, INK, ia)
        cv.text(CX - 340, y0 + 470, "Live für Organisatoren.", O("Regular", 32), (120, 120, 120), ia, "lm")
    names = ["Jan", "Petra", "Tom", "Lisa", "Basti", "Mia"]
    pos = [(1070, 190), (1400, 165), (1710, 200), (1040, 890), (1370, 915), (1710, 880)]
    fn = O("SemiBold", 34)
    for i, nm in enumerate(names):
        if t < tk[i]:
            continue
        s, a = pop(t, tk[i], 0.4)
        w = tl(nm, fn) + 84
        x, y = pos[i][0], pos[i][1] - 14 * oe(prog(t, tk[i], tk[i] + 1.0))
        rrc(cv, x, y, w, 68, 34, EMPTY, a, s, OUT)
        cv.ell(x - w / 2 * s + 34 * s, y, 11 * s, GREEN, a)
        tc(cv, x + 14 * s, y + 1, nm, "Outfit", "SemiBold", 34, INK, a, s)
    burst(cv, CX - 180, y0 + 195, t, tk[-1] + 0.25, 16, 40, 200, [GREEN, ACC, LILAC], 0.8, 13)
    return cv.out()


AV = [[0, 1, 0, 1, 1, 1, 0], [1, 1, 0, 1, 0, 1, 0], [0, 1, 1, 1, 0, 0, 0], [0, 0, 1, 1, 0, 1, 1], [1, 0, 0, 1, 1, 0, 0]]
PEOPLE = ["Jan", "Petra", "Tom", "Lisa", "Basti"]
DAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]


def f2(t):
    cv, dark = feat(t, 1, ACC, LIGHT, ["Ein Termin,", "der für alle", "passt."], "Mitglieder tragen ein, wann sie Zeit haben.")
    CX, CY, CW, CH = 1390, 540, 760, 620
    ia, dy = card(cv, t, CX, CY, CW, CH, dark)
    y0 = CY - CH / 2 + dy
    gx0, cw, g = 1180, 72, 8
    if ia > 0:
        for c in range(7):
            cv.text(gx0 + c * (cw + g) + cw / 2, y0 + 80, DAYS[c], O("SemiBold", 28), MUTED, ia, "mm")
        for r in range(5):
            ry = y0 + 125 + r * 66
            cv.text(CX - 340, ry + 29, PEOPLE[r], O("Medium", 32), INK, ia, "lm")
            for c in range(7):
                x = gx0 + c * (cw + g)
                if AV[r][c]:
                    s = ob(prog(t, 0.9 + r * 0.2 + c * 0.03, 1.2 + r * 0.2 + c * 0.03))
                    cv.rr(x, ry, x + cw, ry + 58, 16, GREY, ia)
                    rrc(cv, x + cw / 2, ry + 29, cw, 58, 16, ACC, ia, max(0.01, s))
                else:
                    cv.rr(x, ry, x + cw, ry + 58, 16, GREY, ia)
        hp = eo(prog(t, 2.3, 2.5))
        if hp > 0:
            x = gx0 + 3 * (cw + g) - 7
            pul = 1 + 0.03 * math.sin((t - 2.3) * 14)
            cv.d.rounded_rectangle([x * S, (y0 + 117) * S, (x + cw + 14) * S, (y0 + 125 + 4 * 66 + 66) * S], radius=22 * S,
                                   outline=cv.c(ACC_DARK, hp), width=int(5 * S * pul))
        s, a = pop(t, 2.5, 0.45)
        lab = "Do 19:00 · 5 von 5"
        wl = tl(lab, L("SemiBold", 40)) + 70
        rrc(cv, CX, y0 + 535, wl, 76, 38, ACC_DARK, a * ia, s)
        tc(cv, CX, y0 + 536, lab, "Lexend", "SemiBold", 40, WHITE, a * ia, s)
        burst(cv, CX, y0 + 535, t, 2.55, 18, 130, 330, [ACC, LILAC, GREEN], 0.8, 13)
    return cv.out()


def f3(t):
    cv, dark = feat(t, 2, LIGHT, ACC, ["Warteliste:", "rückt automatisch", "nach."], "Wer als Nächstes dran ist, rückt nach.")
    CX, CY, CW, CH = 1390, 540, 760, 560
    ia, dy = card(cv, t, CX, CY, CW, CH, dark)
    y0 = CY - CH / 2 + dy
    if ia > 0:
        cv.text(CX - 340, y0 + 70, "Doppel-Slot · 0 frei", O("Medium", 36), MUTED, ia, "lm")
        ys = [y0 + 170, y0 + 300, y0 + 430]

        def row(y, name, a, dx=0):
            cv.rr(CX - 340 + dx, y - 55, CX + 340 + dx, y + 55, 28, (232, 232, 232), a)
            cv.text(CX - 305 + dx, y + 1, name, O("SemiBold", 42), INK, a, "lm")

        # Tom
        tom_x = 90 * eio(prog(t, 1.5, 1.9))
        sh = 12 * math.sin(t * 70) * (1 - prog(t, 1.0, 1.4)) if 1.0 <= t < 1.4 else 0
        ta = ia * (1 - prog(t, 1.55, 1.9))
        if ta > 0:
            row(ys[0], "Tom", ta, tom_x + sh)
            sw = eio(prog(t, 1.0, 1.15))
            chip(cv, CX + 310 + tom_x + sh, ys[0], "Zugesagt", GREEN_CHIP, ta * (1 - sw), 30)
            chip(cv, CX + 310 + tom_x + sh, ys[0], "Abgesagt", RED_CHIP, ta * sw, 30)
        mv = eio(prog(t, 1.7, 2.1))
        ly = ys[1] + (ys[0] - ys[1]) * mv
        by = ys[2] + (ys[1] - ys[2]) * mv
        row(ly, "Lisa", ia)
        sw2 = eio(prog(t, 2.1, 2.25))
        chip(cv, CX + 310, ly, "Warteliste", GRAY_CHIP, ia * (1 - sw2), 30)
        chip(cv, CX + 310, ly, "Zugesagt", GREEN_CHIP, ia * sw2, 30)
        row(by, "Basti", ia)
        chip(cv, CX + 310, by, "Warteliste", GRAY_CHIP, ia, 30)
        ring(cv, CX + 240, ly, t, 2.15, 30, 120, GREEN, 0.6, 7)
        s, a = pop(t, 2.35, 0.45)
        lab = "Lisa rückt nach"
        wl = tl(lab, O("SemiBold", 38)) + 70
        rrc(cv, CX, y0 + 515, wl, 70, 35, GREEN_CHIP[0], a * ia, s)
        tc(cv, CX, y0 + 516, lab, "Outfit", "SemiBold", 38, GREEN, a * ia, s)
    return cv.out()


def f4(t):
    cv, dark = feat(t, 3, LIGHT, ACC, ["Arbeitsstunden", "ohne", "Excel-Tabelle."], "Der Vorstand bestätigt, jede Stunde zählt.")
    CX, CY, CW, CH = 1390, 540, 760, 620
    ia, dy = card(cv, t, CX, CY, CW, CH, dark)
    y0 = CY - CH / 2 + dy
    if ia > 0:
        ry = y0 + 190
        r, sw = 125, 34
        v = 6.5 * eo(prog(t, 0.8, 1.8)) + 2.0 * eo(prog(t, 2.5, 3.0))
        p = v / 10
        R = r + sw / 2
        cv.d.ellipse([(CX - R) * S, (ry - R) * S, (CX + R) * S, (ry + R) * S], outline=cv.c(GREY, ia), width=int(sw * S))
        if p > 0.002:
            cv.d.arc([(CX - R) * S, (ry - R) * S, (CX + R) * S, (ry + R) * S], -90, -90 + 360 * p, fill=cv.c(ACC, ia), width=int(sw * S))
            ang = math.radians(-90 + 360 * p)
            cv.ell(CX, ry - r, sw / 2, ACC, ia)
            cv.ell(CX + r * math.cos(ang), ry + r * math.sin(ang), sw / 2, ACC, ia)
        cv.text(CX, ry - 8, f"{v:.1f}".replace(".", ","), L("Bold", 72), INK, ia, "mm")
        cv.text(CX, ry + 52, "von 10 Std.", O("Medium", 30), MUTED, ia, "mm")
        ea = ia * eo(prog(t, 1.8, 2.2))
        ex = 0
        rowy = y0 + 455 + 50 * (1 - eio(prog(t, 1.8, 2.3)))
        cv.rr(CX - 340, rowy - 70, CX + 340, rowy + 70, 28, (232, 232, 232), ea)
        cv.text(CX - 305, rowy - 26, "Lena Hoffmann · 2 Std.", O("SemiBold", 34), INK, ea, "lm")
        sw_ = eio(prog(t, 2.5, 2.65))
        wc = tl("Wartet auf den Vorstand", O("Medium", 30)) + 40
        chip(cv, CX - 305 + wc, rowy + 28, "Wartet auf den Vorstand", AMBER_CHIP, ea * (1 - sw_), 30)
        wb = tl("Bestätigt", O("Medium", 30)) + 40
        chip(cv, CX - 305 + wb, rowy + 28, "Bestätigt", GREEN_CHIP, ea * sw_, 30)
        burst(cv, CX - 250, rowy + 28, t, 2.55, 14, 30, 140, [GREEN, ACC, LILAC], 0.7, 11)
        ring(cv, CX, ry, t, 2.55, r + 20, r + 90, ACC, 0.7, 8)
        cv.text(CX - 340, y0 + 585, "Oder per Gebühr ausgleichen.", O("Regular", 30), (120, 120, 120), ia * eo(prog(t, 3.0, 3.3)), "lm")
    return cv.out()


# ============================================================ Proof
PROOF = [
    (0.2, 0.95, [("0 €", "Lexend", "Bold", 380, LILAC, 440), ("bis 25 Mitglieder", "Outfit", "Medium", 68, WHITE, 690)]),
    (0.95, 1.7, [("Keine App", "Lexend", "Bold", 150, WHITE, 450), ("nötig.", "Lexend", "Bold", 150, LILAC, 620)]),
    (1.7, 2.4, [("In Minuten", "Lexend", "Bold", 150, WHITE, 450), ("eingerichtet.", "Lexend", "Bold", 150, LILAC, 620)]),
    (2.4, 3.0, [("Gehostet in der EU.", "Lexend", "Bold", 112, WHITE, 460), ("DSGVO-konform.", "Lexend", "Bold", 112, LILAC, 600)]),
]


def proof(t):
    cv = start(LIGHT, DARK, t, 0.2, ACC)
    for i, (a0, a1, items) in enumerate(PROOF):
        if a0 <= t < a1:
            p = prog(t, a0, a0 + 0.2)
            al = cl((t - a0) / 0.05)
            for k, (s, fam, w, size, col, y) in enumerate(items):
                pk = prog(t, a0 + 0.06 * k, a0 + 0.06 * k + 0.2)
                tc(cv, 960, y, s, fam, w, size, col, al, 1 + 0.4 * (1 - oe(pk)))
            if t < a0 + 0.12:
                cv.rr(0, 0, W, 8, 0, ACC)
    dx, dy = 0, 0
    for a0, a1, _ in PROOF:
        x, y = shake(t, a0, 0.2, 10)
        dx += x
        dy += y
    return shift(cv.out(), dx, dy, DARK)


# ============================================================ CTA
def cta(t):
    cv = start(DARK, ACC, t, 0.35, WHITE)
    bl = mix(ACC, WHITE, 0.07)
    for i, (x, y, r) in enumerate([(250, 250, 380), (1700, 850, 440), (1500, 150, 260)]):
        cv.ell(x + 40 * math.sin(t * 0.7 + i * 1.7), y + 30 * math.cos(t * 0.6 + i * 2.3), r, bl)
    fs = 140
    f = L("Bold", fs)
    isz = fs * 1.15
    gap = fs * 0.25
    total = isz + gap + tl("Safeslot", f)
    x0 = 960 - total / 2
    s, a = pop(t, 0.4, 0.5)
    icon2(cv, x0 + isz / 2, 300, isz * max(0.01, s), a, True)
    ring(cv, x0 + isz / 2, 300, t, 0.45, 80, 300, WHITE, 0.7, 8)
    for i, ch in enumerate("Safeslot"):
        t0 = 0.6 + i * 0.05
        if t < t0:
            continue
        pp = ob(prog(t, t0, t0 + 0.35))
        tc(cv, x0 + isz + gap + tl("Safeslot"[:i], f), 300 + fs * 0.03 + (1 - pp) * 50, ch, "Lexend", "Bold", fs, WHITE, cl((t - t0) / 0.1), 1.0, "lm")
    if t >= 1.1:
        p = prog(t, 1.1, 1.4)
        tc(cv, 960, 520, "Jetzt kostenlos testen.", "Lexend", "Bold", 104, WHITE, cl((t - 1.1) / 0.07), 1 + 0.35 * (1 - oe(p)))
    if t >= 1.6:
        s, a = pop(t, 1.6, 0.45)
        pul = 1 + 0.035 * math.sin((t - 1.6) * 6)
        for k in range(2):
            ring_t = (t - 2.0 - k * 0.5) % 1.0 if t > 2.0 else -1
        bw, bh = 560, 130
        rrc(cv, 960, 720, bw, bh, 65, WHITE, a, s * pul)
        tc(cv, 960, 721, "safeslot.de", "Lexend", "SemiBold", 56, ACC, a, s * pul)
        for k in range(2):
            q = ((t - 2.1 - k * 0.5) % 1.0)
            if t > 2.1 + k * 0.5 and q < 0.9:
                e = 1 + 0.35 * oe(q / 0.9)
                cv.d.rounded_rectangle([(960 - bw * e / 2) * S, (720 - bh * e / 2) * S, (960 + bw * e / 2) * S, (720 + bh * e / 2) * S],
                                       radius=int(65 * e * S), outline=cv.c(WHITE, 0.6 * (1 - q / 0.9)), width=int(5 * S))
    if t >= 2.0:
        tc(cv, 960, 880, "Kostenlos bis 25 Mitglieder", "Outfit", "Medium", 44, PALE, eo((t - 2.0) / 0.3))
    return cv.out()


SCENES = {"hook": hook, "slam": slam, "logo": logo, "f1": f1, "f2": f2, "f3": f3, "f4": f4, "proof": proof, "cta": cta}


def render(name):
    fn = SCENES[name]
    n = int(round(DUR[name] * FPS))
    tmp = f"{BRAND}/out/a_{name}.tmp.mp4"
    dst = f"{BRAND}/out/a_{name}.mp4"
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
           "-i", "-", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for i in range(n):
        pr.stdin.write(fn(i / FPS).tobytes())
    pr.stdin.close()
    rc = pr.wait()
    if rc == 0:
        os.rename(tmp, dst)
    return name, rc


if __name__ == "__main__":
    if sys.argv[1] == "preview":
        shots = [("hook", 1.6), ("hook", 3.05), ("slam", 0.75), ("logo", 0.7), ("logo", 1.4), ("logo", 2.6),
                 ("f1", 2.0), ("f1", 3.2), ("f2", 1.8), ("f2", 3.2), ("f3", 1.85), ("f3", 3.2),
                 ("f4", 2.1), ("f4", 3.3), ("proof", 0.6), ("proof", 1.3), ("cta", 0.6), ("cta", 3.0)]
        for j in range(0, len(shots), 4):
            im = Image.new("RGB", (1920, 1080), (90, 90, 90))
            for k, (n, t) in enumerate(shots[j:j + 4]):
                im.paste(SCENES[n](t).resize((960, 540)), ((k % 2) * 960, (k // 2) * 540))
            im.save(f"{BRAND}/prev/ad_{j // 4}.png")
    else:
        from multiprocessing import Pool
        names = sys.argv[1:] or ORDER
        with Pool(2) as p:
            for r in p.imap_unordered(render, names):
                print(r, flush=True)
