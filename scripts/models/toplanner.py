from kit import *
B,CR,INK="#6FB1F7","#F6F3EA","#161616"
def ui():
    W,H=1180,1240; im=Image.new("RGB",(W,H),"#f4f3ee"); d=ImageDraw.Draw(im)
    d.text((80,70),"Equipo / Luna",font=F(36),fill="#8b8982"); d.text((80,130),"Plan de",font=F(118,"Bold"),fill="#141414"); d.text((80,255),"lanzamiento",font=F(118,"Bold"),fill="#141414")
    for i,w in enumerate((1000,960,620)): d.rounded_rectangle((80,440+i*46,80+w,458+i*46),9,fill="#cfcdc5")
    d.text((80,620),"Pendientes",font=F(56,"Bold"),fill="#141414")
    for i,(t,dn) in enumerate((("Escribir la guía",1),("Probar la instalación",1),("Avisar al equipo",0))):
        y=735+i*150; d.rounded_rectangle((80,y,152,y+72),14,fill="#2783de" if dn else None,outline="#2783de" if dn else "#141414",width=7)
        if dn: d.line((98,y+38,112,y+53,136,y+22),fill="#fff",width=10,joint="curve")
        d.text((186,y+36),t,font=F(60),fill="#8b8982" if dn else "#141414",anchor="lm")
    im.save("tex/tp1.png")
    W,H=900,640; im=Image.new("RGB",(W,H),"#F5B82E"); d=ImageDraw.Draw(im)
    d.ellipse((56,60,104,108),fill="#E0402F"); d.text((124,84),"to-work",font=F(46,"Bold"),fill="#141414",anchor="lm"); d.text((56,190),"Probar la",font=F(100,"Bold"),fill="#141414"); d.text((56,300),"instalación",font=F(100,"Bold"),fill="#141414")
    d.text((56,520),"LUNA-21",font=F(50),fill="#141414",anchor="lm"); d.rounded_rectangle((590,474,850,566),46,fill="#fff"); d.text((720,520),"Hecha",font=F(48,"Bold"),fill="#0a7a2f",anchor="mm"); im.save("tex/tp2.png")
    W,H=900,230; im=Image.new("RGB",(W,H),"#0c1420"); d=ImageDraw.Draw(im); d.text((46,115),"LUNA-21",font=F(74,"Bold"),fill="#8EC5FF",anchor="lm"); d.text((W-46,115),"hecha",font=F(74),fill="#fff",anchor="rm"); im.save("tex/tp3.png")
def build():
    ui(); k=Kit(); rr=k.rr; T=1.2
    k.part("base",(0,0,-1.1)); k.box(9.6,6.8,.52,(0,0,.08),.62,.09,B)
    for x in(-4,4):
        for y in(-2.7,2.7): k.cyl(.36,.1,(x,y,0),.02,k.mat(INK,.8,0,0),n=48)
    k.part("gasket",(0,0,-.5)); k.box(9.44,6.64,.07,(0,0,.59),.56,.01,k.mat(INK,.7,0,0))
    k.part("shell",(0,0,.35))
    k.box(9.6,6.8,.54,(0,0,.66),.62,.09,B,cuts=[(rr(5.5,5.9,.3),-1.72,0,.3),(rr(2.9,.96,.26),2.95,-2.3,.14),(rr(3.14,3.2,.3),2.95,.92,.36),(rr(.5,1.9,.25),1.46,-1.42,.22)])
    for x in(-4.45,4.45):
        for y in(-3.05,3.05): k.screw(x,y,T,.1)
    k.text("to-planner",.3,(4.22,-3.1,T),INK,align="RIGHT",font="InterDisplay-Bold.otf")
    # index tabs, then the page
    k.part("tabs",(-1.6,0,1.2))
    for i,c in enumerate(("#E0402F","#F5B82E","#1FA37A","#F6F3EA")): k.box(.7,.86,.07,(-4.55,1.95-i*1.02,T+.05),.16,.02,c)
    k.part("page",(0,0,1.9)); k.box(5.3,5.7,.42,(-1.72,0,T-.26),.26,.06,CR); k.rplane(4.95,5.24,(-1.72,0,T+.163),k.screen("tex/tp1.png",paper=True),.1)
    # a switch beside each line of the list
    k.part("switches",(0,0,1.5)); k.box(.46,1.86,.1,(1.46,-1.42,T-.2),.22,.01,k.mat(INK,.6,0,0))
    for i,on in enumerate((1,1,0)): k.box(.34,.44,.34,(1.46,-.78-i*.64,T-.16),.12,.05,k.mat("#2783de" if on else CR,.35,0,.3,.01),(6 if on else -6,0,0))
    # the row both read: a lit line from the page to the card
    k.part("row",(0,0,2.6)); glow=k.mat("#BFE3FF",.3,0,0,0,3.4)
    k.tube([(1.46,-1.9+.5,T+.2),(1.9,-1.42,T+.42),(2.4,-1.35,T+.3),(2.9,-1.2,T+.05)],.05,glow); k.cyl(.12,.1,(2.9,-1.2,T-.02),.03,k.mat("#d6d8da",.25,1,0,0),n=32)
    # card in its dock
    k.part("dock",(0,0,1.0)); k.box(3.06,3.1,.1,(2.95,.92,T-.35),.27,.01,k.mat("#12304F",.6,0,0))
    for i in range(9): k.box(.14,.5,.03,(1.95+i*.25,-.35,T-.25),.02,.006,k.mat("#E7B64A",.22,1,0,0))
    k.part("card",(0,1.2,2.5)); k.box(2.8,2.5,.5,(2.95,1.12,T-.22),.24,.07,"#F2AE1C",cuts=[(rr(2.5,1.8,.14),0,-.18,.04)]); k.rplane(2.48,1.77,(2.95,.94,T+.245),k.screen("tex/tp2.png",paper=True),.13)
    for i in range(6): k.box(1.5,.045,.03,(2.95,2.04+i*.075,T+.275),.02,.005,k.mat("#8a5f07",.6,0,0,0))
    k.part("display",(0,0,1.5)); k.box(2.8,.86,.12,(2.95,-2.3,T-.15),.22,.02,k.mat(INK,.25,0,.5,0)); k.rplane(2.62,.68,(2.95,-2.3,T-.024),k.screen("tex/tp3.png",1.2),.14)
    # pencil in front
    k.part("pencil",(0,-1.8,.4)); P=(-1.4,-4.15,.2)
    hexa=[(.17*math.cos(math.pi/3*i),.17*math.sin(math.pi/3*i)) for i in range(6)]
    o=k.add(k.prism(hexa,0,4.3),"pen",P,(0,90,-5),"#F5B82E"); k.bevel(o,.02,2)
    e=Vector((math.cos(math.radians(-5)),math.sin(math.radians(-5)),0)); p=Vector(P)+e*4.3; k.cyl(.165,.55,p,.004,k.mat("#E9CFA5",.7,0,0),(0,90,-5),taper=.3,n=6); k.cyl(.05,.2,p+e*.55,.002,k.mat(INK,.5,0,0),(0,90,-5),taper=.1,n=16)
    k.cyl(.175,.3,Vector(P)-e*.3,.01,k.mat("#c9cbcd",.25,1,0,0),(0,90,-5),n=40); k.cyl(.165,.3,Vector(P)-e*.6,.05,k.mat("#E98B86",.7,0,0),(0,90,-5),n=40)
    return k
VIEW=dict(cam=(0,-16.5,17),look=(0,-.3,.3),lens=62)
