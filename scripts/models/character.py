"""Luis: one character for the portrait on About and for the walk between pages."""
import numpy as np, math, bpy, sys
from mathutils import Vector, Matrix
from kit import Kit, lin
from sdf import *

INK="#191817"; SKIN="#efd6be"; ORANGE="#f04a17"; TEE="#1c1b1a"; CREAM="#f3efe6"
CUT=.50                                   # where the lid of the head comes off
STEP=float(__import__("os").environ.get("STEP",".022"))

def skull(p):
    x,y,z=p; w=.985-.13*np.clip(-z-.1,0,1.4)+.02*np.clip(z,0,1)
    q=((np.abs(x)/w)**2.5+(np.abs(y+.02)/1.0)**2.4+(np.abs(z)/1.24)**2.5)**(1/2.45)
    return (q-1)*.98
def face(p):
    x,y,z=p; d=skull(p); X=np.abs(x)
    d=smin(d,cap(p,(0,-.95,.10),(0,-1.15,-.20),.075,.125),.12)              # nose
    d=smin(d,ell((X,y,z),(.085,-1.06,-.235),(.075,.09,.065)),.05)
    d=smin(d,ell((X,y,z),(.52,-.80,-.20),(.24,.16,.18)),.16)                 # cheeks
    d=smin(d,cap((X,y,z),(.14,-.97,.33),(.62,-.80,.33),.075,.06),.16)        # brow ridge
    ear=smax(ell((X,y,z),(1.02,.10,-.06),(.13,.20,.27)),-ell((X,y,z),(1.13,.03,-.05),(.09,.115,.17)),.04)
    d=smin(d,ear,.05)
    d=smax(d,-ell((X,y,z),(.36,-1.03,.06),(.235,.17,.19)),.07)               # sockets
    return d
def azim(p): return np.degrees(np.arctan2(np.abs(p[0]),-(p[1]-.05)))
def beard(p,smile):
    x,y,z=p; X=np.abs(x); a=azim(p)
    top=np.interp(a,[0,14,26,38,50,62,74,82,100],[-.37,-.37,-.42,-.53,-.52,-.33,.05,.42,.62]).astype(f32)
    d=smin(skull(p)-.075,ell(p,(0,-.50,-1.10),(.62,.56,.40)),.25)            # fuller at the chin
    d=smax(d,-(skull(p)+.05),.03); d=smax(d,z-top,.10); d=smax(d,(a-93)/62,.10)
    t=chain((X,y,z),[(0,-1.075,-.385,.085),(.16,-1.075,-.405,.105),(.34,-.99,-.50,.075),(.46,-.89,-.60,.035)],.06)   # moustache
    d=smin(d,t,.045)
    return smax(d,-mouth(p,smile,.02),.035)
def mouth(p,s,g=0):
    """The hollow of the smile: a crescent that opens with s."""
    x,y,z=p; up=-.565+.62*x*x; lo=-.60-.02*s*1+(.62*x*x)*(1+0*s)-(.06+.22*s)*np.clip(1-(x/.38)**2,0,1)
    m=np.maximum(z-up,lo-z)*.8; m=np.maximum(m,np.abs(x)-.40); m=np.maximum(m,y+.62); return m-g
def hairline(p):
    a=azim(p); left=p[0]<0
    base=np.interp(a,[0,30,55,72,84,100,130,180],[.73,.72,.62,.47,.30,.10,-.42,-.55])
    wave=.055*np.sin(p[0]*6.2+.7)*np.clip(1-a/70,0,1)
    return (base+wave).astype(f32)
