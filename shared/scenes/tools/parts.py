"""SVG building blocks for the scene backgrounds. Cartoon style to match theme.css."""
import math, random

def P(d, fill, stroke=None, sw=2, extra=''):
    s = f' stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round"' if stroke else ''
    return f'<path d="{d}" fill="{fill}"{s}{extra}/>'

def R(x, y, w, h, fill, stroke=None, sw=2, rx=0):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ''
    r = f' rx="{rx}"' if rx else ''
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{fill}"{s}{r}/>'

def C(x, y, r, fill, stroke=None, sw=2, op=None):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ''
    o = f' opacity="{op}"' if op is not None else ''
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{fill}"{s}{o}/>'

def E(x, y, rx, ry, fill, stroke=None, sw=2, op=None):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ''
    o = f' opacity="{op}"' if op is not None else ''
    return f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{fill}"{s}{o}/>'

def G(content, op=None, tf=None):
    a = (f' opacity="{op}"' if op is not None else '') + (f' transform="{tf}"' if tf else '')
    return f'<g{a}>{content}</g>'

def svg(w, h, body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}</svg>'

# ---------- sky ----------
def sun(x, y, r=30, fill='#ffd76a', glow='#fff1b8'):
    return C(x, y, r * 1.6, glow, op=.6) + C(x, y, r, fill)

def moon(x, y, r=26, fill='#fff6d6', bg=None):
    out = C(x, y, r * 1.7, '#ffffff', op=.25) + C(x, y, r, fill)
    if bg: out += C(x + r * .45, y - r * .25, r * .85, bg)
    return out

def cloud(x, y, s=1, fill='#ffffff', op=.9):
    return G(E(x, y, 46*s, 16*s, fill) + E(x + 22*s, y - 12*s, 26*s, 18*s, fill) + E(x - 18*s, y - 8*s, 20*s, 14*s, fill), op)

def birds(x, y, n=3, col='#6b604c'):
    out = ''
    for i in range(n):
        bx, by = x + i * 22, y + (i % 2) * 10
        out += P(f'M{bx} {by} q6 -6 12 0 q6 -6 12 0', 'none', col, 2)
    return out

def stars(w, h, n, seed=1, col='#ffffff'):
    random.seed(seed); out = ''
    for _ in range(n):
        x, y = random.uniform(0, w), random.uniform(0, h)
        r = random.choice([1.2, 1.6, 2.2])
        out += C(x, y, r, col, op=random.choice([.5, .7, .9]))
    return out

def storm_cloud(x, y, s=1, fill='#8d93a8', dark='#6e7488'):
    return (E(x, y + 6*s, 80*s, 22*s, dark) + E(x - 30*s, y - 8*s, 40*s, 26*s, fill) + E(x + 20*s, y - 18*s, 48*s, 32*s, fill)
            + E(x + 60*s, y - 2*s, 34*s, 22*s, fill))

def bolt(x, y, s=1, fill='#ffe14d', stroke='#d39a00'):
    return P(f'M{x} {y} l{-18*s} {58*s} l{14*s} 0 l{-12*s} {52*s} l{36*s} {-70*s} l{-16*s} 0 l{14*s} {-40*s}Z', fill, stroke, 2)

# ---------- land ----------
def hill(pts, fill, stroke=None):
    return P(pts, fill, stroke)

def mountain(x, base, w, h, fill='#b9a6c9', snow=None, stroke=None):
    d = f'M{x} {base} L{x + w*.42} {base - h} L{x + w*.55} {base - h*.86} L{x + w*.62} {base - h*.93} L{x + w} {base}Z'
    out = P(d, fill, stroke)
    if snow:
        out += P(f'M{x + w*.32} {base - h*.76} L{x + w*.42} {base - h} L{x + w*.55} {base - h*.86} L{x + w*.62} {base - h*.93} L{x + w*.7} {base - h*.72} L{x + w*.6} {base - h*.78} L{x + w*.5} {base - h*.7} L{x + w*.42} {base - h*.8}Z', snow)
    return out

def cypress(x, y, h=90, fill='#3f8f46', trunk='#7a4f22'):
    return R(x - 2.5, y - h*.12, 5, h*.12, trunk) + E(x, y - h*.55, h*.11, h*.46, fill)

def umbrella_pine(x, y, h=110, fill='#4f8f3e', trunk='#7a4f22'):
    return (P(f'M{x-3} {y} Q{x-2} {y-h*.5} {x+6} {y-h*.72} L{x+10} {y-h*.7} Q{x+3} {y-h*.5} {x+4} {y}Z', trunk)
            + E(x + 8, y - h*.8, h*.42, h*.16, fill) + E(x - 12, y - h*.76, h*.26, h*.12, fill) + E(x + 26, y - h*.74, h*.24, h*.11, fill))

def olive(x, y, s=1, fill='#8aa55a', dark='#6f8f3a', trunk='#7a5a3a'):
    return (P(f'M{x-5*s} {y} Q{x-8*s} {y-26*s} {x-2*s} {y-40*s} L{x+5*s} {y-40*s} Q{x+2*s} {y-22*s} {x+6*s} {y}Z', trunk)
            + E(x, y - 54*s, 34*s, 22*s, fill) + E(x - 20*s, y - 46*s, 18*s, 13*s, dark) + E(x + 22*s, y - 48*s, 18*s, 12*s, dark) + E(x + 4*s, y - 70*s, 18*s, 12*s, fill))

def palm(x, y, h=120, fill='#4f9a4a', trunk='#a0703a'):
    out = P(f'M{x-4} {y} Q{x+6} {y-h*.5} {x+14} {y-h} L{x+20} {y-h} Q{x+12} {y-h*.5} {x+5} {y}Z', trunk)
    cx, cy = x + 17, y - h
    for a in (-160, -125, -90, -55, -20, 15):
        r = math.radians(a); ex, ey = cx + math.cos(r) * h*.42, cy + math.sin(r) * h*.3 + h*.12
        mx, my = cx + math.cos(r) * h*.25, cy + math.sin(r) * h*.3 - h*.08
        out += P(f'M{cx} {cy} Q{mx:.1f} {my:.1f} {ex:.1f} {ey:.1f} Q{(mx+cx)/2:.1f} {my+8:.1f} {cx} {cy}Z', fill)
    return out

