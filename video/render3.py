import sys, os, math, subprocess
BRAND = os.environ.get("BRAND_DIR", os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render as B
import render2 as R

VW, VH = 1080, 1920
B.W, B.H = VW, VH
R.W, R.H = VW, VH
from render2 import (WHITE, LILAC, PALE, RED, GREY, GREEN_CHIP, RED_CHIP, GRAY_CHIP, AMBER_CHIP, L, O, F, tl, ob, oe, pop, tc, rrc,
                     shift, shake, start, burst, ring, check, icon2, chip)
from render import Canvas, DARK, LIGHT, INK, ACC, ACC_DARK, GREEN, EMPTY, OUT, MUTED, mix, cl, eo, eio, prog, FPS, S
from PIL import Image

CX = 540

# real duration, original duration (time warp k = orig / real)
REAL = {"hook": 2.6, "slam": 0.8, "logo": 1.9, "f1": 1.9, "f2": 1.9, "f3": 1.9, "f4": 1.9, "proof": 1.5, "cta": 2.5}
ORIG = {"hook": 4.0, "slam": 1.0, "logo": 3.0, "f1": 3.5, "f2": 3.5, "f3": 3.5, "f4": 3.5, "proof": 1.5, "cta": 4.0}
ORDER = ["hook", "slam", "logo", "f1", "f2", "f3", "proof", "cta"]
K = {n: ORIG[n] / REAL[n] for n in ORDER}
OFFV = {}
_o = 0.0
for _n in ORDER:
    OFFV[_n] = _o
    _o += REAL[_n]
TOTALV = _o


def mt(scene, local):
    return OFFV[scene] + local / K[scene]


# ------------------------------------------------------------ hook
BUBV = [
    ("Wer kommt Donnerstag?", 400, 300), ("Ich kann erst ab 19 Uhr", 660, 430), ("Welcher Donnerstag?", 380, 560),
    ("Freitag geht nicht", 720, 690), ("Wer nimmt mich mit?", 380, 1290), ("Hat jemand die Halle gebucht?", 540, 1430),
    ("Bin raus", 800, 1340), ("Hä? Wer kommt jetzt?", 400, 1580), ("Dann lieber Freitag?", 600, 215),
    ("Moment, ich schau nach", 560, 1710),
]


def hook(t):
    flash = 0.3 * (1 - prog(t, R.BOOM, R.BOOM + 0.15)) if t >= R.BOOM else 0
    bg = mix(DARK, WHITE, flash)
    cv = Canvas(bg)
    dim = 1 - 0.7 * eio(prog(t, 2.8, 3.2))
    f = O("Medium", 34)
    for i, (txt, cx, cy) in enumerate(BUBV):
        s, a = pop(t, R.BT[i], 0.4)
        w = tl(txt, f) + 60
        yy = cy + 6 * math.sin(t * 1.5 + i)
        rrc(cv, cx, yy, w, 84, 42, (42, 41, 48), a * dim, s)
        tc(cv, cx, yy + 1, txt, "Outfit", "Medium", 34, (233, 231, 238), a * dim, s)
    q = eio(prog(t, R.CNT_T0, R.CNT_T1))
    nf = 1 + 46 * q
    n = int(nf)
    pulse = 1 + 0.06 * (1 - (nf - n)) if t < R.CNT_T1 else 1.0
    boom = prog(t, R.BOOM, R.BOOM + 0.3)
    ca = cl((t - 0.2) / 0.15) * (1 - boom)
    tc(cv, CX, 860, str(n), "Lexend", "Bold", 360, RED, ca, pulse * (1 + 0.6 * oe(boom)))
    tc(cv, CX, 1070, "ungelesene Nachrichten", "Outfit", "Medium", 52, (190, 190, 200), ca, 1.0)
    if t >= 2.85:
        p = prog(t, 2.85, 3.1)
        sc = 1 + 0.6 * (1 - oe(p))
        a = cl((t - 2.85) / 0.08)
        tc(cv, CX, 870, "Gruppenchat-", "Lexend", "Bold", 126, WHITE, a, sc)
        tc(cv, CX, 1010, "Chaos?", "Lexend", "Bold", 126, WHITE, a, sc)
    dx, dy = shake(t, R.BOOM, 0.5, 22)
    dx2, dy2 = shake(t, 2.85, 0.35, 14)
    return shift(cv.out(), dx + dx2, dy + dy2, bg)


def slam(t):
    cv = start(DARK, ACC, t, 0.3)
    for s, y, t0 in (("Schluss", 830, 0.28), ("damit.", 1060, 0.5)):
        if t >= t0:
            p = prog(t, t0, t0 + 0.22)
            tc(cv, CX, y, s, "Lexend", "Bold", 230, WHITE, cl((t - t0) / 0.06), 1 + 0.45 * (1 - oe(p)))
    dx, dy = shake(t, 0.28, 0.25, 14)
    dx2, dy2 = shake(t, 0.5, 0.25, 18)
    return shift(cv.out(), dx + dx2, dy + dy2, ACC)


def logo(t):
    cv = Canvas(ACC)
    r = 1250 * eio(prog(t, 0.0, 0.55))
    if r > 0:
        cv.d.ellipse([(CX - r) * S, (960 - r) * S, (CX + r) * S, (960 + r) * S], fill=LIGHT)
    cv.bg = LIGHT if r >= 1110 else mix(ACC, LIGHT, 0.5)
    s, a = pop(t, 0.45, 0.5)
    icon2(cv, CX, 760, 250 * max(0.01, s), a)
    ring(cv, CX, 760, t, 0.5, 100, 560, ACC, 0.7, 10)
    burst(cv, CX, 760, t, 0.5, 20, 130, 380, [ACC, LILAC, GREEN], 0.8, 16)
    fs = 170
    f = L("Bold", fs)
    x0 = CX - tl("Safeslot", f) / 2
    if t < 1.85:
        for i, ch in enumerate("Safeslot"):
            t0 = 1.0 + i * 0.05
            if t < t0:
                continue
            pp = ob(prog(t, t0, t0 + 0.35))
            tc(cv, x0 + tl("Safeslot"[:i], f), 1010 + (1 - pp) * 50, ch, "Lexend", "Bold", fs, INK, cl((t - t0) / 0.1), 1.0, "lm")
    else:
        cv.text(x0, 1010, "Safeslot", f, INK, 1.0, "lm")
    for s_, y, t0, col in (("Deine Vereine,", 1190, 1.8, MUTED), ("endlich synchron.", 1285, 2.05, ACC)):
        if t >= t0:
            pp = prog(t, t0, t0 + 0.3)
            tc(cv, CX, y + (1 - oe(pp)) * 30, s_, "Lexend", "SemiBold", 72, col, cl((t - t0) / 0.1))
    return cv.out()


# ------------------------------------------------------------ features
def feat(t, idx, prev, bg, lines, sub):
    dark = bg == ACC
    cv = start(prev, bg, t, 0.38, WHITE if dark else ACC)
    bl = mix(bg, WHITE, 0.07) if dark else mix(bg, ACC, 0.08)
    for i, (x, y, r) in enumerate([(150, 300, 320), (950, 1500, 380), (800, 250, 240), (100, 1700, 300)]):
        cv.ell(x + 40 * math.sin(t * 0.7 + i * 1.7), y + 40 * math.cos(t * 0.6 + i * 2.3), r, bl)
    ka = cl((t - 0.2) / 0.2)
    for i in range(4):
        cv.ell(95 + i * 36, 190, 10, (WHITE if dark else ACC) if i == idx else mix(bg, (WHITE if dark else INK), 0.25), ka)
    size = min(104, 900 / max(tl(s, L("Bold", 104)) for s in lines) * 104)
    step = size * 1.14
    total = step * len(lines)
    y0 = 300
    hc = WHITE if dark else INK
    for i, s in enumerate(lines):
        t0 = 0.3 + i * 0.14
        if t < t0:
            continue
        p = prog(t, t0, t0 + 0.25)
        col = (PALE if dark else ACC) if i == len(lines) - 1 else hc
        tc(cv, 80, y0 + step * i + step / 2, s, "Lexend", "Bold", size, col, cl((t - t0) / 0.07), 1 + 0.3 * (1 - oe(p)), "lm")
    ts = 0.3 + len(lines) * 0.14 + 0.1
    if t >= ts:
        tc(cv, 80, y0 + total + 50, sub, "Outfit", "Medium", 40, PALE if dark else MUTED, eo((t - ts) / 0.25), 1.0, "lm")
    return cv, dark


def card(cv, t, cy, w, h, dark, t0=0.25):
    s = ob(prog(t, t0, t0 + 0.5))
    sc = 0.8 + 0.2 * s
    a = cl((t - t0) / 0.15)
    dy = 7 * math.sin(t * 2.2) + (1 - eo(prog(t, t0, t0 + 0.45))) * 50
    sh = mix(cv.bg, (0, 0, 0), 0.14 if dark else 0.08)
    rrc(cv, CX, cy + dy + 14, w, h, 36, sh, a, sc)
    rrc(cv, CX, cy + dy, w, h, 36, EMPTY, a, sc, OUT)
    return cl((t - t0 - 0.35) / 0.2), dy


def f1(t):
    cv, dark = feat(t, 0, ACC, ACC, ["Antworten", "mit einem Tipp."], "Zu- oder absagen, direkt im Treffen.")
    CY, CW, CH = 1240, 920, 560
    ia, dy = card(cv, t, CY, CW, CH, dark)
    y0 = CY - CH / 2 + dy
    tk = [1.2 + i * 0.2 for i in range(6)]
    cnt = 18 + sum(eo(prog(t, k, k + 0.15)) for k in tk)
    done = t > tk[-1] + 0.2
    xl, xr = CX - 400, CX + 400
    if ia > 0:
        cv.text(xl, y0 + 70, "Training", O("Bold", 46), INK, ia, "lm")
        cv.text(xr, y0 + 70, "Do 18:30", O("Medium", 34), MUTED, ia, "rm")
        cv.rr(xl, y0 + 130, xr, y0 + 150, 10, GREY, ia)
        cv.rr(xl, y0 + 130, xl + 800 * cnt / 24, y0 + 150, 10, GREEN if done else ACC, ia)
        msg = "Alle haben geantwortet" if done else f"{int(cnt + 0.001)} von 24 haben geantwortet"
        cv.text(xl, y0 + 195, msg, O("Medium", 36), GREEN if done else MUTED, ia, "lm")
        press = prog(t, 1.0, 1.1) * (1 - prog(t, 1.3, 1.5))
        rrc(cv, CX - 205, y0 + 330, 390, 110, 28, mix(ACC, (20, 10, 60), 0.3 * press), ia, 1 - 0.05 * press)
        tc(cv, CX - 205, y0 + 331, "Ich bin dabei", "Outfit", "SemiBold", 38, WHITE, ia)
        rrc(cv, CX + 205, y0 + 330, 390, 110, 28, GREY, ia)
        tc(cv, CX + 205, y0 + 331, "Kann nicht", "Outfit", "SemiBold", 38, INK, ia)
        cv.text(xl, y0 + 470, "Live für Organisatoren.", O("Regular", 32), (120, 120, 120), ia, "lm")
    names = ["Jan", "Petra", "Tom", "Lisa", "Basti", "Mia"]
    pos = [(170, CY - 340), (540, CY - 365), (900, CY - 330), (160, CY + 340), (540, CY + 370), (910, CY + 335)]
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
    burst(cv, CX - 200, y0 + 195, t, tk[-1] + 0.25, 16, 40, 200, [GREEN, ACC, LILAC], 0.8, 13)
    return cv.out()


def f2(t):
    cv, dark = feat(t, 1, ACC, LIGHT, ["Ein Termin,", "der für alle", "passt."], "Mitglieder tragen ein, wann sie Zeit haben.")
    CY, CW, CH = 1280, 920, 680
    ia, dy = card(cv, t, CY, CW, CH, dark)
    y0 = CY - CH / 2 + dy
    gx0, cw, g = 300, 84, 8
    if ia > 0:
        for c in range(7):
            cv.text(gx0 + c * (cw + g) + cw / 2, y0 + 80, R.DAYS[c], O("SemiBold", 28), MUTED, ia, "mm")
        for r in range(5):
            ry = y0 + 125 + r * 70
            cv.text(CX - 400, ry + 31, R.PEOPLE[r], O("Medium", 32), INK, ia, "lm")
            for c in range(7):
                x = gx0 + c * (cw + g)
                cv.rr(x, ry, x + cw, ry + 62, 16, GREY, ia)
                if R.AV[r][c]:
                    s = ob(prog(t, 0.9 + r * 0.2 + c * 0.03, 1.2 + r * 0.2 + c * 0.03))
                    rrc(cv, x + cw / 2, ry + 31, cw, 62, 16, ACC, ia, max(0.01, s))
        hp = eo(prog(t, 2.3, 2.5))
        if hp > 0:
            x = gx0 + 3 * (cw + g) - 7
            pul = 1 + 0.03 * math.sin((t - 2.3) * 14)
            cv.d.rounded_rectangle([x * S, (y0 + 117) * S, (x + cw + 14) * S, (y0 + 125 + 4 * 70 + 62 + 8) * S], radius=22 * S,
                                   outline=cv.c(ACC_DARK, hp), width=int(5 * S * pul))
        s, a = pop(t, 2.5, 0.45)
        lab = "Do 19:00 · 5 von 5"
        wl = tl(lab, L("SemiBold", 44)) + 70
        rrc(cv, CX, y0 + 590, wl, 84, 42, ACC_DARK, a * ia, s)
        tc(cv, CX, y0 + 591, lab, "Lexend", "SemiBold", 44, WHITE, a * ia, s)
        burst(cv, CX, y0 + 590, t, 2.55, 18, 130, 360, [ACC, LILAC, GREEN], 0.8, 13)
    return cv.out()


def f3(t):
    cv, dark = feat(t, 2, LIGHT, ACC, ["Warteliste:", "rückt automatisch", "nach."], "Wer als Nächstes dran ist, rückt nach.")
    CY, CW, CH = 1240, 920, 560
    ia, dy = card(cv, t, CY, CW, CH, dark)
    y0 = CY - CH / 2 + dy
    xl, xr = CX - 400, CX + 400
    if ia > 0:
        cv.text(xl, y0 + 70, "Doppel-Slot · 0 frei", O("Medium", 36), MUTED, ia, "lm")
        ys = [y0 + 170, y0 + 300, y0 + 430]

        def row(y, name, a, dx=0):
            cv.rr(xl + dx, y - 55, xr + dx, y + 55, 28, (232, 232, 232), a)
            cv.text(xl + 35 + dx, y + 1, name, O("SemiBold", 42), INK, a, "lm")

        tom_x = 70 * eio(prog(t, 1.5, 1.9))
        sh = 12 * math.sin(t * 70) * (1 - prog(t, 1.0, 1.4)) if 1.0 <= t < 1.4 else 0
        ta = ia * (1 - prog(t, 1.55, 1.9))
        if ta > 0:
            row(ys[0], "Tom", ta, tom_x + sh)
            sw = eio(prog(t, 1.0, 1.15))
            chip(cv, xr - 30 + tom_x + sh, ys[0], "Zugesagt", GREEN_CHIP, ta * (1 - sw), 30)
            chip(cv, xr - 30 + tom_x + sh, ys[0], "Abgesagt", RED_CHIP, ta * sw, 30)
        mv = eio(prog(t, 1.7, 2.1))
        ly = ys[1] + (ys[0] - ys[1]) * mv
        by = ys[2] + (ys[1] - ys[2]) * mv
        row(ly, "Lisa", ia)
        sw2 = eio(prog(t, 2.1, 2.25))
        chip(cv, xr - 30, ly, "Warteliste", GRAY_CHIP, ia * (1 - sw2), 30)
        chip(cv, xr - 30, ly, "Zugesagt", GREEN_CHIP, ia * sw2, 30)
        row(by, "Basti", ia)
        chip(cv, xr - 30, by, "Warteliste", GRAY_CHIP, ia, 30)
        ring(cv, xr - 130, ly, t, 2.15, 30, 120, GREEN, 0.6, 7)
        s, a = pop(t, 2.35, 0.45)
        lab = "Lisa rückt nach"
        wl = tl(lab, O("SemiBold", 38)) + 70
        rrc(cv, CX, y0 + 515, wl, 70, 35, GREEN_CHIP[0], a * ia, s)
        tc(cv, CX, y0 + 516, lab, "Outfit", "SemiBold", 38, GREEN, a * ia, s)
    return cv.out()


PROOF = [
    (0.0, 0.75, [("0 €", "Lexend", "Bold", 430, LILAC, 840), ("bis 25 Mitglieder", "Outfit", "Medium", 72, WHITE, 1140)]),
    (0.75, 1.5, [("Keine App", "Lexend", "Bold", 170, WHITE, 840), ("nötig.", "Lexend", "Bold", 170, LILAC, 1020)]),
]


def proof(t):
    cv = start(LIGHT, DARK, t, 0.2, ACC)
    dx = dy = 0
    for a0, a1, items in PROOF:
        x, y = shake(t, a0 + 0.02, 0.2, 10)
        dx += x
        dy += y
        if a0 <= t < a1:
            al = cl((t - a0 - 0.0) / 0.05) if a0 > 0 else cl((t - 0.12) / 0.05)
            for k, (s, fam, w, size, col, yy) in enumerate(items):
                pk = prog(t, a0 + 0.06 * k, a0 + 0.06 * k + 0.2)
                tc(cv, CX, yy, s, fam, w, size, col, al, 1 + 0.4 * (1 - oe(pk)))
    return shift(cv.out(), dx, dy, DARK)


def cta(t):
    cv = start(DARK, ACC, t, 0.35, WHITE)
    bl = mix(ACC, WHITE, 0.07)
    for i, (x, y, r) in enumerate([(150, 300, 360), (950, 1500, 420), (800, 250, 250)]):
        cv.ell(x + 40 * math.sin(t * 0.7 + i * 1.7), y + 30 * math.cos(t * 0.6 + i * 2.3), r, bl)
    s, a = pop(t, 0.4, 0.5)
    icon2(cv, CX, 640, 240 * max(0.01, s), a, True)
    ring(cv, CX, 640, t, 0.45, 80, 380, WHITE, 0.7, 8)
    fs = 150
    f = L("Bold", fs)
    x0 = CX - tl("Safeslot", f) / 2
    for i, ch in enumerate("Safeslot"):
        t0 = 0.6 + i * 0.05
        if t < t0:
            continue
        pp = ob(prog(t, t0, t0 + 0.35))
        tc(cv, x0 + tl("Safeslot"[:i], f), 880 + (1 - pp) * 50, ch, "Lexend", "Bold", fs, WHITE, cl((t - t0) / 0.1), 1.0, "lm")
    if t >= 1.1:
        p = prog(t, 1.1, 1.4)
        sc = 1 + 0.35 * (1 - oe(p))
        a = cl((t - 1.1) / 0.07)
        tc(cv, CX, 1090, "Jetzt kostenlos", "Lexend", "Bold", 100, WHITE, a, sc)
        tc(cv, CX, 1210, "testen.", "Lexend", "Bold", 100, WHITE, a, sc)
    if t >= 1.6:
        s, a = pop(t, 1.6, 0.45)
        pul = 1 + 0.035 * math.sin((t - 1.6) * 6)
        bw, bh = 600, 130
        rrc(cv, CX, 1440, bw, bh, 65, WHITE, a, s * pul)
        tc(cv, CX, 1441, "safeslot.de", "Lexend", "SemiBold", 56, ACC, a, s * pul)
        for k in range(2):
            q = ((t - 2.1 - k * 0.5) % 1.0)
            if t > 2.1 + k * 0.5 and q < 0.9:
                e = 1 + 0.35 * oe(q / 0.9)
                cv.d.rounded_rectangle([(CX - bw * e / 2) * S, (1440 - bh * e / 2) * S, (CX + bw * e / 2) * S, (1440 + bh * e / 2) * S],
                                       radius=int(65 * e * S), outline=cv.c(WHITE, 0.6 * (1 - q / 0.9)), width=int(5 * S))
    if t >= 2.0:
        tc(cv, CX, 1590, "Kostenlos bis 25 Mitglieder", "Outfit", "Medium", 44, PALE, eo((t - 2.0) / 0.3))
    return cv.out()


def f4(t):
    cv, dark = feat(t, 3, LIGHT, ACC, ["Arbeitsstunden", "ohne", "Excel-Tabelle."], "Der Vorstand bestätigt, jede Stunde zählt.")
    CY, CW, CH = 1260, 920, 680
    ia, dy = card(cv, t, CY, CW, CH, dark)
    y0 = CY - CH / 2 + dy
    if ia > 0:
        ry = y0 + 215
        r, sw = 135, 36
        v = 6.5 * eo(prog(t, 0.8, 1.8)) + 2.0 * eo(prog(t, 2.5, 3.0))
        p = v / 10
        Rr = r + sw / 2
        cv.d.ellipse([(CX - Rr) * S, (ry - Rr) * S, (CX + Rr) * S, (ry + Rr) * S], outline=cv.c(GREY, ia), width=int(sw * S))
        if p > 0.002:
            cv.d.arc([(CX - Rr) * S, (ry - Rr) * S, (CX + Rr) * S, (ry + Rr) * S], -90, -90 + 360 * p, fill=cv.c(ACC, ia), width=int(sw * S))
            ang = math.radians(-90 + 360 * p)
            cv.ell(CX, ry - r, sw / 2, ACC, ia)
            cv.ell(CX + r * math.cos(ang), ry + r * math.sin(ang), sw / 2, ACC, ia)
        cv.text(CX, ry - 8, f"{v:.1f}".replace(".", ","), L("Bold", 76), INK, ia, "mm")
        cv.text(CX, ry + 56, "von 10 Std.", O("Medium", 32), MUTED, ia, "mm")
        ea = ia * eo(prog(t, 1.8, 2.2))
        rowy = y0 + 500 + 50 * (1 - eio(prog(t, 1.8, 2.3)))
        xl, xr = CX - 400, CX + 400
        cv.rr(xl, rowy - 75, xr, rowy + 75, 28, (232, 232, 232), ea)
        cv.text(xl + 35, rowy - 28, "Lena Hoffmann · 2 Std.", O("SemiBold", 36), INK, ea, "lm")
        sw_ = eio(prog(t, 2.5, 2.65))
        wc = tl("Wartet auf den Vorstand", O("Medium", 30)) + 40
        chip(cv, xl + 35 + wc, rowy + 30, "Wartet auf den Vorstand", AMBER_CHIP, ea * (1 - sw_), 30)
        wb = tl("Bestätigt", O("Medium", 30)) + 40
        chip(cv, xl + 35 + wb, rowy + 30, "Bestätigt", GREEN_CHIP, ea * sw_, 30)
        burst(cv, xl + 100, rowy + 30, t, 2.55, 14, 30, 140, [GREEN, ACC, LILAC], 0.7, 11)
        ring(cv, CX, ry, t, 2.55, r + 20, r + 90, ACC, 0.7, 8)
        cv.text(xl, y0 + 625, "Oder per Gebühr ausgleichen.", O("Regular", 30), (120, 120, 120), ia * eo(prog(t, 3.0, 3.3)), "lm")
    return cv.out()


def f5(t):
    cv, dark = feat(t, 0, ACC, LIGHT, ["Link auf.", "Name rein.", "Zugesagt."], "Gäste antworten ohne Konto.")
    CY, CW, CH = 1290, 920, 660
    ia, dy = card(cv, t, CY, CW, CH, dark)
    y0 = CY - CH / 2 + dy
    xl, xr = CX - 400, CX + 400
    if ia > 0:
        done = t >= 2.35
        cv.text(xl, y0 + 70, "Probetraining", O("Bold", 46), INK, ia, "lm")
        cv.text(xr, y0 + 70, "Do 18:30", O("Medium", 34), MUTED, ia, "rm")
        cv.text(xl, y0 + 140, f"{10 if done else 9} von 12 Plätzen belegt", O("Medium", 36), GREEN if done else MUTED, ia, "lm")
        cv.text(xl, y0 + 230, "Dein Name", O("SemiBold", 34), INK, ia, "lm")
        cv.rr(xl, y0 + 265, xr, y0 + 375, 28, (232, 232, 232), ia)
        name = "Anna Meyer"
        k = int(len(name) * prog(t, 0.8, 1.7))
        cur = "|" if (t < 1.9 and int(t * 4) % 2 == 0) else ""
        cv.text(xl + 35, y0 + 321, name[:k] + cur, O("Medium", 42), INK, ia, "lm")
        sw = eio(prog(t, 2.35, 2.55))
        press = prog(t, 2.1, 2.2) * (1 - prog(t, 2.3, 2.45))
        a = ia * (1 - sw)
        if a > 0:
            rrc(cv, CX - 205, y0 + 500, 390, 110, 28, mix(ACC, (20, 10, 60), 0.3 * press), a, 1 - 0.05 * press)
            tc(cv, CX - 205, y0 + 501, "Zusagen", "Outfit", "SemiBold", 38, WHITE, a)
            rrc(cv, CX + 205, y0 + 500, 390, 110, 28, GREY, a)
            tc(cv, CX + 205, y0 + 501, "Absagen", "Outfit", "SemiBold", 38, INK, a)
        if sw > 0:
            rrc(cv, CX, y0 + 500, 800, 120, 32, GREEN_CHIP[0], ia * sw)
            tc(cv, CX, y0 + 501, "Anna Meyer, du kommst. Danke!", "Outfit", "SemiBold", 40, GREEN, ia * sw)
        cv.text(xl, y0 + 610, "Du brauchst kein Konto.", O("Regular", 32), (120, 120, 120), ia, "lm")
        burst(cv, CX, y0 + 500, t, 2.45, 18, 130, 420, [GREEN, ACC, LILAC], 0.8, 13)
    return cv.out()


SC = {"hook": hook, "slam": slam, "logo": logo, "f1": f1, "f2": f2, "f3": f3, "f4": f4, "f5": f5, "proof": proof, "cta": cta}


def render(name):
    fn, k = SC[name], K[name]
    n = int(round(REAL[name] * FPS))
    tmp = f"{BRAND}/out/v_{name}.tmp.mp4"
    dst = f"{BRAND}/out/v_{name}.mp4"
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{VW}x{VH}", "-r", str(FPS),
           "-i", "-", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for i in range(n):
        pr.stdin.write(fn(i / FPS * k).tobytes())
    pr.stdin.close()
    rc = pr.wait()
    if rc == 0:
        os.rename(tmp, dst)
    return name, rc


if __name__ == "__main__":
    if sys.argv[1] == "preview":
        shots = [("hook", 1.5), ("hook", 3.1), ("slam", 0.8), ("logo", 1.3), ("logo", 2.6), ("f1", 2.3), ("f2", 3.0), ("f3", 3.0),
                 ("proof", 0.4), ("proof", 1.2), ("cta", 1.5), ("cta", 3.2)]
        for j in range(0, len(shots), 6):
            im = Image.new("RGB", (1620, 1920), (90, 90, 90))
            for k, (n, t) in enumerate(shots[j:j + 6]):
                im.paste(SC[n](t).resize((540, 960)), ((k % 3) * 540, (k // 3) * 960))
            im.save(f"{BRAND}/prev/vert_{j // 6}.png")
    else:
        from multiprocessing import Pool
        names = sys.argv[1:]
        with Pool(2) as p:
            for r in p.imap_unordered(render, names):
                print(r, flush=True)
