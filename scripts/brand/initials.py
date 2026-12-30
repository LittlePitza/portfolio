"""Iniciales, refined: the whole face is an H, and the nose inside it is an L."""
from geo import *
S5=5.2; IN=15.6; WD=2*S5+IN      # stems, the room between them, the width of the letter
UP,BAR,LO=13.2,3.9,3.3           # over the crossbar, the crossbar, under it
HT=UP+BAR+LO; G=1.1; BD=11.2    # the letter's height, the gap that keeps the pieces apart, the beard under it
def H_(): return Sh().rect(0,0,S5,HT).rect(WD-S5,0,WD,HT).rect(S5-.1,UP,WD-S5+.1,UP+BAR)
def beard(): return Sh().bowl(WD/2,HT+G,WD/2,BD).cut(Sh().bowl(WD/2,HT-.05,IN/2,3.4).rect(S5,HT-.1,WD-S5,HT+G*.0+.0))
def mouth(): return Sh().bowl(WD/2,HT-.05,IN/2,3.4).rect(S5,UP+BAR-.1,WD-S5,HT)
def hair(h=(7,11,15),m=M,w=5.75,g=2.15):
    """Three bars on one slope; the slope is what turns when they point at something."""
    r=Sh(); x0=(WD-3*w-2*g)/2-1.6
    for i,x in enumerate(h): a=x0+i*(w+g); r.poly((a,-G),(a+w,-G),(a+w+x*m,-G-x),(a+x*m,-G-x))
    return r
def L_(x=None,y=2.9,h=8.4,w=6,t=2.6): x=WD/2-t/2-.6 if x is None else x; return Sh().rect(x,y,x+t,y+h).rect(x,y+h-t,x+w,y+h)
def brow(): return Sh().rect(WD-S5-1.4-3.7,1.7,WD-S5-1.4,3.3)
def eyes(e=2.8,y=5.2): return Sh().rect(S5+1.7,y,S5+1.7+e,y+e).rect(WD-S5-1.7-e,y,WD-S5-1.7,y+e)
def skin(): return Sh().rect(1,-G-.0,WD-1,HT-1).add(mouth())
def symbol(k=K,s=W,l=O,b=None,br=1,**a):
    o=(Sh().rect(S5-.3,0,WD-S5+.3,UP+1).add(mouth()).svg(s) if s else "")
    return o+hair(**a).svg(k)+H_().svg(k)+beard().svg(b or k)+L_().svg(l or k)+eyes().svg(k)+(brow().svg(k) if br else "")
def torso(o=O,k=K,s=W):
    """Straight edges and one cut, like the letter: an overshirt open over a T-shirt."""
    a=Sh().poly((-7,100),(-7,46),(1.5,37.4),(WD-1.5,37.4),(WD+7,46),(WD+7,100)); t=Sh().rect(5.4,37.4,WD-5.4,100); n=Sh().rect(8.2,HT+G+BD-1.2,WD-8.2,39).bowl(WD/2,39,WD/2-8.2,3.6)
    return a,t,n
def small(k=K,s=W,l=None):
    """Under 48 px: no brow and no mouth curve, wider gaps, a heavier L."""
    g=1.7; h=Sh(); w=6.4; q=2.5; x0=(WD-3*w-2*q)/2-1.4
    for i,x in enumerate((6,10,14)): a=x0+i*(w+q); h.poly((a,-g),(a+w,-g),(a+w+x*M,-g-x),(a+x*M,-g-x))
    H1=Sh().rect(0,0,5.6,HT).rect(WD-5.6,0,WD,HT).rect(5.5,UP-.3,WD-5.5,UP+BAR+.2)
    b=Sh().bowl(WD/2,HT+g,WD/2,BD)
    L1=Sh().rect(WD/2-1.9,2.2,WD/2+1.4,10.6).rect(WD/2-1.9,7.4,WD/2+4.6,10.6); e=Sh().rect(6.9,3.6,10,6.9).rect(WD-9.4,2.4,WD-6.4,5.4)
    sk=Sh().rect(5.4,0,WD-5.4,HT+.2)
    return (sk.svg(s) if s else "")+h.svg(k)+H1.svg(k)+b.svg(k)+L1.svg(l or k)+e.svg(k)
