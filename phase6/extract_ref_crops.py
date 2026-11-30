from PIL import Image, ImageFilter, ImageOps, ImageEnhance
import os

ref_path = r'C:/Users/HP/.gemini/antigravity/brain/1a70a357-24f1-4c77-a4b7-bbc674c84671/.user_uploaded/media_1796024377101_eed97436.jpg'
ref = Image.open(ref_path).convert('RGBA')
w, h = ref.size
print('Loaded ref:', w, h)

out_dir = '2mcrafters.com/images/salman/theme/environment'
os.makedirs(out_dir, exist_ok=True)

# 1. Soldier stencil on left wall: approx (10, 310, 150, 480)
soldier_crop = ref.crop((0, 300, 160, 520))
soldier_crop.save(os.path.join(out_dir, 'ref_soldier_crop.png'))

# 2. PUBG logo on left: approx (28, 140, 125, 250)
pubg_crop = ref.crop((25, 135, 130, 255))
pubg_crop.save(os.path.join(out_dir, 'ref_pubg_crop.png'))

# 3. Hazard stripes on left upper: approx (170, 0, 310, 150)
hazard_crop = ref.crop((170, 0, 310, 160))
hazard_crop.save(os.path.join(out_dir, 'ref_hazard_crop.png'))

# 4. Parachute & airplane stencil on right upper wall: approx (520, 10, 800, 280)
parachute_crop = ref.crop((520, 10, 800, 280))
parachute_crop.save(os.path.join(out_dir, 'ref_parachute_crop.png'))

# 5. Chicken dinner text on right: approx (880, 140, 1020, 360)
chicken_crop = ref.crop((880, 130, 1024, 380))
chicken_crop.save(os.path.join(out_dir, 'ref_chicken_crop.png'))

# 6. Foreground wooden crate + helmet: approx (0, 560, 155, 800) in h=576 -> (0, 320, 160, 576)
crate_crop = ref.crop((0, 330, 160, 576))
crate_crop.save(os.path.join(out_dir, 'ref_crate_crop.png'))

# 7. Foreground airdrop crate: approx (870, 340, 1024, 576)
airdrop_crop = ref.crop((870, 340, 1024, 576))
airdrop_crop.save(os.path.join(out_dir, 'ref_airdrop_crop.png'))

# 8. Flowers along curb: approx (140, 410, 260, 520) and (680, 340, 890, 490)
flowers_crop = ref.crop((140, 410, 260, 520))
flowers_crop.save(os.path.join(out_dir, 'ref_flowers_crop.png'))

print('Saved reference crops successfully.')
