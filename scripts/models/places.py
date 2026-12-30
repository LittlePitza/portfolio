"""Where each part of a machine lands on the last frame of its exploded sequence, 0 to 1."""
import sys,json,importlib,bpy
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as wc
name=sys.argv[1]; m=importlib.import_module(name); k=m.build()
k.studio(**m.VIEW,res=(840,735),samples=1); k.fit((-22,),1); k.pose(1,-22); bpy.context.view_layer.update()
out={}
for part,(e,v) in k.groups.items():
    pts=[wc(k.sc,k.cam,o.matrix_world@Vector(c)) for o in e.children_recursive if o.type in("MESH","CURVE") and not o.hide_render for c in o.bound_box]
    if pts:
        xs=[p.x for p in pts]; ys=[p.y for p in pts]
        out[part]=[round(min(xs),3),round(max(xs),3),round(1-max(ys),3),round(1-min(ys),3)]
json.dump(out,open(f"out/{name}_places.json","w"))
