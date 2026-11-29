"""
Builds the web model of the CardioSim heart from the CAD file of the red core.

  blender -b -P scripts/blender/build_model.py -- [--tris 180000] [--size 4096]

Output (creative/models/build/): heart-hi.blend (full-detail assembly, used by
render_stills.py), heart-lo.glb (decimated mesh with baked normal, colour and
occlusion textures).
"""
import bpy, bmesh, sys, os, time, math
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import parts

ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
STL = os.path.join(ROOT, "creative/models/stl/JulianTestHerz.stl")
OUT = os.path.join(ROOT, "creative/models/build")
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
opt = lambda k, d: type(d)(argv[argv.index(k) + 1]) if k in argv else d
TRIS = opt("--tris", 180000)
SIZE = opt("--size", 4096)
RED = (0.823, 0.012, 0.014, 1)   # linear values of the product red
WHITE = (0.905, 0.875, 0.83, 1)
t0 = time.time()
log = lambda *a: print(f"[{time.time() - t0:6.1f}s]", *a, flush=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def mesh_obj(name, V, faces, tint=None, recalc=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in V], [], [tuple(int(i) for i in f) for f in faces])
    me.update()
    # The quads come out in sweep order; make every face point out of the solid.
    if recalc:
        bm = bmesh.new()
        bm.from_mesh(me)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.to_mesh(me)
        bm.free()
    # "tint" 0..1 per vertex: 0 = outer white, 1 = warmer, glossier inside of the vessel
    att = me.color_attributes.new("tint", "FLOAT_COLOR", "POINT")
    t = np.zeros(len(V)) if tint is None else np.asarray(tint)
    att.data.foreach_set("color", np.stack([t, t, t, np.ones_like(t)], -1).ravel())
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    for p in me.polygons:
        p.use_smooth = True
    return ob


def flat_mat(name, colour, rough):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = colour
    b.inputs["Roughness"].default_value = rough
    return m


def only(*obs):
    bpy.ops.object.select_all(action="DESELECT")
    for o in obs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = obs[-1]


# ---- full-detail assembly -------------------------------------------------
bpy.ops.wm.stl_import(filepath=STL)
core = bpy.context.selected_objects[0]
core.name = "core_hi"
for p in core.data.polygons:
    p.use_smooth = True
log("core", len(core.data.polygons), "tris")

rows = np.load(os.path.join(HERE, "groove_rows.npy"))
Vv, Qv, tint_v = parts.vessel(1100, detail=True)
vessel_hi = mesh_obj("vessel_hi", Vv, Qv, tint_v)
Vl, Ql, caps = parts.white_line(rows, 28, 1)
line_hi = mesh_obj("line_hi", Vl, list(Ql) + caps)
# Close the underside: fuse the closing skin with the core into ONE surface.
# Two crossing surfaces always leave a visible line, so the skin is given some
# thickness, joined to the core and the whole body is re-meshed on a fine voxel
# grid; the seam is then relaxed so the closure runs out of the rim smoothly.
Vc, Qc = parts.base_cap(0.5, detail=True)
cap = mesh_obj("cap", Vc, Qc, recalc=False)
sol = cap.modifiers.new("solid", "SOLIDIFY")
sol.thickness = 3.2
sol.offset = -1.0          # grows away from the outward (downward) normals: into the model
only(cap)
bpy.ops.object.modifier_apply(modifier="solid")
only(cap, core)
bpy.ops.object.join()
core = bpy.context.active_object
vox = core.modifiers.new("vox", "REMESH")
vox.mode = "VOXEL"
vox.voxel_size = opt("--voxel", 0.22)
vox.use_smooth_shade = True
only(core)
bpy.ops.object.modifier_apply(modifier="vox")
log("fused and re-meshed:", len(core.data.polygons), "faces")

clo = np.load(os.path.join(HERE, "base_closure.npz"))
nv = len(core.data.vertices)
co = np.empty(nv * 3, np.float32)
core.data.vertices.foreach_get("co", co)
co = co.reshape(-1, 3)
ix = np.clip(np.round((co[:, 0] - clo["x"][0]) / 0.25).astype(int), 0, len(clo["x"]) - 1)
iy = np.clip(np.round((co[:, 1] - clo["y"][0]) / 0.25).astype(int), 0, len(clo["y"]) - 1)
seam = clo["seam"][iy, ix]
weight = np.clip(1 - seam / 4.5, 0, 1) * (co[:, 2] < -53)
vg = core.vertex_groups.new(name="seam")
for lo_w in (0.15, 0.35, 0.55, 0.75, 0.9):
    sel = np.nonzero((weight >= lo_w) & (weight < lo_w + 0.2 + (lo_w == 0.9)))[0]
    vg.add([int(i) for i in sel], float(min(1.0, lo_w + 0.1)), "REPLACE")
