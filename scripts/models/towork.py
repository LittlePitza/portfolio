from kit import *
Y,CR,INK,RED,OR,BL="#F2AE1C","#F3EFE4","#161616","#E0402F","#F08A12","#2B73E0"
def ui():
    W,H=1320,820; im=Image.new("RGB",(W,H),"#11110f"); d=ImageDraw.Draw(im)
    d.text((60,44),"Luna",font=F(76,"Bold"),fill="#fff"); d.text((W-60,60),"8/12",font=F(54,"Medium"),fill="#F5B82E",anchor="ra")
    rows=[("Definir el flujo de acceso","#E0402F",1),("Tablero en el celular","#F08A12",1),("Atajos de teclado","#4B8DF0",0),("Trabajar sin conexión","#E0402F",0),("Revisar los permisos","#F08A12",0)]
    for i,(t,c,dn) in enumerate(rows):
        y=178+i*122; d.line((60,y-12,W-60,y-12),fill="#34332f",width=3); 
        if dn: d.ellipse((62,y+16,122,y+76),fill=c); d.line((78,y+47,89,y+59,108,y+34),fill="#11110f",width=9,joint="curve")
        else: d.ellipse((62,y+16,122,y+76),outline=c,width=9)
        d.text((156,y+46),t,font=F(52,"Medium"),fill="#8c8a83" if dn else "#fff",anchor="lm")
        if dn: l=d.textlength(t,font=F(52,"Medium")); d.line((156,y+50,156+l,y+50),fill="#8c8a83",width=5)
        d.text((W-60,y+46),f"LUNA-{11+i}",font=F(38,"Regular"),fill="#77756e",anchor="rm")
    im.save("tex/tw.png")
    W,H=900,520; im=Image.new("RGB",(W,H),"#0d0d0d"); d=ImageDraw.Draw(im); f=F(50,"Medium")
    d.text((50,50),"> agrega «Revisar",font=f,fill="#f3f0ea"); d.text((50,120),"   los permisos»",font=f,fill="#f3f0ea"); d.text((50,235),"● create_ticket",font=f,fill="#F5B82E"); d.text((50,320),"✓ LUNA-15",font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",50),fill="#7fd68a"); d.rectangle((50,412,80,466),fill="#f3f0ea")
    im.save("tex/tw2.png")
def build():
    ui(); k=Kit(); random.seed(4)
    k.part("base",(0,0,-1.1)); k.box(9.2,6.6,.62,(0,0,.08),.62,.09,Y)
    for x in(-3.8,3.8):
        for y in(-2.6,2.6): k.cyl(.36,.1,(x,y,0),.02,k.mat(INK,.8,0,0),n=48)
    k.part("gasket",(0,0,-.5)); k.box(9.04,6.44,.07,(0,0,.69),.56,.01,k.mat(INK,.7,0,0))
    # top shell with wells
    rr=k.rr; keys=[(-3.72+i*1.24,-1.52-j*1.2) for j in range(2) for i in range(4)]
    cuts=[(rr(4.95,3.2,.28),-1.86,1.2,.2)]+[(rr(1.1,1.06,.24),x,y,.24) for x,y in keys]+[(k.circle(1.18),2.75,1.55,.12),(rr(3.0,.8,.38),2.75,-.62,.16),(rr(3.0,1.36,.34),2.75,-2.12,.2)]
    k.part("shell",(0,0,.35)); T=1.32; k.box(9.2,6.6,.56,(0,0,.76),.62,.09,Y,cuts=cuts)
    for x in(-4.25,4.25):
        for y in(-2.95,2.95): k.screw(x,y,T,.11)
    k.text("to-work",.34,(4.02,2.92,T),INK,align="RIGHT",font="InterDisplay-Bold.otf"); 
    for x,t in((1.75,"P1"),(2.75,"P2"),(3.75,"P3")): k.text(t,.15,(x,-1.17,T),INK)
    # speaker holes
    for i in range(3):
        for j in range(16): k.cyl(.045,.02,(-4.15+j*.14,3.0-i*.0+0-.14*i+.14,T-.012),.004,k.mat("#2a1d02",.9,0,0),n=16)
    k.part("screen",(0,0,1.7)); k.box(4.86,3.1,.16,(-1.86,1.2,T-.2),.25,.02,k.mat(INK,.25,0,.5,0)); k.rplane(4.6,2.86,(-1.86,1.2,T-.036),k.screen("tex/tw.png",.95),.16)
    # task keys: done ones are down and lit
    done={0,1,4}; 
    for i,(x,y) in enumerate(keys):
        k.part("keys",(0,0,1.0)); dn=i in done; c=CR if not dn else INK; z=T-.2-(.1 if dn else 0)
        k.box(.98,.94,.42,(x,y,z),.2,.07,c,taper=.93)
        zt=z+.42
        if dn:
            k.box(.12,.34,.02,(x+.07,y+.03,zt),.02,.004,k.mat("#F5B82E",.4,0,0,0,1.6),(0,0,-42)); k.box(.12,.2,.02,(x-.13,y-.06,zt),.02,.004,k.mat("#F5B82E",.4,0,0,0,1.6),(0,0,45))
        else: 
            o=k.cyl(.17,.012,(x,y,zt),.003,k.mat("#CFC9BA",.6),n=48)
    # progress dial with its LED ring
    k.part("dial",(0,0,1.9)); 
    k.cyl(.92,.1,(2.75,1.55,T-.12),.02,k.mat(INK,.5,0,.2)); k.cyl(.74,.52,(2.75,1.55,T-.03),.07,k.mat(CR,.38),taper=.95)
    for i in range(40):
        a=2*math.pi*i/40; k.box(.05,.02,.34,(2.75+.735*math.cos(a),1.55+.735*math.sin(a),T+.04),.008,.004,k.mat("#D9D3C4",.4),(0,0,math.degrees(a)))
    a=math.radians(90-240*8/12+0+120-0); a=math.radians(210-240*8/12); k.box(.42,.1,.03,(2.75+.42*math.cos(a),1.55+.42*math.sin(a),T+.485),.04,.01,RED,(0,0,math.degrees(a)))
    for i in range(12):
        a=math.radians(210-240*i/11); on=i<8; k.cyl(.075,.05,(2.75+1.06*math.cos(a),1.55+1.06*math.sin(a),T-.1),.02,k.mat("#FF4A2E",.3,0,0,0,3.2) if on else k.mat("#4a3204",.4,0,0,0),n=28)
    # priority caps
    k.part("caps",(0,0,1.35))
    for x,c in((1.78,RED),(2.75,OR),(3.72,BL)): k.cyl(.33,.34,(x,-.62,T-.16),.1,k.mat(c,.28,0,.5,.01),taper=.94,n=64)
    # big done key
    k.part("done",(0,0,2.1)); k.box(2.86,1.22,.5,(2.75,-2.12,T-.2),.28,.1,k.mat(RED,.33,0,.35),taper=.96); k.text("hecho",.4,(2.75,-2.12,T+.3),CR,font="InterDisplay-Bold.otf")
    # Claude's module, on a cable
    k.part("module",(1.3,.2,.3)); k.box(3.1,2.15,.72,(6.75,1.7,.08),.34,.08,k.mat(INK,.45,0,.15),rot=(0,0,-9)); 
    m=k.rplane(2.66,1.54,(6.75,1.76,.806),k.screen("tex/tw2.png",1.1),.12,(0,0,-9)); 
    k.cyl(.07,.03,(7.8,.72,.8),.01,k.mat("#7fd68a",.3,0,0,0,4),n=24)
    k.part("module"); k.tube([(4.62,.55,.5),(5.0,.35,.42),(5.15,-.9,.12),(6.2,-1.15,.1),(6.95,-.6,.12),(6.65,.35,.35),(6.6,.62,.42)],.085,k.mat(INK,.6,0,0))
    k.cyl(.17,.4,(4.55,.55,.5),.04,k.mat("#c9cbcd",.25,1,0,0),(0,90,0),n=40)
    return k
VIEW=dict(cam=(0,-16.5,17),look=(1.55,-.15,.3),lens=62)
