"""Small modelling kit: rounded solids, cut wells, materials and a studio, all from code."""
import bpy, bmesh, math, random
from mathutils import Vector, Matrix
from PIL import Image, ImageDraw, ImageFont

INTER="/usr/share/fonts/opentype/inter/"
def lin(h):
    h=h.lstrip("#"); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)

class Kit:
    def __init__(s):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        s.sc=bpy.context.scene; s.col=s.sc.collection; s.mats={}; s.groups={}; s.fonts={}
        s.root=bpy.data.objects.new("root",None); s.col.objects.link(s.root); s.part("body",(0,0,0)); s.g="body"
    # ---- parts that come apart
    def part(s,name,vec=(0,0,0)):
        if name not in s.groups:
            e=bpy.data.objects.new("part_"+name,None); s.col.objects.link(e); e.parent=s.root; s.groups[name]=(e,Vector(vec))
        s.g=name; return s
    def pose(s,k=0,yaw=0):
        for e,v in s.groups.values(): e.location=Vector((v.x,v.y,v.z*1.3))*k
        s.root.location=(0,0,1.45*k)
        s.root.rotation_euler=(0,0,math.radians(yaw))
    def add(s,data,name,loc=(0,0,0),rot=(0,0,0),mat=None):
        o=bpy.data.objects.new(name,data); s.col.objects.link(o); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]
        o.parent=s.groups[s.g][0]
        if mat is not None: o.data.materials.append(s.mat(mat) if isinstance(mat,str) else mat)
        return o
    # ---- materials
    def mat(s,color,rough=.42,metal=0,coat=.12,grain=.035,emit=0,glass=0,ior=1.45):
        key=(color,rough,metal,coat,grain,emit,glass)
        if key in s.mats: return s.mats[key]
        m=bpy.data.materials.new(str(key)); m.use_nodes=True; nt=m.node_tree; b=nt.nodes["Principled BSDF"]; I=b.inputs
        I["Base Color"].default_value=lin(color); I["Roughness"].default_value=rough; I["Metallic"].default_value=metal
        I["Coat Weight"].default_value=coat; I["Coat Roughness"].default_value=.25
        if emit: I["Emission Color"].default_value=lin(color); I["Emission Strength"].default_value=emit
        if glass: I["Transmission Weight"].default_value=glass; I["IOR"].default_value=ior
        if grain:
            n=nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value=95; n.inputs["Detail"].default_value=2
            t=nt.nodes.new("ShaderNodeTexCoord"); nt.links.new(t.outputs["Object"],n.inputs["Vector"])
            u=nt.nodes.new("ShaderNodeBump"); u.inputs["Strength"].default_value=grain*2.4; u.inputs["Distance"].default_value=.02
            nt.links.new(n.outputs[0],u.inputs["Height"]); nt.links.new(u.outputs[0],I["Normal"])
        s.mats[key]=m; return m
    def screen(s,img,emit=1.0,rough=.16,paper=False):
        m=bpy.data.materials.new("scr"+img); m.use_nodes=True; nt=m.node_tree; b=nt.nodes["Principled BSDF"]
        t=nt.nodes.new("ShaderNodeTexImage"); t.image=bpy.data.images.load(img); t.interpolation="Cubic"
        nt.links.new(t.outputs[0],b.inputs["Base Color"]); b.inputs["Roughness"].default_value=.7 if paper else rough
        if not paper:
            nt.links.new(t.outputs[0],b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value=emit
            b.inputs["Coat Weight"].default_value=.6; b.inputs["Coat Roughness"].default_value=.06
        return m
    # ---- solids
    @staticmethod
    def rr(w,h,r,n=10):
        r=min(r,w/2-1e-4,h/2-1e-4); P=[]
        for cx,cy,a in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
            for i in range(n+1):
                q=math.radians(a+90*i/n); P.append((cx+r*math.cos(q),cy+r*math.sin(q)))
        return P
    @staticmethod
    def circle(r,n=96): return [(r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n)) for i in range(n)]
    def prism(s,P,z0,z1,name="p",taper=1):
        me=bpy.data.meshes.new(name); bm=bmesh.new()
        lo=[bm.verts.new((x,y,z0)) for x,y in P]; hi=[bm.verts.new((x*taper,y*taper,z1)) for x,y in P]; n=len(P)
        bm.faces.new(lo[::-1]); bm.faces.new(hi)
        for i in range(n): bm.faces.new((lo[i],lo[(i+1)%n],hi[(i+1)%n],hi[i]))
        for f in bm.faces: f.smooth=True
        bm.normal_update(); bm.to_mesh(me); bm.free(); return me
    def bevel(s,o,w=.05,seg=4,ang=35):
        m=o.modifiers.new("b","BEVEL"); m.width=w; m.segments=seg; m.limit_method="ANGLE"; m.angle_limit=math.radians(ang); m.harden_normals=True; m.miter_outer="MITER_ARC"; return o
    def box(s,w,h,d,loc=(0,0,0),r=.1,bev=.04,mat="#ffffff",rot=(0,0,0),taper=1,cuts=(),name="box"):
        """A rounded slab standing on loc.z; cuts are (outline, x, y, depth) wells from its top."""
        o=s.add(s.prism(s.rr(w,h,r),0,d,name,taper),name,loc,rot,mat); s._cut(o,d,cuts); return s.bevel(o,bev)
    def cyl(s,r,d,loc=(0,0,0),bev=.03,mat="#ffffff",rot=(0,0,0),taper=1,n=96,cuts=(),name="cyl"):
        o=s.add(s.prism(s.circle(r,n),0,d,name,taper),name,loc,rot,mat); s._cut(o,d,cuts); return s.bevel(o,bev)
    def _cut(s,o,d,cuts):
        for i,(P,x,y,depth) in enumerate(cuts):
            c=bpy.data.objects.new("cut",s.prism(P,d-depth,d+1)); s.col.objects.link(c); c.parent=o; c.location=(x,y,0); c.hide_render=True; c.display_type="WIRE"
            m=o.modifiers.new("c%d"%i,"BOOLEAN"); m.operation="DIFFERENCE"; m.object=c; m.solver="EXACT"
    def plane(s,w,h,loc,mat,rot=(0,0,0),curl=0,fine=1):
        """A textured sheet; curl bends it up along its length."""
        me=bpy.data.meshes.new("pl"); bm=bmesh.new(); uv=bm.loops.layers.uv.new(); nx,ny=1,(24 if curl else fine)
        g=[]
        for j in range(ny+1):
            t=j/ny; y=(t-.5)*h; z=0
            if curl:
                a=curl*t; R=h/curl; y=-h/2+R*math.sin(a); z=R*(1-math.cos(a))
            g.append([(bm.verts.new((-w/2,y,z)),(0,t)),(bm.verts.new((w/2,y,z)),(1,t))])
        for j in range(ny):
            q=[g[j][0],g[j][1],g[j+1][1],g[j+1][0]]; f=bm.faces.new([v for v,_ in q]); f.smooth=True
            for l,(_,c) in zip(f.loops,q): l[uv].uv=c
        bm.to_mesh(me); bm.free(); return s.add(me,"plane",loc,rot,mat)
    def rplane(s,w,h,loc,mat,r=.1,rot=(0,0,0)):
        me=bpy.data.meshes.new("rp"); bm=bmesh.new(); uv=bm.loops.layers.uv.new(); P=s.rr(w,h,r)
        f=bm.faces.new([bm.verts.new((x,y,0)) for x,y in P])
        for l,(x,y) in zip(f.loops,P): l[uv].uv=(x/w+.5,y/h+.5)
        bm.to_mesh(me); bm.free(); return s.add(me,"rp",loc,rot,mat)
    def text(s,t,size,loc,mat="#141414",rot=(0,0,0),align="CENTER",font="Inter-Bold.otf",d=.004):
        c=bpy.data.curves.new("t","FONT"); c.body=t; c.size=size; c.align_x=align; c.align_y="CENTER"; c.extrude=d; c.resolution_u=6
        if font not in s.fonts: s.fonts[font]=bpy.data.fonts.load(INTER+font)
        c.font=s.fonts[font]; return s.add(c,"t",loc,rot,mat)
    def tube(s,pts,r,mat,cyclic=False,res=6):
        c=bpy.data.curves.new("tube","CURVE"); c.dimensions="3D"; c.bevel_depth=r; c.bevel_resolution=res; c.resolution_u=24; c.use_fill_caps=True
        sp=c.splines.new("BEZIER"); sp.bezier_points.add(len(pts)-1); sp.use_cyclic_u=cyclic
        for b,p in zip(sp.bezier_points,pts): b.co=p; b.handle_left_type=b.handle_right_type="AUTO"
        return s.add(c,"tube",(0,0,0),(0,0,0),mat)
    def coil(s,a,b,R,r,turns,mat,sag=0):
        a,b=Vector(a),Vector(b); ax=(b-a); L=ax.length; ax.normalize(); u=ax.orthogonal().normalized(); w=ax.cross(u); n=turns*18
        c=bpy.data.curves.new("coil","CURVE"); c.dimensions="3D"; c.bevel_depth=r; c.bevel_resolution=4; sp=c.splines.new("POLY"); sp.points.add(n)
        for i in range(n+1):
            t=i/n; q=2*math.pi*turns*t; p=a+ax*L*t+u*R*math.cos(q)+w*R*math.sin(q)+Vector((0,0,-sag*math.sin(math.pi*t))); sp.points[i].co=(*p,1)
        sp.use_smooth=True; return s.add(c,"coil",(0,0,0),(0,0,0),mat)
    def sphere(s,r,loc,mat,scale=(1,1,1)):
        me=bpy.data.meshes.new("s"); bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=48,v_segments=24,radius=r)
        for f in bm.faces: f.smooth=True
        bm.to_mesh(me); bm.free(); o=s.add(me,"s",loc,(0,0,0),mat); o.scale=scale; return o
    def inst(s,src,places):
        for loc,rot,sc in places:
            o=bpy.data.objects.new("i",src.data); s.col.objects.link(o); o.parent=s.groups[s.g][0]; o.location=loc; o.rotation_euler=rot; o.scale=(sc,)*3
    def screw(s,x,y,z,r=.13):
        s.cyl(r,.05,(x,y,z-.02),.015,s.mat("#b9bbbd",.3,1,0,0),n=40); a=random.uniform(0,180)
        s.box(r*1.35,.035,.012,(x,y,z+.024),.005,.002,s.mat("#3a3a3a",.5,1,0,0),(0,0,a))
    # ---- studio
    def studio(s,cam=(0,-15,15.5),look=(0,0,.4),lens=70,shadow=True,res=(1600,1200),samples=96,size=30):
        sc=s.sc; sc.render.engine="CYCLES"; c=sc.cycles; c.samples=samples; c.use_denoising=True; c.denoising_quality="BALANCED"; c.max_bounces=6; c.diffuse_bounces=3; c.glossy_bounces=3; c.transmission_bounces=6; c.use_adaptive_sampling=True; c.adaptive_threshold=.03
        sc.render.resolution_x,sc.render.resolution_y=res; sc.render.film_transparent=True; sc.render.image_settings.file_format="PNG"; sc.render.image_settings.color_mode="RGBA"
        sc.view_settings.view_transform="Khronos PBR Neutral"; sc.render.use_persistent_data=True
        w=bpy.data.worlds.new("w"); sc.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(.92,.95,1,1); w.node_tree.nodes["Background"].inputs[1].default_value=.55
        def area(loc,size,power,col=(1,1,1),sy=None):
            l=bpy.data.lights.new("a","AREA"); l.energy=power; l.size=size; l.color=col
            if sy: l.shape="RECTANGLE"; l.size_y=sy
            o=bpy.data.objects.new("a",l); s.col.objects.link(o); o.location=loc; o.rotation_euler=(Vector((0,0,0))-Vector(loc)).to_track_quat("-Z","Y").to_euler()
        area((-9,5,12),6,2300,(1,.97,.92)); area((11,3,7),2,700,(.95,.97,1),9); area((2,-12,9),9,420); 
        if shadow:
            me=s.prism(s.rr(size*3,size*3,1),-.02,0); g=bpy.data.objects.new("floor",me); s.col.objects.link(g); g.is_shadow_catcher=True
        d=bpy.data.cameras.new("c"); d.lens=lens; o=bpy.data.objects.new("c",d); s.col.objects.link(o); o.location=cam; o.rotation_euler=(Vector(look)-Vector(cam)).to_track_quat("-Z","Y").to_euler(); sc.camera=o; s.cam=o
    def fit(s,yaws=(0,),k=0,pad=1.05):
        """Zooms the lens so every part stays in frame at these poses."""
        from bpy_extras.object_utils import world_to_camera_view as wc
        lo=[9,9]; hi=[-9,-9]
        for y in yaws:
            s.pose(k,y); bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()
            for o in s.col.objects:
                if o.type not in("MESH","CURVE") or o.hide_render or o.name.startswith("floor"): continue
                for c in o.bound_box:
                    p=wc(s.sc,s.cam,o.matrix_world@Vector(c)); 
                    for i in(0,1): lo[i]=min(lo[i],p[i]); hi[i]=max(hi[i],p[i])
        d=s.cam.data; z=max(hi[0]-lo[0],hi[1]-lo[1])*pad; d.lens/=z
        a=s.sc.render.resolution_y/s.sc.render.resolution_x
        d.shift_x=((lo[0]+hi[0])/2-.5)/z; d.shift_y=((lo[1]+hi[1])/2-.5)/z*a
    def shot(s,path):
        s.sc.render.filepath=path; bpy.ops.render.render(write_still=True)

def F(size,w="Medium"): return ImageFont.truetype(INTER+f"Inter-{w}.otf",size)