sm = core.modifiers.new("relax", "SMOOTH")
sm.factor = 0.5
sm.iterations = 90
sm.vertex_group = "seam"
bpy.ops.object.modifier_apply(modifier="relax")
core.data.materials.clear()
for p in core.data.polygons:
    p.use_smooth = True
log("seam relaxed on", int((weight > 0.15).sum()), "vertices")
log("vessel", len(Qv), "quads; line", len(Ql))

m_red = flat_mat("red", RED, 0.5)
m_white = flat_mat("white", WHITE, 0.62)
# The inside of the vessel is a warmer white (it picks up the red around it).
WHITE_IN = (0.89, 0.76, 0.70, 1)
_nt = m_white.node_tree
_att = _nt.nodes.new("ShaderNodeAttribute")
_att.attribute_name = "tint"
_mix = _nt.nodes.new("ShaderNodeMix")
_mix.data_type = "RGBA"
_mix.inputs["A"].default_value = WHITE
_mix.inputs["B"].default_value = WHITE_IN
_nt.links.new(_att.outputs["Fac"], _mix.inputs["Factor"])
_nt.links.new(_mix.outputs["Result"], _nt.nodes["Principled BSDF"].inputs["Base Color"])
core.data.materials.append(m_red)
vessel_hi.data.materials.append(m_white)
line_hi.data.materials.append(m_white)

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "heart-hi.blend"))
log("saved heart-hi.blend")

# ---- web mesh -------------------------------------------------------------
only(core)
bpy.ops.object.duplicate()
lo = bpy.context.active_object
lo.name = "heart"
bm = bmesh.new()
bm.from_mesh(lo.data)
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
bm.to_mesh(lo.data)
bm.free()
mod = lo.modifiers.new("dec", "DECIMATE")
mod.ratio = TRIS / sum(len(p.vertices) - 2 for p in lo.data.polygons)
only(lo)
bpy.ops.object.modifier_apply(modifier="dec")
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.quads_convert_to_tris()
bpy.ops.object.mode_set(mode="OBJECT")
log("decimated to", len(lo.data.polygons))

Vv2, Qv2, _ = parts.vessel(144, detail=False)
vessel_lo = mesh_obj("vessel_lo", Vv2, Qv2)
Vl2, Ql2, caps2 = parts.white_line(rows, 10, 6)
line_lo = mesh_obj("line_lo", Vl2, list(Ql2) + caps2)

# Faces of the cavity get a quarter of the texture resolution of the outside.
hi_me = core.data
hv = np.empty(len(hi_me.vertices) * 3, np.float32)
hi_me.vertices.foreach_get("co", hv)
bvh = BVHTree.FromPolygons([Vector(v) for v in hv.reshape(-1, 3)], [tuple(p.vertices) for p in hi_me.polygons])
rng = np.random.default_rng(4)
inner = np.zeros(len(lo.data.polygons), bool)
for p in lo.data.polygons:
    n = np.array(p.normal)
    c = Vector(p.center) + p.normal * 0.6
    hits = 0
    for k in range(5):
        d = n + (rng.normal(size=3) * 0.35 if k else 0)
        d /= np.linalg.norm(d)
        if bvh.ray_cast(c, Vector(d), 400)[0] is not None:
            hits += 1
    inner[p.index] = hits >= 4
log("cavity faces", int(inner.sum()), "of", len(inner))


