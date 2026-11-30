from pathlib import Path
import re
s=Path('2mcrafters.com/_next/static/chunks/bd904a5c.7ce1355f3bdfebab.js').read_text(encoding='utf8')
exports=dict(re.findall(r'([\w$]+):\(\)=>\s*([\w$]+)',s[:6500]))
for name in ['MeshStandardMaterial','MeshLambertMaterial','AmbientLight','HemisphereLight','DirectionalLight','SphereGeometry','ConeGeometry','CylinderGeometry','PointLight','DodecahedronGeometry','IcosahedronGeometry','TorusGeometry']:
    at=s.find('this.type="'+name+'"')
    classes=list(re.finditer(r'class ([\w$]+) extends',s[:at]))
    cls=classes[-1].group(1)
    print(name,[(k,v) for k,v in exports.items() if v==cls])