def hair(p):
    x,y,z=p
    d=skull(p)-.135
    d=smin(d,ell(p,(.10,-.10,.98),(.92,.92,.42)),.20)                         # volume on top
    q=ell(p,(-.12,-.74,1.10),(.80,.36,.33)); d=smin(d,q,.14)                 # the sweep over the forehead
    d=smin(d,ell(p,(.62,-.56,.98),(.40,.40,.36)),.14)
    # locks: long grooves that follow the sweep from the parting on his right to the left
    u=(z-.75)*1.15+.42*np.sin((x+.55)*1.35)+(y+.2)*.62; w=u+.05*np.sin(x*5+y*3)
    g=np.abs(np.sin(w*13.5)); d=d+.030*(1-g)**2.2+.007*np.cos(w*31+1)
    d=smax(d,hairline(p)-z,.07); return smax(d,-(skull(p)+.05),.03)
def bowl(p): return ell(p,(0,.02,CUT+.04),(.84,.84,.72))

def head(k,smile=0,open_=0,step=STEP):
    """Builds the head in parts: 'head' turns, 'lid' lifts, 'eyes' look and blink."""
    lo,hi=(-1.35,-1.45,-1.75),(1.35,1.35,1.75)
    lower=lambda d,p: smax(smax(d,p[2]-CUT+.006,.02),-bowl(p),.02)
    skin=k.mat(SKIN,.46,0,.10,.012); ink=k.mat(INK,.50,0,.18,.0)
    s=skin.node_tree.nodes["Principled BSDF"].inputs; s["Subsurface Weight"].default_value=.22; s["Subsurface Radius"].default_value=(.40,.14,.07); s["Subsurface Scale"].default_value=.25
    k.part("head"); k.add(mesh(lambda p:lower(smax(face(p),-mouth(p,smile,.03),.03),p),lo,hi,step),"face",mat=skin)
    fuzz=k.mat(INK,.72,0,.05,.10); b=k.add(mesh(lambda p:lower(beard(p,smile),p),lo,hi,step),"beard",mat=fuzz); dots(k,b.data,smile)
    k.add(mesh(lambda p:lower(hair(p),p),lo,hi,step),"hair",mat=ink)
    k.add(mesh(lambda p:smax(skull(p)+.16,np.maximum(np.abs(p[0])-.44,np.maximum(p[2]+.47,-p[2]-1.02)),.03),(-.6,-1.2,-1.2),(.6,.6,-.2),step*1.3),"throat",mat=k.mat("#3a1512",.6,0,0,0))
    k.add(mesh(lambda p:smax(ell(p,(0,-.62,-.555),(.35,.40,.075)),-p[2]-.64+.62*p[0]**2,.02)+0*p[0],(-.6,-1.2,-1),(.6,-.1,-.2),step),"teeth",mat=k.mat("#fbf8f1",.25,0,.5,0))
    if smile>.3: k.add(mesh(lambda p:ell(p,(0,-.70,-.80),(.21,.24,.075)),(-.4,-1.1,-1),(.4,-.3,-.6),step),"tongue",mat=k.mat("#d9604c",.4,0,.4,0))
    k.add(mesh(lambda p:smax(np.abs(bowl(p)+.045)-.02,p[2]-CUT+.03,.01),lo,hi,step*1.4),"bowl",mat=k.mat(ORANGE,.5,0,.2,.02))
    for sx in(-1,1):
        # brows: thick, a little arched
        P=[(sx*.12,-1.045,.350,.060),(sx*.24,-1.045,.388,.078),(sx*.37,-1.01,.398,.078),(sx*.51,-.935,.360,.064),(sx*.66,-.83,.262,.034)]
        k.part("brows"); k.add(mesh(lambda p:chain(p,P,.12),(min(0,sx),-1.3,.1),(max(0,sx),-.6,.6),step*.6),"brow",mat=fuzz)
        eye(k,sx)
    up=lambda d,p: smax(d,CUT+.006-p[2],.02)
    k.part("lid"); k.add(mesh(lambda p:smax(up(hair(p),p),-bowl(p),.02),lo,hi,step),"hairtop",mat=ink)
    k.add(mesh(lambda p:smax(up(skull(p),p),-bowl(p),.02),lo,hi,step),"skulltop",mat=skin)
