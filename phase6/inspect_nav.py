import re
from pathlib import Path

html = Path('2mcrafters.com/mohamedandaloussi/index.html').read_text(encoding='utf-8')
matches = re.findall(r'class="([^"]*(?:header|nav|logo|menu)[^"]*)"', html, re.I)
for m in sorted(set(matches))[:15]:
    print(m)
