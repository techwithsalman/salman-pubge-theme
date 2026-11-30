from pathlib import Path

root = Path(__file__).resolve().parent.parent
dest = root / '2mcrafters.com/_next/static/chunks/8734.c7e0a9326b6dad2c.js'

# Use the readable baseline so changes are cleanly repeatable
s = (root / 'phase6/8734.c7e0a9326b6dad2c.js.readable.js').read_text(encoding='utf8')
methods = (root / 'phase6/gallery-environment.js').read_text(encoding='utf8')

# Replace buildRoom() implementation with tactical bunker environment
start = s.index('                buildRoom() {')
end = s.index('                buildEnd() {', start)
s = s[:start] + methods + s[end:]

# Add updateEnvironment call in render loop
s = s.replace(
    'this.updateLights(e), this.renderer.render',
    'this.updateLights(e), this.updateEnvironment(e), this.renderer.render'
)

# Dark tactical bunker scene background and atmospheric fog
s = s.replace('this.scene.background = new i.Q1f("#0a0a0b")', 'this.scene.background = new i.Q1f("#07080a")')
s = s.replace('this.scene.fog = new i.jUj("#0a0a0b", 9, 40)', 'this.scene.fog = new i.jUj("#07080a", 12, 52)')

# Clean natural camera angle matching tactical gallery perspective (curved road centered)
s = s.replace('pitch: -.12', 'pitch: -.04').replace('pitch: -.1', 'pitch: -.04').replace('pitch: -.06', 'pitch: -.04')
s = s.replace('yaw: -.3', 'yaw: -.20').replace('yaw: -.42', 'yaw: -.22').replace('yaw: .72', 'yaw: .18')

# Wildflowers material: clean transparency, no harsh alpha test stippling
s = s.replace(
    'alphaTest: .45,\n                            side: i.$EB,\n                            alphaToCoverage: !0',
    'transparent: !0,\n                            alphaTest: .2,\n                            side: i.$EB,\n                            depthWrite: !1'
)
# Boost flower lighting level so lavender and wildflowers are vibrant
s = s.replace(
    'let i = Math.min(1.1, .1 + this.slots[e.slotA].level * e.weightA + this.slots[e.slotB].level * e.weightB);',
    'let i = Math.min(1.3, .5 + this.slots[e.slotA].level * e.weightA * .6 + this.slots[e.slotB].level * e.weightB * .6);'
)

# Artwork frame lighting and materials
s = s.replace('color: "#ffffff"', 'color: "#ffc266"')
s = s.replace('color: "#1c1c1f"', 'color: "#282b2f"').replace('color: "#efefed"', 'color: "#e8e5dc"')
s = s.replace('t.print.material.color.setScalar(.1 + .9 * e)', 't.print.material.color.setScalar(.55 + .45 * e)')
s = s.replace('t.mat.material.color.setScalar(.86 * (.07 + .93 * e))', 't.mat.material.color.setScalar(.68 + .32 * e)')
s = s.replace('t.label.material.opacity = .3 + .7 * e', 't.label.material.opacity = .82 + .18 * e')

# Warm amber downward lighting wash values
s = s.replace('s.setScalar(.75 * e)', 's.setRGB(.95 * e, .62 * e, .22 * e)')
s = s.replace('s.setScalar(.2 * e)', 's.setRGB(.32 * e, .20 * e, .07 * e)')
s = s.replace('s.setScalar(.55 * e)', 's.setRGB(.65 * e, .40 * e, .15 * e)')
s = s.replace('s.setScalar(.42 * e)', 's.setRGB(.52 * e, .32 * e, .14 * e)')

# End portal warm amber styling
s = (
    s.replace('#f4fffc', '#fff4d0')
     .replace('#cdeee6', '#f2cf8a')
     .replace('#4c8a7f', '#96703b')
     .replace('#16302b', '#382e22')
     .replace('#e8fff9', '#ffe0a8')
     .replace('#3a9283', '#bf8a3b')
     .replace('#2a6f62', '#8c5d2c')
)

dest.write_text(s, encoding='utf8')
print(f'Successfully updated {dest.name} with 100% genuine 3D tactical bunker environment.')