def flowers(x, y, n, w, seed=3, cols=('#ff8fb1', '#ffd24d', '#ffffff', '#c9a2ff')):
    random.seed(seed); out = ''
    for i in range(n):
        fx = x + random.uniform(0, w); fy = y + random.uniform(-6, 6); c = random.choice(cols)
        out += P(f'M{fx:.1f} {fy+12:.1f} L{fx:.1f} {fy:.1f}', 'none', '#4f8f3e', 1.6) + C(fx, fy, 4, c) + C(fx, fy, 1.6, '#b35a00')
    return out

# ---------- architecture ----------
def temple(x, y, w=200, h=120, cols=6, fill='#fff3d6', col='#fffaf0', stroke='#b08a4a', roof=None, podium=0, ionic=False, sw=2.5):
    """Classical temple, base-left at (x, y)."""
    out = ''
    if podium:
        out += R(x - 6, y - podium, w + 12, podium, fill, stroke, sw)
        for i in range(4):
            out += P(f'M{x + w/2 - 30 + i*4} {y - podium*(i/4)} h{60 - i*8}', 'none', stroke, 1.5)
        y -= podium
    ph = h * .2; eh = h * .1; ch = h - ph - eh - h*.06
    out += R(x, y - h*.06, w, h*.06, fill, stroke, sw)
    cw = w / (cols * 1.9)
    for i in range(cols):
        cx = x + w*.04 + i * (w * .92 - cw) / (cols - 1)
        out += R(cx, y - h*.06 - ch, cw, ch, col, stroke, sw - .5)
        for k in (1, 2):
            out += P(f'M{cx + cw*k/3:.1f} {y - h*.06 - ch + 4:.1f} V{y - h*.06 - 3:.1f}', 'none', stroke, 1, ' opacity=".4"')
        if ionic:
            out += C(cx - 1, y - h*.06 - ch + 2, 3.2, col, stroke, 1.4) + C(cx + cw + 1, y - h*.06 - ch + 2, 3.2, col, stroke, 1.4)
    top = y - h*.06 - ch
    out += R(x - 4, top - eh, w + 8, eh, fill, stroke, sw)
    out += P(f'M{x - 8} {top - eh} L{x + w/2} {top - eh - ph} L{x + w + 8} {top - eh}Z', roof or fill, stroke, sw)
    return out

def colonnade(x, y, n, gap, h, cw=12, col='#fffaf0', stroke='#b08a4a', beam=True, broken=()):
    out = ''
    for i in range(n):
        hh = h * (.55 if i in broken else 1)
        out += R(x + i * gap, y - hh, cw, hh, col, stroke, 2) + R(x + i*gap - 3, y - hh - 6, cw + 6, 6, col, stroke, 2)
    if beam:
        out += R(x - 6, y - h - 16, (n - 1) * gap + cw + 12, 10, col, stroke, 2)
    return out

def arch_row(x, y, n, aw, ah, pier=10, fill='#e9c89a', stroke='#a67c48', inside='#7a5a3a', sw=2):
    w = n * aw + (n + 1) * pier
    out = R(x, y - ah - 14, w, ah + 14, fill, stroke, sw)
    for i in range(n):
        ax = x + pier + i * (aw + pier)
        out += P(f'M{ax} {y} V{y - ah + aw/2} A{aw/2} {aw/2} 0 0 1 {ax + aw} {y - ah + aw/2} V{y}Z', inside, stroke, sw - .5)
    return out

def aqueduct(x, y, n=6, aw=34, ah=120, fill='#e8cfa4', stroke='#a67c48'):
    out = arch_row(x, y, n, aw, ah, 12, fill, stroke, 'none')
    out += R(x - 4, y - ah - 26, n*aw + (n+1)*12 + 8, 12, fill, stroke, 2)
    return out

def colosseum(x, y, w=300, fill='#efd3a2', stroke='#a67c48', inside='#9b7a4f'):
    out = ''
    tiers = [(70, 8), (62, 8), (56, 8)]
    yy = y
    for t, (h, n) in enumerate(tiers):
        aw = w / (n * 1.5)
        out += arch_row(x, yy, n, aw, h - 14, aw * .5, fill, stroke, inside)
        yy -= h
    out += R(x, yy - 34, w, 34, fill, stroke, 2)
    for i in range(10):
        out += R(x + 12 + i * (w - 24) / 10, yy - 24, 8, 12, inside)
    # ruined edge
    out += P(f'M{x + w} {yy - 34} L{x + w - 30} {yy - 34} L{x + w - 50} {yy + 10} L{x + w - 40} {y - 70} L{x + w} {y - 70}', '#cfe9ff', None)
    return out

def house(x, y, w, h, wall='#fbe8cc', roof='#d9704a', stroke='#a6603a', door=True, win=1):
    out = R(x, y - h, w, h, wall, stroke, 2)
    out += P(f'M{x - 8} {y - h} L{x + w*.5} {y - h - h*.35} L{x + w + 8} {y - h}Z', roof, stroke, 2)
    if door: out += P(f'M{x + w*.4} {y} V{y - h*.45} h{w*.2} V{y}Z', '#7a4f22', stroke, 1.5)
    for i in range(win):
        out += R(x + w*(.12 + i*.62), y - h*.8, w*.16, h*.2, '#6b4a2a', stroke, 1.2)
    return out

