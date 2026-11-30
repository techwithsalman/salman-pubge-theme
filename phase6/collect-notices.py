from pathlib import Path
import concurrent.futures
import hashlib
import json
import urllib.request

ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'reports/third-party-licenses'
OUT.mkdir(parents=True, exist_ok=True)
SOURCES = {
    'next-16.0.11': 'https://raw.githubusercontent.com/vercel/next.js/v16.0.11/license.md',
    'react-52684925': 'https://raw.githubusercontent.com/facebook/react/52684925/LICENSE',
    'three-r187': 'https://raw.githubusercontent.com/mrdoob/three.js/r187/LICENSE',
    'react-three-fiber-9.8.2': 'https://raw.githubusercontent.com/pmndrs/react-three-fiber/v9.8.2/LICENSE',
    'core-js-3.38.1': 'https://raw.githubusercontent.com/zloirock/core-js/v3.38.1/LICENSE',
    'drei-version-unverified': 'https://raw.githubusercontent.com/pmndrs/drei/master/LICENSE',
    'lucide-version-unverified': 'https://raw.githubusercontent.com/lucide-icons/lucide/main/LICENSE',
    'font-intertight': 'https://raw.githubusercontent.com/google/fonts/main/ofl/intertight/OFL.txt',
    'font-caveatbrush': 'https://raw.githubusercontent.com/google/fonts/main/ofl/caveatbrush/OFL.txt',
    'font-anton': 'https://raw.githubusercontent.com/google/fonts/main/ofl/anton/OFL.txt',
    'font-ibmplexmono': 'https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexmono/OFL.txt',
    'font-inter-66647c0bb': 'https://raw.githubusercontent.com/rsms/inter/66647c0bb/LICENSE.txt',
    'font-spacegrotesk': 'https://raw.githubusercontent.com/google/fonts/main/ofl/spacegrotesk/OFL.txt',
    'font-readexpro': 'https://raw.githubusercontent.com/google/fonts/main/ofl/readexpro/OFL.txt',
    'gsap-3.13.0-source-header': 'https://raw.githubusercontent.com/greensock/GSAP/3.13.0/src/gsap-core.js',
}

def fetch(item):
    key, url = item
    request = urllib.request.Request(url, headers={'User-Agent': 'Portfolio-Dependency-Audit/1.0'})
    body = urllib.request.urlopen(request, timeout=30).read()
    text = body.decode('utf-8-sig')
    if key == 'gsap-3.13.0-source-header':
        text = text[:text.index('*/')+2] + '\n'
    (OUT / (key + '.txt')).write_text(text, encoding='utf-8')
    return key, {'url': url, 'sha256Source': hashlib.sha256(body).hexdigest(), 'text': text}

with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
    data = dict(pool.map(fetch, SOURCES.items()))

notices = [
    'THIRD-PARTY NOTICES\nRetrieved from the upstream sources below on 2026-11-30.\n',
    'Scope: identified runtime libraries and the seven font families referenced by the active portfolio CSS. '
    'This file does not grant permission for the original bespoke website code, original photography, videos, '
    'project artwork, or ornamental assets. The downloaded build lacks a package lockfile and original license manifest; '
    'the dependency list is therefore not a complete SBOM. Exact releases of Drei and Lucide could not be recovered. '
    'Their current upstream notices are included for attribution, without asserting a verified version match.\n',
    'GSAP/ScrollTrigger/Observer 3.13.0 uses the GSAP Standard No Charge License, not MIT. '
    'Terms: https://gsap.com/community/standard-license/\n',
]
for key in SOURCES:
    item = data[key]
    notices += ['\n' + '='*72 + '\n' + key + '\nSource: ' + item['url'] + '\n\n', item['text']]

metadata = json.loads((ROOT / 'reports/font-metadata.json').read_text(encoding='utf-8'))
notices.append('\n' + '='*72 + '\nAdditional original copyright strings preserved from packaged WOFF2 name tables\n')
for value in sorted({v for record in metadata for v in record['names']['0']}):
    notices.append(value + '\n')
(ROOT / 'THIRD-PARTY-NOTICES.txt').write_text(''.join(notices), encoding='utf-8')
(ROOT / 'reports/license-sources.json').write_text(json.dumps({k:{x:v[x] for x in ['url','sha256Source']} for k,v in data.items()}, indent=2), encoding='utf-8')
print(f'Wrote {len(data)} source notices and THIRD-PARTY-NOTICES.txt')
