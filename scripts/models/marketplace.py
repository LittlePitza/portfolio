from kit import *
P,CR,INK="#7B36EA","#F3EFE4","#161616"
def ui():
    W,H=1000,420; im=Image.new("RGB",(W,H),"#120a22"); d=ImageDraw.Draw(im)
    d.text((56,44),"PEAD soplado",font=F(50),fill="#b79df0"); d.text((56,120),"$21.90",font=F(190,"Bold"),fill="#fff"); d.text((W-56,290),"/ kg",font=F(70),fill="#b79df0",anchor="rs"); d.text((W-56,96),"−12 %",font=F(62,"Bold"),fill="#7CF0A6",anchor="rs"); im.save("tex/mk1.png")
    W,H=560,1500; im=Image.new("RGB",(W,H),"#fbfaf6"); d=ImageDraw.Draw(im); y=70
    d.text((W/2,y),"PEDIDO",font=F(66,"Bold"),fill="#141414",anchor="ma"); y+=130
    for a,b in(("20,000 kg",""),("PEAD natural","$21.90"),("Subtotal","$438,000"),("IVA","$70,080")): d.text((50,y),a,font=F(44),fill="#333"); d.text((W-50,y),b,font=F(44),fill="#333",anchor="ra"); y+=78
    d.line((50,y+10,W-50,y+10),fill="#141414",width=5); y+=44; d.text((50,y),"Total",font=F(52,"Bold"),fill="#141414"); d.text((W-50,y),"$508,080",font=F(52,"Bold"),fill="#141414",anchor="ra"); y+=130
    random.seed(1); x=60
    while x<W-60: w=random.choice((5,9,14)); d.rectangle((x,y,x+w,y+130),fill="#141414"); x+=w+random.choice((6,10,14))
    y+=190; d.text((W/2,y),"SPEI",font=F(60,"Bold"),fill="#141414",anchor="ma"); im.save("tex/mk2.png")