def unwrap(ob, mask=None, smooth=0):
    """
    Smart UV projection of the faces in `mask`. The core's surface is so rough
    that projecting it directly gives one island per triangle, so the islands
    are found on a smoothed copy (same topology) and the UVs copied back.
    """
    src = ob
    if smooth:
        only(ob)
        bpy.ops.object.duplicate()
        src = bpy.context.active_object
        m = src.modifiers.new("s", "SMOOTH")
        m.factor = 0.8
        m.iterations = smooth
        bpy.ops.object.modifier_apply(modifier="s")
    only(src)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="DESELECT")
    bpy.ops.object.mode_set(mode="OBJECT")
    for p in src.data.polygons:
        p.select = True if mask is None else bool(mask[p.index])
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(70), island_margin=0.0, scale_to_bounds=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    if src is not ob:
        n = len(ob.data.loops)
        buf = np.empty(n * 2, np.float32)
        src.data.uv_layers.active.data.foreach_get("uv", buf)
        sel = np.zeros(len(ob.data.polygons), bool)
        src.data.polygons.foreach_get("select", sel)
        cur = np.empty(n * 2, np.float32)
        ob.data.uv_layers.active.data.foreach_get("uv", cur)
        loop_sel = np.repeat(sel, 3)  # triangles only
        cur.reshape(-1, 2)[loop_sel] = buf.reshape(-1, 2)[loop_sel]
        ob.data.uv_layers.active.data.foreach_set("uv", cur)
        bpy.data.objects.remove(src)


lo.data.uv_layers.new(name="UVMap")
lo.data.uv_layers.active = lo.data.uv_layers[0]
cav = lo.data.attributes.new("cav", "INT", "FACE")
cav.data.foreach_set("value", inner.astype(np.int32))
unwrap(lo, ~inner, smooth=60)
unwrap(lo, inner, smooth=60)
for o in (vessel_lo, line_lo):
    o.data.uv_layers.new(name="UVMap")
    unwrap(o)
only(vessel_lo, line_lo, lo)
bpy.ops.object.join()
lo = bpy.context.active_object
only(lo)
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.select_all(action="SELECT")
bpy.ops.uv.average_islands_scale()
bpy.ops.object.mode_set(mode="OBJECT")
# The cavity is rarely seen: give it half the texel density of the outside.
flag = np.zeros(len(lo.data.polygons), np.int32)
lo.data.attributes["cav"].data.foreach_get("value", flag)
uv = lo.data.uv_layers.active.data
for p in lo.data.polygons:
    if flag[p.index]:
        for li in p.loop_indices:
            uv[li].uv *= 0.5
lo.data.attributes.remove(lo.data.attributes["cav"])
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.select_all(action="SELECT")
bpy.ops.uv.pack_islands(margin=0.0015, rotate=True)
bpy.ops.object.mode_set(mode="OBJECT")
log("uv packed; faces", len(lo.data.polygons))
uvb = np.empty(len(lo.data.loops) * 2, np.float64)
lo.data.uv_layers.active.data.foreach_get("uv", uvb)
uvb = uvb.reshape(-1, 2)
cover = 0.0
for p in lo.data.polygons:  # shoelace area per face (triangles and quads)
    q = uvb[p.loop_start:p.loop_start + p.loop_total]
    cover += abs(np.dot(q[:, 0], np.roll(q[:, 1], -1)) - np.dot(q[:, 1], np.roll(q[:, 0], -1))) / 2
log("uv coverage of the atlas: %.0f %%" % (cover * 100))
if "--uv-only" in argv:
    sys.exit(0)

# ---- bake -----------------------------------------------------------------
scene.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
try:
    prefs.compute_device_type = "METAL"
    prefs.get_devices()
    for d in prefs.devices:
        d.use = True
    scene.cycles.device = "GPU"
except Exception as e:
    log("gpu unavailable", e)
scene.render.bake.use_selected_to_active = True
scene.render.bake.cage_extrusion = 0.7
scene.render.bake.max_ray_distance = 1.6
scene.render.bake.margin = 6

mat = bpy.data.materials.new("heart")
mat.use_nodes = True
nt = mat.node_tree
lo.data.materials.clear()
lo.data.materials.append(mat)
images = {}


def bake(kind, name, samples, colourspace, **kw):
    img = bpy.data.images.new(name, SIZE, SIZE, alpha=False, float_buffer=False)
    img.colorspace_settings.name = colourspace
    node = nt.nodes.new("ShaderNodeTexImage")
    node.image = img
    nt.nodes.active = node
    scene.cycles.samples = samples
    only(core, vessel_hi, line_hi, lo)
    bpy.ops.object.bake(type=kind, **kw)
    img.filepath_raw = os.path.join(OUT, name + ".png")
    img.file_format = "PNG"
    img.save()
    images[name] = (img, node)
    log("baked", name)


bake("NORMAL", "normal", 4, "Non-Color", normal_space="TANGENT")
bake("DIFFUSE", "colour", 4, "sRGB", pass_filter={"COLOR"})
bake("AO", "ao", 96, "Non-Color")
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "heart-lo.blend"))
log("done")
