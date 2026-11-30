import math
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageEnhance

brain_dir = Path(r'C:\Users\HP\.gemini\antigravity\brain\1a70a357-24f1-4c77-a4b7-bbc674c84671')
ref_img_path = brain_dir / '.user_uploaded' / 'media_1796024377101_eed97436.jpg'
ref_img = Image.open(ref_img_path).convert('RGBA')

out_dir = Path(r'c:\Users\HP\Downloads\salman-pubge-theme-main\2mcrafters.com\images\salman\theme\environment')
out_dir.mkdir(parents=True, exist_ok=True)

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

# 1. Industrial Ceiling Texture
ceil_src = brain_dir / 'dark_industrial_metal_ceiling_texture_1796024930705.jpg'
if ceil_src.exists():
    c_img = Image.open(ceil_src).convert('RGB')
    c_dark = ImageEnhance.Brightness(c_img).enhance(0.55)
    c_dark = ImageEnhance.Contrast(c_dark).enhance(1.25)
    c_dark.save(out_dir / 'ceiling-industrial.webp', 'WEBP', quality=90)
    create_normal_map(c_dark, strength=2.2).save(out_dir / 'ceiling-industrial-normal.webp', 'WEBP', quality=85)
    create_roughness_map(c_dark, min_r=0.6, max_r=0.95).save(out_dir / 'ceiling-industrial-roughness.webp', 'WEBP', quality=85)
    print('Processed ceiling texture.')

# 2. Wooden Supply Crate Texture
crate_src = brain_dir / 'military_wooden_supply_crate_texture_1796024941248.jpg'
if crate_src.exists():
    cr_img = Image.open(crate_src).convert('RGB')
    cr_img = ImageEnhance.Brightness(cr_img).enhance(0.85)
    cr_img = ImageEnhance.Contrast(cr_img).enhance(1.15)
    cr_img.save(out_dir / 'crate-wood.webp', 'WEBP', quality=90)
    create_normal_map(cr_img, strength=2.0).save(out_dir / 'crate-wood-normal.webp', 'WEBP', quality=85)
    create_roughness_map(cr_img, min_r=0.6, max_r=0.95).save(out_dir / 'crate-wood-roughness.webp', 'WEBP', quality=85)
    print('Processed crate texture.')

# 3. Airdrop Container Texture
airdrop_src = brain_dir / 'red_container_blue_tarp_1796024950896.jpg'
if airdrop_src.exists():
    ad_img = Image.open(airdrop_src).convert('RGB')
    ad_img = ImageEnhance.Brightness(ad_img).enhance(0.82)
    ad_img = ImageEnhance.Contrast(ad_img).enhance(1.2)
    ad_img.save(out_dir / 'airdrop-container.webp', 'WEBP', quality=90)
    create_normal_map(ad_img, strength=2.5).save(out_dir / 'airdrop-container-normal.webp', 'WEBP', quality=85)
    create_roughness_map(ad_img, min_r=0.4, max_r=0.88).save(out_dir / 'airdrop-container-roughness.webp', 'WEBP', quality=85)
    print('Processed airdrop texture.')

# 4. Decals extracted with high clarity from Reference Image 2

# A. PUBG Logo Decal
# Coordinates in ref_img: x: 28 to 128, y: 140 to 240
pubg_crop = ref_img.crop((26, 138, 130, 246))
# Upscale 2x with Lanczos for smooth crisp stencil edges
pubg_large = pubg_crop.resize((pubg_crop.width * 3, pubg_crop.height * 3), Image.Resampling.LANCZOS)
# Create alpha mask from yellow stencil
pw, ph = pubg_large.size
p_alpha = Image.new('L', (pw, ph))
p_rgb = pubg_large.convert('RGB')
px = p_rgb.load()
pa = p_alpha.load()
for y in range(ph):
    for x in range(pw):
        r, g, b = px[x, y]
        # Yellow stencil test: high r and g, lower b
        yellow = (r * 0.6 + g * 0.5) - b * 0.45
        if yellow > 68:
            pa[x, y] = min(255, int((yellow - 68) * 4.5))
        else:
            pa[x, y] = 0
