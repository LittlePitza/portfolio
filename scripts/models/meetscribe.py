from kit import *
B,CR,INK="#12909F","#F3EFE4","#161616"
def ui():
    W,H=1500,560; im=Image.new("RGB",(W,H),"#0b1416"); d=ImageDraw.Draw(im); y=48
    for who,t,c in(("Yo","¿Cómo va la integración?","#7ae0ea"),("Zira","Faltan las credenciales.","#ffb35c"),("Yo","Las pido hoy.","#7ae0ea")):
        d.text((56,y),who,font=F(64,"Bold"),fill=c); d.text((250,y),t,font=F(64),fill="#fff"); y+=108
    d.text((56,y+30),"● 12:48",font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",56),fill="#FF5A3C"); 
    random.seed(5)
    for i in range(52): h=random.randint(8,58); d.rounded_rectangle((420+i*20,y+64-h/2-0,431+i*20,y+64+h/2),5,fill="#3c6b70" if i>36 else "#7ae0ea")
    im.save("tex/ms1.png")
    W,H=640,1400; im=Image.new("RGB",(W,H),"#fbfaf6"); d=ImageDraw.Draw(im); d.text((56,70),"Acta",font=F(110,"Bold"),fill="#141414"); y=250
    for w in(520,500,360): d.rounded_rectangle((56,y,56+w,y+20),10,fill="#c9c7c0"); y+=52
    y+=40; d.text((56,y),"Compromisos",font=F(58,"Bold"),fill="#141414"); y+=110
    for a in("Yo: accesos","Zira: pruebas"): d.rounded_rectangle((56,y,104,y+48),10,outline="#12909F",width=7); d.text((130,y+24),a,font=F(52),fill="#141414",anchor="lm"); y+=92
    for w in(500,420,470,300): d.rounded_rectangle((56,y+40,56+w,y+60),10,fill="#c9c7c0"); y+=52
    im.save("tex/ms2.png")
    for n,v in(("a",.62),("b",.4)):
        W,H=700,420; im=Image.new("RGB",(W,H),"#fff3d2"); d=ImageDraw.Draw(im); cx,cy,R=350,470,350
        for i in range(21):
            a=math.radians(145-110*i/20); r0=R-(44 if i%5 else 66); c="#D8321E" if i>14 else "#2a2620"; d.line((cx+r0*math.cos(a),cy-r0*math.sin(a),cx+R*math.cos(a),cy-R*math.sin(a)),fill=c,width=9 if i%5==0 else 5)
        a=math.radians(145-110*v); d.line((cx,cy,cx+(R-24)*math.cos(a),cy-(R-24)*math.sin(a)),fill="#141414",width=9); d.text((40,382),"yo" if n=="a" else "remoto",font=F(52,"Bold"),fill="#2a2620",anchor="ls"); im.save(f"tex/vu{n}.png")
def build():
    ui(); k=Kit(); random.seed(3); rr=k.rr; T=1.4; steel=k.mat("#cfd2d5",.22,1,0,0)
    k.part("base",(0,0,-1.1)); k.box(9.6,6.9,.66,(0,0,.08),.62,.09,B)
    for x in(-4,4):
        for y in(-2.7,2.7): k.cyl(.36,.1,(x,y,0),.02,k.mat(INK,.8,0,0),n=48)
    k.part("gasket",(0,0,-.5)); k.box(9.44,6.74,.07,(0,0,.73),.56,.01,k.mat(INK,.7,0,0))
    k.part("shell",(0,0,.35)); trans=[(-3.85+i*1.02) for i in range(5)]
    k.box(9.6,6.9,.6,(0,0,.8),.62,.09,B,cuts=[(rr(6.5,3.5,.4),-1.15,1.3,.22),(rr(5.2,.98,.24),-1.81,-2.55,.22),(rr(2.1,1.28,.18),3.35,2.3,.14),(rr(2.1,1.28,.18),3.35,.82,.14),(rr(3.5,1.36,.22),2.65,-2.35,.14)])
    for x in(-4.45,4.45):
        for y in(-3.1,3.1): k.screw(x,y,T,.1)
    k.text("meetscribe",.3,(-4.35,-1.0,T),CR,align="LEFT",font="InterDisplay-Bold.otf")
    # two reels, one per track
    k.part("deck",(0,0,.9)); k.box(6.42,3.42,.05,(-1.15,1.3,T-.21),.38,.01,k.mat("#0c2a2f",.45,0,.2))
    k.part("reels",(0,0,2.0)); 
    for x,c in((-2.72,CR),(.42,"#F5A524")):
        k.cyl(.95,.24,(x,1.42,T-.08),.02,k.mat("#4a2c1c",.35,.2,.3,0)); k.cyl(1.42,.04,(x,1.42,T-.13),.01,k.mat(c,.35))
        o=k.cyl(1.42,.05,(x,1.42,T+.18),.015,k.mat(c,.35),cuts=[(k.circle(.3,48),.8*math.cos(math.radians(a)),.8*math.sin(math.radians(a)),1) for a in(20,80,140,200,260,320)])
        k.cyl(.36,.16,(x,1.42,T+.2),.04,k.mat(INK,.4),n=48); k.cyl(.12,.3,(x,1.42,T+.24),.03,steel,n=32)
        for a in(0,120,240): k.box(.12,.2,.05,(x+.24*math.cos(math.radians(a)),1.42+.24*math.sin(math.radians(a)),T+.35),.03,.01,steel,(0,0,a+90))
    k.part("path",(0,0,1.4)); tp=k.mat("#3a2015",.3,.3,.3,0)
    k.box(1.1,.34,.5,(-1.15,-.12,T-.18),.1,.04,k.mat("#d9dbdd",.28,1,0,0))
    for x in(-2.3,0): k.cyl(.12,.46,(x,-.12,T-.18),.03,steel,n=32)
    def band(a,b): 
        a,b=Vector(a),Vector(b); v=b-a; me=k.prism([(0,-.008),(v.length,-.008),(v.length,.008),(0,.008)],0,.2); k.add(me,"band",(a.x,a.y,T-.05),(0,0,math.degrees(math.atan2(v.y,v.x))),tp)
    band((-3.6,1.1),(-2.38,-.22)); band((-2.3,-.25),(0,-.25)); band((.08,-.22),(1.3,1.05))
    # transport keys
    k.part("keys",(0,0,1.3))
    for i,x in enumerate(trans):
        c="#E0402F" if i==4 else CR; dn=i==4; k.box(.94,.86,.42,(x+.0,-2.55,T-.2-(.1 if dn else 0)),.14,.06,c,taper=.95); z=T+.22-(.1 if dn else 0)+.004; ink=k.mat(INK,.5,0,0,0)
        if i==0: [k.add(k.prism([(.0,-.14),(0,.14),(-.2,0)],0,.012),"i",(x+dx,-2.55,z),(0,0,0),ink) for dx in(.02,.2)]
        if i==1: k.add(k.prism([(-.12,-.17),(.18,0),(-.12,.17)],0,.012),"i",(x,-2.55,z),(0,0,0),ink)
        if i==2: [k.box(.1,.3,.012,(x+dx,-2.55,z),.02,.003,ink) for dx in(-.1,.1)]
        if i==3: k.box(.3,.3,.012,(x,-2.55,z),.03,.003,ink)
        if i==4: k.cyl(.17,.012,(x,-2.55,z),.003,k.mat("#ffffff",.4,0,0,0,1.6),n=40)
    k.part("meters",(0,0,1.7))
    for y,n in((2.3,"a"),(.82,"b")): k.box(2.02,1.2,.12,(3.35,y,T-.14),.16,.02,k.mat(INK,.3,0,.4,0)); k.rplane(1.8,1.0,(3.35,y,T-.016),k.screen(f"tex/vu{n}.png",.75),.1)
    k.part("screen",(0,0,1.7)); k.box(3.42,1.28,.12,(2.65,-2.35,T-.14),.2,.02,k.mat(INK,.25,0,.5,0)); k.rplane(3.2,1.08,(2.65,-2.35,T-.016),k.screen("tex/ms1.png",1.15),.12)
    for i in range(3): k.cyl(.2,.3,(2.75+i*.6,-.42,T-.02),.05,k.mat(CR,.38),n=48); k.box(.04,.16,.02,(2.75+i*.6+.05*(i-1),-.34,T+.275),.01,.003,k.mat("#E0402F",.4,0,0,0),(0,0,-25+i*30))
    # microphone standing by, on its cable
    k.part("mic",(-2.2,.0,.8)); X,Yy=-6.35,-.6
    k.cyl(1.05,.2,(X,Yy,0),.06,k.mat(INK,.4,0,.2)); k.cyl(.11,2.0,(X,Yy,.15),.02,steel,n=32); k.cyl(.42,1.35,(X,Yy,2.0),.08,k.mat(B,.4),taper=1.08); k.cyl(.475,.12,(X,Yy,3.3),.03,steel)
    o=k.sphere(.58,(X,Yy,3.72),k.mat("#c4c8cb",.3,1,0,0),(1,1,1.04)); w=o.modifiers.new("w","WIREFRAME"); w.thickness=.028; w.use_replace=True; k.sphere(.5,(X,Yy,3.72),k.mat("#20282a",.9,0,0,0)); k.cyl(.6,.09,(X,Yy,3.68),.03,steel)
    k.tube([(X,Yy+1.0,.12),(X+.2,Yy+1.9,.09),(X+1.1,Yy+2.0,.1),(-4.8,.9,.5)],.075,k.mat(INK,.6,0,0))
    # the minutes come out of the front
    k.part("paper",(0,-1.8,.2)); k.box(2.4,.12,.3,(-1.9,-3.44,.75),.05,.02,k.mat(INK,.5,0,0)); me=k.plane(2.0,3.4,(0,0,0),k.screen("tex/ms2.png",paper=True),fine=40)
    for v in me.data.vertices: 
        s=1.7-v.co.y; v.co=(v.co.x,-s*.93,-(.86)*(1-math.exp(-s*.9))+.05*math.sin(s*1.6)*0+.16*max(0,s-2.2)**2)
    me.location=(-1.9,-3.46,.93)
    return k
VIEW=dict(cam=(0,-16.5,17),look=(-.7,-.3,.4),lens=62)
