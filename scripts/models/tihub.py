from kit import *
B,CR,INK="#F2471C","#F3EFE4","#161616"
def ui():
    W,H=900,1080; im=Image.new("RGB",(W,H),"#fbfaf6"); d=ImageDraw.Draw(im); d.rectangle((0,0,W,150),fill="#141414"); d.text((56,75),"TK-0142",font=F(80,"Bold"),fill="#fff",anchor="lm"); d.text((W-56,75),"Almacén",font=F(56),fill="#FF8A66",anchor="rm")
    d.text((56,210),"La impresora",font=F(100,"Bold"),fill="#141414"); d.text((56,322),"no imprime",font=F(100,"Bold"),fill="#141414"); d.rounded_rectangle((56,520,W-56,556),18,fill="#e3e0d8"); d.rounded_rectangle((56,520,56+(W-112)*.8,556),18,fill="#F2471C"); d.text((56,600),"80% del SLA",font=F(62),fill="#141414"); d.text((W-56,600),"1 h 36 m",font=F(62,"Bold"),fill="#F2471C",anchor="ra")
    random.seed(2); x=56
    while x<W-60: w=random.choice((6,10,18)); d.rectangle((x,780,x+w,980),fill="#141414"); x+=w+random.choice((8,12,18))
    im.save("tex/ti1.png")
    S=900; im=Image.new("RGB",(S,S),"#fdf6e6"); d=ImageDraw.Draw(im); c=S/2; R=400
    d.arc((c-R+30,c-R+30,c+R-30,c+R-30),150,342,fill="#1FA37A",width=46); d.arc((c-R+30,c-R+30,c+R-30,c+R-30),342,390,fill="#E0402F",width=46)
    for i in range(11):
        a=math.radians(210-24*i); d.line((c+310*math.cos(a),c-310*math.sin(a),c+345*math.cos(a),c-345*math.sin(a)),fill="#141414",width=10)
        if i%5==0: d.text((c+245*math.cos(a),c-245*math.sin(a)),str(i*10),font=F(62,"Bold"),fill="#141414",anchor="mm")
    d.text((c,c+215),"SLA",font=F(96,"Bold"),fill="#141414",anchor="mm"); im.save("tex/ti2.png")
    def ic(n,f):
        im=Image.new("RGB",(400,400),CR); d=ImageDraw.Draw(im); f(d); im.save(f"tex/ti_{n}.png")
    w=22; I=INK
    ic("pc",lambda d:(d.rounded_rectangle((70,85,330,265),20,outline=I,width=w),d.line((200,265,200,320),fill=I,width=w),d.line((130,322,270,322),fill=I,width=w)))
    ic("app",lambda d:(d.rounded_rectangle((70,80,330,320),24,outline=I,width=w),d.line((70,150,330,150),fill=I,width=w),d.line((130,205,190,235,130,265),fill=I,width=w,joint="curve"),d.line((215,268,270,268),fill=I,width=w)))
    ic("net",lambda d:[d.arc((200-r,250-r,200+r,250+r),225,315,fill=I,width=w) for r in(70,125,180)]+[d.ellipse((178,235,222,279),fill=I)])
    ic("key",lambda d:(d.ellipse((75,140,195,260),outline=I,width=w),d.line((195,200,330,200),fill=I,width=w),d.line((290,200,290,255),fill=I,width=w),d.line((325,200,325,250),fill=I,width=w)))
