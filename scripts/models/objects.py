"""What Luis has in his head: seven objects in the same clay as him. python objects.py [name ...]"""
import sys,os,math,time,bpy
import numpy as np
from kit import Kit
from sdf import *
import character as C
CREAM="#f3efe6"; INK="#191817"; OR="#f04a17"; YE="#f5b82e"; BL="#2757ff"; PU="#8b3dff"; GR="#1fa37a"
S=.016
def flat(pts,h,r):
    """A plump cut-out: an outline in x,z, pillowed to a thickness of 2h along y."""
    P=np.array(pts,f32)
    def f(p):
        x,z=p[0][:,0,:],p[2][:,0,:]; d=np.full(x.shape,1e9,f32); s=np.ones(x.shape,f32); n=len(P)
        for i in range(n):
            a,b=P[i],P[i-1]; e=b-a; wx,wz=x-a[0],z-a[1]; t=np.clip((wx*e[0]+wz*e[1])/(e@e),0,1); d=np.minimum(d,(wx-e[0]*t)**2+(wz-e[1]*t)**2)
            c=np.stack([z>=a[1],z<b[1],e[0]*wz>e[1]*wx]); s=np.where(c.all(0)|(~c).all(0),-s,s)
        d=(s*np.sqrt(d))[:,None,:]+r; q=np.abs(p[1])-h+r
        return np.sqrt(np.maximum(d,0)**2+np.maximum(q,0)**2)+np.minimum(np.maximum(d,q),0)-r
    return f
def smooth(ctrl,n=14):
    """A closed Catmull-Rom curve through the points."""
    P=[np.array(p,float) for p in ctrl]; o=[]; N=len(P)
    for i in range(N):
        a,b,c,d=P[i-1],P[i],P[(i+1)%N],P[(i+2)%N]
        for k in range(n):
            t=k/n; o.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    return o
def tor(p,c,R,r,ax=1):
    q=[p[i]-c[i] for i in range(3)]; u=[q[i] for i in range(3) if i!=ax]; return np.sqrt((np.sqrt(u[0]**2+u[1]**2)-R)**2+q[ax]**2)-r
B=((-1.25,-.9,-1.25),(1.25,.9,1.25))
def meeple(k):
    L=[(0,1.05),(.30,.92),(.34,.62),(.24,.42),(.58,.30),(.98,.10),(1.02,-.14),(.72,-.24),(.40,-.20),(.50,-.60),(.72,-.98),(.60,-1.08),(.22,-1.06),(0,-.66)]
    P=smooth(L+[(-x,z) for x,z in L[-2:0:-1]]); k.add(mesh(flat(P,.34,.13),*B,S),"m",mat=k.mat(OR,.45,0,.25,.05))
def knight(k):
    m=k.mat(CREAM,.35,0,.35,.02)
    P=smooth([(-.42,-.55),(-.50,-.10),(-.30,.35),(-.34,.62),(-.20,.98),(-.02,.86),(.22,.80),(.46,.52),(.74,.22),(.70,.0),(.50,-.04),(.30,.10),(.12,.08),(.26,-.20),(.36,-.55)])
    neck=flat(P,.27,.14)
    def f(p):
        x,y,z=p; d=neck(p)
        for i in range(5): d=smax(d,-cap(p,(-.62+.05*i,0-.6,-.25+.24*i),(-.38+.02*i,.6,-.22+.22*i),.045),.05)       # mane
        d=smax(d,-cap(p,(.52,-.6,.10),(.66,.6,.12),.028),.03)
        r=np.sqrt(x**2+y**2); b=smax(r-np.interp(z,[-1.1,-.98,-.86,-.74,-.62,-.5],[.66,.66,.56,.60,.44,.36]).astype(f32),np.abs(z+.81)-.29,.05)
        return smin(d,b,.10)
    k.add(mesh(f,*B,S),"k",mat=m)
    for y in(-1,1): k.sphere(.055,(.27,y*.255,.50),k.mat(INK,.2,0,.8,0))
def pizza(k):
    out=smooth([(-.92,.62),(-.45,.80),(.45,.80),(.92,.62),(.42,-.35),(0,-1.12),(-.42,-.35)],10)
    base=flat(out,.13,.10); k.add(mesh(base,*B,S),"d",mat=k.mat("#e2a65a",.6,0,.05,.12))
    ch=lambda p:smin(flat([(a*.93,b*.95) for a,b in out],.17,.08)([p[0],p[1]+.06,p[2]]),cap(p,(.18,-.10,-.35),(.2,-.10,-.78),.085,.07),.10)
    k.add(mesh(ch,*B,S),"q",mat=k.mat("#ffc83d",.38,0,.35,.02))
    k.add(mesh(lambda p:chain(p,[(-.92,0,.66,.19),(-.45,0,.86,.21),(.45,0,.86,.21),(.92,0,.66,.19)],.1)+.012*np.sin(p[0]*13),*B,S),"c",mat=k.mat("#c98240",.6,0,.1,.14))
    for x,z,r in((-.38,.40,.215),(.36,.44,.20),(0,-.02,.21),(.02,-.60,.14)): k.cyl(r,.06,(x,-.205,z),.022,k.mat("#d43d22",.35,0,.4,.04),(90,0,0),n=48)
    for x,z,a in((-.02,.52,30),(.34,.10,-40),(-.30,-.02,70)): k.box(.20,.10,.05,(x,-.22,z),.05,.015,k.mat(GR,.5,0,.2,0),(90,a,0))