def insula(x, y, w=150, floors=5, fh=34, wall='#f2c59a', roof='#c8613e', stroke='#9a5a35'):
    out = ''
    for f in range(floors):
        fy = y - (f + 1) * fh
        out += R(x, fy, w, fh, wall, stroke, 2)
        for k in range(4):
            out += R(x + 12 + k * (w - 24) / 4, fy + 8, 14, fh - 16, '#6b4a2a' if (f + k) % 3 else '#ffe39a', stroke, 1.2)
        if f == 1:
            out += R(x - 10, fy + fh - 6, w + 20, 6, '#a5703f', stroke, 1.5)
    out += P(f'M{x - 10} {y - floors*fh} L{x + w/2} {y - floors*fh - 26} L{x + w + 10} {y - floors*fh}Z', roof, stroke, 2)
    out += R(x + 8, y - fh + 6, 30, fh - 6, '#c98d4e', stroke, 1.5) + R(x + w - 40, y - fh + 6, 30, fh - 6, '#c98d4e', stroke, 1.5)
    return out

def awning_stall(x, y, w=110, c1='#d9483b', c2='#fff3d6', stroke='#8a5a2a'):
    out = R(x + 6, y - 70, 6, 70, '#8a5a2a') + R(x + w - 12, y - 70, 6, 70, '#8a5a2a')
    out += R(x, y - 34, w, 34, '#c99a5e', stroke, 2)
    n = 6; sw_ = w / n
    for i in range(n):
        out += P(f'M{x + i*sw_:.1f} {y - 76} h{sw_:.1f} l-3 22 q{-sw_/2+3:.1f} 8 {-sw_+6:.1f} 0Z', c1 if i % 2 == 0 else c2, stroke, 1.5)
    return out

def amphora(x, y, s=1, fill='#cf7a45', stroke='#8a4a24'):
    return P(f'M{x} {y} l{-4*s} {-10*s} q{-10*s} {-14*s} {-8*s} {-34*s} q{2*s} {-8*s} {8*s} {-12*s} v{-8*s} h{8*s} v{8*s} q{6*s} {4*s} {8*s} {12*s} q{2*s} {20*s} {-8*s} {34*s}Z', fill, stroke, 1.8) \
        + P(f'M{x - 4*s} {y - 58*s} q{-10*s} {2*s} {-8*s} {14*s} M{x + 4*s} {y - 58*s} q{10*s} {2*s} {8*s} {14*s}', 'none', stroke, 2)

def pithos(x, y, s=1, fill='#d58b52', stroke='#8a4a24', band='#3a2a1a'):
    return (P(f'M{x - 14*s} {y} q{-26*s} {-36*s} {-10*s} {-70*s} q{4*s} {-6*s} {6*s} {-10*s} h{36*s} q{2*s} {4*s} {6*s} {10*s} q{16*s} {34*s} {-10*s} {70*s}Z', fill, stroke, 2)
            + P(f'M{x - 26*s} {y - 40*s} q{26*s} {8*s} {52*s} 0', 'none', band, 3) + P(f'M{x - 22*s} {y - 52*s} q{22*s} {6*s} {44*s} 0', 'none', band, 2))

def obelisk(x, y, h=150, fill='#e8d0a0', stroke='#a67c48'):
    return P(f'M{x - 9} {y} L{x - 6} {y - h} L{x} {y - h - 12} L{x + 6} {y - h} L{x + 9} {y}Z', fill, stroke, 2)

def stands(x, y, w, h, rows=5, fill='#efd3a2', stroke='#a67c48', crowd=True, seed=5):
    if w < 0:
        return G(stands(0, y, -w, h, rows, fill, stroke, crowd, seed), tf=f'translate({x} 0) scale(-1 1)')
    random.seed(seed)
    out = P(f'M{x} {y} L{x} {y - h} L{x + w} {y - h*.6} L{x + w} {y}Z', fill, stroke, 2)
    for r in range(1, rows):
        yy = y - h * r / rows
        out += P(f'M{x} {yy} L{x + w} {yy + (h*.4)*r/rows}', 'none', stroke, 1.4)
    if crowd:
        cols = ['#d9483b', '#2f7fc1', '#2f9e44', '#f2a93b', '#ffffff', '#8b5cc8']
        for r in range(rows):
            for i in range(int(w / 12)):
                px = x + 6 + i * 12; t = (px - x) / w
                py = y - h * (r + .6) / rows + (h * .4) * t * (r + .6) / rows
                if py > y - 4: continue
                out += C(px, py - 3, 3.6, random.choice(cols)) + C(px, py - 9, 2.6, '#e8b98a')
    return out

def tent(x, y, s=1, fill='#efe0c2', stroke='#8a6a3a'):
    return (P(f'M{x} {y} L{x + 30*s} {y - 44*s} L{x + 60*s} {y}Z', fill, stroke, 2)
            + P(f'M{x + 30*s} {y - 44*s} L{x + 90*s} {y - 40*s} L{x + 110*s} {y} L{x + 60*s} {y}', fill, stroke, 2)
            + P(f'M{x + 22*s} {y} L{x + 30*s} {y - 18*s} L{x + 38*s} {y}Z', '#6b4a2a'))

def aquila(x, y, h=130, gold='#f2b53b', stroke='#9a6a10'):
    out = R(x - 2.5, y - h, 5, h, '#7a4f22')
    out += P(f'M{x} {y - h - 4} q-22 -10 -30 -30 q14 6 22 10 q-6 -14 -2 -24 q6 14 10 20 q4 -6 10 -20 q4 10 -2 24 q8 -4 22 -10 q-8 20 -30 30Z', gold, stroke, 1.6)
    out += R(x - 16, y - h + 6, 32, 6, gold, stroke, 1.4)
    return out

def signum(x, y, h=130, gold='#f2b53b', stroke='#9a6a10'):
    out = R(x - 2.5, y - h, 5, h, '#7a4f22') + P(f'M{x - 10} {y - h} L{x} {y - h - 18} L{x + 10} {y - h}Z', '#cfd4dc', '#7c8594', 1.5)
    for i in range(4):
        out += C(x, y - h + 18 + i * 18, 8, gold, stroke, 1.5)
    out += R(x - 14, y - h + 2, 28, 4, gold, stroke, 1.2)
    return out

def vexillum(x, y, h=130, col='#d9483b'):
    return R(x - 2.5, y - h, 5, h, '#7a4f22') + R(x - 20, y - h + 2, 40, 4, '#7a4f22') + P(f'M{x - 18} {y - h + 6} h36 v34 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6 l-6 -6Z', col, '#8a2a1a', 1.5)

