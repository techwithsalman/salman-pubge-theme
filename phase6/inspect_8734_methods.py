from pathlib import Path

txt = Path('phase6/8734.c7e0a9326b6dad2c.js.readable.js').read_text(encoding='utf-8')
print('Length:', len(txt))

# Find key methods
import re
methods = re.findall(r'(\b[a-zA-Z0-9_]+\s*\([^)]*\)\s*\{)', txt)
print('Sample methods in 8734:')
for m in methods[:25]:
    if any(k in m for k in ['init', 'render', 'click', 'scroll', 'pointer', 'resize', 'camera', 'build']):
        print(' -', m)
