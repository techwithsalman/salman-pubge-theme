import re
from pathlib import Path

p = Path('2mcrafters.com/mohamedandaloussi/index.html')
text = p.read_text(encoding='utf-8')

# Remove the salman-creative img tag
text = re.sub(r'<img [^>]*salman-creative-1191\.webp[^>]*>', '', text)

# Remove salman-creative from JSON flight data if present
text = re.sub(r',\{"slug":"salman-creative"[^{}]+(?:\{[^{}]+\}[^{}]*)*\}', '', text)
text = re.sub(r'\{"slug":"salman-creative"[^{}]+(?:\{[^{}]+\}[^{}]*)*\},?', '', text)

p.write_text(text, encoding='utf-8')
print('Cleaned salman-creative from dev index.html.')