# Smooth mask slightly
p_alpha = p_alpha.filter(ImageFilter.GaussianBlur(0.8))
pubg_decal = Image.new('RGBA', (pw, ph), (230, 172, 22, 255))
pubg_decal.putalpha(p_alpha)
pubg_decal.save(out_dir / 'decal-pubg-logo.webp', 'WEBP', quality=95)
print('Saved decal-pubg-logo.webp')

# B. Soldier Stencil Decal
# Coordinates in ref_img: x: 0 to 155, y: 310 to 520
soldier_crop = ref_img.crop((0, 310, 155, 520))
sw, sh = soldier_crop.size
soldier_large = soldier_crop.resize((sw * 3, sh * 3), Image.Resampling.LANCZOS)
sw, sh = soldier_large.size
s_alpha = Image.new('L', (sw, sh))
s_rgb = soldier_large.convert('RGB')
spx = s_rgb.load()
spa = s_alpha.load()
for y in range(sh):
    for x in range(sw):
        r, g, b = spx[x, y]
        # Distressed white/gray spray paint stencil
        bright = (r + g + b) / 3.0
        # Check against dark background (wall is ~30-50 brightness)
        if bright > 58:
            spa[x, y] = min(240, int((bright - 58) * 3.8))
        else:
            spa[x, y] = 0
s_alpha = s_alpha.filter(ImageFilter.GaussianBlur(0.6))
soldier_decal = Image.new('RGBA', (sw, sh), (200, 205, 210, 255))
soldier_decal.putalpha(s_alpha)
soldier_decal.save(out_dir / 'decal-soldier-stencil.webp', 'WEBP', quality=95)
print('Saved decal-soldier-stencil.webp')

# C. "WINNER WINNER CHICKEN DINNER" Decal
# Coordinates in ref_img: x: 885 to 1024, y: 140 to 360
chk_crop = ref_img.crop((885, 140, 1024, 360))
cw, ch = chk_crop.size
chk_large = chk_crop.resize((cw * 3, ch * 3), Image.Resampling.LANCZOS)
cw, ch = chk_large.size
c_alpha = Image.new('L', (cw, ch))
c_rgb = chk_large.convert('RGB')
cpx = c_rgb.load()
cpa = c_alpha.load()
for y in range(ch):
    for x in range(cw):
        r, g, b = cpx[x, y]
        # Gold/yellow stencil text
        score = (r * 0.6 + g * 0.5) - b * 0.35
        # Top word 'WINNER' is distressed white/silver, bottom 'CHICKEN DINNER' is gold
        white_score = min(r, g, b)
        if score > 55 or white_score > 70:
            val = max((score - 55) * 4.2, (white_score - 70) * 4.0)
            cpa[x, y] = min(255, int(val))
        else:
            cpa[x, y] = 0
c_alpha = c_alpha.filter(ImageFilter.GaussianBlur(0.8))
# Use tinted colors from the original crop
chk_decal = chk_large.copy()
chk_decal.putalpha(c_alpha)
chk_decal.save(out_dir / 'decal-chicken-dinner.webp', 'WEBP', quality=95)
print('Saved decal-chicken-dinner.webp')

# D. Parachute & Cargo Aircraft Silhouette Stencil
# Coordinates in ref_img: x: 530 to 800, y: 15 to 260
para_crop = ref_img.crop((530, 15, 800, 260))
pw, ph = para_crop.size
para_large = para_crop.resize((pw * 2, ph * 2), Image.Resampling.LANCZOS)
pw, ph = para_large.size
p_alpha = Image.new('L', (pw, ph))
p_rgb = para_large.convert('RGB')
ppx = p_rgb.load()
ppa = p_alpha.load()
for y in range(ph):
    for x in range(pw):
        r, g, b = ppx[x, y]
        bright = (r + g + b) / 3.0
        if bright > 55:
            ppa[x, y] = min(230, int((bright - 55) * 4.0))
        else:
            ppa[x, y] = 0
p_alpha = p_alpha.filter(ImageFilter.GaussianBlur(0.6))
para_decal = Image.new('RGBA', (pw, ph), (185, 190, 195, 255))
para_decal.putalpha(p_alpha)
para_decal.save(out_dir / 'decal-parachute-stencil.webp', 'WEBP', quality=95)
print('Saved decal-parachute-stencil.webp')

