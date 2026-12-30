"""Turns the character's renders into public/character; safe to run again."""
import os,sys
import numpy as np
from PIL import Image
O="out/character/"; P=sys.argv[1] if len(sys.argv)>1 else "../../public/character/"; W,H=920,1220
HEAD=(.16,.84,.215,.80); TOP=(.10,.90,.215,1.0); EYES=(.20,.80,.40,.62)
def save(im,name,q=80):
    f=P+name; os.makedirs(os.path.dirname(f),exist_ok=True); im.save(f,quality=q,alpha_quality=92,method=6)
def fade(im,m=.17):
    """The floor's shadow dies out before the edge of the picture."""
    a=np.asarray(im.convert("RGBA")).astype("float32"); h,w=a.shape[:2]
    x=np.minimum(np.arange(w),np.arange(w)[::-1])/(w*m); y=np.minimum(np.arange(h),np.arange(h)[::-1])/(h*m)
    r=np.clip(np.minimum(x[None,:],y[:,None]),0,1); r=r*r*(3-2*r); s=(a[...,:3].max(-1)<40)&(a[...,3]<235)
    a[...,3]=np.where(s,a[...,3]*r,a[...,3]); a[...,3][a[...,3]<3]=0; return Image.fromarray(a.astype("uint8"),"RGBA")
s=Image.open(O+"still.png"); save(s,"still-1380.webp",84); save(s.resize((W,H),Image.LANCZOS),"still-920.webp",82)
save(Image.open(O+"open-still.png"),"open-still.webp",82)
for a in range(3):
    for i in range(13): 
        if os.path.exists(f"{O}gaze_{a}_{i:02d}.png"): save(Image.open(f"{O}gaze_{a}_{i:02d}.png"),f"gaze/{a}-{i:02d}.webp",74)
for i in range(13):
    if os.path.exists(f"{O}blink_1_{i:02d}.png"): save(Image.open(f"{O}blink_1_{i:02d}.png"),f"blink/{i:02d}.webp",74)
for i in range(12): save(Image.open(f"{O}open_{i:02d}.png"),f"open/{i:02d}.webp",76)
if os.path.exists(O+"walk_15.png"):
    t=Image.new("RGBA",(600*16,520))
    for i in range(16): t.paste(fade(Image.open(f"{O}walk_{i:02d}.png")),(600*i,0))
    save(t,"walk.webp",68); save(t.resize((360*16,312),Image.LANCZOS),"walk-s.webp",66)
for n in "meeple knight pizza coffee headphones gamepad code".split(): save(Image.open(f"out/objects/{n}.png").resize((256,256),Image.LANCZOS),f"objects/{n}.webp",84)
c=Image.open(O+"still.png"); c=c.crop((0,int(c.height*.19),c.width,int(c.height*.19)+int(c.width*566/600))).resize((600,566),Image.LANCZOS)
os.makedirs(P+"../../src/assets/og",exist_ok=True); c.quantize(220,method=Image.Quantize.FASTOCTREE).save(P+"../../src/assets/og/portrait.png",optimize=True)
