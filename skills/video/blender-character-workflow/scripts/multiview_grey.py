"""Grey-model multi-view renders for the blender-character-workflow skill.

Usage (headless):
  blender -b [file.blend] --factory-startup -noaudio \
      --python multiview_grey.py -- <out_dir> [res] [samples]

With no .blend argument a simple test head (sphere + hair cap + eyes) is
built so the pipeline can be smoke-tested. Views: front, left, right,
three-quarter, top — fixed ortho cameras, grey override material, Cycles CPU
(the only engine that renders headless on this VM).
"""
import math
import os
import sys

import bpy
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
OUT = os.path.abspath(argv[0]) if argv else "/tmp/multiview"
RES = int(argv[1]) if len(argv) > 1 else 512
SAMPLES = int(argv[2]) if len(argv) > 2 else 16
os.makedirs(OUT, exist_ok=True)


def build_test_head():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete()
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1.0, location=(0, 0, 1.6))
    head = bpy.context.object
    head.scale = (0.85, 0.9, 1.05)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1.02, location=(0, 0.12, 1.78))
    hair = bpy.context.object
    hair.scale = (0.9, 0.95, 1.0)
    for x in (-0.32, 0.32):  # eyes, character faces -Y
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.11, location=(x, -0.82, 1.65))
    bpy.ops.mesh.primitive_cone_add(radius1=0.09, depth=0.35,
                                    location=(0, -0.95, 1.45),
                                    rotation=(math.radians(100), 0, 0))
    return Vector((0, 0, 1.6)), 2.6


meshes = [o for o in bpy.data.objects if o.type == "MESH"]
if meshes and bpy.data.filepath:  # a real .blend was opened
    lo = Vector((1e9,) * 3)
    hi = Vector((-1e9,) * 3)
    for o in meshes:
        for c in o.bound_box:
            w = o.matrix_world @ Vector(c)
            lo = Vector(map(min, lo, w))
            hi = Vector(map(max, hi, w))
    center, size = (lo + hi) / 2, max(hi - lo) * 1.25
else:
    center, size = build_test_head()
    meshes = [o for o in bpy.data.objects if o.type == "MESH"]

grey = bpy.data.materials.new("grey_override")
grey.use_nodes = True
grey.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.35, 0.35, 0.38, 1)
for o in meshes:
    for poly in o.data.polygons:
        poly.use_smooth = True
    o.data.materials.clear()
    o.data.materials.append(grey)

for loc, energy in (((4, -4, 6), 4), ((-4, -2, 3), 1.5), ((0, 5, 4), 2)):
    bpy.ops.object.light_add(type="SUN", location=loc)
    sun = bpy.context.object
    sun.data.energy = energy
    sun.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()

world = bpy.data.worlds.new("w") if not bpy.data.worlds else bpy.data.worlds[0]
bpy.context.scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.9, 0.9, 0.9, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.6

# Character faces -Y. (name, camera offset direction)
VIEWS = {
    "front": (0, -1, 0.05),
    "left": (-1, 0, 0.05),   # upstream convention: left view, nose points screen-right
    "right": (1, 0, 0.05),
    "three-quarter": (0.7, -0.7, 0.25),
    "top": (0, -0.001, 1),
}
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = SAMPLES
scene.cycles.device = "CPU"
scene.cycles.use_denoising = True
scene.render.resolution_x = scene.render.resolution_y = RES

bpy.ops.object.camera_add()
cam = bpy.context.object
scene.camera = cam
cam.data.type = "ORTHO"
cam.data.ortho_scale = size

for name, direction in VIEWS.items():
    d = Vector(direction).normalized()
    cam.location = center + d * size * 3
    cam.rotation_euler = (center - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.render.filepath = os.path.join(OUT, f"{name}.png")
    bpy.ops.render.render(write_still=True)
    print("VIEW_OK", name, scene.render.filepath)

print("MULTIVIEW_DONE", OUT)
