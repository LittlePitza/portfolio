"""Clay for the character: distance fields in numpy, meshed with marching cubes."""
import numpy as np, bpy
from skimage import measure
f32=np.float32
def smin(a,b,k): h=np.maximum(k-np.abs(a-b),0)/k; return np.minimum(a,b)-h*h*k*.25
def smax(a,b,k): return -smin(-a,-b,k)
def ell(p,c,r):
    q=[(p[i]-c[i]) for i in range(3)]; k0=np.sqrt(sum((q[i]/r[i])**2 for i in range(3))); k1=np.sqrt(sum((q[i]/r[i]**2)**2 for i in range(3)))+1e-6
    return k0*(k0-1)/k1
def sph(p,c,r): return np.sqrt(sum((p[i]-c[i])**2 for i in range(3)))-r
def cap(p,a,b,ra,rb=None):
    """A capsule whose radius goes from ra to rb."""
    rb=ra if rb is None else rb; a=np.array(a,f32); b=np.array(b,f32); d=b-a; L=float(d@d)+1e-9
    t=np.clip(sum((p[i]-a[i])*d[i] for i in range(3))/L,0,1)
    return np.sqrt(sum((p[i]-a[i]-t*d[i])**2 for i in range(3)))-(ra+(rb-ra)*t)
def chain(p,pts,k=.05):
    """Capsules through (x,y,z,r) points, melted together."""
    o=None
    for a,b in zip(pts,pts[1:]):
        c=cap(p,a[:3],b[:3],a[3],b[3]); o=c if o is None else smin(o,c,k)
    return o
def rbox(p,c,h,r,R=None):
    q=np.stack([p[i]-c[i] for i in range(3)])
    if R is not None: q=np.tensordot(np.array(R,f32).T,q,1)
    q=np.abs(q)-np.array(h,f32).reshape(3,1,1,1)+r
    return np.sqrt((np.maximum(q,0)**2).sum(0))+np.minimum(q.max(0),0)-r
def mesh(fn,lo,hi,step,name="clay"):
    ax=[np.arange(lo[i],hi[i]+step,step,dtype=f32) for i in range(3)]
    P=np.meshgrid(*ax,indexing="ij"); v=fn(P)
    V,F,_,_=measure.marching_cubes(v,0,spacing=(step,)*3); V+=np.array(lo)
    me=bpy.data.meshes.new(name); me.vertices.add(len(V)); me.vertices.foreach_set("co",V.astype(f32).ravel())
    me.loops.add(len(F)*3); me.loops.foreach_set("vertex_index",F.astype(np.int32).ravel())
    me.polygons.add(len(F)); me.polygons.foreach_set("loop_start",np.arange(0,len(F)*3,3,dtype=np.int32))
    me.polygons.foreach_set("use_smooth",np.ones(len(F),bool)); me.update(); me.validate(); return me
