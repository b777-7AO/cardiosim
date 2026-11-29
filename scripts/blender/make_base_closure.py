"""
Designs the surface that closes the open underside of the core.

  python3 scripts/blender/make_base_closure.py      (needs numpy + scipy)

Input: creative/models/build/bottom.npz, the depth map of the core seen from
below (scripts/blender/depth_maps.py). Output: scripts/blender/base_closure.npz.

The closure is a skin, not a plate:
  - over the opening it is a smooth membrane hung from the rim that sags into
    a shallow dome, like the rounded underside of the first concept model;
  - it runs on over the underside of the wall, a hair below it, so the rim is
    covered and no step shows;
  - its outer edge dives half a millimetre into the wall, so the edge of the
    skin is never visible.
The closure is not part of the CAD: the real core is open at the base.
"""
import os
import numpy as np
from scipy import ndimage as ndi

HERE = os.path.dirname(os.path.abspath(__file__))
b = np.load(os.path.join(HERE, "..", "..", "creative/models/build/bottom.npz"))
dep = b["dep"].astype(np.float64)  # z of the first surface met from below, NaN = nothing
X, Y = b["A"], b["B"]
PX = 0.25
hit = np.isfinite(dep)
ci, cj = np.argmin(abs(X + 17.2)), np.argmin(abs(Y + 7.7))  # a point inside the cavity

# the opening: what the low rim of the wall encloses
ring = ndi.binary_closing(hit & (dep < -50), iterations=3)
lab, _ = ndi.label(ndi.binary_fill_holes(ring) & ~ring)
opening = lab == lab[cj, ci]

# local level of the rim, carried outwards and inwards from the first millimetre of wall
first = ndi.binary_dilation(opening, iterations=4) & ~opening & hit
idx = ndi.distance_transform_edt(~first, return_distances=False, return_indices=True)
rim = ndi.gaussian_filter(dep[idx[0], idx[1]], 6)

# the wall's underside next to the opening: low, and not yet climbing the outer wall
near = ndi.binary_dilation(opening, iterations=24)
under = hit & near & ~opening & (dep <= rim + 2.2)
region = ndi.binary_closing(opening | under, iterations=3)
region = ndi.binary_opening(region, iterations=3)
lab, _ = ndi.label(region)
region = ndi.binary_fill_holes(lab == lab[cj, ci]) & (hit | opening)
band = region & ~opening

# membrane over the opening, fixed to the underside level along the band
z = np.where(band, dep, np.nanmedian(dep[band]))
for _ in range(1200):
    z = np.where(opening, ndi.uniform_filter(z, 5), z)
inside_mm = ndi.distance_transform_edt(opening) * PX
sag = 6.0 * (1 - (1 - np.clip(inside_mm / 22, 0, 1)) ** 2)
target = z - np.where(opening, sag, 0) - 0.3          # 0.3 below the underside
target = ndi.gaussian_filter(np.where(region, target, np.nanmedian(target[region])), 3)
target = np.where(band, np.minimum(target, dep - 0.25), target)   # never pokes into the wall

# outer edge: the last 1.5 mm rise into the wall and disappear
edge_mm = ndi.distance_transform_edt(region) * PX
t = np.clip(edge_mm / 1.5, 0, 1)
w = t * t * (3 - 2 * t)
buried = np.minimum(np.where(hit, dep, target), rim + 3.0) + 0.5
surface = np.where(region, w * target + (1 - w) * np.where(band, buried, target), np.nan)

np.savez_compressed(os.path.join(HERE, "base_closure.npz"), z=surface.astype(np.float32), free=w.astype(np.float32), mask=region, x=X, y=Y)
print("opening %.1f cm2, closure %.1f cm2, lowest point %.2f (wall %.2f)" % (opening.sum() * PX**2 / 100, region.sum() * PX**2 / 100, np.nanmin(surface), np.nanmin(dep)))
