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
  - it is later fused with the core in Blender (build_model.py), so there is
    one continuous surface and the step at its edge becomes a fillet.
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
near = ndi.binary_dilation(opening, iterations=26)
# only the flat of the foot: beyond it the outer wall climbs and the skin would stand off as a skirt
# (and only where the surface is nearly level: the outer wall overhangs the foot
# at a slant, and a skin under that slant shows as a flange in the renders)
gy, gx = np.gradient(ndi.gaussian_filter(np.where(hit, dep, np.nanmedian(dep[first])), 3), PX)
level = np.hypot(gx, gy) < 0.4
under = hit & near & ~opening & (dep <= rim + 0.9) & level
# Closing the OPENING alone bridges the neck beside the tube without growing
# outwards; growing the whole region instead would add a flange round the foot.
neck = ndi.binary_closing(np.pad(opening, 40), iterations=30)[40:-40, 40:-40]
region = ndi.binary_closing(opening | under | neck, iterations=2)
region = ndi.binary_opening(region, iterations=4)
lab, _ = ndi.label(region)
region = ndi.binary_fill_holes(lab == lab[cj, ci]) & (hit | opening)
region = ndi.gaussian_filter(region.astype(float), 3) > 0.55     # rounded outline, never wider than the foot
region &= hit | opening
# `hug`: where the skin lies on the wall's underside. Everything else it spans freely.
hug = region & hit & ~opening & (dep <= rim + 2.2)
free = region & ~hug

# the wall as the skin sees it: without its crackle, so the skin does not weave through it
filled = np.where(hit, dep, np.nanmedian(dep[hug]))
low = ndi.gaussian_filter(ndi.grey_erosion(filled, size=5), 2)    # lower envelope: just outside the wall
high = ndi.gaussian_filter(ndi.grey_dilation(filled, size=9), 3)  # upper envelope: just inside the wall

# "Sole level": the lowest line of the rim, smoothed. The wall's underside is a
# rounded bead that curls up towards the opening; hanging the membrane from its
# inner edge would leave a moat between bead and dome, so the membrane starts
# from the bead's lowest level instead.
A = np.where(hug, dep, 1e3)
sole = ndi.grey_erosion(A, size=41)
ok = sole < 1e2
idx2 = ndi.distance_transform_edt(~ok, return_distances=False, return_indices=True)
sole = ndi.gaussian_filter(sole[idx2[0], idx2[1]], 10)

# membrane over the free part, fixed to the sole level along the hug zone
z = np.where(hug, sole, np.nanmedian(sole[hug]))
for _ in range(1500):
    z = np.where(free, ndi.uniform_filter(z, 5), z)
inside_mm = ndi.distance_transform_edt(free) * PX
sag = 6.0 * (1 - (1 - np.clip(inside_mm / 22, 0, 1)) ** 2)
dome = z - sag - 0.12
# across the rim: dome level at the opening, the wall's own underside at the outer edge
to_open = ndi.distance_transform_edt(~free) * PX
to_edge = ndi.distance_transform_edt(region) * PX
u = np.clip(to_open / np.maximum(to_open + to_edge, 1e-6), 0, 1)
u = u * u * (3 - 2 * u)
outside = np.where(hug, np.minimum((1 - u) * dome + u * (low - 0.12), low - 0.12), dome)
outside = ndi.gaussian_filter(np.where(region, outside, np.nanmedian(outside[region])), 4)
outside = np.where(hug, np.minimum(outside, low - 0.1), outside)

# Outer edge. The skin stays a third of a millimetre below the wall's underside all
# the way to its edge and never dives into the wall (that leaves slivers once
# the two are fused). build_model.py gives it thickness, fuses it with the
# core and relaxes the small step at the edge into a fillet.
edge_mm = ndi.distance_transform_edt(region) * PX
t = np.clip(edge_mm / 3.0, 0, 1)
w = t * t * (3 - 2 * t)                     # 0 at the edge: no surface detail there
surface = np.where(region, outside - 0.2, np.nan)
band = hug

# distance of every pixel from the outline of the closure, for smoothing the seam in Blender
seam_mm = np.where(region, edge_mm, ndi.distance_transform_edt(~region) * PX)
np.savez_compressed(os.path.join(HERE, "base_closure.npz"), z=surface.astype(np.float32), free=w.astype(np.float32), mask=region, seam=seam_mm.astype(np.float32), x=X, y=Y)
print("opening %.1f cm2, closure %.1f cm2, lowest point %.2f (wall %.2f)" % (opening.sum() * PX**2 / 100, region.sum() * PX**2 / 100, np.nanmin(surface), np.nanmin(dep)))