E_=(.36,-.80,.055); R_=.215
def half(k,r,name,mat,seg=64,ring=32,deg=90):
    """A cap of a sphere around +z, deg wide from its pole."""
    import bmesh; me=bpy.data.meshes.new(name); bm=bmesh.new(); rows=[]
    for j in range(1,ring+1):
        a=math.radians(deg)*j/ring; rows.append([bm.verts.new((r*math.sin(a)*math.cos(2*math.pi*i/seg),r*math.sin(a)*math.sin(2*math.pi*i/seg),r*math.cos(a))) for i in range(seg)])
    t=bm.verts.new((0,0,r))
    for i in range(seg): bm.faces.new((t,rows[0][i],rows[0][(i+1)%seg]))
    for A,B in zip(rows,rows[1:]):
        for i in range(seg): bm.faces.new((A[i],B[i],B[(i+1)%seg],A[(i+1)%seg]))
    for f in bm.faces: f.smooth=True
    bm.to_mesh(me); bm.free(); o=k.add(me,name,mat=mat); s=o.modifiers.new("s","SOLIDIFY"); s.thickness=.02; s.offset=1; b=o.modifiers.new("b","BEVEL"); b.width=.008; b.segments=3; return o
def eye(k,sx):
    c=(sx*E_[0],E_[1],E_[2]); k.part("head")
    k.sphere(R_,c,k.mat("#fdfaf3",.12,0,1,0))
    g=bpy.data.objects.new(f"gaze{sx}",None); k.col.objects.link(g); g.parent=k.groups["head"][0]; g.location=c
    for r,d,m in((R_+.002,33,k.mat("#3b2115",.12,0,1,0)),(R_+.006,20,k.mat("#0b0a0a",.08,0,1,0))):
        o=half(k,r,"iris",m,48,12,d); o.modifiers.clear(); o.parent=g; o.rotation_euler=(math.radians(90),0,0)
    s=k.sphere(.028,(sx*0-.055,-(R_+.012),.07),k.mat("#ffffff",.2,0,0,0,2.2)); s.parent=g; s.scale=(1,.35,1)
    skin=k.mat(SKIN,.46,0,.10,.012)
    for n,up in(("up",1),("low",-1)):
        o=half(k,R_+.012,f"lid_{n}{sx}",skin); o.location=c
        # a dark line on the edge of the upper lid, as the drawing has
        if up==1:
            l=k.tube([((R_+.030)*math.cos(math.radians(a)),(R_+.030)*math.sin(math.radians(a)),0) for a in range(12,169,13)],.017,k.mat(INK,.5,0,.1,0)); l.parent=o
def look(k,gx=0,gz=0,blink=0,wide=0,brow=0):
    """gx, gz: where the eyes point, in degrees. blink: 0 open, 1 shut."""
    ob=bpy.data.objects
    for sx in(-1,1):
        ob[f"gaze{sx}"].rotation_euler=(math.radians(gz),0,math.radians(gx))
        up=(27+16*wide)*(1-blink)-13*blink-gz*.5*(1-blink); lo=(20+7*wide)*(1-blink)+13*blink+gz*.3*(1-blink)
        ob[f"lid_up{sx}"].rotation_euler=(math.radians(-up),math.radians(sx*7*(1-wide)),0); ob[f"lid_low{sx}"].rotation_euler=(math.radians(180+lo),0,0)
    k.groups["brows"][0].location=(0,0,.05*wide+brow*.03-.02*blink)
