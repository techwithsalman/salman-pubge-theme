from pathlib import Path
import shutil,re
from PIL import Image
root=Path(__file__).resolve().parent.parent
p=root/'2mcrafters.com/_next/static/chunks/8734.c7e0a9326b6dad2c.js'
backup=root/'phase6/baseline'/p.relative_to(root)
backup.parent.mkdir(parents=True,exist_ok=True)
if not backup.exists(): shutil.copy2(p,backup)
# Use the readable baseline so later refinements remain repeatable.
s=(root/'phase6/8734.c7e0a9326b6dad2c.js.readable.js').read_text(encoding='utf8')
methods=(root/'phase6/gallery-environment.js').read_text(encoding='utf8')
start=s.index('                buildRoom() {');end=s.index('                buildEnd() {',start)
s=s[:start]+methods+s[end:]
# Remove the original flowers implementation (new method above takes its place).
start=s.index('                buildFlowers() {',s.index('                label(t, e)'))
end=s.index('                updateLights(t)',start);s=s[:start]+s[end:]
s=s.replace('this.updateLights(e), this.renderer.render','this.updateLights(e), this.updateEnvironment(e), this.renderer.render')
s=s.replace('pitch: -.12','pitch: .025').replace('pitch: -.1','pitch: .01').replace('pitch: -.06','pitch: .02')
s=s.replace('color: "#ffffff"','color: "#ffd19a"')
s=s.replace('color: "#1c1c1f"','color: "#655d49"').replace('color: "#efefed"','color: "#c9c1aa"')
s=s.replace('t.print.material.color.setScalar(.1 + .9 * e)','t.print.material.color.setScalar(.58 + .42 * e)')
s=s.replace('t.mat.material.color.setScalar(.86 * (.07 + .93 * e))','t.mat.material.color.setScalar(.7 + .3 * e)')
s=s.replace('t.label.material.opacity = .3 + .7 * e','t.label.material.opacity = .78 + .22 * e')
s=s.replace('s.setScalar(.75 * e)','s.setRGB(.75 * e,.40 * e,.14 * e)')
s=s.replace('s.setScalar(.2 * e)','s.setRGB(.2 * e,.12 * e,.055 * e)')
s=s.replace('s.setScalar(.55 * e)','s.setRGB(.55 * e,.31 * e,.12 * e)')
s=s.replace('s.setScalar(.42 * e)','s.setRGB(.42 * e,.27 * e,.13 * e)')
# The portal remains, but its color belongs to the same amber environment.
s=s.replace('#f4fffc','#fff2c9').replace('#cdeee6','#efc57f').replace('#4c8a7f','#8c6835').replace('#16302b','#332c21').replace('#e8fff9','#ffda9e').replace('#3a9283','#b58035').replace('#2a6f62','#805527')
p.write_text(s,encoding='utf8')
out=root/'2mcrafters.com/images/salman/theme/environment'
out.mkdir(exist_ok=True)
Image.open(r'C:\Users\HP\.codex\generated_images\01a22b3a-b540-7fd1-842d-8180e1f65ba3\exec-4258d8d3-6e7a-4b27-a613-fff4433c158a.png').save(out/'weathered-concrete.webp',quality=88)
css=root/'2mcrafters.com/theme/pubg.css'
text=css.read_text(encoding='utf8')
if 'Phase 6 outdoor' not in text:
    text+='\n/* Phase 6 outdoor: all gallery scenery is rendered by Three.js. */\n#gallery[data-in=true] .PrintGallery_pin__BDW1E{background:#647480;background-image:none}\n.PrintGallery_caption__uMeev{text-shadow:0 2px 18px rgba(0,0,0,.75)}\n'
    css.write_text(text,encoding='utf8')
print('Updated interactive outdoor gallery renderer and local material assets.')
