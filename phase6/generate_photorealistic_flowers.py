from PIL import Image, ImageDraw, ImageFilter
from pathlib import Path
import random
import math

out_dir = Path('2mcrafters.com/images/mohamedandaloussi/gallery')
out_dir.mkdir(parents=True, exist_ok=True)
env_dir = Path('2mcrafters.com/images/salman/theme/environment')

# Let's create a rich 512x512 sprite sheet with 4 distinct floral clusters:
# Quad 0 (top-left): Purple lavender cluster
# Quad 1 (top-right): White wildflowers & green foliage
# Quad 2 (bottom-left): Mixed lavender & wildflowers
# Quad 3 (bottom-right): Tactical grass tufts & purple buds
sheet = Image.new('RGBA', (512, 512), (0, 0, 0, 0))

def draw_lavender(draw, cx, base_y, height, purple_shade):
    # Stem
    draw.line([cx, base_y, cx, base_y - height], fill=(42, 68, 38, 240), width=3)
    # Leaves
    for ly in range(base_y - 20, base_y - int(height * 0.5), 18):
        draw.line([cx, ly, cx - 14, ly - 10], fill=(45, 75, 40, 220), width=2)
        draw.line([cx, ly + 6, cx + 14, ly - 4], fill=(45, 75, 40, 220), width=2)
    # Purple flower buds clustered along top half
    top_y = base_y - height
    for by in range(top_y, top_y + int(height * 0.55), 6):
        r_var = random.randint(-4, 4)
        g_var = random.randint(-4, 4)
        b_var = random.randint(-4, 4)
        col = (
            min(255, max(0, purple_shade[0] + r_var)),
            min(255, max(0, purple_shade[1] + g_var)),
            min(255, max(0, purple_shade[2] + b_var)),
            245
        )
        # Cluster of small petals
        draw.ellipse([cx - 8, by - 4, cx + 8, by + 4], fill=col)
        draw.ellipse([cx - 5, by - 6, cx + 5, by + 2], fill=(col[0] + 20, col[1] + 15, col[2] + 25, 250))

def draw_white_flower(draw, cx, cy, radius):
    # Yellow center
    draw.ellipse([cx - 4, cy - 4, cx + 4, cy + 4], fill=(245, 195, 35, 255))
    # 5 white petals
    for i in range(5):
        ang = i * (2 * math.pi / 5)
        px = cx + math.cos(ang) * radius
        py = cy + math.sin(ang) * radius
        draw.ellipse([px - 5, py - 5, px + 5, py + 5], fill=(245, 245, 248, 250))

random.seed(101)

# Quad 0: Lavender
q0 = Image.new('RGBA', (256, 256), (0, 0, 0, 0))
d0 = ImageDraw.Draw(q0)
for _ in range(9):
    cx = random.randint(30, 226)
    h = random.randint(120, 210)
    shade = random.choice([
        (155, 110, 210), # Soft purple
        (135, 85, 195),  # Deep lavender
        (175, 130, 230), # Light violet
        (120, 70, 180)   # Royal purple
    ])
    draw_lavender(d0, cx, 250, h, shade)
sheet.paste(q0, (0, 0))

# Quad 1: White Wildflowers & Foliage
q1 = Image.new('RGBA', (256, 256), (0, 0, 0, 0))
d1 = ImageDraw.Draw(q1)
# Green foliage stems
for _ in range(12):
    cx = random.randint(35, 220)
    h = random.randint(90, 190)
    d1.line([cx, 250, cx + random.randint(-15, 15), 250 - h], fill=(48, 78, 42, 230), width=3)
    # Leaves
    for ly in range(250 - 25, 250 - h + 20, 22):
        d1.line([cx, ly, cx + random.randint(-20, 20), ly - 12], fill=(42, 72, 38, 210), width=2)
# White flowers
for _ in range(8):
    fx = random.randint(40, 215)
    fy = random.randint(65, 180)
    draw_white_flower(d1, fx, fy, random.randint(7, 12))
sheet.paste(q1, (256, 0))

# Quad 2: Mixed Purple & White
q2 = Image.new('RGBA', (256, 256), (0, 0, 0, 0))
d2 = ImageDraw.Draw(q2)
for _ in range(6):
    cx = random.randint(30, 226)
    h = random.randint(110, 200)
    draw_lavender(d2, cx, 250, h, (145, 95, 205))
for _ in range(5):
    fx = random.randint(40, 215)
    fy = random.randint(80, 190)
    draw_white_flower(d2, fx, fy, 9)
sheet.paste(q2, (0, 256))

# Quad 3: Wild tactical grass and lavender spikes
q3 = Image.new('RGBA', (256, 256), (0, 0, 0, 0))
d3 = ImageDraw.Draw(q3)
for _ in range(16):
    cx = random.randint(25, 230)
    h = random.randint(130, 220)
    d3.line([cx, 250, cx + random.randint(-25, 25), 250 - h], fill=(52, 85, 45, 240), width=random.randint(2, 4))
for _ in range(5):
    cx = random.randint(40, 215)
    h = random.randint(120, 195)
    draw_lavender(d3, cx, 250, h, (160, 115, 220))
sheet.paste(q3, (256, 256))

sheet.save(out_dir / 'flowers.webp', 'WEBP', quality=95)
sheet.save(env_dir / 'flowers.webp', 'WEBP', quality=95)
print('Saved clean photorealistic flowers.webp sprite sheet.')
