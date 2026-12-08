import os, sys
from parts import svg
from scenes import S, grounds, patterns, W, H
out = sys.argv[1]
img = os.path.join(out, 'img'); os.makedirs(img, exist_ok=True)
for k, v in grounds().items(): open(f'{img}/ground-{k}.svg', 'w').write(v)
for k, v in patterns().items(): open(f'{img}/pattern-{k}.svg', 'w').write(v)
BASE = '''/* Scene backgrounds for the game pages (not the homepages).
   Each game page links ONE scene file, e.g.
     <link rel="stylesheet" href="../shared/scenes/pompeii.css">
   as the last stylesheet in its <head>. The scene file imports this one.
   The scenery is fixed behind the page: a sky, a picture on the left and the
   right edge, and a strip of ground along the bottom. Darker, moodier scenes
   add a pale "veil" down the middle, so text never sits on a dark patch.
   The pictures are made by the scripts in tools/; see tools/README.md. */
body::before {
  content: ''; position: fixed; inset: 0; z-index: -1; pointer-events: none;
  --scene-h: min(58vh, 460px);
  background:
    var(--scene-veil, linear-gradient(transparent, transparent)),
    var(--scene-ground) left bottom / auto calc(var(--scene-h) * .152) repeat-x,
    var(--scene-left) left bottom / auto var(--scene-h) no-repeat,
    var(--scene-right) right bottom / auto var(--scene-h) no-repeat,
    var(--scene-pattern, linear-gradient(transparent, transparent)),
    var(--scene-sky);
}
body { background: var(--scene-base, #fff8e8); }
/* let the scene glow faintly through the panels; the text stays on near-white */
.panel, body > main > .card {
  background-color: rgba(255, 255, 255, .94);
  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
}
/* the old hills-and-temple strip is replaced by the scene */
body::after { display: none; }
@media (max-width: 760px) {
  body::before { --scene-h: min(38vh, 300px); }
}
@media print {
  body::before { display: none; }
  body { background: #fff; }
}
'''
open(f'{out}/base.css', 'w').write(BASE)
VEIL = 'linear-gradient(90deg, transparent 0, transparent calc(50% - 640px), rgba(255, 250, 240, .7) calc(50% - 520px), rgba(255, 250, 240, .7) calc(50% + 520px), transparent calc(50% + 640px))'
for name, s in S.items():
    open(f'{img}/{name}-l.svg', 'w').write(svg(W, H, s['left']))
    open(f'{img}/{name}-r.svg', 'w').write(svg(W, H, s['right']))
    lines = [f'/* Scene: {s["note"]} */', '@import url("base.css");', ':root {',
             f'  --scene-sky: {s["sky"]};',
             f'  --scene-left: url("img/{name}-l.svg");',
             f'  --scene-right: url("img/{name}-r.svg");',
             f'  --scene-ground: url("img/ground-{s["ground"]}.svg");']
    if s['pattern']: lines.append(f'  --scene-pattern: url("img/pattern-{s["pattern"]}.svg") 0 0 / auto repeat;')
    if s['veil']: lines.append(f'  --scene-veil: {VEIL};')
    lines.append('}')
    open(f'{out}/{name}.css', 'w').write('\n'.join(lines) + '\n')
print('built', len(S))
