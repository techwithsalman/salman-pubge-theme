from pathlib import Path

txt = Path('2mcrafters.com/_next/static/chunks/8447-c2247280dfd2b6a2.js').read_text(encoding='utf-8')
idx = txt.find('r.observe(e)')
print(txt[idx-1000:idx-400])
