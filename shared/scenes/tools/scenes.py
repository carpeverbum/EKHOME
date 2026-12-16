from parts import *
B = 415  # baseline of the side pictures (viewBox 560 x 460)
W, H = 560, 460

def grounds():
    g = {}
    def strip(top, mid, fill2, stroke=None, extra=''):
        return svg(400, 70, P(f'M0 14 Q100 {top} 200 14 T400 14 V70 H0Z', mid, stroke) + P('M0 34 Q100 24 200 34 T400 34 V70 H0Z', fill2) + extra)
    g['grass'] = strip(4, '#a8d97f', '#7fc35b')
    g['dryGrass'] = strip(4, '#cfd88a', '#a9bd62')
    g['sand'] = strip(6, '#f3dca6', '#e6c684', ''.join(C(30 + i*47 % 400, 44 + (i*13) % 20, 2, '#cfa866') for i in range(12)))
    g['desert'] = strip(2, '#f6d98e', '#ecc56c')
    g['paving'] = svg(400, 70, P('M0 14 H400 V70 H0Z', '#e2d6bf', '#b6a688') + ''.join(P(f'M{x} 14 V70', 'none', '#c4b597', 1.5) for x in range(0, 400, 40)) + ''.join(P(f'M0 {y} H400', 'none', '#c4b597', 1.5) for y in (34, 52)))
    g['road'] = strip(4, '#a8d97f', '#7fc35b', P('M0 40 H400 V58 H0Z', '#d8ccb4', '#a8987a', 1.5) + ''.join(P(f'M{x} 40 v18', 'none', '#b5a68a', 1.2) for x in range(10, 400, 26)))
    g['sea'] = svg(400, 70, waves(400, 16, 54, '#7cc0ea', '#ffffff', '#5aaee0', 5, 50))
    g['nightSea'] = svg(400, 70, waves(400, 16, 54, '#6f8fc4', '#dfe8ff', '#5a78b0', 5, 50, .5))
    g['stormSea'] = svg(400, 70, waves(400, 16, 54, '#7f9bb5', '#ffffff', '#6a86a3', 8, 40))
    g['stone'] = svg(400, 70, P('M0 14 H400 V70 H0Z', '#bdb3a3', '#8e8473') + ''.join(R(x + (20 if (y//18) % 2 else 0), y, 40, 18, 'none', '#9a907f', 1.2) for x in range(-40, 400, 40) for y in (14, 32, 50)))
    g['ash'] = strip(6, '#b9aca0', '#9c8f84', ''.join(C(20 + i*37 % 400, 30 + (i*11) % 30, 2.2, '#7c7066') for i in range(14)))
    g['rock'] = strip(4, '#a9a594', '#8f8b7a')
    g['nightGrass'] = strip(4, '#8fb487', '#6f9a6a')
    g['snow'] = strip(4, '#ffffff', '#e4eef8', ''.join(C(20 + i*53 % 400, 40 + (i*17) % 24, 1.6, '#c9d8ea') for i in range(10)))
    g['beach'] = svg(400, 70, P('M0 14 Q100 6 200 14 T400 14 V40 H0Z', '#7cc0ea') + P('M0 12 q25 -4 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0', 'none', '#fff', 2, ' opacity=".7"') + P('M0 36 Q100 26 200 34 T400 34 V70 H0Z', '#f3dca6') )
    return g

def patterns():
    p = {}
    import random as rnd
    rnd.seed(11)
    p['ash'] = svg(300, 300, ''.join(C(rnd.uniform(0, 300), rnd.uniform(0, 300), rnd.choice([1.4, 2, 2.6]), rnd.choice(['#6e6875', '#8d8793', '#ff9a4a']), op=rnd.choice([.35, .5, .6])) for _ in range(46)))
    p['stars'] = svg(300, 300, stars(300, 300, 40, 2))
    rnd.seed(12)
    p['dust'] = svg(300, 300, ''.join(C(rnd.uniform(0, 300), rnd.uniform(0, 300), rnd.choice([1.2, 1.8]), '#fff6d6', op=.6) for _ in range(30)))
    p['rain'] = svg(200, 200, ''.join(P(f'M{x} {y} l-6 16', 'none', '#ffffff', 1.6, ' opacity=".45"') for x, y in [(20, 10), (80, 40), (150, 20), (40, 90), (120, 110), (180, 80), (60, 150), (140, 170), (100, 60), (10, 170)]))
    p['leaves'] = svg(400, 400, leaves(0, 0, 14, 380, 380, 21))
    p['bees'] = svg(500, 400, bee(60, 80, 1.1) + bee(300, 40, .9) + bee(420, 220, 1) + bee(160, 300, .9) + P('M70 80 q30 20 60 -10 t70 0', 'none', '#3a2a10', 1, ' stroke-dasharray="3 5" opacity=".5"'))
    p['sparkle'] = svg(300, 300, ''.join(P(f'M{x} {y-6} L{x+1.5} {y-1.5} L{x+6} {y} L{x+1.5} {y+1.5} L{x} {y+6} L{x-1.5} {y+1.5} L{x-6} {y} L{x-1.5} {y-1.5}Z', '#fff3b0', extra=' opacity=".8"') for x, y in [(40, 40), (200, 70), (120, 160), (260, 220), (60, 250)]))
    rnd.seed(13)
    p['snow'] = svg(300, 300, ''.join(C(rnd.uniform(0, 300), rnd.uniform(0, 300), rnd.choice([1.6, 2.2, 3]), '#ffffff', op=rnd.choice([.6, .8, .95])) for _ in range(44)))
    p['mist'] = svg(600, 300, E(150, 80, 160, 26, '#ffffff', op=.45) + E(460, 180, 180, 30, '#ffffff', op=.4) + E(250, 260, 140, 22, '#ffffff', op=.35))
    return p

# Each scene: sky (CSS gradient), left/right SVG bodies, ground, pattern, veil
S = {}
def scene(name, sky, left, right, ground='grass', pattern=None, veil=False, base='#fff8e8', note=''):
    S[name] = dict(sky=sky, left=left, right=right, ground=ground, pattern=pattern, veil=veil, base=base, note=note)

# ===================== LATIN (Roman) =====================
scene('pompeii', 'linear-gradient(180deg, #8f8189 0%, #c4a79a 30%, #f0c9a4 55%, #f8e6cf 80%)',
      plume(250, 175, 1.05) + volcano(60, B + 10, 380, 240) + hill(f'M0 {B} Q140 {B-70} 300 {B-40} T560 {B-30} V460 H0Z', '#a8987d'),
      house(60, B, 110, 70, '#f1d3b0', '#c8613e', '#9a5a35', win=2) + house(190, B, 90, 60, '#efc9a6', '#b8573a', '#9a5a35') + colonnade(320, B, 5, 40, 110, 12, '#fbefd9', '#a68a5a', broken=(3,)) + cloud(380, 90, 1.2, '#a59aa3', .8),
      ground='ash', pattern='ash', veil=True, note='smoky volcanic sky over Vesuvius')
S['pompeii']['left'] = plume(240, 228, .75) + volcano(40, B + 10, 400, 200) + hill(f'M0 {B} Q140 {B-60} 300 {B-34} T560 {B-24} V460 H0Z', '#a8987d') + umbrella_pine(470, B, 110, '#6d7f52')

scene('colosseum', 'linear-gradient(180deg, #ffd9a0 0%, #ffe9c2 35%, #fff4dc 70%)',
      sun(110, 90, 34, '#ffc857') + colosseum(70, B, 380) + cypress(500, B, 110) + cypress(30, B, 80),
      awning_stall(330, B, 120, '#c8352b', '#fff3d6') + scutum(80, B, 1.3) + helmet(150, B - 4, 1.2) + spear(200, B, 170, 8) + cloud(300, 120, 1.1) + umbrella_pine(470, B, 130),
      ground='sand', pattern='dust', note='sunlit arena with the Colosseum')

scene('forum', 'linear-gradient(180deg, #f4b6a0 0%, #f9d2b2 30%, #fde9d3 65%, #fff6e6 90%)',
      temple(40, B, 260, 200, 6, '#f6e6c8', '#fffaf0', '#a68a5a', podium=40, roof='#e8b77a') + house(330, B, 100, 80, '#f3d3b0', '#c8613e') + moon(470, 80, 20, '#fff4d0'),
      arch_row(180, B, 3, 50, 150, 22, '#f0dcb8', '#a68a5a', '#6a4a30') + R(170, B - 200, 252, 36, '#f0dcb8', '#a68a5a', 2) + colonnade(20, B, 4, 36, 150, 12, '#fffaf0', '#a68a5a') + cypress(480, B, 120) + birds(380, 70),
      ground='paving', note='the Forum at dusk')

scene('labyrinth-roman', 'linear-gradient(180deg, #8b7b6a 0%, #b9a58a 30%, #e8d9bf 60%, #f6ecd9 85%)',
      wall(0, B, 300, 170, '#c9b79a', '#86745a', False) + ''.join(R(20 + i*70, B - 150, 50, 8, '#a8916e') for i in range(4)) + torch(80, B - 60, 60) + torch(230, B - 60, 60) + wall(300, B, 160, 110, '#b8a687', '#86745a', False),
      wall(160, B, 400, 170, '#c9b79a', '#86745a', False) + torch(260, B - 60, 60) + torch(450, B - 60, 60) + P(f'M60 {B} q-4 -30 10 -40 q6 -26 28 -24 l14 -14 l4 14 q16 6 14 28 q4 18 -6 36Z', '#5a463a') + P(f'M74 {B-58} l-10 -12 M98 {B-58} l10 -12', 'none', '#f3e6c8', 4),
      ground='stone', veil=True, note='torchlit stone maze with the Minotaur lurking')

scene('odysseus', 'linear-gradient(180deg, #9fd3f5 0%, #cbe9fb 35%, #e9f6ff 60%, #fff8e8 85%)',
      sun(90, 100, 32) + hill(f'M0 {B-10} Q80 {B-120} 200 {B-110} Q300 {B-90} 340 {B-10}Z', '#8ab36a', '#6a9450') + temple(130, B - 104, 80, 50, 4) + olive(260, B - 40, .9) + galley(380, 398, .9, '#a0522d', greek=True, stripe='#c8352b'),
      cloud(150, 110, 1.2) + birds(320, 90, 4) + mountain(260, B - 6, 300, 140, '#b5c7a0', None, '#8aa070'),
      ground='sea', note='the wine-dark sea and Ithaca')

scene('saturn', 'linear-gradient(180deg, #4b5486 0%, #7b7fae 25%, #b8b3d1 50%, #e9e2ee 75%, #f8f1ea 95%)',
      moon(110, 90, 28, '#fff6d6') + temple(60, B, 280, 220, 8, '#e9dfcf', '#f7f1e4', '#8a7f9a', podium=70, ionic=True, roof='#d8cbe0') + chest(420, B, 1.1) + coins(420, B + 2, 14),
      colonnade(40, B, 3, 44, 210, 14, '#f0e8da', '#8a7f9a', broken=()) + R(30, B - 236, 116, 14, '#f0e8da', '#8a7f9a', 2) + house(260, B, 120, 90, '#e0d4cc', '#9a7f9a', '#6a5f7a') + cypress(470, B, 120, '#5a7a68'),
      ground='paving', pattern='stars', veil=True, note='the Temple of Saturn by moonlight')

scene('sibyl', 'linear-gradient(180deg, #9cc5b4 0%, #c5ddcf 35%, #e7efe3 65%, #f8f4e6 90%)',
      cave(30, B + 10, 320, 330, '#a59f8c', '#3a3530', '#6e6858') + umbrella_pine(420, B, 140, '#5f8a4a') + leaves(360, 120, 8, 150, 150, 4),
      P(f'M120 {B} L120 {B-260} Q200 {B-330} 320 {B-300} Q460 {B-330} 560 {B-260} V{B}Z', '#a59f8c', '#6e6858') + P(f'M240 {B} L262 {B-160} L318 {B-160} L340 {B}Z', '#3a3530', '#6e6858') + torch(225, B - 80, 50) + torch(355, B - 80, 50) + olive(60, B, 1),
      ground='rock', pattern='leaves', veil=True, note='the misty cave of the Sibyl at Cumae')

scene('circus', 'linear-gradient(180deg, #a9dcff 0%, #d6efff 35%, #fff4d8 75%)',
      stands(0, B, 340, 220, 7) + obelisk(420, B - 10, 170) + R(360, B - 20, 140, 14, '#e8d0a0', '#a67c48', 2) + cloud(160, 70, 1),
      stands(560, B, -340, 220, 7, seed=8) + obelisk(140, B - 10, 170) + R(80, B - 20, 140, 14, '#e8d0a0', '#a67c48', 2) + sun(420, 70, 28),
      ground='sand', pattern='dust', note='the Circus Maximus')

scene('britannia', 'linear-gradient(180deg, #b8c9d8 0%, #d6e2ea 35%, #eef2ee 70%, #f7f6ea 95%)',
      cloud(120, 90, 1.3, '#ffffff') + cloud(330, 130, 1, '#eef2f6') + hill(f'M0 {B-30} Q120 {B-140} 260 {B-90} T560 {B-80} V{B+10} H0Z', '#9ccf7a') + wall(0, B - 70, 560, 26, '#c9c2b0', '#857d68') + tower(240, B - 70, 70, 50, '#c9c2b0', '#857d68') + hill(f'M0 {B} Q200 {B-40} 560 {B-10} V460 H0Z', '#7fc35b'),
      cloud(380, 80, 1.2) + hill(f'M0 {B-40} Q200 {B-160} 560 {B-60} V{B+10} H0Z', '#9ccf7a') + milestone(220, B, 1.4) + tent(330, B, 1) + aquila(500, B, 150) + birds(80, 120, 3),
      ground='road', veil=True, note='green hills, Hadrian’s Wall and a Roman road')

scene('naval-roman', 'linear-gradient(180deg, #8fcaf2 0%, #c4e5fa 40%, #eaf6ff 70%, #fff8e8 95%)',
      cloud(140, 90, 1.2) + galley(80, 394, 1.4, '#8a3a24', '#5a2414', '#fff3d6', '#c8352b') + P(f'M{80+70*1.4-40} 394 l-50 -70', 'none', '#7a4f22', 6),
      cloud(380, 120, 1) + birds(200, 70) + galley(260, 394, 1.3, '#4a6a8a', '#2a3a4a', '#eef2f6', '#2f7fc1'),
      ground='sea', note='two Roman war galleys at sea')

scene('pyramid', 'linear-gradient(180deg, #f9c27a 0%, #fbd9a0 30%, #fdebc8 65%, #fff6e2 90%)',
      sun(120, 100, 40, '#ffb347', '#ffe0a0') + pyramid(20, B, 340, 230) + pyramid(330, B, 180, 120) + palm(470, B, 130),
      pyramid(260, B, 280, 190) + palm(80, B, 150) + palm(150, B, 110) + birds(280, 80),
      ground='desert', note='desert pyramids at sunset')

scene('castra', 'linear-gradient(180deg, #bfe1f5 0%, #e0f1fb 40%, #f6f8e9 80%)',
      sun(460, 80, 28) + wall(0, B - 30, 560, 70, '#b98d5a', '#7a5a30', False) + ''.join(P(f'M{x} {B-100} l6 -12 l6 12', '#b98d5a', '#7a5a30', 1.5) for x in range(0, 560, 12)) + tower(80, B - 30, 70, 120, '#b98d5a', '#7a5a30') + tent(220, B, 1.2) + tent(380, B, 1.1),
      tent(40, B, 1.2) + aquila(250, B, 170) + signum(320, B, 160) + vexillum(390, B, 150) + scutum(470, B, 1.3) + cloud(200, 90, 1.1),
      ground='dryGrass', note='a Roman legionary fort')

scene('taberna', 'linear-gradient(180deg, #ffd8a8 0%, #ffe8c8 40%, #fff6e6 80%)',
      house(30, B, 230, 150, '#f0caa0', '#c8613e', '#9a5a35', door=False, win=2) + R(60, B - 60, 170, 60, '#e6dccb', '#8a7a62', 2) + ''.join(C(80 + i * 40, B - 58, 14, '#6b4a2a') for i in range(4)) + amphora(300, B, 1.2) + amphora(330, B, 1.1, '#b8673a') + P(f'M0 {B-170} Q140 {B-200} 300 {B-170}', 'none', '#6a8a3a', 6) + ''.join(C(30 + i*24, B - 178 + (i%3)*4, 8, '#7a3a6a') for i in range(11)),
      house(200, B, 200, 140, '#f3d3b0', '#b8573a', '#9a5a35', win=2) + R(60, B - 50, 50, 50, '#c99a5e', '#7a5a2a', 2) + ''.join(R(60 + i*14, B - 66, 10, 10, '#fff', '#555', 1, rx=2) for i in range(3)) + umbrella_pine(480, B, 130),
      ground='paving', note='a Roman tavern street')

scene('market-roman', 'linear-gradient(180deg, #ffe0a8 0%, #fff0d0 45%, #fff8ea 85%)',
      awning_stall(20, B, 140, '#c8352b', '#fff3d6') + awning_stall(180, B, 140, '#2f7fc1', '#fff3d6') + amphora(350, B, 1.1) + amphora(380, B, 1.2, '#b8673a') + amphora(410, B, 1.0) + temple(430, B, 120, 120, 4),
      colonnade(20, B, 5, 40, 150, 12) + awning_stall(260, B, 140, '#2f9e44', '#fff3d6') + coins(460, B, 10) + cloud(300, 90, 1) + birds(100, 70),
      ground='paving', note='a busy Roman market')

scene('hives-roman', 'linear-gradient(180deg, #bfe7ff 0%, #e3f5ff 40%, #fff8e0 80%)',
      sun(100, 90, 32) + house(200, B - 20, 200, 90, '#fbe8cc', '#d9704a', win=2) + hill(f'M0 {B-10} Q280 {B-80} 560 {B-20} V{B+20} H0Z', '#a8d97f') + skep(90, B, 1.2) + skep(160, B, 1) + umbrella_pine(470, B, 130) + flowers(0, B - 6, 14, 560),
      skep(200, B, 1.3) + skep(290, B, 1.1) + R(150, B - 4, 190, 6, '#a0703a') + flowers(0, B - 6, 18, 560, 5) + cypress(50, B, 100) + cypress(500, B, 120),
      ground='grass', pattern='bees', note='a Roman farm with beehives')

scene('theatre-roman', 'linear-gradient(180deg, #ffd0d8 0%, #ffe6e0 35%, #fff3e6 75%)',
      theatre(0, B, 460, 200, '#efe0c2', '#a68a5a', 8) + cloud(380, 90, 1),
      scaenae(80, B, 320, 200) + cypress(470, B, 120) + birds(150, 70),
      ground='paving', note='a Roman theatre stage')

scene('ludus', 'linear-gradient(180deg, #cfe8ff 0%, #e8f4ff 40%, #fff8ea 85%)',
      stoa(20, B, 360, 160, '#fbf0da', '#a68a5a', '#d9704a') + bench_people(80, B, 4) + tablet(300, B - 24, 1.1) + cypress(480, B, 110),
      colonnade(40, B, 4, 46, 170, 12) + tablet(260, B - 30, 1.4) + R(230, B - 30, 110, 30, '#a0703a', '#6b4a22', 1.5) + umbrella_pine(470, B, 130) + cloud(260, 90),
      ground='paving', note='a Roman school under a portico')

scene('storm-rome', 'linear-gradient(180deg, #8e98b0 0%, #b3bccd 30%, #dde2ea 60%, #f7f4ec 90%)',
      storm_cloud(150, 80, 1.3) + bolt(180, 110, 1.4) + hill(f'M0 {B} Q100 {B-130} 300 {B-120} Q380 {B-100} 420 {B}Z', '#9db58a', '#7a9a6a') + temple(110, B - 120, 140, 90, 6, '#f3ead8', '#fffaf0', '#8a7f6a') + cypress(470, B, 110, '#4f7a52'),
      storm_cloud(320, 100, 1.2) + bolt(380, 140, 1.1) + storm_cloud(100, 60, .8) + house(100, B, 120, 90, '#e8dccb', '#a8584a', '#7a5a4a') + insula(280, B, 130, 4, 32, '#e6c9aa', '#a8584a', '#7a5a4a'),
      ground='nightGrass', pattern='rain', veil=True, note='Jupiter’s thunderstorm over Rome')

scene('atrium', 'linear-gradient(180deg, #bfe7ff 0%, #e3f5ff 35%, #fff4dc 75%)',
      R(20, B - 230, 380, 230, '#f2d2a8', '#a6703f', 2) + R(40, B - 210, 120, 150, '#c8613e', '#8a4a24', 1.5) + R(260, B - 210, 120, 150, '#2f7fc1', '#1f5a8a', 1.5) + colonnade(100, B, 4, 70, 180, 14, '#fffaf0', '#a6703f') + R(120, B - 12, 200, 12, '#7cc0ea', '#4a90c0', 1.5) + chest(460, B, 1.3),
      R(160, B - 230, 380, 230, '#f2d2a8', '#a6703f', 2) + P(f'M200 {B-200} h300 v170 h-300Z', '#efe4cf', '#a6703f', 1.5) + ''.join(R(220 + i*44, B - 180 + j*44, 30, 30, ['#c8352b','#2f7fc1','#f2a93b','#2f9e44'][(i+j)%4]) for i in range(6) for j in range(3)) + amphora(90, B, 1.3) + amphora(60, B, 1.0, '#b8673a'),
      ground='paving', note='the atrium of a Roman house, with a treasure chest')

scene('insula', 'linear-gradient(180deg, #c5e6ff 0%, #e6f4ff 40%, #fff6e0 85%)',
      insula(30, B, 180, 7, 40) + insula(240, B, 140, 5, 38, '#efd2a8') + cloud(440, 90, 1.1) + birds(420, 160),
      insula(140, B, 170, 8, 38, '#f4cfa6') + insula(340, B, 150, 6, 38) + cloud(80, 120, 1) + sun(500, 70, 26),
      ground='paving', note='tall Roman apartment blocks (insulae)')

scene('hortus', 'linear-gradient(180deg, #bfe7ff 0%, #e3f5ff 40%, #f7fbe6 85%)',
      colonnade(20, B - 6, 6, 60, 160, 12) + R(0, B - 30, 400, 30, '#b9e08f') + molehill(80, B, 60, mole=True) + molehill(220, B, 50) + molehill(330, B, 56, mole=True) + umbrella_pine(480, B, 130),
      R(60, B - 40, 380, 40, '#8bc56a') + ''.join(E(90 + i*50, B - 40, 18, 12, '#5aa04a') for i in range(8)) + molehill(150, B, 60, mole=True) + molehill(300, B, 50) + cypress(500, B, 130) + sun(360, 80, 28) + flowers(0, B - 6, 14, 560),
      ground='grass', note='a Roman garden full of molehills')

scene('villa', 'linear-gradient(180deg, #bfe7ff 0%, #def3ff 40%, #fff6dc 80%)',
      sun(90, 90, 30) + hill(f'M0 {B-20} Q200 {B-110} 560 {B-40} V{B+10} H0Z', '#b6dc8a') + house(220, B - 40, 220, 90, '#fbe8cc', '#d9704a', win=2) + colonnade(230, B - 40, 6, 40, 60, 8, beam=False) + ''.join(P(f'M{x} {B-20} v-30', 'none', '#6a8a3a', 3) + C(x, B - 56, 8, '#7a3a6a') for x in range(20, 200, 24)),
      hill(f'M0 {B-50} Q300 {B-150} 560 {B-60} V{B+10} H0Z', '#b6dc8a') + umbrella_pine(120, B, 140) + cypress(260, B, 110) + cypress(290, B, 90) + cloud(400, 100, 1.1),
      ground='grass', note='a Roman country villa among vineyards')

scene('campus', 'linear-gradient(180deg, #b6e0ff 0%, #def1ff 40%, #f7fbe9 85%)',
      sun(100, 90, 30) + figure_pull(200, B, 1.6, '#c8352b', 1) + figure_pull(260, B, 1.6, '#c8352b', 1) + rope(290, B - 52, 560, B - 54) + vexillum(80, B, 150, '#c8352b') + cypress(30, B, 110),
      figure_pull(320, B, 1.6, '#2f7fc1', -1) + figure_pull(380, B, 1.6, '#2f7fc1', -1) + rope(0, B - 54, 290, B - 52) + vexillum(480, B, 150, '#2f7fc1') + cloud(200, 90, 1.1) + cypress(530, B, 110),
      ground='grass', note='a tug of war on the Campus Martius')

scene('street', 'linear-gradient(180deg, #c5e6ff 0%, #e6f4ff 40%, #fff6e0 85%)',
      house(20, B, 140, 120, '#f4d4ae', '#c8613e', win=2) + house(180, B, 120, 100, '#e9e0c8', '#b8573a') + awning_stall(320, B, 120, '#2f9e44', '#fff3d6') + cloud(300, 80),
      R(60, B - 50, 70, 50, '#d8d0c0', '#8a8270', 2) + P(f'M95 {B-50} q0 -30 8 -40', 'none', '#7cc0ea', 4) + house(180, B, 150, 130, '#f3d3b0', '#c8613e', win=2) + house(350, B, 120, 100, '#efe0c2', '#b8573a') + umbrella_pine(510, B, 120),
      ground='paving', note='a sunny Roman street with shops and a fountain')

scene('harbour', 'linear-gradient(180deg, #a6dbff 0%, #d2efff 40%, #f2faff 70%, #fff8e8 95%)',
      P(f'M40 460 L50 {B-16} Q120 {B-30} 190 {B-16} L200 460Z', '#a89a84', '#7a6e5c') + lighthouse(120, B - 16, 260) + galley(260, 398, 1.1, '#a0522d', stripe='#f2a93b') + birds(300, 80),
      R(200, B - 70, 370, 130, '#d8ccb4', '#a8987a', 2) + amphora(260, B - 70, 1) + amphora(290, B - 70, 1.1, '#b8673a') + house(340, B - 70, 140, 80, '#f3d3b0', '#c8613e') + cloud(150, 110, 1.1),
      ground='sea', note='Ostia harbour with its lighthouse')

scene('fabrica', 'linear-gradient(180deg, #ffd2a6 0%, #ffe5c8 40%, #fff4e6 85%)',
      forge(80, B, 200, 150) + anvil(380, B, 1.4) + R(440, B - 70, 6, 70, '#7a4f22') + R(426, B - 82, 34, 16, '#5e646e', '#3a3e46', 1.5),
      house(240, B, 180, 140, '#f0caa0', '#b8573a', '#9a5a35', win=2) + scutum(80, B, 1.3) + helmet(150, B - 4, 1.2, '#b8c0c8', '#c8352b') + amphora(470, B, 1.1) + cloud(100, 90, 1, '#fff'),
      ground='paving', note='a Roman blacksmith’s workshop')

scene('aqueduct', 'linear-gradient(180deg, #bfe7ff 0%, #e0f3ff 40%, #fbf8e6 85%)',
      hill(f'M0 {B-20} Q200 {B-90} 560 {B-30} V{B+10} H0Z', '#b6dc8a') + aqueduct(0, B, 9, 40, 170) + sun(470, 80, 28),
      hill(f'M0 {B-30} Q300 {B-120} 560 {B-40} V{B+10} H0Z', '#b6dc8a') + aqueduct(100, B, 10, 36, 160) + umbrella_pine(60, B, 120) + birds(200, 60),
      ground='grass', note='an aqueduct striding across the countryside')

scene('library-roman', 'linear-gradient(180deg, #ffe2b8 0%, #fff0d6 45%, #fff8ec 85%)',
      library(60, B, 300, 260) + cypress(420, B, 120) + cypress(450, B, 90),
      colonnade(40, B, 5, 50, 180, 14) + ''.join(R(300 + i*12, B - 30, 10, 30, ['#c8352b','#2f7fc1','#f2a93b'][i%3]) for i in range(6)) + R(290, B - 32, 90, 6, '#a0703a') + umbrella_pine(470, B, 130) + sun(300, 90, 28),
      ground='paving', note='a great Roman library')

scene('rome', 'linear-gradient(180deg, #ffd7b0 0%, #ffe8cc 40%, #fff6e8 85%)',
      hill(f'M0 {B} Q100 {B-130} 300 {B-120} Q400 {B-100} 440 {B}Z', '#b6d48a', '#8aa86a') + temple(110, B - 124, 160, 110, 6, roof='#e8b77a') + cypress(60, B - 50, 90) + sun(460, 80, 30),
      hill(f'M100 {B} Q260 {B-110} 560 {B-80} V{B+10}Z', '#b6d48a', '#8aa86a') + P(f'M220 {B-110} h140 v-50 a70 70 0 0 0 -140 0Z', '#efe2c6', '#a68a5a') + colonnade(230, B - 100, 6, 24, 60, 10) + umbrella_pine(470, B - 60, 110) + birds(80, 120),
      ground='grass', note='the hills of Rome')

# ===================== GREEK =====================
scene('hippodrome', 'linear-gradient(180deg, #a9dcff 0%, #d6efff 40%, #fff4d8 80%)',
      mountain(-40, B - 40, 360, 150, '#c3cfe0', None) + hill(f'M0 {B} Q150 {B-120} 360 {B-70} V{B}Z', '#b6d48a', '#8aa86a') + ''.join(C(30 + i * 14, B - 60 - (i % 5) * 8, 4, ['#d9483b', '#2f7fc1', '#ffffff', '#f2a93b'][i % 4]) for i in range(20)) + R(420, B - 70, 16, 70, '#e8d0a0', '#a67c48', 2) + olive(500, B, .9),
      mountain(200, B - 40, 400, 160, '#c3cfe0') + hill(f'M200 {B} Q400 {B-120} 560 {B-80} V{B}Z', '#b6d48a', '#8aa86a') + temple(380, B - 90, 130, 80, 6) + R(120, B - 70, 16, 70, '#e8d0a0', '#a67c48', 2) + olive(40, B, 1) + sun(150, 80, 28),
      ground='sand', pattern='dust', note='the hippodrome at Olympia')

scene('naval-greek', 'linear-gradient(180deg, #8fcaf2 0%, #c4e5fa 40%, #eaf6ff 70%, #fff8e8 95%)',
      sun(100, 80, 28) + mountain(-60, B - 20, 380, 140, '#b5c7a0', None) + galley(140, 394, 1.4, '#3a2e28', '#1a1410', '#fffaf0', None, greek=True),
      galley(220, 394, 1.3, '#3a2e28', '#1a1410', '#fff3d6', '#2f7fc1', greek=True) + cloud(160, 110, 1) + birds(380, 70),
      ground='sea', note='triremes at Salamis')

scene('hoplite-camp', 'linear-gradient(180deg, #bfe1f5 0%, #e0f1fb 40%, #f6f8e9 80%)',
      mountain(-20, B - 30, 400, 180, '#c7cfdc', '#ffffff') + tent(60, B, 1.3) + tent(240, B, 1.1) + spear(440, B, 190, -6) + spear(460, B, 190, 0) + spear(480, B, 190, 6),
      R(60, B - 8, 260, 8, '#8a6a3a') + hoplon(90, B - 32, 28, '#d9483b', '#f2b53b', '#7a4a10', 'lambda') + hoplon(160, B - 32, 28, '#2f7fc1', '#f2b53b', '#7a4a10', 'owl') + hoplon(230, B - 32, 28, '#2a2a2a', '#f2b53b', '#7a4a10', 'star') + helmet(300, B - 4, 1.3, '#d9a441', '#2f7fc1') + olive(470, B, 1.1) + cloud(260, 100),
      ground='dryGrass', note='a Greek hoplite camp')

scene('agora', 'linear-gradient(180deg, #ffe0a8 0%, #fff0d0 45%, #fff8ea 85%)',
      stoa(20, B, 380, 160) + awning_stall(420, B, 110, '#2f7fc1', '#fff3d6'),
      awning_stall(40, B, 120, '#d9483b', '#fff3d6') + pithos(220, B, 1) + vase(280, B, 1) + amphora(320, B, 1.1) + hill(f'M340 {B} Q450 {B-150} 560 {B-120} V{B}Z', '#c9b48a', '#a68a5a') + temple(400, B - 136, 130, 70, 8),
      ground='paving', note='the Athenian agora')

scene('hymettus', 'linear-gradient(180deg, #c9d8ff 0%, #e6ecff 35%, #fff4e6 75%)',
      mountain(-20, B - 10, 560, 200, '#c8b3d6') + skep(90, B, 1.2) + skep(170, B, 1) + olive(300, B, 1) + flowers(0, B - 6, 16, 560, 6, ('#c9a2ff', '#ffffff', '#ffd24d')),
      mountain(100, B - 10, 460, 170, '#c8b3d6') + hill(f'M0 {B} Q120 {B-90} 260 {B-80} V{B}Z', '#c9b48a', '#a68a5a') + temple(70, B - 84, 120, 60, 8) + skep(330, B, 1.2) + skep(410, B, 1.1) + flowers(0, B - 6, 16, 560, 8, ('#c9a2ff', '#ffffff', '#ffd24d')),
      ground='dryGrass', pattern='bees', note='Mount Hymettus, famous for its honey')

scene('greek-school', 'linear-gradient(180deg, #cfe8ff 0%, #e8f4ff 40%, #fff8ea 85%)',
      stoa(20, B, 360, 150, '#fbf0da', '#a68a5a', '#e8a35a') + bench_people(80, B, 4, 3) + olive(470, B, 1.1),
      colonnade(40, B, 4, 46, 170, 12) + tablet(250, B - 30, 1.4) + R(230, B - 30, 110, 30, '#a0703a', '#6b4a22', 1.5) + vase(400, B, 1) + olive(500, B, .9) + cloud(260, 90),
      ground='paving', note='a Greek school in a stoa')

scene('pottery', 'linear-gradient(180deg, #ffd4b0 0%, #ffe6cc 40%, #fff4e6 85%)',
      house(30, B, 220, 140, '#f0d8b8', '#c87a4a', '#9a6a45', win=2) + R(280, B - 40, 200, 40, '#c99a5e', '#7a5a2a', 2) + vase(310, B - 40, 1) + vase(370, B - 40, 1.1) + vase(430, B - 40, .9),
      P(f'M80 {B} q-10 -70 50 -110 q60 40 50 110Z', '#c87a4a', '#8a4a24') + R(110, B - 40, 40, 20, '#3a2a1a') + C(160, B - 140, 20, '#c5c0c8', op=.6) + vase(280, B, 1.3) + vase(350, B, 1.2) + pithos(440, B, 1.1) + olive(520, B, .8),
      ground='paving', note='an Athenian potters’ quarter')

scene('greek-harbour', 'linear-gradient(180deg, #a6dbff 0%, #d2efff 40%, #f2faff 70%, #fff8e8 95%)',
      ''.join(R(20 + i*80, B - 90, 70, 130, '#efe2c6', '#a68a5a', 2) + P(f'M{14 + i*80} {B-90} L{55 + i*80} {B-120} L{96 + i*80} {B-90}Z', '#d9704a', '#a68a5a') for i in range(3)) + galley(280, 398, 1.1, '#3a2e28', '#1a1410', greek=True) + sun(460, 80, 28),
      hill(f'M200 470 L200 {B-20} Q380 {B-160} 560 {B-120} V470Z', '#c9b48a', '#a68a5a') + temple(380, B - 136, 130, 70, 8) + galley(60, 398, 1, '#3a2e28', '#1a1410', '#fff3d6', '#d9483b', greek=True) + birds(150, 90),
      ground='sea', note='the harbour at Piraeus')

scene('olive-farm', 'linear-gradient(180deg, #bfe7ff 0%, #e3f5ff 40%, #f7f6e2 85%)',
      sun(100, 90, 30) + olive(220, B - 6, 1.3) + olive(360, B - 6, 1.1) + molehill(60, B, 60, mole=True) + molehill(270, B, 50) + pithos(480, B, 1),
      mountain(100, B - 20, 460, 160, '#c8d3b0') + olive(120, B - 6, 1.2) + molehill(220, B, 60, mole=True) + molehill(380, B, 52, mole=True) + olive(480, B - 6, 1),
      ground='dryGrass', note='a Greek olive grove full of molehills')

scene('troy-camp', 'linear-gradient(180deg, #ffd9a8 0%, #ffe9c8 40%, #fff6e6 85%)',
      galley(60, 396, 1.2, '#3a2e28', '#1a1410', greek=True) + galley(280, 398, 1, '#3a2e28', '#1a1410', '#fff3d6', '#c8352b', greek=True) + sun(470, 90, 32, '#ffc857'),
      wall(220, B - 40, 340, 80, '#d8c8a8', '#8a7a5a') + tower(300, B - 40, 60, 130, '#d8c8a8', '#8a7a5a') + tower(460, B - 40, 60, 140, '#d8c8a8', '#8a7a5a') + tent(30, B, 1.2) + R(160, B - 24, 50, 24, '#a0703a', '#6b4a22', 1.5) + R(170, B - 34, 30, 10, '#fff', '#888', 1),
      ground='beach', note='the Greek camp on the beach at Troy')

scene('greek-theatre', 'linear-gradient(180deg, #d6c8ff 0%, #ebe4ff 35%, #fff6ea 75%)',
      mountain(-40, B - 40, 360, 140, '#c3cfe0') + theatre(0, B, 480, 210, '#efe4cc', '#a68a5a', 9) + olive(520, B, .9),
      mountain(160, B - 40, 420, 150, '#c3cfe0') + R(80, B - 90, 260, 90, '#f3e6cc', '#a68a5a', 2) + colonnade(90, B, 7, 38, 80, 10) + P(f'M150 {B-140} c-10 -30 30 -40 30 -10 c0 -30 40 -20 30 10 c-10 20 -50 20 -60 0Z', '#fff', '#a68a5a') + olive(440, B, 1),
      ground='sand', note='a Greek theatre in the hills')

scene('academy', 'linear-gradient(180deg, #c5e8d8 0%, #e2f3ea 40%, #fbf8e8 85%)',
      olive(80, B, 1.4) + olive(220, B, 1.2) + bench_people(280, B, 3, 6) + olive(470, B, 1.3),
      stoa(160, B, 340, 130) + olive(60, B, 1.3) + ''.join(R(200 + i*12, B - 24, 10, 24, ['#c8352b','#2f7fc1','#f2a93b'][i%3], rx=2) for i in range(4)) + birds(80, 80),
      ground='grass', note='the olive groves of Plato’s Academy')

scene('acropolis', 'linear-gradient(180deg, #ffd9b0 0%, #ffe9cc 40%, #fff6e8 85%)',
      hill(f'M0 {B} L40 {B-140} L380 {B-150} L440 {B}Z', '#d6c09a', '#a68a5a') + temple(70, B - 146, 280, 120, 8, '#f6ecd8', '#fffaf0', '#a68a5a') + sun(480, 80, 30) + olive(500, B, .9),
      hill(f'M100 {B} L140 {B-110} L520 {B-120} L560 {B}Z', '#d6c09a', '#a68a5a') + temple(200, B - 116, 140, 80, 6) + P(f'M380 {B-116} V{B-180} M370 {B-180} h20', 'none', '#a68a5a', 4) + birds(120, 100) + house(20, B, 100, 70, '#f0e4cc', '#d9704a'),
      ground='dryGrass', note='the Acropolis of Athens')

scene('knossos', 'linear-gradient(180deg, #ffd4b8 0%, #ffe6d2 40%, #fff6ea 85%)',
      R(20, B - 200, 380, 200, '#f3e2c0', '#a68a5a', 2) + ''.join(minoan_col(70 + i * 80, B, 140) for i in range(4)) + horns(110, B - 200, 1.2) + horns(300, B - 200, 1.2) + R(20, B - 210, 380, 12, '#2a1e18'),
      R(120, B - 180, 440, 180, '#f3e2c0', '#a68a5a', 2) + R(160, B - 150, 160, 90, '#7cc0ea', '#4a90c0', 2) + P('M170 ' + str(B-100) + ' q20 -20 40 0 t40 0 t40 0 t40 0', 'none', '#fff', 3) + minoan_col(380, B, 120) + minoan_col(470, B, 120) + horns(220, B - 180, 1) + pithos(60, B, 1.1, '#d58b52', '#8a4a24', '#2a1e18'),
      ground='stone', note='the palace of Knossos with its red columns')

scene('storm-olympus', 'linear-gradient(180deg, #8e98b0 0%, #b3bccd 30%, #dde2ea 60%, #f7f4ec 90%)',
      storm_cloud(160, 90, 1.4) + bolt(200, 120, 1.5) + mountain(-40, B, 460, 300, '#a7afc4', '#f4f6fb', '#8a92a8') + olive(480, B, 1, '#8aa070', '#6f8a5a'),
      storm_cloud(360, 80, 1.1) + bolt(330, 110, 1.2) + mountain(160, B, 420, 260, '#a7afc4', '#f4f6fb', '#8a92a8') + temple(40, B, 130, 90, 6, '#f1ece0', '#fffaf0', '#8a7f6a') + storm_cloud(80, 50, .7),
      ground='nightGrass', pattern='rain', veil=True, note='Zeus’s thunderstorm over Mount Olympus')

scene('olympus-gold', 'linear-gradient(180deg, #ffe39a 0%, #fff0c4 40%, #fffaea 85%)',
      cloud(100, 300, 2.6, '#ffffff', .95) + cloud(320, 340, 2.2, '#fff7e0', .95) + temple(110, 260, 220, 130, 6, '#fff3d6', '#fffaf0', '#c8a050') + sun(440, 90, 34),
      cloud(220, 330, 2.6, '#ffffff', .95) + pithos(280, B, 1.6, '#d58b52', '#8a4a24', '#2a1e18') + ''.join(P(f'M{250 + i*24} {B-120 - i*30} q-10 -16 6 -20', 'none', '#6e6875', 3) + C(250 + i*24 + 6, B - 146 - i*30, 7, ['#6e6875','#8a6aa8','#5a6a5a'][i%3], op=.8) for i in range(4)) + C(330, B - 270, 10, '#ffe14d', '#d39a00', 2) + C(330, B - 270, 24, '#fff3a0', op=.5),
      ground='grass', pattern='sparkle', note='golden clouds of Olympus and Pandora’s jar')

scene('troy-horse', 'linear-gradient(180deg, #f6b28f 0%, #f9cfae 35%, #fde6cf 70%, #fff4e4 95%)',
      wall(0, B - 10, 420, 150, '#d8c8a8', '#8a7a5a') + tower(60, B - 10, 70, 210, '#d8c8a8', '#8a7a5a') + tower(300, B - 10, 70, 220, '#d8c8a8', '#8a7a5a') + P(f'M170 {B-10} V{B-110} A40 40 0 0 1 250 {B-110} V{B-10}Z', '#5a4636', '#8a7a5a', 2) + moon(480, 80, 22, '#fff4d0'),
      horse(220, B, 1.3) + tent(400, B, 1) + cloud(120, 100, 1, '#ffe6d6'),
      ground='dryGrass', veil=True, note='the walls of Troy and the Wooden Horse')

scene('thermopylae', 'linear-gradient(180deg, #ffd6a0 0%, #ffe8c4 40%, #fff6e2 85%)',
      P(f'M0 {B} L0 60 L80 30 L160 90 L240 70 L300 {B}Z', '#a89a84', '#7a6e5c') + P(f'M40 {B} L60 200 L120 160 L180 220 L200 {B}Z', '#8f8270') + hoplon(300, B - 30, 28, '#d9483b', '#f2b53b', '#7a4a10') + hoplon(360, B - 30, 28, '#d9483b', '#f2b53b', '#7a4a10') + hoplon(420, B - 30, 28, '#d9483b', '#f2b53b', '#7a4a10') + spear(470, B, 180, 4) + E(360, B - 90, 50, 20, '#ffffff', op=.5),
      P(f'M560 {B} L560 40 L470 60 L400 30 L330 100 L280 {B}Z', '#a89a84', '#7a6e5c') + helmet(120, B - 10, 1.4, '#d9a441', '#c8352b') + spear(190, B, 180, -4) + sun(150, 80, 28),
      ground='rock', note='the narrow pass at Thermopylae between mountains and sea')

scene('delphi', 'linear-gradient(180deg, #c5d8e8 0%, #dfe9f1 35%, #f3f4ee 70%, #fbf6e8 95%)',
      P(f'M0 {B} L0 40 L120 20 L220 60 L320 30 L420 80 L420 {B}Z', '#c6b8a2', '#9a8c74') + temple(90, B - 70, 220, 140, 6, '#f6ecd8', '#fffaf0', '#a68a5a', podium=30) + olive(470, B, 1) + E(200, 200, 120, 22, '#ffffff', op=.55),
      P(f'M140 {B} L140 60 L260 30 L380 70 L560 40 L560 {B}Z', '#c6b8a2', '#9a8c74') + tholos(200, B, 160, 120) + P(f'M80 {B} q-10 -40 10 -60 q-20 -20 0 -40', 'none', '#c5c0c8', 6, ' opacity=".7"') + R(60, B - 20, 40, 20, '#a68a5a') + cypress(470, B, 120),
      ground='rock', pattern='mist', veil=True, note='misty Delphi beneath Mount Parnassus')

scene('marathon', 'linear-gradient(180deg, #ffe0a0 0%, #fff0cc 40%, #fbf8e8 85%)',
      sun(110, 90, 36, '#ffc857') + mountain(-40, B - 20, 420, 150, '#c8c0d8') + runner(330, B, 1.6) + olive(460, B, 1),
      mountain(160, B - 20, 420, 140, '#c8c0d8') + hill(f'M220 {B-10} Q380 {B-150} 560 {B-120} V{B}Z', '#c9b48a', '#a68a5a') + temple(380, B - 136, 120, 70, 8) + milestone(160, B, 1.2) + olive(60, B, 1.1),
      ground='road', note='the road from Marathon to Athens')

# ===================== WINTER (the Bruma / Χειμών games, on both sites) =====================
scene('winter-roman', 'linear-gradient(180deg, #8fa6c8 0%, #b9c9df 30%, #dfe7f1 60%, #f4f7fb 90%)',
      mountain(-60, B - 10, 460, 190, '#a9b6cc', snow='#ffffff') + temple(50, B, 250, 190, 6, '#efe6d6', '#fbf7ee', '#8a8f9f', podium=50, roof='#d6dbe6') + snowcap(40, B - 50 - 190*.94 + 2, 270, 12)
      + snowcap(44, B - 50, 262, 8) + fir(360, B, 130) + fir(430, B, 100) + house(470, B, 80, 60, '#efe2cf', '#b8573a', '#8a5a3a') + snowcap(460, B - 60, 100, 10),
      fir(60, B, 120) + fir(120, B, 90) + snowman(220, B, 1.2) + house(290, B, 120, 80, '#efe2cf', '#b8573a', '#8a5a3a', win=2) + snowcap(278, B - 80, 144, 12)
      + mountain(300, B - 10, 320, 160, '#a9b6cc', snow='#ffffff') + fir(470, B, 140) + moon(470, 70, 20, '#fffaf0'),
      ground='snow', pattern='snow', note='a snowy Roman winter')
scene('winter-greek', 'linear-gradient(180deg, #8ea9cf 0%, #b8cbe2 30%, #dfe8f3 60%, #f4f8fc 90%)',
      mountain(-40, B - 10, 480, 220, '#a7b5cf', snow='#ffffff') + hill(f'M0 {B} L40 {B-110} L330 {B-118} L380 {B}Z', '#c9cfdc', '#8f98ad') + temple(60, B - 116, 230, 100, 8, '#f3eee4', '#fbf8f2', '#8a8f9f')
      + snowcap(52, B - 116 - 100*.94 + 2, 246, 10) + snowcap(40, B - 110, 290, 10) + fir(420, B, 120) + fir(490, B, 90),
      fir(50, B, 110) + snowman(150, B, 1.1, '#2f7fc1') + pithos(240, B, 1) + snowcap(222, B - 78, 36, 8) + mountain(250, B - 10, 340, 170, '#a7b5cf', snow='#ffffff') + house(330, B, 120, 80, '#f3ead8', '#d9704a', '#8a5a3a', win=2)
      + snowcap(318, B - 80, 144, 12) + fir(500, B, 130) + moon(110, 70, 20, '#fffaf0'),
      ground='snow', pattern='snow', note='a snowy Greek winter')
