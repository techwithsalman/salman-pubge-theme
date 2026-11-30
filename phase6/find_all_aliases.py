import re
from pathlib import Path

s = Path('2mcrafters.com/_next/static/chunks/bd904a5c.7ce1355f3bdfebab.js').read_text(encoding='utf-8')
idx = s.find('97650:')
sub = s[idx:idx+15000]
m2 = re.search(r'i\.d\(e,\{(.*?)\}\);', sub, re.DOTALL)
export_block = m2.group(1) if m2 else ''
exports = dict(re.findall(r'([\w$]+):\(\)=>([\w$]+)', export_block))
print(f'Total exports found: {len(exports)}')

targets = [
    'MeshStandardMaterial', 'MeshLambertMaterial', 'MeshBasicMaterial', 'MeshPhysicalMaterial',
    'AmbientLight', 'DirectionalLight', 'PointLight', 'SpotLight', 'RectAreaLight', 'HemisphereLight',
    'BoxGeometry', 'CylinderGeometry', 'SphereGeometry', 'PlaneGeometry', 'RingGeometry', 'TorusGeometry',
    'TubeGeometry', 'BufferGeometry', 'Group', 'Mesh', 'InstancedMesh',
    'TextureLoader', 'CanvasTexture', 'Texture', 'Color', 'Fog', 'FogExp2',
    'Vector2', 'Vector3', 'Matrix4', 'Quaternion', 'Euler'
]

for name in targets:
    at = s.find('this.type="' + name + '"')
    if at != -1:
        before = s[max(0, at-500):at]
        classes = list(re.finditer(r'(?:class|function)\s+([\w$]+)', before))
        if classes:
            var_name = classes[-1].group(1)
            mapped = [k for k, v in exports.items() if v == var_name]
            print(f'{name:22} -> {var_name:6} -> {mapped}')

# Let's check constants
for k, v in exports.items():
    if v in ['A', 'm', 'i', 'hB5', 'hsX', 'EZo', 'er$', 'GJx', 'Vnu']:
        print(f'Key constant/class {k} -> {v}')