def scutum(x, y, s=1, fill='#c8352b', stroke='#7a1a12', boss='#f2b53b'):
    return R(x - 16*s, y - 52*s, 32*s, 52*s, fill, stroke, 2, rx=5*s) + C(x, y - 26*s, 6*s, boss, '#9a6a10', 1.5) \
        + P(f'M{x - 10*s} {y - 44*s} l10 6 l10 -6 M{x - 10*s} {y - 8*s} l10 -6 l10 6', 'none', boss, 2)

def hoplon(x, y, r=24, fill='#d9483b', rim='#f2b53b', stroke='#7a4a10', emblem='lambda'):
    out = C(x, y, r, rim, stroke, 2) + C(x, y, r * .84, fill)
    if emblem == 'lambda':
        out += P(f'M{x - r*.42} {y + r*.38} L{x} {y - r*.45} L{x + r*.42} {y + r*.38}', 'none', rim, r * .14)
    elif emblem == 'owl':
        out += C(x - r*.2, y - r*.1, r*.16, '#fff') + C(x + r*.2, y - r*.1, r*.16, '#fff') + C(x - r*.2, y - r*.1, r*.07, '#222') + C(x + r*.2, y - r*.1, r*.07, '#222')
    elif emblem == 'star':
        out += C(x, y, r * .25, rim)
    return out

def spear(x, y, h=150, tilt=0):
    return G(R(x - 1.5, y - h, 3, h, '#7a4f22') + P(f'M{x - 5} {y - h} L{x} {y - h - 18} L{x + 5} {y - h}Z', '#cfd4dc', '#7c8594', 1.2), tf=f'rotate({tilt} {x} {y})')

def galley(x, y, s=1, hull='#a0522d', stroke='#6b3a1e', sail='#fffaf0', stripe=None, eye=True, oars=8, ram=True, greek=False):
    out = P(f'M{x} {y} Q{x + 60*s} {y + 16*s} {x + 140*s} {y} L{x + 130*s} {y + 12*s} Q{x + 60*s} {y + 26*s} {x + 8*s} {y + 12*s}Z', hull, stroke, 2)
    # stern curl
    out += P(f'M{x + 140*s} {y} q{12*s} -4 {14*s} {-20*s}' if not greek else f'M{x + 140*s} {y} q{18*s} -6 {12*s} {-28*s} q-6 -6 -10 2', 'none', stroke, 3)
    if ram: out += P(f'M{x + 8*s} {y + 12*s} L{x - 10*s} {y + 14*s} L{x + 4*s} {y + 6*s}', '#c9a24a', stroke, 1.5)
    out += P(f'M{x + 70*s} {y + 2*s} V{y - 70*s}', 'none', stroke, 3*s)
    out += P(f'M{x + 40*s} {y - 66*s} H{x + 100*s} Q{x + 104*s} {y - 34*s} {x + 98*s} {y - 10*s} H{x + 42*s} Q{x + 36*s} {y - 34*s} {x + 40*s} {y - 66*s}Z', sail, '#b08a4a', 2)
    if stripe: out += R(x + 66*s, y - 64*s, 8*s, 52*s, stripe)
    if eye: out += C(x + 22*s, y + 6*s, 3*s, '#fff', '#222', 1) + C(x + 22*s, y + 6*s, 1.2*s, '#222')
    for i in range(oars):
        ox = x + (30 + i * 12) * s
        out += P(f'M{ox} {y + 14*s} l{-8*s} {18*s}', 'none', stroke, 1.6)
    return out

def waves(w, y, h, fill='#89c9ee', crest='#ffffff', dark=None, amp=6, period=60, op=.7):
    d = f'M0 {y}'
    x = 0
    while x < w:
        d += f' q{period/4} {-amp} {period/2} 0 t{period/2} 0'
        x += period
    out = P(d + f' V{y + h} H0Z', fill)
    if dark: out += P(f'M0 {y + h*.45}' + ''.join(f' q{period/4} {-amp*.7} {period/2} 0 t{period/2} 0' for _ in range(int(w/period)+1)) + f' V{y + h} H0Z', dark)
    out += P(f'M0 {y + 8}' + ''.join(f' q{period/8} {-3} {period/4} 0 t{period/4} 0' for _ in range(int(w/period*2)+1)), 'none', crest, 2, f' opacity="{op}"')
    return out

def volcano(x, y, w=380, h=260, fill='#8a7360', dark='#6e5a4a', lava='#ff7a2f', stroke='#5a4636'):
    cx = x + w / 2
    out = P(f'M{x} {y} L{cx - 36} {y - h} Q{cx} {y - h + 10} {cx + 36} {y - h} L{x + w} {y}Z', fill, stroke, 2)
    out += P(f'M{x + w*.15} {y} L{cx - 30} {y - h + 20} L{cx - 10} {y - h*.5} L{cx - 40} {y}Z', dark, None)
    out += P(f'M{cx - 30} {y - h + 2} q8 30 -4 60 q10 -10 14 -20 q6 30 -2 60 q14 -24 10 -50 q10 10 14 30 q2 -30 -6 -70Z', lava, None)
    out += E(cx, y - h, 36, 7, '#ffb36b')
    return out

def plume(cx, top, s=1, base='#8d8793', light='#b8b2bb', dark='#6e6875'):
    out = ''
    # Plinian umbrella pine plume
    out += P(f'M{cx - 18*s} {top} Q{cx - 26*s} {top - 120*s} {cx - 12*s} {top - 190*s} L{cx + 12*s} {top - 190*s} Q{cx + 26*s} {top - 120*s} {cx + 18*s} {top}Z', base)
    for (dx, dy, rx, ry, c) in [(-90, -210, 80, 36, base), (60, -220, 90, 40, base), (-20, -240, 90, 42, light), (-150, -196, 60, 28, dark), (140, -200, 60, 26, dark), (-50, -200, 60, 30, light), (40, -196, 60, 28, light)]:
        out += E(cx + dx*s, top + dy*s, rx*s, ry*s, c, op=.95)
    return out

