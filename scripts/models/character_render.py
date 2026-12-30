"""Renders the character: python character_render.py still|gaze|blink|open|walk|poster [frame ...]"""
import sys,os,time,json,character as C
mode=sys.argv[1]; only=[int(a) for a in sys.argv[2:]]; O=os.path.abspath("out/character"); os.makedirs(O,exist_ok=True)
X=(-2.3,2.3); Z=(-2.9,3.2); W,H=920,1220
HEAD=(.16,.84,.215,.80); TOP=(.10,.90,.215,1.0); EYES=(.20,.80,.40,.62)
def border(k,b):
    r=k.sc.render; r.use_border=bool(b); r.use_crop_to_border=bool(b)
    if b: r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=b
def shot(k,name,b=None):
    f=f"{O}/{name}.png"
    if os.path.exists(f): return
    border(k,b); t=time.time(); k.shot(f); print("T",name,round(time.time()-t,1),flush=True)
REST=dict(yaw=0,pitch=0)
if mode in("still","gaze","blink"):
    k=C.bust(0)
    if mode=="still":
        C.frame(k,*X,*Z,(1380,1830)); k.sc.cycles.samples=48; C.pose(k,**REST); shot(k,"still")
    else:
        C.frame(k,*X,*Z,(W,H)); k.sc.cycles.samples=12
        for p in((1,0,2) if mode=="gaze" else (1,)):
            for i in range(13):
                y=-24+4*i; C.pose(k,yaw=y,pitch=(-8,0,9)[p],roll=y*.10,gaze=(y*.75,(-9,0,8)[p]),blink=mode=="blink")
                shot(k,f"{mode}_{p}_{i:02d}",HEAD if mode=="gaze" else EYES)
if mode=="open":
    # lift, pitch, smile, wide, blink
    KEYS=[(0,4,0,0,.6),(0,8,.1,0,1),(.35,3,.5,.3,.5),(.85,-2,.8,1,0),(1.14,0,1,1,0),(1.22,3,1,1,0),(1.12,6,1,1,0),(.98,8,1,.9,0),(.93,9,1,.9,0),(.97,9,1,.8,0),(1.01,9,1,.8,0),(1.0,9,1,.8,0)]
    for i,(l,p,s,w,b) in enumerate(KEYS):
        if only and i not in only: continue
        if os.path.exists(f"{O}/open_{i:02d}.png"): continue
        k=C.bust(s); C.frame(k,*X,*Z,(W,H)); k.sc.cycles.samples=12; C.pose(k,lift=l,pitch=p,gaze=(0,-p*.9),wide=w,blink=b); shot(k,f"open_{i:02d}",TOP)
if mode=="openstill":
    k=C.bust(1); C.frame(k,*X,*Z,(W,H)); k.sc.cycles.samples=40; C.pose(k,lift=1,pitch=9,gaze=(0,-8),wide=.8); shot(k,"open-still")
if mode in("walk","poster"):
    for i in(range(16) if mode=="walk" else (0,)):
        name=f"walk_{i:02d}" if mode=="walk" else "push"
        if os.path.exists(f"{O}/{name}.png"): continue
        k=C.Kit(); C.head(k,0); C.figure(k,i/16 if mode=="walk" else .08); C.walkframe(k,(600,520) if mode=="walk" else (1600,1387),12 if mode=="walk" else 40); shot(k,name)
