import math
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageEnhance

brain_dir = Path(r'C:\Users\HP\.gemini\antigravity\brain\1a70a357-24f1-4c77-a4b7-bbc674c84671')
ref_img_path = brain_dir / '.user_uploaded' / 'media_1796024377101_eed97436.jpg'

out_dir = Path(r'c:\Users\HP\Downloads\salman-pubge-theme-main\2mcrafters.com\images\salman\theme\environment')
out_dir.mkdir(parents=True, exist_ok=True)

concrete_src = brain_dir / 'dark_bunker_concrete_seamless_v2_1796024774089.jpg'
asphalt_src = brain_dir / 'wet_asphalt_road_texture_1796024863874.jpg'

# 1. Concrete textures
concrete_img = Image.open(concrete_src).convert('RGB')
# Tone to rich dark weathered bunker concrete
concrete_dark = ImageEnhance.Brightness(concrete_img).enhance(0.72)
concrete_dark = ImageEnhance.Contrast(concrete_dark).enhance(1.15)
concrete_dark.save(out_dir / 'bunker-concrete.webp', 'WEBP', quality=92)
print('Saved bunker-concrete.webp')

# Helper: Normal map
def create_normal_map(img, strength=2.2):
    gray = img.convert('L')
    w, h = gray.size
    px = gray.load()
    norm = Image.new('RGB', (w, h))
    npx = norm.load()
    for y in range(h):
        yp = (y - 1) % h
        yn = (y + 1) % h
        for x in range(w):
            xp = (x - 1) % w
            xn = (x + 1) % w
            tl = px[xp, yp]; l = px[xp, y]; bl = px[xp, yn]
            tr = px[xn, yp]; r = px[xn, y]; br = px[xn, yn]
            t  = px[x, yp];  b = px[x, yn]
            dx = (tr + 2 * r + br) - (tl + 2 * l + bl)
            dy = (bl + 2 * b + br) - (tl + 2 * t + tr)
            nx = -dx * strength / 255.0
            ny = -dy * strength / 255.0
            nz = 1.0
            l_vec = math.sqrt(nx * nx + ny * ny + nz * nz)
            nx /= l_vec; ny /= l_vec; nz /= l_vec
            npx[x, y] = (int((nx * 0.5 + 0.5) * 255), int((ny * 0.5 + 0.5) * 255), int((nz * 0.5 + 0.5) * 255))
    return norm

# Helper: Roughness map
def create_roughness_map(img, min_r=0.4, max_r=0.92, invert=False):
    gray = img.convert('L')
    w, h = gray.size
    px = gray.load()
    rough = Image.new('L', (w, h))
    rpx = rough.load()
    for y in range(h):
        for x in range(w):
            val = px[x, y] / 255.0
            if invert: val = 1.0 - val
            val = min_r + val * (max_r - min_r)
            rpx[x, y] = int(val * 255)
    return rough

concrete_normal = create_normal_map(concrete_dark, strength=2.0)
concrete_normal.save(out_dir / 'bunker-concrete-normal.webp', 'WEBP', quality=88)

concrete_rough = create_roughness_map(concrete_dark, min_r=0.65, max_r=0.95)
concrete_rough.save(out_dir / 'bunker-concrete-roughness.webp', 'WEBP', quality=88)
print('Saved concrete normal & roughness.')

# 2. Asphalt textures
asphalt_img = Image.open(asphalt_src).convert('RGB')
asphalt_dark = ImageEnhance.Brightness(asphalt_img).enhance(0.68)
asphalt_dark = ImageEnhance.Contrast(asphalt_dark).enhance(1.2)

# Create road version with worn dashed white center lines
# The road is mapped along the curve. If asphalt is 1024x512 or 1024x1024,
# y=0 is outer/inner edge, y=h/2 is center.
road_img = asphalt_dark.copy()
draw = ImageDraw.Draw(road_img)
w, h = road_img.size
center_y = h // 2
dash_length = 90
gap_length = 70
dash_total = dash_length + gap_length
for x in range(0, w, dash_total):
    x_end = min(w, x + dash_length)
    # Worn white line with slight transparency/feathering
    for dy in range(-4, 5):
        alpha = int(210 * (1.0 - abs(dy) / 5.0))
        draw.line([(x, center_y + dy), (x_end, center_y + dy)], fill=(225, 222, 212))

# Add worn road aggregate noise to line
road_img = ImageEnhance.Color(road_img).enhance(0.9)
road_img.save(out_dir / 'wet-asphalt.webp', 'WEBP', quality=92)

asphalt_normal = create_normal_map(asphalt_dark, strength=2.5)
asphalt_normal.save(out_dir / 'wet-asphalt-normal.webp', 'WEBP', quality=88)

# Roughness for wet asphalt: lower roughness (0.28 - 0.65) so it has that gorgeous warm specular reflection!
asphalt_rough = create_roughness_map(asphalt_dark, min_r=0.28, max_r=0.62)
asphalt_rough.save(out_dir / 'wet-asphalt-roughness.webp', 'WEBP', quality=88)
print('Saved wet asphalt textures.')

# 3. Curb Hazard: 45 degree alternating yellow and black stripes
curb_w, curb_h = 512, 128
curb = Image.new('RGB', (curb_w, curb_h), '#1c1e22')
c_draw = ImageDraw.Draw(curb)
stripe_w = 42
for x in range(-curb_h * 2, curb_w + curb_h * 2, stripe_w * 2):
    c_draw.polygon([
        (x, 0),
        (x + stripe_w, 0),
        (x + stripe_w + curb_h, curb_h),
        (x + curb_h, curb_h)
    ], fill=(225, 168, 18)) # Rich PUBG yellow
# Edge bevels
for i in range(4):
    c_draw.line([(0, i), (curb_w, i)], fill=(240, 240, 240))
    c_draw.line([(0, curb_h - 1 - i), (curb_w, curb_h - 1 - i)], fill=(10, 10, 12))
curb = ImageEnhance.Contrast(curb).enhance(1.1)
curb.save(out_dir / 'curb-hazard.webp', 'WEBP', quality=90)

curb_normal = create_normal_map(curb, strength=2.0)
curb_normal.save(out_dir / 'curb-hazard-normal.webp', 'WEBP', quality=85)

# 4. Hazard stripes band for arch
haz_w, haz_h = 1024, 128
haz = Image.new('RGB', (haz_w, haz_h), '#18191c')
h_draw = ImageDraw.Draw(haz)
stripe_w = 48
for x in range(-haz_h * 2, haz_w + haz_h * 2, stripe_w * 2):
    h_draw.polygon([
        (x, 0),
        (x + stripe_w, 0),
        (x + stripe_w + haz_h, haz_h),
        (x + haz_h, haz_h)
    ], fill=(225, 168, 18))
haz.save(out_dir / 'hazard-stripes.webp', 'WEBP', quality=90)

# 5. Industrial ribbed ceiling
ceil_w, ceil_h = 1024, 512
ceil = Image.new('RGB', (ceil_w, ceil_h), '#101114')
ceil_draw = ImageDraw.Draw(ceil)
for y in range(0, ceil_h, 64):
    ceil_draw.line([(0, y), (ceil_w, y)], fill='#050607', width=4)
    ceil_draw.line([(0, y + 2), (ceil_w, y + 2)], fill='#22242a', width=2)
    for x in range(32, ceil_w, 64):
        ceil_draw.ellipse([x - 2, y + 8, x + 2, y + 12], fill='#30333a')
ceil.save(out_dir / 'ceiling-industrial.webp', 'WEBP', quality=90)

print('Base materials generated successfully.')
