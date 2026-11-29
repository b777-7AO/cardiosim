"""
Product stills rendered from the full-detail assembly (heart-hi.blend).

  blender -b creative/models/build/heart-hi.blend -P scripts/blender/render_stills.py -- [--scale 1] [--only hero,back]

Writes PNGs to creative/reference/cad/ and the 2D positions of the practice
area points (per still) to creative/reference/cad/points.json.
"""
import bpy, sys, os, math, json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
OUT = os.path.join(ROOT, "creative/reference/cad")
os.makedirs(OUT, exist_ok=True)
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
opt = lambda k, d: type(d)(argv[argv.index(k) + 1]) if k in argv else d
SCALE = opt("--scale", 1.0)
ONLY = [s for s in opt("--only", "").split(",") if s]

scene = bpy.context.scene
core = bpy.data.objects["core_hi"]
vessel = bpy.data.objects["vessel_hi"]
line = bpy.data.objects["line_hi"]
CENTRE = Vector((-11.6, -20.1, 5.1))  # bounding-box centre of the core


def silicone(name, colour, rough, radius, sss=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = colour
    b.inputs["Roughness"].default_value = rough
    b.inputs["Subsurface Weight"].default_value = sss
    b.inputs["Subsurface Radius"].default_value = radius
    b.inputs["Subsurface Scale"].default_value = 1.0
    b.inputs["IOR"].default_value = 1.41
    b.inputs["Coat Weight"].default_value = 0.08
    b.inputs["Coat Roughness"].default_value = 0.35
    return m


red = silicone("silicone_red", (0.80, 0.012, 0.014, 1), 0.42, (5.0, 0.7, 0.35))
white = silicone("silicone_white", (0.78, 0.765, 0.735, 1), 0.5, (3.0, 2.6, 2.2))
# Vessel: outside matte white, inside warmer and glossy (mesh attribute "tint").
vwhite = silicone("silicone_vessel", (0.70, 0.69, 0.665, 1), 0.66, (2.2, 1.9, 1.6))
_nt = vwhite.node_tree
_b = _nt.nodes["Principled BSDF"]
_att = _nt.nodes.new("ShaderNodeAttribute")
_att.attribute_name = "tint"
_mix = _nt.nodes.new("ShaderNodeMix")
_mix.data_type = "RGBA"
_mix.inputs["A"].default_value = (0.70, 0.69, 0.665, 1)  # below paper white so the lamps do not clip it
_mix.inputs["B"].default_value = (0.74, 0.63, 0.58, 1)
_nt.links.new(_att.outputs["Fac"], _mix.inputs["Factor"])
_nt.links.new(_mix.outputs["Result"], _b.inputs["Base Color"])
_ramp = _nt.nodes.new("ShaderNodeMapRange")
_ramp.inputs["To Min"].default_value = 0.62
_ramp.inputs["To Max"].default_value = 0.3
_nt.links.new(_att.outputs["Fac"], _ramp.inputs["Value"])
_nt.links.new(_ramp.outputs["Result"], _b.inputs["Roughness"])
_b.inputs["Coat Weight"].default_value = 0.0
cap = bpy.data.objects["cap_hi"]
# The closing skin is an open sheet: random-walk subsurface renders it dark, Burley does not.
red_skin = silicone("silicone_red_skin", (0.80, 0.012, 0.014, 1), 0.42, (5.0, 0.7, 0.35))
red_skin.node_tree.nodes["Principled BSDF"].subsurface_method = "BURLEY"
for ob, m in ((core, red), (vessel, vwhite), (line, white), (cap, red_skin)):
    ob.data.materials.clear()
    ob.data.materials.append(m)

scene.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
try:
    prefs.compute_device_type = "METAL"
    prefs.get_devices()
    for d in prefs.devices:
        d.use = True
    scene.cycles.device = "GPU"
except Exception as e:
    print("gpu unavailable", e)
scene.cycles.samples = opt("--samples", 160)
scene.cycles.use_denoising = True
scene.cycles.time_limit = opt("--seconds", 150.0)  # per still; the denoiser cleans up the rest
scene.view_settings.view_transform = "Standard"
scene.view_settings.look = "None"
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"

world = bpy.data.worlds.new("w")
world.use_nodes = True
# Dim room: the lamps do the modelling, so the white parts keep their shading
# and stay readable on the white page (every still is rendered transparent).
world.node_tree.nodes["Background"].inputs[0].default_value = (0.05, 0.052, 0.056, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 1.0
scene.world = world

cam_data = bpy.data.cameras.new("cam")
cam = bpy.data.objects.new("cam", cam_data)
scene.collection.objects.link(cam)
scene.camera = cam
cam_data.clip_start = 10
cam_data.clip_end = 5000


def direction(az, el):
    """az 0 = seen from the front (-Y), positive turns towards +X; el up."""
    a, e = math.radians(az), math.radians(el)
    return Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))


