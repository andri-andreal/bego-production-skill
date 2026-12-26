#!/usr/bin/env bash
# Verify Blender availability + headless Cycles render on this VM.
set -euo pipefail
BLENDER="${BLENDER:-$HOME/workspace/tools/blender/blender-4.5.17-linux-x64/blender}"
[ -x "$BLENDER" ] || { echo "FAIL: blender not found at $BLENDER"; exit 1; }
"$BLENDER" --version | head -1
TMP="$(mktemp -d)"
cat > "$TMP/t.py" <<'PY'
import bpy, sys
bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(0, 0, 1))
bpy.ops.object.camera_add(location=(0, -6, 1.5))
cam = bpy.context.object
cam.rotation_euler = (1.35, 0, 0)
bpy.context.scene.camera = cam
bpy.ops.object.light_add(type='SUN', location=(3, -3, 5))
s = bpy.context.scene
s.render.engine = 'CYCLES'
s.cycles.samples = 16
s.cycles.device = 'CPU'
s.render.resolution_x = s.render.resolution_y = 256
s.render.filepath = sys.argv[sys.argv.index('--') + 1]
bpy.ops.render.render(write_still=True)
print('CYCLES_CPU_RENDER_OK')
PY
"$BLENDER" -b --factory-startup -noaudio --python "$TMP/t.py" -- "$TMP/out.png" 2>&1 | grep -E 'CYCLES_CPU_RENDER_OK|Error'
[ -s "$TMP/out.png" ] && echo "OK: headless Cycles CPU render works ($TMP/out.png)"