def dots(k,me,smile):
    """The beard's dots: a tidy pattern of small cream studs, as in the drawing."""
    from mathutils.bvhtree import BVHTree
    t=BVHTree.FromPolygons([v.co for v in me.vertices],[p.vertices for p in me.polygons]); m=k.mat(CREAM,.5,0,.1,0)
    src=k.sphere(.0135,(0,0,-9),m); src.hide_render=True; P=[]
    for j in range(-13,26):
        z=.42-j*.082 if j>=0 else 9
        if z<-1.6: break
        for i in range(-24,25):
            a=math.radians((i+.5*(j%2))*4.9); D=Vector((math.sin(a),-math.cos(a),0)); O=Vector((0,0,z*.62-.02))
            D=(Vector((math.sin(a)*1.0,-math.cos(a)*1.0,z))-O).normalized(); h=t.ray_cast(O+D*3,-D)
            if h[0] is None: continue
            q=h[0]; n=h[1]; f=[np.array([[[c]]],f32) for c in q]
            if beard([c+0 for c in f],smile)[0,0,0]>.05 or n.dot(D)<.45: continue
            if mouth(f,smile,.05)[0,0,0]<.03: continue
            P.append((q,D.to_track_quat("Z","Y").to_euler(),1))
    k.inst(src,P)

def torso(k):
    """The bust: an orange corduroy overshirt open over a black tee, and the chain."""
    k.part("body"); lo,hi=(-2.35,-1.35,-3.55),(2.35,1.35,-1.0)
    def body(p):
        x,y,z=p; X=np.abs(x)
        d=ell((X,y,z),(0,.08,-3.15),(1.45,.80,1.15)); d=smin(d,cap((X,y,z),(.35,.10,-2.18),(1.38,.12,-2.62),.36,.50),.30)
        return smin(d,cap((X,y,z),(1.45,.10,-2.7),(1.66,.05,-3.7),.48,.44),.25)
    def floor(d,p): return smax(d,-3.42-p[2],.03)
    neck=k.mat(SKIN,.46,0,.10,.012)
    k.add(mesh(lambda p:smin(cap(p,(0,.10,-1.0),(0,.12,-2.3),.47,.52),ell(p,(0,.05,-2.35),(.7,.5,.25)),.2),(-1,-1,-2.6),(1,1,-.9),STEP*1.4),"neck",mat=neck)
    tee=lambda p:smax(body(p),-smax(cap(p,(0,.02,-1.5),(0,-.06,-2.6),.50,.54),-(p[2]+2.17-.18*p[1]),.03),.03)
    k.add(mesh(lambda p:floor(tee(p),p),lo,hi,STEP*1.3),"tee",mat=k.mat(TEE,.8,0,0,.12))
    col=lambda p:np.sqrt((np.sqrt((p[0]/1.0)**2+((p[1]+.02)/1.0)**2)-.565)**2+((p[2]+2.10-.16*p[1])/1.35)**2)-.055
    k.add(mesh(col,(-.8,-.9,-2.5),(.8,.8,-1.7),STEP),"collar",mat=k.mat(TEE,.8,0,0,.12))
    def shirt(p):
        x,y,z=p; X=np.abs(x); d=body(p)-.085
        d=d-.014*np.abs(np.sin(z*31+.5*np.sin(x*2)))                           # ribs
        gap=X-(.36+.10*np.clip(-z-2.0,0,2)+.05)                                  # open at the front
        d=smax(d,-np.maximum(-gap*-1*-1,0)*0-np.where(y<.15,gap,9),.05)
        d=smax(d,-cap(p,(0,.10,-1.5),(0,.02,-2.12),.62,.66),.04)
        return smax(d,-(body(p)-.012),.01)
    o=k.mat(ORANGE,.74,0,.04,.10)
    k.add(mesh(lambda p:floor(shirt(p),p),lo,hi,STEP),"shirt",mat=o)
    for z in(-2.62,-3.02):                                                   # buttons
        x=.545+.075*(-z-2.0); f=[np.array([[[c]]],f32) for c in(x,0,z)]
        ys=np.arange(-1.3,0,.004,dtype=f32); v=shirt([np.full((1,1,len(ys)),x,f32),ys.reshape(1,1,-1),np.full((1,1,len(ys)),z,f32)])[0,0]; y=float(ys[np.argmax(v<0)])
        k.cyl(.062,.03,(x,y+.004,z),.012,k.mat(CREAM,.3,0,.5,0),(98,0,8),n=40)
    # the shirt's collar: two flaps that follow the neck
    for sx in(-1,1):
        fl=lambda p:smax(np.abs(np.sqrt((p[0]/1.04)**2+((p[1]-.03)/1.0)**2)-.70-.26*np.clip(-p[2]-1.86,0,1))-.042,np.maximum.reduce([p[2]+1.86-.10*p[1],-p[2]-2.22-.20*np.clip(-p[1],0,1),-(p[0]*sx-.30-.2*np.clip(-p[2]-1.86,0,1))]),.05)
        k.add(mesh(fl,(-1.2,-1.2,-2.6),(1.2,1.2,-1.6),STEP),"flap",mat=o)
    steel=k.mat("#cfd2d6",.22,1,.3,0)
    pts=[(math.sin(t)*.50,-.60-.24*math.cos(t),-2.06-.56*max(0,math.cos(t))**1.3) for t in np.linspace(-1.5,1.5,60)]
    chainlinks(k,pts,steel); k.box(.15,.20,.055,(0,-.90,-2.80),.03,.012,steel,(82,0,0))