def coffee(k):
    m=k.mat(CREAM,.22,0,.7,0); f=lambda p:smin(smax(smax(np.sqrt(p[0]**2+p[1]**2)-(.66+.05*p[2]),np.abs(p[2]+.05)-.72,.12),-smax(np.sqrt(p[0]**2+p[1]**2)-.57,-p[2]-.55,.08),.05),smax(tor(p,(.72,0,-.02),.34,.10,1),-p[0]+.60,.03),.05)
    k.add(mesh(f,(-1.2,-.9,-1.0),(1.25,.9,.95),S),"cup",mat=m); k.cyl(.575,.04,(0,0,.44),.01,k.mat("#3b1a0c",.35,0,.1,0))
    k.add(mesh(lambda p:np.maximum(np.abs(np.sqrt(p[0]**2+p[1]**2)-(.668+.05*p[2]))-.012,np.abs(p[2]+.30)-.10),(-.9,-.9,-.5),(.9,.9,-.1),S),"band",mat=k.mat(OR,.4,0,.3,0))
    for x,h in((-.2,.0),(.12,.12)): k.tube([(x,0,.72+h),(x+.10,0,.86+h),(x-.04,0,1.0+h),(x+.06,0,1.14+h)],.045,k.mat("#ffffff",.6,0,0,0))
def headphones(k):
    d=k.mat("#26272c",.45,0,.3,.03); k.tube([(math.cos(math.radians(a))*.84,0,math.sin(math.radians(a))*.86+.10) for a in range(-8,190,14)],.085,d)
    k.tube([(math.cos(math.radians(a))*.80,0,math.sin(math.radians(a))*.80+.13) for a in range(35,150,14)],.10,k.mat("#3a3c44",.8,0,0,.1))
    for s in(-1,1):
        k.add(mesh(lambda p:rbox(p,(s*.80,0,-.34),(.13,.40,.48),.13),(-1.2,-.7,-1.1),(1.2,.7,.5),S),"cup",mat=k.mat(BL,.32,0,.5,.02))
        k.add(mesh(lambda p:rbox(p,(s*.63,0,-.34),(.13,.36,.44),.12),(-1.2,-.7,-1.1),(1.2,.7,.5),S),"pad",mat=k.mat("#141414",.8,0,0,.12))
def gamepad(k):
    P=smooth([(-.55,.52),(0,.44),(.55,.52),(.92,.30),(1.10,-.40),(.98,-.80),(.70,-.74),(.42,-.34),(0,-.30),(-.42,-.34),(-.70,-.74),(-.98,-.80),(-1.10,-.40),(-.92,.30)])
    k.add(mesh(flat(P,.27,.20),*B,S),"g",mat=k.mat(PU,.38,0,.4,.03)); i=k.mat(INK,.4,0,.4,0)
    k.box(.40,.13,.09,(-.60,-.24,.14),.03,.02,i,(90,0,0)); k.box(.13,.40,.09,(-.60,-.24,.14),.03,.02,i,(90,0,0))
    for x,z,c in((.60,.28,YE),(.60,.0,GR),(.46,.14,"#ff4a1c"),(.74,.14,"#fbf7ee")): k.cyl(.078,.10,(x,-.24,z),.03,k.mat(c,.3,0,.6,0),(90,0,0),n=40)
    for x in(-.27,.27): k.cyl(.15,.06,(x,-.25,-.12),.02,i,(90,0,0)); k.cyl(.12,.10,(x,-.30,-.12),.04,k.mat("#33343b",.6,0,.1,.05),(90,0,0))
def code(k):
    k.box(2.0,1.5,.26,(0,.13,0),.20,.07,k.mat("#1b1c21",.35,0,.5,.02),(90,0,0)); k.box(1.84,1.08,.03,(0,-.12,-.13),.10,.012,k.mat("#24262d",.5,0,.2,0),(90,0,0))
    for x,c in((-.80,"#ff4a1c"),(-.62,YE),(-.44,GR)): k.cyl(.062,.05,(x,-.13,.57),.02,k.mat(c,.3,0,.6,0),(90,0,0),n=40)
    for x,z,w,c in((-.72,.26,.30,PU),(-.22,.26,.55,"#f3efe6"),(-.50,.05,.42,BL),(.06,.05,.50,YE),(-.50,-.16,.62,"#f3efe6"),(.12,-.16,.26,GR),(-.72,-.37,.24,PU),(-.30,-.37,.10,OR)): k.box(w,.105,.05,(x+w/2,-.15,z),.05,.018,k.mat(c,.35,0,.4,0,.35),(90,0,0))
ALL=dict(meeple=(meeple,24),knight=(knight,22),pizza=(pizza,-20),coffee=(coffee,-24),headphones=(headphones,30),gamepad=(gamepad,-18),code=(code,22))
if __name__=="__main__":
    os.makedirs("out/objects",exist_ok=True)
    for n in sys.argv[1:] or ALL:
        fn,yaw=ALL[n]; k=Kit(); fn(k); k.studio(cam=(0,-12,4.6),look=(0,0,0),lens=70,res=(512,512),samples=24,shadow=False); C.lights(k,(0,0,0)); k.fit((yaw,),0,1.06); k.pose(0,yaw); k.shot(os.path.abspath(f"out/objects/{n}.png")); print("T",n,flush=True)
