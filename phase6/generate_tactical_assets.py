import math
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageEnhance

root = Path(__file__).resolve().parent.parent
env_dir = root / '2mcrafters.com/images/salman/theme/environment'
env_dir.mkdir(parents=True, exist_ok=True)

# Helper to compute a normal map from a grayscale bump map
def create_normal_map(bump_img, strength=2.0):
    gray = bump_img.convert('L')
    w, h = gray.size
    pixels = gray.load()
    normal_img = Image.new('RGB', (w, h))
    normal_pixels = normal_img.load()
    
    for y in range(h):
        y_prev = (y - 1) % h
        y_next = (y + 1) % h
        for x in range(w):
            x_prev = (x - 1) % w
            x_next = (x + 1) % w
            
            # Sobel filter
            # [ -1  0  1 ]
            # [ -2  0  2 ]
            # [ -1  0  1 ]
            tl = pixels[x_prev, y_prev]
            l  = pixels[x_prev, y]
            bl = pixels[x_prev, y_next]
            tr = pixels[x_next, y_prev]
            r  = pixels[x_next, y]
            br = pixels[x_next, y_next]
            t  = pixels[x, y_prev]
            b  = pixels[x, y_next]
            
            dx = (tr + 2 * r + br) - (tl + 2 * l + bl)
            dy = (bl + 2 * b + br) - (tl + 2 * t + tr)
            
            # Normalize vector (dx, dy, dz)
            # Three.js tangent space normal: R=x, G=y, B=z
            nx = -dx * strength / 255.0
            ny = -dy * strength / 255.0
            nz = 1.0
            length = math.sqrt(nx * nx + ny * ny + nz * nz)
            nx /= length
            ny /= length
            nz /= length
            
            # Map [-1, 1] to [0, 255]
            normal_pixels[x, y] = (
                int((nx * 0.5 + 0.5) * 255),
                int((ny * 0.5 + 0.5) * 255),
                int((nz * 0.5 + 0.5) * 255)
            )
    return normal_img

# Helper to compute roughness map
def create_roughness_map(bump_img, min_roughness=0.35, max_roughness=0.95, invert=False):
    gray = bump_img.convert('L')
    w, h = gray.size
    pixels = gray.load()
    rough_img = Image.new('L', (w, h))
    rough_pixels = rough_img.load()
    
    for y in range(h):
        for x in range(w):
            val = pixels[x, y] / 255.0
            if invert:
                val = 1.0 - val
            r = min_roughness + val * (max_roughness - min_roughness)
            rough_pixels[x, y] = int(r * 255)
    return rough_img

# 1. Curb hazard texture: alternating yellow and dark charcoal stripes angled at 45 degrees
def generate_curb_hazard(w=512, h=128):
    img = Image.new('RGB', (w, h), '#1c1d1f')
    draw = ImageDraw.Draw(img)
    stripe_w = 40
    yellow = (212, 160, 23)
    dark = (28, 29, 31)
    
    for x in range(-h * 2, w + h * 2, stripe_w * 2):
        # Draw angled yellow stripe
        draw.polygon([
            (x, 0),
            (x + stripe_w, 0),
            (x + stripe_w + h, h),
            (x + h, h)
        ], fill=yellow)
        
    # Add subtle grime, bevel and noise
    # Top bevel (lighter) and bottom bevel (darker)
    for i in range(4):
        draw.line([(0, i), (w, i)], fill=(255, 255, 255, int(40 - i * 8)))
        draw.line([(0, h - 1 - i), (w, h - 1 - i)], fill=(0, 0, 0, int(60 - i * 12)))
        
    return img

# 2. Hazard stripes band: yellow and black 45-degree diagonal stripes
def generate_hazard_stripes(w=1024, h=128):
    img = Image.new('RGB', (w, h), '#18191a')
    draw = ImageDraw.Draw(img)
    stripe_w = 48
    yellow = (220, 165, 20)
    for x in range(-h * 2, w + h * 2, stripe_w * 2):
        draw.polygon([
            (x, 0),
            (x + stripe_w, 0),
            (x + stripe_w + h, h),
            (x + h, h)
        ], fill=yellow)
    return img

# 3. Industrial ribbed ceiling texture
def generate_ceiling_texture(w=1024, h=1024):
    img = Image.new('RGB', (w, h), '#121315')
    draw = ImageDraw.Draw(img)
    # Horizontal panel ribs and seams
    rib_spacing = 64
    for y in range(0, h, rib_spacing):
        draw.line([(0, y), (w, y)], fill='#090a0b', width=3)
        draw.line([(0, y + 1), (w, y + 1)], fill='#1c1e22', width=1)
        # Add rivet details along panel seams
        for x in range(32, w, 64):
            draw.ellipse([x - 2, y + 6, x + 2, y + 10], fill='#25282d')
    return img

print('Tactical generator functions defined.')