def build():
    ui(); k=Kit(); random.seed(7); rr=k.rr; T=1.4
    k.part("base",(0,0,-1.1)); k.box(9.4,6.8,.66,(0,0,.08),.62,.09,P)
    for x in(-3.9,3.9):
        for y in(-2.7,2.7): k.cyl(.36,.1,(x,y,0),.02,k.mat(INK,.8,0,0),n=48)
    k.part("gasket",(0,0,-.5)); k.box(9.24,6.64,.07,(0,0,.73),.56,.01,k.mat(INK,.7,0,0))
    k.part("shell",(0,0,.35))
    k.box(9.4,6.8,.6,(0,0,.8),.62,.09,P,cuts=[(k.circle(1.62),-2.75,1.3,.2),(rr(4.2,1.8,.24),2.2,2.05,.18),(rr(4.2,.3,.15),2.2,.35,.16),(rr(2.0,1.3,.3),3.3,-2.2,.2),(rr(2.1,.2,.06),.55,-1.42,.4),(k.circle(1.52),-2.75,-1.95,.1)])
    for x in(-4.35,4.35):
        for y in(-3.05,3.05): k.screw(x,y,T,.1)
    k.text("marketplace",.3,(4.05,3.05,T),CR,align="RIGHT",font="InterDisplay-Bold.otf")
    # hopper: glass, steel rings, resin
    k.part("hopper",(0,0,2.6)); steel=k.mat("#cfd2d5",.22,1,0,0); X,Yh=-2.75,1.3
    glass=k.mat("#ffffff",.02,0,0,0,0,1,1.12)
    ro,ri,h=1.42,1.36,2.3; me=bpy.data.meshes.new("g"); bm=bmesh.new(); n=96
    V=[[bm.verts.new((r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),z)) for i in range(n)] for r,z in((ro,0),(ro,h),(ri,h),(ri,0))]
    for a in range(4):
        for i in range(n): f=bm.faces.new((V[a][i],V[a][(i+1)%n],V[(a+1)%4][(i+1)%n],V[(a+1)%4][i])); f.smooth=a in(0,2)
    bm.normal_update(); bm.to_mesh(me); bm.free(); k.add(me,"glass",(X,Yh,T),(0,0,0),glass)
    k.cyl(1.58,.3,(X,Yh,T-.2),.04,steel); k.cyl(1.56,.2,(X,Yh,T+h-.02),.05,steel); k.cyl(1.3,.12,(X,Yh,T+h+.17),.05,k.mat(CR,.4)); k.cyl(.3,.26,(X,Yh,T+h+.28),.08,k.mat(INK,.4),n=48)
    cols=["#F3EFE4","#F3EFE4","#CDB4FF","#FFC43D","#FF6B4A"]; src=[]
    for c in cols:
        o=k.cyl(.105,.15,(0,0,-9),.035,k.mat(c,.3,0,.4,0),n=20); o.hide_render=True; src.append(o)
    def heap(cx,cy,z0,layers,rad):
        pl=[[] for _ in cols]
        for L in range(layers):
            r=rad(L)
            if r<=.05: continue
            z=z0+L*.155; m=int(r/.215)+1
            for i in range(-m,m+1):
                for j in range(-m,m+1):
                    x=(i+(j%2)*.5+(L%2)*.33)*.215+random.uniform(-.03,.03); y=j*.19+(L%2)*.1+random.uniform(-.03,.03)
                    if x*x+y*y<=r*r: pl[random.randrange(len(cols))].append(((cx+x,cy+y,z+random.uniform(0,.05)),[random.uniform(0,6.28) for _ in range(3)],random.uniform(.9,1.1)))
        for s,p in zip(src,pl): k.inst(s,p)
    heap(X,Yh,T+.14,11,lambda L:1.22 if L<9 else 1.22-(L-8)*.42)
    # scale with the batch on it
    k.part("scale",(0,-.4,1.7)); k.cyl(1.36,.2,(X,-1.95,T-.06),.05,k.mat(INK,.5,0,.2)); k.cyl(1.44,.1,(X,-1.95,T+.14),.04,steel); 
    heap(X,-1.95,T+.34,5,lambda L:1.12-L*.24)
    # price, volume, card, receipt, pay
    k.part("screen",(0,0,1.8)); k.box(4.1,1.7,.14,(2.2,2.05,T-.18),.21,.02,k.mat(INK,.25,0,.5,0)); k.rplane(3.86,1.5,(2.2,2.05,T-.036),k.screen("tex/mk1.png",1.1),.14)
    k.part("fader",(0,0,1.3)); k.box(4.0,.1,.04,(2.2,.35,T-.15),.05,.01,k.mat("#cfd2d5",.3,1,0,0))
    for i,(x,t) in enumerate(((.5,"1 t"),(2.2,"5 t"),(3.9,"20 t"))): k.text(t,.24,(x,-.22,T),CR); k.box(.05,.16,.012,(x,.62,T),.01,.002,k.mat(CR,.5,0,0,0))
    k.box(.56,.92,.42,(3.9,.35,T-.08),.14,.06,k.mat("#FFC43D",.32,0,.3)); k.box(.05,.7,.02,(3.9,.35,T+.34),.01,.003,k.mat(INK,.5,0,0,0))
    k.part("pay",(0,0,1.9)); k.box(1.86,1.16,.46,(3.3,-2.2,T-.18),.25,.09,k.mat("#25C26E",.32,0,.35),taper=.95); k.text("pagar",.36,(3.3,-2.2,T+.28),"#06280f",font="InterDisplay-Bold.otf")
    k.part("receipt",(0,-1.2,1.6)); k.box(2.3,.5,.16,(.55,-1.32,T-.01),.1,.03,k.mat(INK,.4,0,.2),cuts=[(rr(1.95,.09,.03),0,-.02,.14)])
    me=k.plane(1.72,4.4,(0,0,0),k.screen("tex/mk2.png",paper=True),fine=60)
    # the paper leaves the slot upwards and rolls forward over the edge
    vs=me.data.vertices
    for v in vs:
        t=1-(v.co.y+2.2)/4.4; s=t*3.5
        R=.62
        if s<R*math.pi*.5+.0: a=s/R; y=-(R-R*math.cos(a)); z=R*math.sin(a)
        else: q=s-R*math.pi/2; y=-R-q*.94; z=R-q*.42+.16*q*q*.5
        v.co=(v.co.x,y,z)
    me.location=(.55,-1.33,T+.05)
    return k
VIEW=dict(cam=(0,-16.5,17),look=(0,0,.6),lens=62)