def pyramid(x, y, w=260, h=170, fill='#f0cf86', shade='#d9b066', stroke='#b0863a'):
    out = P(f'M{x} {y} L{x + w*.5} {y - h} L{x + w} {y}Z', fill, stroke, 2) + P(f'M{x + w*.5} {y - h} L{x + w} {y} L{x + w*.66} {y}Z', shade)
    for i in range(1, 7):
        yy = y - h * i / 7; hw = w * .5 * (1 - i/7)
        out += P(f'M{x + w*.5 - hw:.1f} {yy:.1f} H{x + w*.5 + hw:.1f}', 'none', stroke, 1, ' opacity=".5"')
    out += P(f'M{x + w*.47} {y - h*.92} L{x + w*.5} {y - h} L{x + w*.53} {y - h*.92}Z', '#ffe9a8')
    return out

def cave(x, y, w=260, h=300, rock='#8f8a7a', dark='#3a3530', stroke='#5e594d', trapezoid=True):
    out = P(f'M{x} {y} L{x} {y - h*.7} Q{x + w*.1} {y - h} {x + w*.5} {y - h} Q{x + w*.9} {y - h} {x + w} {y - h*.7} L{x + w} {y}Z', rock, stroke, 2)
    if trapezoid:
        out += P(f'M{x + w*.25} {y} L{x + w*.38} {y - h*.62} L{x + w*.62} {y - h*.62} L{x + w*.75} {y}Z', dark, stroke, 2)
        out += P(f'M{x + w*.34} {y} L{x + w*.43} {y - h*.42} L{x + w*.57} {y - h*.42} L{x + w*.66} {y}Z', '#ffd27a', None, extra=' opacity=".35"')
    for i in range(5):
        out += P(f'M{x + w*(.08 + i*.2)} {y - h*(.3 + (i%2)*.2)} l{14} {-8} l{10} {12}', 'none', stroke, 1.6, ' opacity=".6"')
    return out

def leaves(x, y, n, w, h, seed=7, cols=('#7fae4a', '#a8c86a', '#c9a24a')):
    random.seed(seed); out = ''
    for _ in range(n):
        lx, ly = x + random.uniform(0, w), y + random.uniform(0, h); a = random.uniform(0, 180); c = random.choice(cols)
        out += G(P(f'M0 0 q8 -8 16 0 q-8 8 -16 0Z', c) + P('M0 0 h16', 'none', '#5a6a2a', .8), tf=f'translate({lx:.1f} {ly:.1f}) rotate({a:.0f})')
    return out

def skep(x, y, s=1, fill='#e8b04a', stroke='#9a6a10'):
    out = P(f'M{x - 26*s} {y} Q{x - 30*s} {y - 50*s} {x} {y - 56*s} Q{x + 30*s} {y - 50*s} {x + 26*s} {y}Z', fill, stroke, 2)
    for i in range(1, 5):
        yy = y - i * 11 * s; hw = 27*s * math.sqrt(max(0, 1 - (i/5.2)**2))
        out += P(f'M{x - hw:.1f} {yy:.1f} Q{x:.1f} {yy + 4*s:.1f} {x + hw:.1f} {yy:.1f}', 'none', stroke, 1.4)
    out += P(f'M{x - 7*s} {y} q{7*s} {-14*s} {14*s} 0Z', '#5a3a10')
    return out

def bee(x, y, s=1):
    return (E(x, y, 7*s, 5*s, '#ffd24d', '#3a2a10', 1.2) + P(f'M{x - 2*s} {y - 4.5*s} v{9*s} M{x + 2*s} {y - 4.5*s} v{9*s}', 'none', '#3a2a10', 1.6)
            + E(x - 2*s, y - 7*s, 4*s, 3*s, '#ffffff', op=.85) + E(x + 3*s, y - 7*s, 4*s, 3*s, '#ffffff', op=.85))

def molehill(x, y, w=50, fill='#8a6242', stroke='#6a4a30', mole=False):
    out = P(f'M{x} {y} Q{x + w*.5} {y - w*.55} {x + w} {y}Z', fill, stroke, 1.6)
    for i in range(4): out += C(x + w*(.25 + i*.15), y - w*(.12 + (i%2)*.12), 2, '#a07a52')
    if mole:
        mx = x + w * .5; my = y - w * .3
        out += E(mx, my - 6, 11, 10, '#4a3a33') + C(mx - 4, my - 9, 1.6, '#fff') + C(mx + 4, my - 9, 1.6, '#fff') + E(mx, my - 3, 4, 3, '#ff9fb0')
    return out

def wall(x, y, w, h=40, fill='#c9c2b0', stroke='#857d68', crenel=True):
    out = R(x, y - h, w, h, fill, stroke, 2)
    if crenel:
        for i in range(int(w / 16)):
            if i % 2 == 0: out += R(x + i * 16, y - h - 8, 10, 8, fill, stroke, 1.5)
    for r in range(1, 3):
        yy = y - h * r / 3
        out += P(f'M{x} {yy} H{x + w}', 'none', stroke, 1, ' opacity=".5"')
    return out

def tower(x, y, w=50, h=110, fill='#c9c2b0', stroke='#857d68', roofc=None):
    out = R(x, y - h, w, h, fill, stroke, 2) + R(x + w*.35, y - h*.6, w*.3, h*.2, '#4a443a', stroke, 1.2)
    for i in range(3): out += R(x + 2 + i * (w - 12) / 2, y - h - 8, 8, 8, fill, stroke, 1.5)
    if roofc: out = R(x, y - h, w, h, fill, stroke, 2) + P(f'M{x - 6} {y - h} L{x + w/2} {y - h - 30} L{x + w + 6} {y - h}Z', roofc, stroke, 2) + R(x + w*.35, y - h*.6, w*.3, h*.2, '#4a443a', stroke, 1.2)
    return out

