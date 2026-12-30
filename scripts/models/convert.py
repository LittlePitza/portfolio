"""Turns the finished renders into the site's WebP files; safe to run again."""
import os,json
import numpy as np
from PIL import Image
R="out/"; P="../../"
S={"towork":"to-work","toplanner":"to-planner","marketplace":"marketplace","meetscribe":"meetscribe","tihub":"ti-hub","attendance":"attendance"}
from hashlib import md5
places={}
def fade(im):
    """The floor's shadow dies out before the edge of the picture; the machine is left alone."""
    a=np.asarray(im.convert("RGBA")).astype("float32"); h,w=a.shape[:2]
    x=np.minimum(np.arange(w),np.arange(w)[::-1])/(w*.24); y=np.minimum(np.arange(h),np.arange(h)[::-1])/(h*.24)
    r=np.clip(np.minimum(x[None,:],y[:,None]),0,1); r=r*r*(3-2*r)
    shadow=(a[...,:3].max(-1)<40)&(a[...,3]<235)
    a[...,3]=np.where(shadow,a[...,3]*r,a[...,3]); a[...,3][a[...,3]<3]=0; return Image.fromarray(a.astype("uint8"),"RGBA")
def save(src,dst,size,q):
    if os.path.exists(dst) and os.path.getmtime(dst)>os.path.getmtime(src): return
    os.makedirs(os.path.dirname(dst),exist_ok=True); im=Image.open(src)
    if im.size!=size: im=im.resize(size,Image.LANCZOS)
    im=fade(im); im.save(dst,quality=q,alpha_quality=95,method=6)
for n,slug in S.items():
    d=f"{P}public/models/{slug}/"
    s=f"{R}{n}/still_08.png"
    if os.path.exists(s): save(s,d+"still-1600.webp",(1600,1200),84); save(s,d+"still-800.webp",(800,600),82)
    elif os.path.exists(f"{R}{n}_test.png") and not os.path.exists(d+"still-800.webp"): pass
    for i in range(13):
        s=f"{R}{n}/turn_{i+2:02d}.png"
        if os.path.exists(s): save(s,f"{d}turn/{i:02d}.webp",(1200,900),74); save(s,f"{d}turn-s/{i:02d}.webp",(480,360),72)
    for i in range(11):
        s=f"{R}{n}/apart_{i:02d}.png"
        if os.path.exists(s): save(s,f"{d}apart/{i:02d}.webp",(960,840),74)
    b=json.load(open(f"{R}{n}_places.json")); places[slug]={k:[round((v[0]+v[1])/2,3),max(round(v[2],3),.045)] for k,v in b.items()}
json.dump(places,open(P+"src/components/machine/places.json","w"),indent=2); open(P+"src/components/machine/places.json","a").write("\n")
