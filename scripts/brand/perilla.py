"""Perilla, refined: one circle, one quiff that is the pointer, and a beard with the grip of a knob."""
from geo import *
R=15; FY=-3.2; FR=10.2
def quiff():
    # leaves the circle on its own tangent at the back, and comes back to it through a soft inner curve in front
    return raw((-14.55,-3.65),((-13.2,-9.4),(-8.6,-17.6),(1.8,-19.9)),((8.2,-21.3),(12.8,-23.4),(17,-28)),((18.6,-21),(17.6,-16),(14.6,-12.2)),((12.7,-9.8),(12.55,-8.6),(13.89,-5.66)),(6,-3),(-6,-3))
def fringe(): return raw((-16,-6.4),(-16,-18),(16,-18),(16,-5.9),(9.75,-6.1),((3.6,-10.6),(-3.2,-11.4),(-9.9,-6.6)))
def grip(n=9,a0=20,a1=160,w=1.2,d=2.3):
    c=Sh()
    for i in range(n):
        a=math.radians(a0+(a1-a0)*i/(n-1)); ux,uy=math.cos(a),math.sin(a); px,py=-uy,ux; h=w/2
        i0=R-d
        k=.5522847*h
        q=lambda r,s:(ux*r+px*s,uy*r+py*s)
        c.join(raw(q(R+1,-h),q(i0+h,-h),(q(i0+h-k,-h),q(i0,-k),q(i0,0)),(q(i0,k),q(i0+h-k,h),q(i0+h,h)),q(R+1,h)).p)
    return c
def body(g=True):
    b=Sh().add(circ(0,0,R)).add(quiff()); win=circ(0,FY,FR)
    b.cut(win.copy().cut(fringe()))
    b.add(Sh().rect(-9.6,2.0,9.6,4.8))
    if g: b.cut(grip(**(g if isinstance(g,dict) else {})))
    return b
def face(): return circ(-4.4,-3.7,1.45).add(circ(4.4,-3.7,1.45)).add(pill(-1.05,-5.0,1.05,.7))
def symbol(k=K,s=W,g=True): return (circ(0,FY,FR+.4).svg(s) if s else "")+body(g).svg(k)+face().svg(k)
def small(k=K,s=W):
    b=Sh().add(circ(0,0,R)).add(quiff()).cut(circ(0,FY,FR).cut(fringe())); return (circ(0,FY,FR+.4).svg(s) if s else "")+b.svg(k)+circ(-4.4,-2.0,2.15).add(circ(4.4,-2.0,2.15)).svg(k)
def torso(o=O,k=K,s=W):
    # an overshirt open over a T-shirt: the head rests on a short neck, and everything below is one arch
    arch=raw((-30,95),(-30,50),((-30,30),(-19,19.4),(0,19.4)),((19,19.4),(30,30),(30,50)),(30,95))
    shirt=raw((-8.4,16),(8.4,16),(22.5,95),(-22.5,95)).both(arch)
    neck=raw((-6,10),(6,10),(6,20.5),((6,27.6),(-6,27.6),(-6,20.5))).cut(circ(0,0,R))
    return arch.svg(o)+shirt.svg(k)+neck.svg(s)
def bust(turn=0,flip=1,**a): return torso(**a)+f'<g transform="scale({flip} 1) rotate({turn})">{symbol(a.get("k",K),a.get("s",W))}</g>'