def chainlinks(k,pts,m,r=.026):
    import bmesh; bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=.0085,major_segments=20,minor_segments=8); s=bpy.context.object; s.hide_render=True; s.data.materials.append(m)
    for f in s.data.polygons: f.use_smooth=True
    V=[Vector(p) for p in pts]; P=[]; d=0; nx=0; n=0
    for a,b in zip(V,V[1:]):
        L=(b-a).length
        while nx<=d+L:
            c=a+(b-a)*((nx-d)/L); q=(b-a).to_track_quat("X","Z").to_matrix()@Matrix.Rotation(math.radians(45 if n%2 else -45),3,"X"); P.append((c,q.to_euler(),1)); nx+=r*1.55; n+=1
        d+=L
    k.inst(s,P)
VIEW=dict(cam=(0,-16,1.0),look=(0,0,-.55),lens=70)
ELEV=7
RISE=.44                                  # the torso sits this much closer to the head
def extras(k):
    """What only shows with the lid up: the spring that holds it and the light inside."""
    k.part("spring"); k.part("lid")
def bust(smile=0):
    k=Kit(); head(k,smile); torso(k)
    H=k.groups["head"][0]
    for g in("lid","brows"): k.groups[g][0].parent=H
    k.steel=k.mat("#cfd2d6",.25,1,.3,0); k.springs=[]
    look(k); pose(k); return k
def pose(k,yaw=0,pitch=0,roll=0,lift=0,gaze=(0,0),blink=0,wide=0):
    """Turns the head, points the eyes and lifts the lid (0 to 1)."""
    H=k.groups["head"][0]; k.groups["body"][0].location=(0,0,RISE); k.root.location=(0,0,0); k.root.rotation_euler=(0,0,0)
    H.rotation_euler=(math.radians(pitch),math.radians(roll),math.radians(yaw)); H.location=(0,0,.03*lift)
    L=k.groups["lid"][0]; L.location=(-.20*lift,0,1.0*lift); a=math.radians(-15*lift); L.rotation_euler=(0,a,0)
    look(k,gaze[0],gaze[1],blink,wide)
    for o in k.springs: bpy.data.objects.remove(o)
    k.springs=[]
    if lift>.02:
        k.part("head")
        for x,y in((0,.1),):
            top=Vector((x-.20*lift+.10*math.sin(a),y,CUT+.30+1.0*lift)); o=k.coil((x,y,CUT-.42),top,.30,.034,9,k.steel); k.springs.append(o)
        l=bpy.data.lights.new("in","POINT"); l.energy=26*lift; l.color=(1,.72,.42); l.shadow_soft_size=.2; o=bpy.data.objects.new("in",l); k.col.objects.link(o); o.parent=H; o.location=(0,-.15,CUT+.25); k.springs.append(o)