# 5. Realistic Roadside Flowers (lavender purple flowers, white wildflowers, tactical grass tufts)
# Image 2 has lovely lavender and white flowers growing along the base of the curbs.
# Let's extract flower clusters from ref_img around curb planter areas (x: 145-255, y: 420-530)
fl_crop1 = ref_img.crop((145, 420, 265, 520)) # Lavender flowers on left curb
fl_crop2 = ref_img.crop((680, 360, 890, 485)) # Flowers along right curb

# Let's build a rich 512x512 flower texture sprite sheet with clean alpha
fl_sheet = Image.new('RGBA', (512, 512), (0, 0, 0, 0))

# Sub-quad 0: Lavender cluster
q0 = fl_crop1.resize((256, 256), Image.Resampling.LANCZOS)
q0_rgb = q0.convert('RGB')
q0_a = Image.new('L', (256, 256))
px0 = q0_rgb.load(); pa0 = q0_a.load()
for y in range(256):
    for x in range(256):
        r, g, b = px0[x, y]
        # Flowers are purple (high r & b), white (high r,g,b), or green (high g)
        # Background road/wall is dark grey (<40)
        is_purple = (b > 50 and r > 45 and b > g * 0.9)
        is_green = (g > 45 and g > b * 0.95)
        is_white = (r > 75 and g > 75 and b > 75)
        if is_purple or is_green or is_white:
            pa0[x, y] = min(255, int(max(r, g, b) * 2.2))
        else:
            pa0[x, y] = 0
q0.putalpha(q0_a.filter(ImageFilter.GaussianBlur(0.7)))
fl_sheet.paste(q0, (0, 0))

# Sub-quad 1: Right flower & grass cluster
q1 = fl_crop2.crop((0, 0, 105, 125)).resize((256, 256), Image.Resampling.LANCZOS)
q1_rgb = q1.convert('RGB')
q1_a = Image.new('L', (256, 256))
px1 = q1_rgb.load(); pa1 = q1_a.load()
for y in range(256):
    for x in range(256):
        r, g, b = px1[x, y]
        if max(r, g, b) > 55 and (b > g * 0.85 or g > b * 0.9 or (r > 70 and g > 70)):
            pa1[x, y] = min(255, int(max(r, g, b) * 2.3))
        else:
            pa1[x, y] = 0
q1.putalpha(q1_a.filter(ImageFilter.GaussianBlur(0.7)))
fl_sheet.paste(q1, (256, 0))

# Sub-quad 2 & 3: Additional wildflower clusters
fl_sheet.paste(q0.transpose(Image.FLIP_LEFT_RIGHT), (0, 256))
fl_sheet.paste(q1.transpose(Image.FLIP_LEFT_RIGHT), (256, 256))

fl_sheet.save(out_dir / 'flowers.webp', 'WEBP', quality=92)
print('Saved flowers.webp sprite sheet.')

# 6. Tactical Ground Lamp Texture / Sprite
lamp_w, lamp_h = 128, 256
lamp = Image.new('RGBA', (lamp_w, lamp_h), (0, 0, 0, 0))
l_draw = ImageDraw.Draw(lamp)
# Cylinder body: dark metal base, warm amber glowing core, metal top cap
l_draw.rectangle([44, 180, 84, 250], fill=(35, 37, 40, 255)) # base
l_draw.rectangle([48, 80, 80, 180], fill=(255, 175, 45, 255)) # glowing amber glass
l_draw.rectangle([42, 65, 86, 80], fill=(45, 48, 52, 255)) # cap
# Glow halo
lamp = lamp.filter(ImageFilter.GaussianBlur(0.5))
lamp.save(out_dir / 'tactical-ground-lamp.webp', 'WEBP', quality=95)
print('Saved tactical-ground-lamp.webp')

# 7. Level 3 Spetsnaz Helmet foreground prop sprite / cutout
# From ref_img crate crop
helmet_crop = ref_img.crop((18, 575 - 250, 85, 575 - 195)) # in h=576: y is around 325 to 385
helmet_crop = ref_img.crop((15, 330, 82, 385))
helmet_crop = helmet_crop.resize((128, 110), Image.Resampling.LANCZOS)
helmet_crop.save(out_dir / 'prop-helmet.webp', 'WEBP', quality=95)

print('All tactical materials, PBR textures, and decals successfully generated.')
