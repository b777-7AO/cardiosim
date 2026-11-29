"""
Geometry for the two white parts that are not in the CAD file of the red core:
the hollow white vessel that sits in the top opening and the white line that
fills the groove on the front. Everything is in the CAD's own millimetres.

Measured from creative/models/stl/JulianTestHerz.stl:
  top opening  centre (-17.18, -7.71), radius 19.65, lip top z = 53
  stub tops    z = 69.4 and 70.5
  front groove 78.5 long, about 2.5 wide (rows in groove_rows.npy)
The vessel's wall thickness, height and surface are read off the product
photographs, not measured.
"""
import numpy as np

LIP = dict(cx=-17.1778, cy=-7.7079, R=19.654, z=53.0)
VESSEL_TOP = 73.0     # just above the taller stub (70.5), as in the photographs
VESSEL_BOTTOM = 39.0
VESSEL_WALL = 2.9     # thin, uneven lip: about 2.3 to 3.4 in the photographs


def _hash(ix, iy, seed):
    h = (ix * 374761393 + iy * 668265263 + seed * 1442695041) & 0xFFFFFFFF
    h = ((h ^ (h >> 13)) * 1274126177) & 0xFFFFFFFF
    return ((h ^ (h >> 16)) & 0xFFFF) / 65535.0


def vnoise(u, v, period_u, seed=0):
    """Smooth value noise, periodic in u with integer period."""
    u0 = np.floor(u).astype(np.int64)
    v0 = np.floor(v).astype(np.int64)
    fu = u - u0
    fv = v - v0
    su = fu * fu * (3 - 2 * fu)
    sv = fv * fv * (3 - 2 * fv)
    a = _hash(u0 % period_u, v0, seed)
    b = _hash((u0 + 1) % period_u, v0, seed)
    c = _hash(u0 % period_u, v0 + 1, seed)
    d = _hash((u0 + 1) % period_u, v0 + 1, seed)
    return (a * (1 - su) + b * su) * (1 - sv) + (c * (1 - su) + d * su) * sv - 0.5


