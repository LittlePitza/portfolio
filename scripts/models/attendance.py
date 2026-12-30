from kit import *
B,CR,INK="#1B9C74","#F3EFE4","#161616"
def ui():
    S=1200; im=Image.new("RGB",(S,S),"#faf8f1"); d=ImageDraw.Draw(im); c=S/2
    for i in range(60):
        a=math.radians(i*6); r0=520 if i%5 else 480; d.line((c+r0*math.sin(a),c-r0*math.cos(a),c+560*math.sin(a),c-560*math.cos(a)),fill="#141414",width=18 if i%5==0 else 7)
    for i in range(1,13): a=math.radians(i*30); d.text((c+405*math.sin(a),c-405*math.cos(a)),str(i),font=F(108,"Bold"),fill="#141414",anchor="mm")
    d.text((c,c+190),"hora del servidor",font=F(46),fill="#1B9C74",anchor="mm"); im.save("tex/at1.png")
    W,H=760,1300; im=Image.new("RGB",(W,H),"#f7f1df"); d=ImageDraw.Draw(im); d.rectangle((0,0,W,150),fill="#1B9C74"); d.text((50,75),"Ana",font=F(84,"Bold"),fill="#fff",anchor="lm"); d.text((W-50,75),"sept",font=F(60),fill="#d6f3e8",anchor="rm")
    rows=[("L 14","08:58","18:02"),("M 15","09:01","18:05"),("X 16","09:24","18:31"),("J 17","08:55","17:58"),("V 18","09:02","")]
    for i,(a,b,e) in enumerate(rows):
        y=215+i*190; d.line((0,y+150,W,y+150),fill="#cfc6aa",width=4); d.text((50,y+60),a,font=F(62,"Bold"),fill="#141414",anchor="lm"); d.text((300,y+60),b,font=F(66),fill="#D8321E" if b=="09:24" else "#24476e",anchor="lm"); d.text((540,y+60),e,font=F(66),fill="#24476e",anchor="lm")
    im.save("tex/at2.png")
    W,H=900,360; im=Image.new("RGB",(W,H),"#07130f"); d=ImageDraw.Draw(im); d.text((50,40),"Entrada",font=F(58),fill="#7fd9b9"); d.text((50,110),"09:02",font=F(190,"Bold"),fill="#fff"); d.ellipse((W-120,60,W-64,116),fill="#4bffb4"); im.save("tex/at3.png")
