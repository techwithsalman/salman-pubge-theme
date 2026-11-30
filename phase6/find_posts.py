from pathlib import Path
import re

txt = Path('2mcrafters.com/_next/static/chunks/877-1993aea5864591d4.js').read_text(encoding='utf-8')
matches = re.findall(r'title:\s*"([^"]+)"', txt)
print('Found titles:', len(matches))
for t in matches[:10]:
    print(' -', t)

# Also check posts array in 8447 or 8734
for p in Path('2mcrafters.com/_next/static/chunks').glob('*.js'):
    t = p.read_text(encoding='utf-8')
    if 'Engineering workshop' in t:
        print('Engineering workshop found in:', p.name)
