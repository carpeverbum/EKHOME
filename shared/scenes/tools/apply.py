import re, sys
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mapping import MAP
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../')
for page, sc in MAP.items():
    f = root + page + '/index.html'
    t = open(f, encoding='utf-8').read()
    t = re.sub(r'\n?<link rel="stylesheet" href="[./]*shared/scenes/[^"]+">', '', t)
    up = '../' * (page.count('/') + 1)
    link = f'<link rel="stylesheet" href="{up}shared/scenes/{sc}.css">'
    assert t.count('</head>') == 1, f
    t = t.replace('</head>', link + '\n</head>')
    open(f, 'w', encoding='utf-8').write(t)
print('ok')
