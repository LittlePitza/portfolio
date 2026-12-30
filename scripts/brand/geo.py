"""One grid, two weights, one angle, one curve. Units; y grows downwards."""
import math,resvg_py
import pathops
from pathops import Path,PathPen,union
K,W,O,Y,S="#141414","#f6f6f3","#f04010","#f5b82e","#a9cbff"
T,t,M=5,2,.5                     # stem, hairline, slope of every diagonal (dx per dy)
H=T*math.sqrt(1+M*M)             # a diagonal stem measured across
class Sh:
    """A shape, joined into one clean outline."""
    def __init__(s): s.p=Path()
    def poly(s,*q):
        c=Path(); n=c.getPen(); n.moveTo(q[0]); [n.lineTo(a) for a in q[1:]]; n.closePath(); return s.join(c)
    def rect(s,x0,y0,x1,y1): return s.poly((x0,y0),(x1,y0),(x1,y1),(x0,y1))
    def join(s,c): r=Path(); union([s.p,c],r.getPen()) if False else None; r=pathops.op(s.p,c,pathops.PathOp.UNION,fix_winding=True); s.p=r; return s
    def cut(s,o): s.p=pathops.op(s.p,o.p,pathops.PathOp.DIFFERENCE,fix_winding=True); return s
    def add(s,o): return s.join(o.p)
    def both(s,o): s.p=pathops.op(s.p,o.p,pathops.PathOp.INTERSECTION,fix_winding=True); return s
    def bowl(s,cx,cy,rx,ry,up=False):
        """Half an ellipse with its flat side at cy."""
        k=.5522847; g=-1 if up else 1; c=Path(); n=c.getPen(); n.moveTo((cx-rx,cy)); n.curveTo((cx-rx,cy+g*ry*k),(cx-rx*k,cy+g*ry),(cx,cy+g*ry)); n.curveTo((cx+rx*k,cy+g*ry),(cx+rx,cy+g*ry*k),(cx+rx,cy)); n.closePath(); return s.join(c)
    def move(s,x,y,k=1): s.p=s.p.transform(k,0,0,k,x,y); return s
    def copy(s): o=Sh(); o.p=Path(s.p); return o
    def d(s):
        o=[]; f=lambda p:" ".join(f"{c:.3f}".rstrip("0").rstrip(".") for c in p)
        for v,a in s.p.segments: o.append({"moveTo":"M","lineTo":"L","curveTo":"C","qCurveTo":"Q","closePath":"Z","endPath":""}[v]+" ".join(f(q) for q in a))
        return "".join(o)
    def svg(s,c,extra=""): return f'<path d="{s.d()}" fill="{c}" {extra}/>'
def slash(x,y1,y0,w=H): return Sh().poly((x,y1),(x+w,y1),(x+w+(y1-y0)*M,y0),(x+(y1-y0)*M,y0))
def save(n,w,h,s,px=1000,vb=None):
    v=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb or f"0 0 {w} {h}"}">{s}</svg>'; open(n+".svg","w").write(v); open(n+".png","wb").write(bytes(resvg_py.svg_to_bytes(svg_string=v,width=px)))
def circ(cx,cy,r,ry=None):
    ry=ry or r; return Sh().bowl(cx,cy,r,ry).bowl(cx,cy,r,ry,True)
def pill(x0,y0,x1,y1,r=None):
    """A bar with round ends."""
    r=min((y1-y0)/2,(x1-x0)/2) if r is None else r; k=r*.5522847; c=Path(); n=c.getPen()
    n.moveTo((x0+r,y0)); n.lineTo((x1-r,y0)); n.curveTo((x1-r+k,y0),(x1,y0+r-k),(x1,y0+r)); n.lineTo((x1,y1-r)); n.curveTo((x1,y1-r+k),(x1-r+k,y1),(x1-r,y1)); n.lineTo((x0+r,y1)); n.curveTo((x0+r-k,y1),(x0,y1-r+k),(x0,y1-r)); n.lineTo((x0,y0+r)); n.curveTo((x0,y0+r-k),(x0+r-k,y0),(x0+r,y0)); n.closePath(); return Sh().join(c)
def raw(*seg):
    c=Path(); n=c.getPen(); n.moveTo(seg[0])
    for s in seg[1:]:
        (n.lineTo(s) if not isinstance(s[0],tuple) else n.curveTo(*s))
    n.closePath(); return Sh().join(c)
