"""
Exports the baked web mesh. Run after build_model.py and compose_textures.py:
  blender -b creative/models/build/heart-lo.blend -P scripts/blender/export_glb.py
"""
import bpy, os

OUT = os.path.dirname(bpy.data.filepath)
lo = bpy.data.objects["heart"]
for o in list(bpy.data.objects):
    if o is not lo:
        bpy.data.objects.remove(o)
mat = lo.data.materials[0]
nt = mat.node_tree
for n in [n for n in nt.nodes if n.type == "TEX_IMAGE"]:
    nt.nodes.remove(n)
bsdf = nt.nodes["Principled BSDF"]


def tex(path, space):
    img = bpy.data.images.load(os.path.join(OUT, path))
    img.colorspace_settings.name = space
    n = nt.nodes.new("ShaderNodeTexImage")
    n.image = img
    return n


nt.links.new(tex("base.png", "sRGB").outputs["Color"], bsdf.inputs["Base Color"])
nm = nt.nodes.new("ShaderNodeNormalMap")
nt.links.new(tex("normal.png", "Non-Color").outputs["Color"], nm.inputs["Color"])
nt.links.new(nm.outputs["Normal"], bsdf.inputs["Normal"])
bsdf.inputs["Roughness"].default_value = 0.5
bpy.ops.object.select_all(action="DESELECT")
lo.select_set(True)
bpy.context.view_layer.objects.active = lo
bpy.ops.export_scene.gltf(
    filepath=os.path.join(OUT, "heart-raw.glb"),
    export_format="GLB",
    use_selection=True,
    export_yup=True,
    export_apply=True,
    export_tangents=True,
    export_image_format="AUTO",
)
print("EXPORTED")
