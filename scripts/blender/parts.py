"""
Geometry for the two white parts that are not in the CAD file of the red core:
the hollow white vessel that sits in the top opening and the white line that
fills the groove on the front. Everything is in the CAD's own millimetres.

Measured from creative/models/stl/JulianTestHerz.stl:
  top opening  centre (-17.18, -7.71), radius 19.65, lip top z = 53
  stub tops    z = 69.4 and 70.5
  front groove 78.5 long, about 2.5 wide (rows in groove_rows.npy)
The vessel's wall thickness and height above the lip are read off the product
photographs, not measured.
"""
import numpy as np

LIP = dict(cx=-17.1778, cy=-7.7079, R=19.654, z=53.0)
VESSEL_TOP = 68.6
VESSEL_BOTTOM = 39.0
VESSEL_WALL = 4.3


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
    """Hollow tube. Returns (verts, quads). `detail` adds the cast surface."""
    R = LIP["R"] + 0.12  # a touch over the opening so it seats without a gap
    Ri = R - VESSEL_WALL
    fil = 1.15
    # profile, anticlockwise from the outside bottom over the rim to the inside bottom
    prof = []
    step = 0.11 if detail else 2.4
    for z in np.arange(VESSEL_BOTTOM, VESSEL_TOP - fil, step):
        prof.append((R, z, 1.0, 0.0, 0))
    arc = 9 if detail else 3
    for k in range(arc + 1):
        a = np.pi / 2 * k / arc
        prof.append((R - fil + fil * np.cos(a), VESSEL_TOP - fil + fil * np.sin(a), np.cos(a), np.sin(a), 1))
    flat = int((R - Ri - 2 * fil) / (0.12 if detail else 1.0)) + 1
    for k in range(1, flat):
        prof.append((R - fil - (R - Ri - 2 * fil) * k / flat, VESSEL_TOP, 0.0, 1.0, 1))
    for k in range(arc + 1):
        a = np.pi / 2 + np.pi / 2 * k / arc
        prof.append((Ri + fil + fil * np.cos(a), VESSEL_TOP - fil + fil * np.sin(a), np.cos(a), np.sin(a), 1))
    for z in np.arange(VESSEL_TOP - fil - step, VESSEL_BOTTOM - 1e-6, -step):
        prof.append((Ri, z, -1.0, 0.0, 2))
    prof = np.array(prof)
    m = len(prof)
    th = np.linspace(0, 2 * np.pi, n_around, endpoint=False)
    T, P = np.meshgrid(th, np.arange(m), indexing="xy")  # rows = profile, cols = angle
    r = prof[P, 0]
    z = prof[P, 1]
    nr = prof[P, 2]
    nz = prof[P, 3]
    zone = prof[P, 4]
    arc_mm = T * R  # distance round the tube

    # Shape of a hand-cast tube: slightly out of round, a wavy rim, soft lumps.
    lump = 0.62 * vnoise(T / (2 * np.pi) * 7, z / 12.0, 7, 3) + 0.3 * vnoise(T / (2 * np.pi) * 19, z / 5.0, 19, 5)
    rim_wave = 1.0 * vnoise(T / (2 * np.pi) * 6, 0 * z, 6, 11) + 0.45 * vnoise(T / (2 * np.pi) * 17, 0 * z, 17, 13)
    top_w = np.clip((z - (VESSEL_TOP - 6)) / 6, 0, 1) ** 2
    d = lump * np.where(zone == 2, 0.5, 1.0)
    dz = rim_wave * top_w
    if detail:
        # Fine horizontal ribbing of the cast wall, drifting a little round the tube.
        drift = 0.5 * vnoise(T / (2 * np.pi) * 13, z / 9.0, 13, 17)
        ribs = np.sin(2 * np.pi * (z + drift) / 0.62)
        ribs2 = np.sin(2 * np.pi * (z + 1.7 * drift) / 1.9 + 1.3)
        rib_amp = np.where(zone == 0, 0.085, np.where(zone == 2, 0.03, 0.0))
        d = d + rib_amp * (0.7 * ribs + 0.45 * ribs2)
        # Pebbled grain like the core, strongest on the rim.
        nu = int(2 * np.pi * R / 0.9)
        grain = vnoise(T / (2 * np.pi) * nu, z / 0.9 + prof[P, 0] * 1.1, nu, 23)
        nu2 = int(2 * np.pi * R / 0.38)
        grain2 = vnoise(T / (2 * np.pi) * nu2, z / 0.38 + prof[P, 0] * 2.6, nu2, 29)
        d = d + np.where(zone == 1, 0.2, 0.07) * grain + np.where(zone == 1, 0.1, 0.04) * grain2
        # A few shallow drag marks running down the outside.
        nd = 61
        drag = np.clip(vnoise(T / (2 * np.pi) * nd, z / 30.0, nd, 31) - 0.32, 0, 1)
        d = d - np.where(zone == 0, 0.9, 0.0) * drag
    rr = r + nr * d
    zz = z + nz * d + dz
    x = LIP["cx"] + rr * np.cos(T)
    y = LIP["cy"] + rr * np.sin(T)
    V = np.stack([x, y, zz], -1).reshape(-1, 3)
    idx = np.arange(m * n_around).reshape(m, n_around)
    a = idx[:-1, :]
    b = np.roll(idx, -1, axis=1)[:-1, :]
    c = np.roll(idx, -1, axis=1)[1:, :]
    e = idx[1:, :]
    Q = np.stack([a, b, c, e], -1).reshape(-1, 4)
    # close the bottom ring (first profile row to last)
    Qb = np.stack([idx[-1], np.roll(idx[-1], -1), np.roll(idx[0], -1), idx[0]], -1)
    return V, np.concatenate([Q, Qb])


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
