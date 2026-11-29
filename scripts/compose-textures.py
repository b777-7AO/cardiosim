"""
Turns the three Blender bakes into the textures the web model ships with.
  python3 scripts/compose-textures.py
base.png  colour with the fine crevices slightly deepened (2048)
orm.png   R occlusion, G roughness, B metal = 0 (2048)
normal.png stays as baked (4096)
"""
import os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

Image.MAX_IMAGE_PIXELS = None
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "creative/models/build")
col = np.asarray(Image.open(f"{D}/colour.png").convert("RGB")).astype(np.float32) / 255
ao = np.asarray(Image.open(f"{D}/ao.png").convert("L")).astype(np.float32) / 255
# Fine occlusion only: what is darker than its 24 px surroundings.
fine = np.clip(ao / np.maximum(ndi.gaussian_filter(ao, 24), 1e-3), 0, 1.15)
sat = (col.max(-1) - col.min(-1)) / np.maximum(col.max(-1), 1e-4)
is_red = np.clip((sat - 0.3) / 0.3, 0, 1)
shade = 0.87 + 0.13 * np.clip(fine, 0, 1) ** 1.6
# White silicone is translucent: its hollows stay light instead of going grey.
shade = np.where(is_red > 0.5, shade, 0.9 + 0.1 * np.clip(fine, 0, 1))
base = col * shade[..., None]
# Crevices in red silicone read deeper and slightly cooler, not grey.
base[..., 1] *= 1 - 0.25 * is_red * (1 - shade)
# White parts: matte outside, glossy on the warmer-tinted inside of the vessel.
warm = np.clip((col[..., 0] - col[..., 2] - 0.05) / 0.09, 0, 1) * (1 - is_red)
rough_white = 0.66 - 0.34 * warm
rough = np.where(is_red > 0.5, 0.46, rough_white) + 0.22 * (1 - np.clip(fine, 0, 1))
ao_out = np.where(is_red > 0.5, ao * 1.08, 0.55 + 0.45 * ao)
orm = np.stack([np.clip(ao_out, 0, 1), np.clip(rough, 0, 1), np.zeros_like(ao)], -1)
size = (2048, 2048)
Image.fromarray((np.clip(base, 0, 1) * 255).astype(np.uint8)).resize(size, Image.LANCZOS).save(f"{D}/base.png")
Image.fromarray((orm * 255).astype(np.uint8)).resize(size, Image.LANCZOS).save(f"{D}/orm.png")
print("composed base.png and orm.png")