def milestone(x, y, s=1):
    return R(x - 12*s, y - 48*s, 24*s, 48*s, '#e3ddcf', '#8a8270', 2, rx=10*s) + P(f'M{x - 7*s} {y - 34*s} h{14*s} M{x - 7*s} {y - 26*s} h{14*s} M{x - 5*s} {y - 18*s} h{10*s}', 'none', '#8a8270', 1.6)

def lighthouse(x, y, h=180, fill='#efe2c8', stroke='#9a8160'):
    out = ''
    tiers = [(70, h*.45), (52, h*.3), (36, h*.2)]
    yy = y
    for w, th in tiers:
        out += R(x - w/2, yy - th, w, th, fill, stroke, 2) + R(x - 6, yy - th*.6, 12, th*.3, '#5a4a3a')
        yy -= th
    out += C(x, yy - 10, 14, '#ffd24d', '#d39a00', 2) + C(x, yy - 10, 30, '#ffe58a', op=.45)
    return out

def theatre(x, y, w=320, h=160, fill='#efe0c2', stroke='#a68a5a', rows=7):
    out = P(f'M{x} {y} Q{x + w*.5} {y - h*1.6} {x + w} {y}Z', fill, stroke, 2)
    for r in range(1, rows):
        t = r / rows
        out += P(f'M{x + w*t*.42:.1f} {y - h*t*.2:.1f} Q{x + w*.5:.1f} {y - h*1.6*(1-t*.35) + h*t*.4:.1f} {x + w - w*t*.42:.1f} {y - h*t*.2:.1f}', 'none', stroke, 1.3)
    return out

def scaenae(x, y, w=260, h=150, fill='#f3dfc0', stroke='#a68a5a'):
    out = R(x, y - h, w, h, fill, stroke, 2)
    for t in range(2):
        out += colonnade(x + 10, y - t * h/2, 8, (w - 32) / 7, h/2 - 18, 10, '#fffaf0', stroke)
    out += P(f'M{x + w*.4} {y} V{y - h*.4} A{w*.1} {w*.1} 0 0 1 {x + w*.6} {y - h*.4} V{y}Z', '#7a4f22', stroke, 2)
    out += R(x - 20, y - 6, w + 40, 12, '#c99a5e', stroke, 2)
    return out

def minoan_col(x, y, h=110, shaft='#c8352b', cap='#2a1e18', stroke='#5a1a12'):
    return (P(f'M{x - 8} {y} L{x - 13} {y - h} L{x + 13} {y - h} L{x + 8} {y}Z', shaft, stroke, 2)
            + E(x, y - h - 8, 20, 9, cap, stroke, 1.5) + R(x - 22, y - h - 24, 44, 9, cap, stroke, 1.5))

def horns(x, y, s=1, fill='#f3e6c8', stroke='#a68a5a'):
    return P(f'M{x - 30*s} {y} V{y - 10*s} H{x - 22*s} Q{x - 24*s} {y - 30*s} {x - 30*s} {y - 40*s} Q{x - 10*s} {y - 30*s} {x - 12*s} {y - 10*s} H{x + 12*s} Q{x + 10*s} {y - 30*s} {x + 30*s} {y - 40*s} Q{x + 24*s} {y - 30*s} {x + 22*s} {y - 10*s} H{x + 30*s} V{y}Z', fill, stroke, 2)

def tholos(x, y, w=140, h=100, fill='#f6ead2', stroke='#a68a5a'):
    out = R(x - 6, y - 10, w + 12, 10, fill, stroke, 2)
    n = 7
    for i in range(n):
        out += R(x + 4 + i * (w - 18) / (n - 1), y - 10 - h*.6, 10, h*.6, '#fffaf0', stroke, 1.6)
    out += R(x - 4, y - 10 - h*.6 - 10, w + 8, 10, fill, stroke, 2)
    out += P(f'M{x - 8} {y - 20 - h*.6} Q{x + w/2} {y - h*1.1} {x + w + 8} {y - 20 - h*.6}Z', '#d9a066', stroke, 2)
    return out

def horse(x, y, s=1, fill='#b98a52', dark='#8a5f32', stroke='#5e3e1c'):
    out = R(x - 60*s, y - 22*s, 120*s, 10*s, dark, stroke, 2)
    for wx in (-48, -16, 16, 48):
        out += C(x + wx*s, y - 8*s, 9*s, '#7a5530', stroke, 2) + C(x + wx*s, y - 8*s, 2.5*s, stroke)
    for lx in (-40, -24, 22, 38):
        out += R(x + lx*s, y - 76*s, 10*s, 56*s, fill, stroke, 2)
    out += P(f'M{x - 56*s} {y - 70*s} Q{x - 60*s} {y - 120*s} {x - 20*s} {y - 120*s} L{x + 40*s} {y - 118*s} Q{x + 64*s} {y - 110*s} {x + 56*s} {y - 70*s}Z', fill, stroke, 2)
    out += P(f'M{x + 30*s} {y - 116*s} L{x + 52*s} {y - 190*s} L{x + 90*s} {y - 178*s} L{x + 92*s} {y - 160*s} L{x + 66*s} {y - 160*s} L{x + 56*s} {y - 112*s}Z', fill, stroke, 2)
    out += P(f'M{x + 52*s} {y - 190*s} l{-14*s} {40*s} l{8*s} 0 l{-8*s} {26*s}', 'none', dark, 5*s)
    out += C(x + 72*s, y - 176*s, 3*s, stroke)
    for i in range(5): out += P(f'M{x - 50*s + i*20*s} {y - 116*s} v{40*s}', 'none', dark, 1.2)
    return out

def library(x, y, w=240, h=200, fill='#f3e3c4', stroke='#a68a5a'):
    out = R(x, y - h, w, h, fill, stroke, 2)
    out += colonnade(x + 14, y - 8, 8, (w - 40) / 7, h/2 - 26, 12, '#fffaf0', stroke)
    out += colonnade(x + 14, y - h/2 - 4, 8, (w - 40) / 7, h/2 - 34, 12, '#fffaf0', stroke)
    for i in range(3):
        out += R(x + w*(.2 + i*.25) - 14, y - h*.38, 28, h*.3, '#6b4a2a', stroke, 1.5)
    out += P(f'M{x - 6} {y - h} L{x + w/2} {y - h - 34} L{x + w + 6} {y - h}Z', fill, stroke, 2)
    out += R(x - 16, y - 8, w + 32, 8, '#e0cba0', stroke, 1.5)
    return out