def frame(k,x0,x1,z0,z1,res):
    """A fixed camera on this window of the y=0 plane, the same for every frame."""
    k.studio(**VIEW,res=res,samples=24,shadow=False); lights(k); d=k.cam.data; w,h=res
    k.cam.location=(0,-16*math.cos(math.radians(ELEV)),16*math.sin(math.radians(ELEV))); k.cam.rotation_euler=(math.radians(90-ELEV),0,0); d.sensor_fit="HORIZONTAL"; d.sensor_width=36
    d.lens=36*16/(x1-x0); cz=0; d.shift_x=((x0+x1)/2)/(x1-x0); d.shift_y=((z0+z1)/2-cz)/(x1-x0)
# ---- the whole figure, for the walk
H_,T_,S_=2.02,1.02,1.04                   # hip height, thigh, shin
def ik(a,b,l1,l2,bend):
    """The joint between a and b (forward, up), bending to one side."""
    dx,dz=b[0]-a[0],b[1]-a[1]; d=min(math.hypot(dx,dz),l1+l2-.01); q=math.atan2(dz,dx); c=math.acos(max(-1,min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))))
    return (a[0]+l1*math.cos(q+bend*c),a[1]+l1*math.sin(q+bend*c))
def step_of(t):
    """Foot place and tilt through a cycle: 62% on the ground pushing back, then a swing."""
    t%=1; D=.62
    if t<D: u=t/D; f=.62-1.72*u; r=max(0,(u-.55)/.45); return f,.0+.34*r**1.6,-52*r**1.4
    u=(t-D)/(1-D); e=u*u*(3-2*u); return -1.10+1.72*e,.34*(1-u)**1.5+.36*math.sin(math.pi*u)*(1-.3*u),-52*(1-u)**1.2+16*math.sin(math.pi*min(1,u*1.0))*u