def build():
    ui(); k=Kit(); random.seed(3); rr=k.rr; T=1.5; steel=k.mat("#cfd2d5",.22,1,0,0)
    k.part("base",(0,0,-1.1)); k.box(9.6,7.0,.7,(0,0,.08),.8,.1,B)
    for x in(-4,4):
        for y in(-2.7,2.7): k.cyl(.36,.1,(x,y,0),.02,k.mat(INK,.8,0,0),n=48)
    k.part("gasket",(0,0,-.5)); k.box(9.44,6.84,.07,(0,0,.77),.74,.01,k.mat(INK,.7,0,0))
    ks=[(1.0+i*1.38,-.95-j*1.34) for j in range(2) for i in range(2)]
    k.part("shell",(0,0,.35)); k.box(9.6,7.0,.66,(0,0,.84),.8,.11,B,cuts=[(rr(2.5,6.1,.9),-3.1,0,.3),(k.circle(1.42),1.3,1.85,.14),(rr(1.7,.22,.08),3.8,2.05,.5)]+[(rr(1.24,1.2,.26),x,y,.24) for x,y in ks])
    for x in(4.4,):
        for y in(-3.05,3.05): k.screw(x,y,T,.1)
    k.text("ti-hub",.34,(-1.45,-3.08,T),CR,align="LEFT",font="InterDisplay-Bold.otf")
    for i in range(7):
        for j in range(5): k.cyl(.055,.02,(-1.35+j*.17,-1.9-.17*i+.6,T-.012),.004,k.mat("#4a1002",.9,0,0,0),n=16)
    # cradle and handset
    k.part("cradle",(0,0,.8)); 
    for y in(2.05,-2.05): k.cyl(.98,.14,(-3.1,y,T-.29),.03,k.mat("#8E240B",.6,0,0)); k.cyl(.16,.4,(-3.1,y*.42,T-.29),.05,steel,n=32) if 0 else None
    k.part("handset",(0,0,2.8)); H=k.mat(CR,.33,0,.35)
    for y,s in((2.08,1),(-2.08,-1)):
        k.cyl(.94,.62,(-3.1,y,T-.05),.16,H,taper=.96); k.cyl(.9,.1,(-3.1,y,T-.12),.03,k.mat(INK,.6,0,0))
    # the grip arches between the two cups
    N=28; me=bpy.data.meshes.new("grip"); bm=bmesh.new(); prev=None; prof=k.rr(1.36,.62,.27,8)
    for i in range(N+1):
        t=i/N*2-1; y=t*2.25; z=T+.3+.85*(1-t**4); wd=1-.16*(1-t*t); dy=1; dz=-.85*4*t**3/2.25; L=math.hypot(dy,dz); ny,nz=-dz/L,dy/L
        ring=[bm.verts.new((-3.1+px*wd,y+pz*ny,z+pz*nz)) for px,pz in prof]
        if prev:
            for a in range(len(ring)): f=bm.faces.new((prev[a],prev[(a+1)%len(ring)],ring[(a+1)%len(ring)],ring[a])); f.smooth=True
        else: bm.faces.new(ring)
        prev=ring
    bm.faces.new(prev[::-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); o=k.add(me,"grip",(0,0,0),(0,0,0),H); k.bevel(o,.06,4,50)
    k.part("cord",(0,-.6,1.4)); cm=k.mat("#B7300F",.45,0,.1); 
    # coiled cord along a curve
    ctrl=[Vector(p) for p in((-3.1,-3.0,T+.1),(-3.0,-4.0,.35),(-1.6,-4.5,.3),(.2,-4.35,.3),(1.2,-3.9,.3))]
    c=bpy.data.curves.new("coil","CURVE"); c.dimensions="3D"; c.bevel_depth=.055; c.bevel_resolution=4; sp=c.splines.new("POLY"); n=1500; sp.points.add(n)
    def cr(t):
        m=len(ctrl)-1; i=min(int(t*m),m-1); u=t*m-i; p=[ctrl[max(i-1,0)],ctrl[i],ctrl[i+1],ctrl[min(i+2,m)]]
        return .5*((2*p[1])+(p[2]-p[0])*u+(2*p[0]-5*p[1]+4*p[2]-p[3])*u*u+(3*p[1]-p[0]-3*p[2]+p[3])*u**3)
    for i in range(n+1):
        t=i/n; p=cr(t); q=(cr(min(1,t+.004))-cr(max(0,t-.004))).normalized(); u=q.cross(Vector((0,0,1))).normalized(); w=q.cross(u); a=t*2*math.pi*58
        sp.points[i].co=(*(p+u*.17*math.cos(a)+w*.17*math.sin(a)),1)
    k.add(c,"cord",(0,0,0),(0,0,0),cm); k.tube([(1.2,-3.9,.3),(1.7,-3.72,.4),(2.0,-3.45,.5)],.06,cm)
    # dial: how much of the promised time is gone
    k.part("gauge",(0,0,1.9)); k.cyl(1.38,.12,(1.3,1.85,T-.14),.02,k.mat(INK,.4)); 
    ring=k.cyl(1.4,.2,(1.3,1.85,T-.04),.05,steel,cuts=[(k.circle(1.22),0,0,1)]); k.rplane(2.5,2.5,(1.3,1.85,T-.012),k.screen("tex/ti2.png",.35),1.25)
    a=210-240*.8; k.box(1.05,.07,.05,(1.3+.36*math.cos(math.radians(a)),1.85+.36*math.sin(math.radians(a)),T+.05),.03,.01,"#E0402F",(0,0,a)); k.cyl(.13,.12,(1.3,1.85,T+.02),.03,k.mat(INK,.3),n=40)
    # four kinds of problem, four keys
    k.part("keys",(0,0,1.5))
    for (x,y),n in zip(ks,("pc","app","net","key")): 
        k.box(1.1,1.06,.44,(x,y,T-.2),.22,.08,CR,taper=.94); k.rplane(.74,.74,(x,y,T+.242),k.screen(f"tex/ti_{n}.png",paper=True),.05)
    k.part("lamp",(0,0,1.6)); k.cyl(.3,.16,(4.05,-1.0,T-.02),.03,steel,n=48); k.cyl(.24,.34,(4.05,-1.0,T+.04),.12,k.mat("#FFB02E",.25,0,.3,0,2.2),n=48)
    k.cyl(.3,.16,(4.05,-2.2,T-.02),.03,steel,n=48); k.cyl(.24,.24,(4.05,-2.2,T+.04),.08,k.mat("#5b2a1c",.3,0,.3,0),n=48)
    # the ticket stands in its slot
    k.part("ticket",(0,.2,3.0)); k.box(1.86,.5,.14,(3.8,2.05,T-.01),.1,.03,k.mat(INK,.4,0,.2),cuts=[(rr(1.62,.1,.03),0,0,.12)])
    me=k.plane(1.55,1.86,(3.8,2.05+.93*math.cos(math.radians(68)),T+.93*math.sin(math.radians(68))-.02),k.screen("tex/ti1.png",paper=True),(68,0,0))
    return k
VIEW=dict(cam=(0,-16.5,17),look=(0,-.3,.6),lens=62)