def build():
    ui(); k=Kit(); random.seed(3); rr=k.rr; T=1.5; steel=k.mat("#cfd2d5",.22,1,0,0)
    k.part("base",(0,0,-1.1)); k.box(9.6,7.0,.7,(0,0,.08),.62,.1,B)
    for x in(-4,4):
        for y in(-2.7,2.7): k.cyl(.36,.1,(x,y,0),.02,k.mat(INK,.8,0,0),n=48)
    k.part("gasket",(0,0,-.5)); k.box(9.44,6.84,.07,(0,0,.77),.56,.01,k.mat(INK,.7,0,0))
    k.part("shell",(0,0,.35)); k.box(9.6,7.0,.66,(0,0,.84),.62,.1,B,cuts=[(k.circle(2.02),-2.3,1.05,.2),(rr(2.5,.24,.08),2.6,.95,.5),(rr(2.7,1.12,.24),-3.0,-2.35,.14),(k.circle(1.02),3.45,-2.05,.22),(rr(3.1,1.3,.2),.45,-2.35,.2)])
    for x in(-4.45,4.45):
        for y in(-3.12,3.12): k.screw(x,y,T,.1)
    k.text("attendance",.32,(-.98,-1.42,T),CR,align="LEFT",font="InterDisplay-Bold.otf")
    k.part("clock",(0,0,1.8)); X,Yc=-2.3,1.05; k.cyl(1.98,.14,(X,Yc,T-.2),.02,k.mat(INK,.4)); k.rplane(3.76,3.76,(X,Yc,T-.05),k.screen("tex/at1.png",.3),1.88)
    k.cyl(2.12,.42,(X,Yc,T-.12),.1,steel,cuts=[(k.circle(1.84),0,0,2)])
    for a,L,w in((90-271,1.0,.13),(90-12,1.42,.09)): k.box(L+.3,w,.05,(X+(L/2-.15)*math.cos(math.radians(a)),Yc+(L/2-.15)*math.sin(math.radians(a)),T+.03+(.06 if L>1.1 else 0)),.04,.01,k.mat(INK,.35),(0,0,a))
    a=90-150; k.box(1.9,.035,.02,(X+.6*math.cos(math.radians(a)),Yc+.6*math.sin(math.radians(a)),T+.17),.01,.003,"#E0402F",(0,0,a)); k.cyl(.14,.2,(X,Yc,T+.02),.03,k.mat("#E0402F",.35),n=40)
    k.part("glass",(0,0,3.3)); k.cyl(1.86,.05,(X,Yc,T+.24),.015,k.mat("#ffffff",.02,0,0,0,0,1,1.05))
    # card in the slot
    k.part("card",(0,.3,3.0)); k.box(2.8,.62,.2,(2.6,.95,T-.01),.12,.04,k.mat(INK,.4,0,.2),cuts=[(rr(2.4,.13,.04),0,0,.18)]); 
    k.box(2.1,3.2,.035,(2.6,.95+1.6*math.cos(math.radians(58)),T+1.6*math.sin(math.radians(58))-.12),.1,.008,"#f7f1df",(58,0,0)); 
    R=Matrix.Rotation(math.radians(58),3,"X"); p=Vector((2.6,.95+1.6*math.cos(math.radians(58)),T+1.6*math.sin(math.radians(58))-.12))+R@Vector((0,0,.038)); k.rplane(1.98,3.06,p,k.screen("tex/at2.png",paper=True),.06,(58,0,0))
    k.part("screen",(0,0,1.7)); k.box(2.62,1.04,.12,(-3.0,-2.35,T-.14),.22,.02,k.mat(INK,.25,0,.5,0)); k.rplane(2.4,.92,(-3.0,-2.35,T-.016),k.screen("tex/at3.png",1.15),.12)
    # fourteen days as pins: height is time worked
    k.part("days",(0,0,1.6)); k.box(3.02,1.22,.06,(.45,-2.35,T-.2),.18,.01,k.mat("#0b3a2b",.6,0,0))
    for i,h in enumerate((.62,.7,.66,.74,.58,0,0,.68,.72,.5,.7,.64,0,0)):
        x=.45-1.27+i*.195; 
        if h: k.box(.13,.5,h,(x,-2.35,T-.15),.04,.025,"#F5A524" if i==9 else CR)
        else: k.box(.13,.5,.06,(x,-2.35,T-.15),.03,.015,k.mat("#2a6b55",.6,0,0))
    k.part("button",(0,0,1.9)); k.cyl(.98,.12,(3.45,-2.05,T-.2),.02,k.mat(INK,.5)); k.cyl(.84,.56,(3.45,-2.05,T-.12),.14,k.mat(CR,.33,0,.35),taper=.95); k.text("marcar",.36,(3.45,-2.05,T+.445),INK,font="InterDisplay-Bold.otf")
    # the hatch that never opens: punches are only added
    k.part("lock",(1.6,-1.4,1.0)); k.box(.95,.7,.42,(5.05,-3.75,.02),.12,.06,k.mat("#E0A526",.28,1,0,0),(0,0,18)) if 0 else None
    k.box(1.5,1.7,.6,(1.2,-4.9,.02),.24,.08,k.mat("#D9A02B",.27,.85,0,0),rot=(0,0,14)); k.tube([(.62,-4.15,.32),(.45,-3.55,.32),(.85,-2.95+.05,.32),(1.35,-3.2,.32),(1.55,-3.92,.32)],.13,steel)
    k.cyl(.2,.03,(1.2,-4.85,.61),.008,k.mat(INK,.6,0,0),n=32); k.box(.12,.4,.03,(1.23,-5.02,.61),.03,.006,k.mat(INK,.6,0,0),(0,0,14))
    return k
VIEW=dict(cam=(0,-16.5,17),look=(0,-.5,.5),lens=62)