def aim(az, el, dist, target, lens):
    cam_data.lens = lens
    cam.location = target + direction(az, el) * dist
    cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()


lights = []


def area(az, el, dist, size, power, colour=(1, 1, 1), target=CENTRE):
    d = bpy.data.lights.new("l", "AREA")
    d.shape = "DISK"
    d.size = size
    d.energy = power
    d.color = colour
    o = bpy.data.objects.new("l", d)
    scene.collection.objects.link(o)
    o.location = target + direction(az, el) * dist
    o.rotation_euler = (target - o.location).to_track_quat("-Z", "Y").to_euler()
    lights.append(o)
    return o


def clear_lights():
    for o in lights:
        bpy.data.objects.remove(o)
    lights.clear()


floor = None
# the model stands on the lowest point of its closed base
FLOOR_Z = min(v.co.z for v in bpy.data.objects["cap_hi"].data.vertices) - 0.05


def set_floor(on):
    global floor
    if on and floor is None:
        bpy.ops.mesh.primitive_plane_add(size=1600, location=(CENTRE.x, CENTRE.y, FLOOR_Z))
        floor = bpy.context.active_object
        m = bpy.data.materials.new("floor")
        m.use_nodes = True
        b = m.node_tree.nodes["Principled BSDF"]
        b.inputs["Base Color"].default_value = (0.8, 0.8, 0.8, 1)
        b.inputs["Roughness"].default_value = 0.5
        floor.data.materials.append(m)
        # Only the shadow is kept; the picture is put on white afterwards.
        floor.is_shadow_catcher = True
    if floor:
        floor.hide_render = not on


# Practice-area points on the model, in CAD millimetres.
POINTS = {
    "central-vessel": Vector((-17.2, -28.6, 64.0)),
    "front-line": Vector((3.4, -66.0, -6.0)),
    "front-surface": Vector((-30.0, -78.0, -22.0)),
    "top-vessel": Vector((-45.5, -4.0, 66.0)),
}

STILLS = {
    # name: (az, el, dist, target offset, lens, (w, h), transparent, floor)
    "hero": (-13, 13, 445, (0, 0, 0), 85, (1600, 1600), True, False),
    "back": (170, 12, 445, (0, 0, 0), 85, (1600, 1600), True, False),
    "presentation": (-24, 9, 520, (18, 0, 2), 70, (1752, 1320), True, True),
    "macro": (22, 4, 250, (22, -30, -14), 100, (1752, 1320), True, False),
    "below": (20, -52, 470, (0, 0, -6), 100, (1752, 1320), True, False),  # check of the closed base, not used on the site
    "top": (-6, 58, 470, (0, 10, 28), 100, (1752, 1320), True, False),
}

points_out = {}
for name, (az, el, dist, off, lens, (w, h), transparent, with_floor) in STILLS.items():
    if ONLY and name not in ONLY:
        continue
    clear_lights()
    target = CENTRE + Vector(off)
    aim(az, el, dist, target, lens)
    # key from the upper left, soft fill from the right, cool rim from behind
    area(az - 42, 46, 700, 520, 4.4e6, (1, 0.985, 0.97), target)
    area(az + 58, 12, 800, 620, 1.3e6, (0.97, 0.985, 1), target)
    area(az + 165, 38, 700, 380, 2.6e6, (0.94, 0.97, 1), target)
    area(az, 84, 700, 600, 0.9e6, (1, 1, 1), target)
    set_floor(with_floor)
    scene.render.film_transparent = transparent
    scene.render.resolution_x = int(w * SCALE)
    scene.render.resolution_y = int(h * SCALE)
    scene.render.resolution_percentage = 100
    scene.render.filepath = os.path.join(OUT, name + ".png")
    bpy.ops.render.render(write_still=True)
    bpy.context.view_layer.update()
    pts = {}
    for k, p in POINTS.items():
        c = world_to_camera_view(scene, cam, p)
        pts[k] = [round(c.x * 100, 1), round((1 - c.y) * 100, 1)]
    points_out[name] = pts
    print("STILL", name, pts, flush=True)

prev = {}
pj = os.path.join(OUT, "points.json")
if os.path.exists(pj):
    prev = json.load(open(pj))
prev.update(points_out)
json.dump(prev, open(pj, "w"), indent=1)