def vessel(n_around, detail=True):
    """
    Hollow white tube, modelled on the product photographs: a hand-cast piece,
    slightly barrel-shaped above the seat, with a thin uneven lip, a wall of
    wavy horizontal strands on the outside and a smooth, glossy inside.

    Returns (verts, quads, inner) where `inner` is 0 on the outside and 1 on
    the inside of the tube (used to tint and gloss the inner surface).
    `detail=False` gives the same overall shape without the fine surface.
    """
    R0 = LIP["R"] + 0.12  # a touch over the opening so it seats without a gap
    zl = LIP["z"]
    n_out = 560 if detail else 26
    n_rim = 40 if detail else 8
    n_in = 300 if detail else 16
    th = np.linspace(0, 2 * np.pi, n_around, endpoint=False)
    U = th / (2 * np.pi)

    def ring(nu):  # integer number of noise cells round the tube
        return max(3, int(round(nu)))

    circ = 2 * np.pi * R0
    # Per-angle properties of the cast: wall thickness, rim height, tilt of the top.
    wall = VESSEL_WALL + 0.9 * vnoise(U * 5, 0 * U, 5, 41) + 0.35 * vnoise(U * 13, 0 * U, 13, 43)
    top = VESSEL_TOP + 0.55 * np.cos(th - 0.6) + 1.0 * vnoise(U * 6, 0 * U, 6, 11) + 0.4 * vnoise(U * 17, 0 * U, 17, 13)

    def outer_radius(z, T):
        u = T / (2 * np.pi)
        h = np.clip((z - zl) / (VESSEL_TOP - zl), 0, 1)
        barrel = 1.15 * np.sin(np.pi * h) ** 0.8          # widest about half way up
        flare = 0.35 * h ** 3                               # lip opens very slightly
        lump = 0.6 * vnoise(u * 7, z / 12.0, 7, 3) + 0.3 * vnoise(u * 19, z / 5.0, 19, 5)
        return R0 + (barrel + flare + lump * (0.25 + 0.75 * h))

    rows = []  # each row: (r, z, nr, nz, zone) arrays over the angle
    # outside wall, bottom to just under the lip
    for k in range(n_out):
        f = k / (n_out - 1)
        z = VESSEL_BOTTOM + (top - wall / 2 - VESSEL_BOTTOM) * f
        rows.append((outer_radius(z, th), z * np.ones_like(th), np.ones_like(th), np.zeros_like(th), np.zeros_like(th)))
    # rounded lip: half circle of radius wall / 2
    zc = top - wall / 2
    rc = outer_radius(zc, th) - wall / 2
    for k in range(1, n_rim):
        a = np.pi * k / n_rim
        rows.append((rc + wall / 2 * np.cos(a), zc + wall / 2 * np.sin(a), np.full_like(th, np.cos(a)), np.full_like(th, np.sin(a)), np.full_like(th, 0.5)))
    # inside wall, back down (smoother: its own soft folds)
    for k in range(n_in):
        f = k / (n_in - 1)
        z = zc + (VESSEL_BOTTOM - zc) * f
        fold = 0.3 * vnoise(U * 6, z / 7.0, 6, 51) + 0.15 * vnoise(U * 15, z / 3.5, 15, 53)
        rows.append((outer_radius(z, th) - wall + fold, z, -np.ones_like(th), np.zeros_like(th), np.ones_like(th)))
    r = np.array([x[0] for x in rows])
    z = np.array([x[1] for x in rows])
    nr = np.array([x[2] for x in rows])
    nz = np.array([x[3] for x in rows])
    zone = np.array([x[4] for x in rows])
    T = np.broadcast_to(th, r.shape)
    Uu = T / (2 * np.pi)

    if detail:
        d = np.zeros_like(r)
        outside = zone < 0.25
        rim = (zone > 0.25) & (zone < 0.75)
        inside = zone > 0.75
        # Strands: long round the tube, short up the wall, wandering a little.
        wander = 1.4 * vnoise(Uu * 9, z / 16.0, 9, 17) + 0.6 * vnoise(Uu * 23, z / 7.0, 23, 19)
        zz_ = z + wander
        strands = (
            0.30 * vnoise(Uu * ring(circ / 16), zz_ / 1.5, ring(circ / 16), 61)
            + 0.17 * vnoise(Uu * ring(circ / 9), zz_ / 0.7, ring(circ / 9), 63)
            + 0.09 * vnoise(Uu * ring(circ / 5), zz_ / 0.34, ring(circ / 5), 65)
            + 0.04 * vnoise(Uu * ring(circ / 2.2), zz_ / 0.17, ring(circ / 2.2), 67)
        )
        # Patches where the strands are pressed flat, as on the real piece.
        press = np.clip(0.55 + 1.6 * vnoise(Uu * 6, z / 9.0, 6, 71), 0.15, 1.0)
        grain = 0.035 * vnoise(Uu * ring(circ / 0.5), z / 0.5, ring(circ / 0.5), 23)
        d = np.where(outside, strands * press + grain, d)
        # Lip: pebbled, with a few small nubs of flash left from casting.
        rim_grain = 0.16 * vnoise(Uu * ring(circ / 1.3), zone * 9 + z, ring(circ / 1.3), 73) + 0.07 * vnoise(
            Uu * ring(circ / 0.5), zone * 23 + z, ring(circ / 0.5), 75
        )
        nubs = np.zeros_like(r)
        for ang, pos, hgt, wid in ((1.9, 0.5, 1.1, 0.045), (4.4, 0.42, 0.7, 0.035), (5.6, 0.58, 0.5, 0.03), (0.5, 0.36, 0.45, 0.03)):
            da = np.angle(np.exp(1j * (T - ang)))
            nubs += hgt * np.exp(-((da / wid) ** 2) - ((zone - pos) / 0.11) ** 2)
        d = np.where(rim, rim_grain + nubs, d)
        # Inside: smooth pour marks only.
        d = np.where(inside, 0.05 * vnoise(Uu * ring(circ / 6), z / 1.2, ring(circ / 6), 77), d)
        # blend the three zones over a few rows so there is no step
        r = r + nr * d
        z = z + nz * d
    x = LIP["cx"] + r * np.cos(T)
    y = LIP["cy"] + r * np.sin(T)
    m = len(rows)
    V = np.stack([x, y, z], -1).reshape(-1, 3)
    idx = np.arange(m * n_around).reshape(m, n_around)
    a = idx[:-1, :]
    b = np.roll(idx, -1, axis=1)[:-1, :]
    c = np.roll(idx, -1, axis=1)[1:, :]
    e = idx[1:, :]
    Q = np.stack([a, b, c, e], -1).reshape(-1, 4)
    Qb = np.stack([idx[-1], np.roll(idx[-1], -1), np.roll(idx[0], -1), idx[0]], -1)
    inner = np.clip((zone - 0.35) / 0.4, 0, 1).reshape(-1)
    return V, np.concatenate([Q, Qb]), inner