def figure(k,t,crate=True):
    k.part("body"); V=lambda f,z,x=0:(x,-f,z)
    bob=.045*math.cos(4*math.pi*t+.6); hip=(0,H_-.04+bob); push=.05*math.sin(4*math.pi*t); sh=(1.20+push,H_+1.03+bob*.7)
    skin=k.mat(SKIN,.46,0,.10,.012); jeans=k.mat("#26282f",.85,0,0,.16); sole=k.mat("#fbf7ee",.5,0,.2,.02); o=k.mat(ORANGE,.74,0,.04,.10); teem=k.mat(TEE,.8,0,0,.12)
    legs=[]
    for sx,ph in((-1,0),(1,.5)):
        f,z,r=step_of(t+ph); a=math.radians(r); ank=(f+.10*0-math.sin(a)*-.0-.16*math.cos(a)*0,z+.30); kn=ik(hip,ank,T_,S_,1); x=sx*.27
        legs.append((x,hip,kn,ank,a))
    def jl(p):
        d=ell(p,V(-.03,H_+.05),(.50,.40,.36))
        for x,h,n,a,_ in legs:
            c=chain(p,[(x*.85,-h[0],h[1],.31),(x,-n[0],n[1],.235),(x*.98,-a[0],a[1]+.10,.185)],.06); d=smin(d,c,.10)
        # creases behind the knee and over the shoe
        return d-.010*np.sin(p[2]*17+p[1]*9)*np.exp(-((p[2]-1.1)**2)*3)
    k.add(mesh(jl,(-.9,-1.6,.15),(.9,1.9,2.6),STEP*1.2),"jeans",mat=jeans)
    for x,h,n,a,q in legs:
        c,s_=math.cos(q),math.sin(q)
        def loc(p):                                                                # shoe space: f forward from the ankle, z up
            f=-p[1]-a[0]; z=p[2]-a[1]; return p[0]-x*.98,f*c+z*s_,-f*s_+z*c
        def shoe(p):
            u,f,z=loc(p); g=[u,f,z]; d=smin(ell(g,(0,.10,-.10),(.20,.34,.20)),ell(g,(0,.38,-.16),(.215,.27,.145)),.12); d=smin(d,cap(g,(0,-.04,.10),(0,-.02,-.1),.165,.19),.08)
            return smax(smax(d,-z-.235,.02),-cap(g,(0,-.03,.12),(0,-.03,.6),.125),.02)
        def bottom(p):
            u,f,z=loc(p); r=np.sqrt((u/.235)**2+((f-.18)/.52)**2); e=(((np.abs(u)/.225)**2.6+(np.abs(f-.19)/.50)**2.6)**(1/2.6)-1)*.22; return smax(e,np.abs(z+.245)-.055,.03)
        lo=(x-.45,-a[0]-.95,a[1]-.75); hi=(x+.45,-a[0]+.75,a[1]+.45)
        k.add(mesh(shoe,lo,hi,STEP*.8),"shoe",mat=k.mat(CREAM,.42,0,.25,.02)); k.add(mesh(bottom,lo,hi,STEP*.8),"sole",mat=sole)
        k.add(mesh(lambda p:smax(np.abs(shoe(p))-.012,np.abs(loc(p)[1]-.10-.35*(loc(p)[2]+.1))-.035,.01),lo,hi,STEP*.7),"stripe",mat=o)
        k.add(mesh(lambda p:cap(loc(p),(0,-.03,.02),(0,-.01,.13),.130,.125)+.006*np.sin(loc(p)[2]*90),lo,hi,STEP*.8),"sock",mat=sole)
    mid=((hip[0]+sh[0])/2-.06,(hip[1]+sh[1])/2)
    axis=math.atan2(sh[1]-hip[1],sh[0]-hip[0])
    def trunk(p): return smin(chain(p,[(0,-hip[0]-.02,hip[1]+.10,.42),(0,-mid[0],mid[1],.50),(0,-sh[0]+.10,sh[1]-.18,.52)],.2),cap(p,(-.44,-sh[0],sh[1]-.05),(.44,-sh[0],sh[1]-.05),.29),.25)
    hands=(2.26,2.12); arms=[]
    for sx in(-1,1):
        e=ik((sh[0],sh[1]-.05),(hands[0],hands[1]+.02*sx),.80,.74,-1); arms.append((sx,e))
    def cloth(p):
        d=trunk(p)
        for sx,e in arms: d=smin(d,chain(p,[(sx*.62,-sh[0],sh[1]-.05,.28),(sx*.72,-e[0],e[1],.205),(sx*.52,-hands[0]+.26,hands[1]-.02,.165)],.06),.12)
        return d
    def shirt(p):
        f,z=-p[1],p[2]; along=(f-hip[0])*math.cos(axis)+(z-hip[1])*math.sin(axis); d=cloth(p)-.05
        d=d-.011*np.abs(np.sin(along*24)); d=smax(d,-along+.02,.05)                 # the hem
        nrm=(f-hip[0])*math.sin(axis)-(z-hip[1])*math.cos(axis)                      # the chest side
        d=smax(d,-np.maximum(np.abs(p[0])-.20-.05*along,.12-nrm),.05)                # open at the front
        d=smax(d,-cap(p,V(sh[0]+.12,sh[1]+.10),V(sh[0]+.32,sh[1]+.9),.36,.42),.04)
        d=smax(d,-(cloth(p)-.004),.01); return np.where(f>hands[0]-.34,9,d) if False else smax(d,f-hands[0]+.36,.02)
    B=(-1.15,-2.5,1.7),(1.15,.75,4.1)
    k.add(mesh(lambda p:smax(trunk(p),-(p[2]-hip[1])-.05,.05),*B,STEP*1.3),"tee",mat=teem)
    k.add(mesh(shirt,*B,STEP),"shirt",mat=o)
    k.add(mesh(lambda p:cap(p,V(sh[0]-.02,sh[1]-.1),V(sh[0]+.30,sh[1]+.62),.30,.32),(-.6,-2,2.7),(.6,-.4,4.4),STEP*1.4),"neck",mat=skin)
    for sx,e in arms:
        X=sx*.50; hf,hz=hands
        def hand(p):
            d=cap(p,(X,-hf+.42,hz-.03),(X,-hf+.14,hz),.115,.12)
            d=smin(d,rbox(p,(X,-hf+.075,hz+.12),(.155,.07,.17),.065),.07)
            for i in range(4):
                q=X+(i-1.5)*.082; L=(.27,.33,.31,.24)[i if sx<0 else 3-i]; d=smin(d,chain(p,[(q,-hf+.07,hz+.24,.047),(q+(i-1.5)*.012,-hf+.05,hz+.24+L,.040)],.02),.03)
            return smin(d,chain(p,[(X-sx*.10,-hf+.09,hz+.05,.055),(X-sx*.235,-hf+.055,hz+.20,.046)],.02),.05)
        k.add(mesh(hand,(X-.45,-hf-.15,hz-.35),(X+.45,-hf+.6,hz+.75),STEP*.55),"hand",mat=skin)
    # the watch, on the arm nearest to us
    ring=mesh(lambda p:np.maximum(np.abs(np.sqrt(p[0]**2+p[2]**2)-.145)-.022,np.abs(p[1])-.05),(-.25,-.12,-.25),(.25,.12,.25),STEP*.5)
    k.add(ring,"strap",(-.50,-hands[0]+.33,hands[1]-.02),(0,0,0),k.mat("#111111",.5,0,.2,0)); 
    # the head, on the shoulders
    H=k.groups["head"][0]
    for g in("lid","brows"): k.groups[g][0].parent=H
    H.location=V(sh[0]+.34,sh[1]+1.20); H.scale=(.80,)*3; H.rotation_euler=(math.radians(8+2.2*math.sin(4*math.pi*t+1)),0,math.radians(-16)); look(k,-6,4,.12,0)
    if crate:
        k.part("crate"); W=2.5; y0=-2.26-W/2; k.box(W,W,W,(0,y0,0),.26,.12,k.mat("#1d1c1b",.38,0,.5,.02)); q=W/1.72
        cream=k.mat(CREAM,.45,0,.2,.02); px=-W/2-.012
        for i,(u,v,w,h) in enumerate(((-.50,.0,.17,1.02),(-.375,-.425,.42,.17),(.11,0,.17,1.02),(.53,0,.17,1.02),(.32,.0,.42,.16))): k.box(w*q,h*q,.05,(px+.0015*(i in(1,4)),y0-u*q,W/2+v*q),.03,.015,cream,(90,0,-90))
    k.root.rotation_euler=(0,0,math.radians(66))