def anvil(x, y, s=1):
    return P(f'M{x - 30*s} {y - 34*s} H{x + 22*s} Q{x + 40*s} {y - 34*s} {x + 46*s} {y - 42*s} H{x + 30*s} V{y - 50*s} H{x - 30*s}Z', '#5e646e', '#3a3e46', 2) \
        + P(f'M{x - 14*s} {y - 34*s} L{x - 22*s} {y} H{x + 22*s} L{x + 14*s} {y - 34*s}Z', '#5e646e', '#3a3e46', 2)

def forge(x, y, w=150, h=120):
    out = R(x, y - h, w, h, '#c9a27a', '#8a6242', 2) + P(f'M{x + w*.3} {y} V{y - h*.45} A{w*.2} {w*.2} 0 0 1 {x + w*.7} {y - h*.45} V{y}Z', '#3a2a20', '#8a6242', 2)
    out += P(f'M{x + w*.36} {y} q{w*.06} {-h*.3} {w*.14} {-h*.18} q{w*.04} {-h*.12} {w*.14} 0Z', '#ff8a2f') + P(f'M{x + w*.42} {y} q{w*.06} {-h*.16} {w*.1} {-h*.08} q{w*.02} {-h*.06} {w*.06} 0Z', '#ffd24d')
    out += R(x + w*.62, y - h - 70, 26, 74, '#a5826a', '#8a6242', 2)
    for i in range(3): out += C(x + w*.62 + 13 + i*8, y - h - 84 - i*22, 10 + i*5, '#c5c0c8', op=.7)
    return out

def vase(x, y, s=1, fill='#d6733a', black='#2a1e18', stroke='#2a1e18', figure=True):
    out = P(f'M{x - 14*s} {y} h{28*s} l{-6*s} {-8*s} q{24*s} {-28*s} {6*s} {-58*s} v{-10*s} h{8*s} v{-6*s} h{-36*s} v{6*s} h{8*s} v{10*s} q{-18*s} {30*s} {6*s} {58*s}Z', fill, stroke, 1.8)
    out += P(f'M{x - 18*s} {y - 62*s} q{-16*s} {-8*s} {-8*s} {-20*s} M{x + 18*s} {y - 62*s} q{16*s} {-8*s} {8*s} {-20*s}', 'none', stroke, 2.4)
    if figure:
        out += C(x, y - 50*s, 4*s, black) + P(f'M{x} {y - 46*s} v{16*s} l{-6*s} {12*s} M{x} {y - 30*s} l{6*s} {12*s} M{x} {y - 42*s} l{-9*s} {6*s} M{x} {y - 42*s} l{10*s} {-4*s}', 'none', black, 2.4*s)
    out += P(f'M{x - 16*s} {y - 14*s} h{32*s}', 'none', black, 3*s)
    return out

def coins(x, y, n=12, seed=4):
    random.seed(seed); out = ''
    for i in range(n):
        cx = x + random.uniform(-40, 40); cy = y - abs(random.gauss(0, 1)) * 10 - (6 - abs(cx - x) / 8)
        out += E(cx, cy, 9, 4, '#f2c34a', '#9a6a10', 1.2)
    return out

def chest(x, y, s=1):
    return R(x - 34*s, y - 36*s, 68*s, 36*s, '#a0703a', '#6b4a22', 2) + P(f'M{x - 34*s} {y - 36*s} q{34*s} {-26*s} {68*s} 0Z', '#b88246', '#6b4a22', 2) \
        + R(x - 34*s, y - 40*s, 68*s, 6*s, '#f2b53b', '#9a6a10', 1.2) + R(x - 6*s, y - 30*s, 12*s, 12*s, '#f2b53b', '#9a6a10', 1.2)

def torch(x, y, h=60):
    return R(x - 3, y - h, 6, h, '#7a4f22') + P(f'M{x - 8} {y - h} q8 -30 8 -36 q2 14 10 18 q2 12 -10 18Z', '#ff8a2f') + P(f'M{x - 3} {y - h} q3 -14 4 -18 q4 10 3 18Z', '#ffd24d') + C(x, y - h - 12, 34, '#ffd27a', op=.25)

def runner(x, y, s=1, col='#fbf6ea'):
    # a runner in a short Greek tunic, bare legs, running to the right
    sk = '#e8b98a'
    out = P(f'M{x - 4*s} {y - 22*s} l{-12*s} {12*s} l{-3*s} {-1*s} M{x - 4*s} {y - 22*s} l{10*s} {10*s} l{-2*s} {12*s}', 'none', sk, 4*s)
    out += P(f'M{x - 1*s} {y - 38*s} l{-14*s} {6*s} M{x - 1*s} {y - 38*s} l{12*s} {-8*s}', 'none', sk, 4*s)
    out += P(f'M{x - 4*s} {y - 45*s} L{x + 4*s} {y - 43*s} L{x + 2*s} {y - 15*s} L{x - 13*s} {y - 18*s}Z', col, '#8a6a42', 1.4)
    out += P(f'M{x - 7*s} {y - 27*s} L{x + 3*s} {y - 25*s}', 'none', '#b8352b', 2*s)
    out += C(x, y - 50*s, 6*s, sk) + P(f'M{x - 6*s} {y - 50*s} q0 {-7*s} {6*s} {-7*s} q{5*s} 0 {6*s} {4*s} q{-6*s} {-2*s} {-12*s} {3*s}Z', '#5a3a1e')
    return out

