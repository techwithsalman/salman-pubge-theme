from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
from pathlib import Path
import random

p = Path('2mcrafters.com/images/salman/theme/environment/wet-asphalt.webp')
im = Image.open(p).convert('RGBA')
w, h = im.size

# We want realistic worn white dashed lane markings along the centerline y = h // 2
overlay = Image.new('RGBA', (w, h), (0, 0, 0, 0))
draw = ImageDraw.Draw(overlay)

# 2 dashes per tile across width w
# Dash 1: x from 0.08*w to 0.42*w
# Dash 2: x from 0.58*w to 0.92*w
line_half_thick = 14  # ~28px wide out of 1024px (~12cm in real scale)
cy = h // 2

dashes = [
    (int(w * 0.08), int(w * 0.42)),
    (int(w * 0.58), int(w * 0.92))
]

for x0, x1 in dashes:
    # Base white/cream paint
    draw.rounded_rectangle([x0, cy - line_half_thick, x1, cy + line_half_thick], radius=3, fill=(235, 230, 220, 210))

# Add realistic wear, chipping, and texture to the paint
noise = Image.new('L', (w, h))
npx = noise.load()
random.seed(42)
for y in range(cy - line_half_thick - 5, cy + line_half_thick + 5):
    for x in range(w):
        # Asphalt grain noise
        npx[x, y] = random.randint(120, 255)

# Mask the overlay with noise to create worn paint edges
ov_r, ov_g, ov_b, ov_a = overlay.split()
# Blend alpha with noise
ov_a = ImageEnhance.Contrast(ov_a).enhance(1.2)
ov_a_px = ov_a.load()
for y in range(cy - line_half_thick - 5, cy + line_half_thick + 5):
    for x in range(w):
        if ov_a_px[x, y] > 0:
            factor = npx[x, y] / 255.0
            # More wear in the center of the dash
            ov_a_px[x, y] = int(ov_a_px[x, y] * factor * 0.85)

overlay.putalpha(ov_a.filter(ImageFilter.GaussianBlur(0.8)))

# Composite onto wet asphalt
final_asphalt = Image.alpha_composite(im, overlay).convert('RGB')
final_asphalt.save('2mcrafters.com/images/salman/theme/environment/wet-asphalt.webp', 'WEBP', quality=95)
final_asphalt.save('2mcrafters.com/images/mohamedandaloussi/gallery/asphalt.webp', 'WEBP', quality=95)
print('Generated realistic dashed wet asphalt texture.')