def walkframe(k,res,samples=20):
    k.studio(cam=(0,-24,5.2),look=(0,0,2.1),lens=70,res=res,samples=samples,shadow=True,size=30); lights(k,(0,0,2.5)); d=k.cam.data; d.sensor_fit="HORIZONTAL"; d.lens=36*24.2/WX; d.shift_x=0; d.shift_y=.0
    k.cam.location=(CX,-24,4.6); k.cam.rotation_euler=(Vector((CX,0,CZ))-Vector((CX,-24,4.6))).to_track_quat("-Z","Y").to_euler()
WX,CX,CZ=7.7,1.6,2.58
def lights(k,at=(0,0,-.6)):
    for o in list(k.col.objects):
        if o.type=="LIGHT": bpy.data.objects.remove(o)
    def area(loc,size,power,col=(1,1,1)):
        loc=tuple(loc[i]+(at[i]-(0,0,-.6)[i]) for i in range(3)); l=bpy.data.lights.new("a","AREA"); l.energy=power; l.size=size; l.color=col; o=bpy.data.objects.new("a",l); k.col.objects.link(o); o.location=loc; o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat("-Z","Y").to_euler()
    area((-6,-7,7),4,900,(1,.96,.90)); area((8,-3,3),4,260,(.90,.95,1)); area((3,7,5),4,900,(1,.93,.85)); area((-7,5,2),3,380)