def white_line(rows, segs, every):
    """
    Bead of white silicone filling the front groove. `rows` come from the
    front depth map: z, x_left, x_right, y_surface (y is depth, -y faces out).
    """
    def smooth(a, win=41):
        k = np.hanning(win + 2)[1:-1]
        pad = np.pad(a, win // 2, mode="reflect", reflect_type="odd")
        return np.convolve(pad, k / k.sum(), mode="valid")

    z = rows[:, 0]
    xl = smooth(rows[:, 1])
    xr = smooth(rows[:, 2])
    ys = smooth(rows[:, 3])
    centre = np.stack([(xl + xr) / 2, ys, z], -1)[::every]
    half_w = ((xr - xl) / 2)[::every] + 0.42
    n = len(centre)
    tan = np.gradient(centre, axis=0)
    tan /= np.linalg.norm(tan, axis=1)[:, None]
    across = np.cross(tan, np.array([0, -1.0, 0]))
    across /= np.linalg.norm(across, axis=1)[:, None]
    out = np.cross(across, tan)
    out *= np.sign(-out[:, 1])[:, None]  # towards the viewer (-y)
    out /= np.linalg.norm(out, axis=1)[:, None]
    depth = 1.9
    taper = np.clip(np.minimum(np.arange(n), n - 1 - np.arange(n)) / (2.2 / (0.25 * every)), 0, 1)
    taper = np.sqrt(1 - (1 - taper) ** 2)
    V = []
    for i in range(n):
        ang = np.linspace(0, 2 * np.pi, segs, endpoint=False)
        a = half_w[i] * (0.25 + 0.75 * taper[i])
        b = depth * (0.25 + 0.75 * taper[i])
        # crown sits 0.12 above the surface, the rest is buried in the groove
        c = centre[i] + out[i] * (0.12 - b)
        V.append(c + np.outer(np.cos(ang), across[i]) * a + np.outer(np.sin(ang), out[i]) * b)
    V = np.concatenate(V)
    idx = np.arange(n * segs).reshape(n, segs)
    Q = np.stack([idx[:-1], np.roll(idx, -1, 1)[:-1], np.roll(idx, -1, 1)[1:], idx[1:]], -1).reshape(-1, 4)
    caps = [list(idx[0][::-1]), list(idx[-1])]
    return V, Q, caps


def base_cap(cell_mm, detail=True):
    """
    Skin that closes the open underside of the core for the web view: a shallow
    dome over the opening that runs on over the rim and dives into the wall.
    Designed by make_base_closure.py (see there); NOT part of the CAD.
    Returns (verts, quads); faces point down, out of the model.
    """
    import os

    d = np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base_closure.npz"))
    step = max(1, int(round(cell_mm / 0.25)))
    mask = d["mask"][::step, ::step]
    zs = d["z"][::step, ::step].astype(np.float64)
    free = d["free"][::step, ::step].astype(np.float64)
    xs = d["x"][::step]
    ys = d["y"][::step]
    h, w = mask.shape
    cells = mask[:-1, :-1] & mask[1:, :-1] & mask[:-1, 1:] & mask[1:, 1:]
    used = np.zeros((h, w), bool)
    used[:-1, :-1] |= cells
    used[1:, :-1] |= cells
    used[:-1, 1:] |= cells
    used[1:, 1:] |= cells
    index = -np.ones((h, w), np.int64)
    index[used] = np.arange(int(used.sum()))
    jj, ii = np.nonzero(used)
    Xv = xs[ii]
    Yv = ys[jj]
    Z = zs[jj, ii]
    if detail:
        # Creased, leathery surface in the manner of the core: fine creases where
        # two scales of noise cross zero, plus a pebbled grain.
        P = 1 << 20
        n1 = vnoise(Xv / 2.6 + 500, Yv / 2.6 + 500, P, 91)
        n2 = vnoise(Xv / 1.1 + 500, Yv / 1.1 + 500, P, 93)
        crease = -0.28 * np.exp(-((n1 / 0.045) ** 2)) - 0.14 * np.exp(-((n2 / 0.05) ** 2))
        grain = 0.09 * vnoise(Xv / 0.6 + 500, Yv / 0.6 + 500, P, 95)
        swell = 0.35 * vnoise(Xv / 9.0 + 500, Yv / 9.0 + 500, P, 97)
        # creases cut inwards (up), nothing may push the skin into view at its buried edge
        Z = Z - (crease + grain + swell) * free[jj, ii]
    V = np.stack([Xv, Yv, Z], -1)
    cj, ci = np.nonzero(cells)
    a = index[cj, ci]
    b = index[cj, ci + 1]
    c = index[cj + 1, ci + 1]
    e = index[cj + 1, ci]
    return V, np.stack([a, e, c, b], -1)