def figure_pull(x, y, s=1, col='#c8352b', face=1):
    # a puller in a knee-length Roman tunic (team colour), bare legs and sandals
    sk = '#e8b98a'; hx = x - 6*face*s
    out = P(f'M{x} {y - 43*s} l{-6*face*s} {22*s} l{-8*face*s} {20*s} M{hx} {y - 21*s} l{8*face*s} {20*s}', 'none', sk, 4*s)
    out += P(f'M{x - 14*face*s - 3*s} {y} h{6*s} M{x + 2*face*s - 3*s} {y} h{6*s}', 'none', '#6b4a22', 3*s)
    out += P(f'M{x - 7*s} {y - 42*s} h{14*s} l{-4*face*s} {22*s} h{-14*s}Z', col)
    out += P(f'M{hx - 8*s} {y - 24*s} h{16*s} l{2*s} {11*s} h{-20*s}Z', col, '#6b4a22', 1)
    out += P(f'M{hx - 7*s} {y - 24*s} h{14*s}', 'none', '#6b4a22', 2*s)
    out += C(x, y - 50*s, 7*s, sk) + P(f'M{x - 7*s} {y - 51*s} q0 {-7*s} {7*s} {-7*s} q{7*s} 0 {7*s} {7*s} q{-7*s} {-4*s} {-14*s} 0Z', '#5a3a1e')
    out += P(f'M{x} {y - 36*s} l{20*face*s} {4*s}', 'none', sk, 4*s)
    return out

def rope(x1, y1, x2, y2):
    return P(f'M{x1} {y1} Q{(x1+x2)/2} {max(y1,y2)+8} {x2} {y2}', 'none', '#b08a4a', 4)

def stoa(x, y, w=300, h=110, fill='#fbf0da', stroke='#a68a5a', roof='#d9704a'):
    n = int(w / 34)
    out = R(x - 6, y - 8, w + 12, 8, fill, stroke, 2)
    out += colonnade(x, y - 8, n, (w - 12) / (n - 1), h - 30, 12, '#fffaf0', stroke)
    out += P(f'M{x - 14} {y - h - 2} L{x + w + 14} {y - h - 2} L{x + w} {y - h - 22} L{x} {y - h - 22}Z', roof, stroke, 2)
    return out

def bench_people(x, y, n=3, seed=9):
    random.seed(seed); out = R(x, y - 18, n * 30, 6, '#a0703a', '#6b4a22', 1.5)
    for i in range(n):
        px = x + 15 + i * 30; c = random.choice(['#fffaf0', '#cfe3ff', '#ffd9b3'])
        out += C(px, y - 40, 6, '#e8b98a') + P(f'M{px - 8} {y - 18} q0 -16 8 -16 q8 0 8 16Z', c, '#a68a5a', 1.2)
    return out

def tablet(x, y, s=1):
    return R(x, y - 30*s, 44*s, 30*s, '#c9934f', '#7a5a2a', 2, rx=2) + R(x + 4*s, y - 26*s, 36*s, 22*s, '#3a2e24') + P(f'M{x + 8*s} {y - 20*s} h{24*s} M{x + 8*s} {y - 14*s} h{18*s} M{x + 8*s} {y - 8*s} h{22*s}', 'none', '#d8c9a8', 1.4)

def helmet(x, y, s=1, col='#d9a441', crest='#c8352b'):
    return P(f'M{x - 18*s} {y} Q{x - 22*s} {y - 34*s} {x} {y - 36*s} Q{x + 22*s} {y - 34*s} {x + 18*s} {y} L{x + 8*s} {y} L{x + 8*s} {y - 16*s} L{x - 8*s} {y - 16*s} L{x - 8*s} {y}Z', col, '#8a6010', 2) \
        + P(f'M{x - 24*s} {y - 32*s} Q{x} {y - 66*s} {x + 26*s} {y - 34*s} Q{x} {y - 50*s} {x - 24*s} {y - 32*s}Z', crest, '#7a1a12', 1.5)

# ---------- winter ----------
def fir(x, y, h=110, fill='#4f7f62', snow='#ffffff', trunk='#7a4f22'):
    """A snowy fir tree, base-centre at (x, y)."""
    out = R(x - 5, y - h*.16, 10, h*.16, trunk)
    for i, (w, top) in enumerate([(.62, .55), (.5, .78), (.36, 1.0)]):
        bw, by, ty = h*w, y - h*(.12 + i*.2), y - h*top
        out += P(f'M{x - bw/2:.1f} {by:.1f} L{x:.1f} {ty:.1f} L{x + bw/2:.1f} {by:.1f}Z', fill)
        out += P(f'M{x - bw*.28:.1f} {ty + (by - ty)*.52:.1f} L{x:.1f} {ty:.1f} L{x + bw*.28:.1f} {ty + (by - ty)*.52:.1f} q{-bw*.1:.1f} {-6} {-bw*.18:.1f} 2 q{-bw*.08:.1f} {-7} {-bw*.2:.1f} 0Z', snow)
    return out

def snowcap(x, y, w, h=10, fill='#ffffff'):
    """A lumpy line of snow lying on a ledge from (x, y) to (x + w, y)."""
    n = max(2, int(w // 26)); step = w / n
    d = f'M{x - 3:.1f} {y + 2:.1f}' + ''.join(f' q{step/2:.1f} {-h*(1.3 if i % 2 else 1):.1f} {step:.1f} 0' for i in range(n)) + f' l3 {4} H{x - 3:.1f}Z'
    return P(d, fill)

def snowman(x, y, s=1, scarf='#c8352b'):
    return (C(x, y - 22*s, 24*s, '#ffffff', '#b9c7d6', 2) + C(x, y - 58*s, 16*s, '#ffffff', '#b9c7d6', 2)
            + C(x - 5*s, y - 62*s, 2*s, '#2a1e18') + C(x + 5*s, y - 62*s, 2*s, '#2a1e18') + P(f'M{x} {y - 57*s} l{10*s} {3*s} l{-10*s} {2*s}Z', '#f08a24')
            + P(f'M{x - 15*s} {y - 46*s} h{30*s} v{6*s} h{-30*s}Z', scarf) + P(f'M{x + 8*s} {y - 42*s} v{16*s} h{6*s} v{-16*s}Z', scarf)
            + C(x, y - 30*s, 2.2*s, '#2a1e18') + C(x, y - 20*s, 2.2*s, '#2a1e18'))
