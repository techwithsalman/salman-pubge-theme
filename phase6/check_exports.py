import re
from pathlib import Path

s = Path('2mcrafters.com/_next/static/chunks/bd904a5c.7ce1355f3bdfebab.js').read_text(encoding='utf-8')
idx = s.find('97650:')
sub = s[idx:idx+25000]
m = re.search(r'i\.d\(e,\{(.*?)\}\);', sub, re.DOTALL)
if m:
    exports = dict(re.findall(r'([\w$]+):\(\)=>([\w$]+)', m.group(1)))
    keys = ['_4j', 'V9B', 'G_z', 'uSd', 'eaF', 'YJl', 'bdM', 'Ho_', 'iNn', 'Gu$', 'rKP', 'LoY', 'THS', 'Tap', 'Q1f', 'Pq0', 'jUj', '$p8', 'ZyN', 'HiM', 'nCl', 'dth', '$EB', 'hsX', 'hB5', 'ZLX', 'EZo', 'er$', 'GJx']
    for k in keys:
        print(f'{k}: {exports.get(k)}')
