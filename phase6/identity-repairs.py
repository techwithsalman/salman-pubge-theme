from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parent.parent
CHUNKS = ROOT / '2mcrafters.com/_next/static/chunks'
BACKUP = ROOT / 'phase6/baseline'
changed = []

def replace_once(text, before, after):
    assert text.count(before) == 1, (before[:100], text.count(before))
    return text.replace(before, after, 1)

for path in CHUNKS.rglob('*.js'):
    if path.name.startswith(('877-', '8734.')):
        continue
    original = path.read_text(encoding='utf-8')
    text = original
    # All duplicated personal data modules should stop advertising the original showreels.
    text = re.sub(r'video:"(?:Graphic_designer|IT|meta|editing|photog)\.mp4"', 'video:null', text)

    if path.name == '8447-c2247280dfd2b6a2.js':
        text = replace_once(text,
            'v&&(0,s.jsx)("video",{ref:h,src:"/images/mohamedandaloussi/profile/editing.mp4",poster:"/images/salman/theme/terrain-800.webp",muted:!0,loop:!0,playsInline:!0,preload:"metadata","aria-hidden":"true"})',
            'v&&(0,s.jsx)("img",{src:"/images/salman/theme/terrain-800.webp",alt:"Generated tactical theme artwork",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"},loading:"lazy",decoding:"async"})')
        text = replace_once(text,
            'ed?f?(0,s.jsx)("video",{className:P().media,src:`${I.oF}/${ed.video}`,poster:(0,I.W_)(ed.poster,800),muted:!0,loop:!0,playsInline:!0,autoPlay:!0,preload:"metadata",disablePictureInPicture:!0,"aria-hidden":"true"},ed.video):(0,s.jsx)("img",{className:P().media,src:(0,I.W_)(ed.poster,800),alt:""})',
            'ed?(0,s.jsx)("img",{className:P().media,src:(0,I.W_)(ed.poster,800),alt:"Generated tactical theme artwork",loading:"lazy",decoding:"async"},ed.poster)')

    if path.name == '5911-58f891d622708b1e.js':
        text = replace_once(text, 'src:`${m.oF}/editing.mp4`', 'src:"/images/salman/theme/hero-intro-720.mp4"')
        text = replace_once(text, 'children:"Tanja Marina Bay"', 'children:"Tech With Salman"')
        text = replace_once(text, '"aria-label":e.forge.motion.title,onLoadedMetadata:', '"aria-label":"Generated tactical theme animation",onLoadedMetadata:')

    if path.name == '9682.f0a9df23cad9537c.js':
        for old, new in [('01.jpg-828.webp','salman-hridoy'), ('02.jpg-828.webp','salman-brand'), ('08.jpg-828.webp','salman-furqan')]:
            text = replace_once(text, f'/_img/portfolio/websites/{old}', f'/images/salman/projects/{new}-1191.webp')

    if path.name == 'layout-695d0bbab915b5e1.js':
        text = replace_once(text, 'children:"MA://"', 'children:"SK://"')
        text = replace_once(text,
            '(0,n.jsx)("video",{className:R().cinema,controls:!0,muted:!0,playsInline:!0,preload:"metadata",poster:(0,b.W_)(s.image),"aria-label":t(s.id),children:(0,n.jsx)("source",{src:`${b.oF}/${s.video}`,type:"video/mp4"})},s.id)',
            '(0,n.jsx)("img",{className:R().cinema,src:(0,b.W_)(s.image),alt:`${t(s.id)} — generated theme artwork`,style:{width:"100%",objectFit:"cover"},loading:"lazy",decoding:"async"},s.id)')

    if text != original:
        destination = BACKUP / path.relative_to(ROOT)
        destination.parent.mkdir(parents=True, exist_ok=True)
        if not destination.exists():
            shutil.copy2(path, destination)
        path.write_text(text, encoding='utf-8')
        changed.append(str(path.relative_to(ROOT)))

print('\n'.join(changed))
print(f'Updated {len(changed)} chunks; preserved originals under {BACKUP}')
