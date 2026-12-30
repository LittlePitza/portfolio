import sys,importlib,time,os
name,mode=sys.argv[1],sys.argv[2]; m=importlib.import_module(name); k=m.build(); V=m.VIEW
out=f"out/{name}"; os.makedirs(out,exist_ok=True); A=[float(x) for x in sys.argv[3:]]
YAWS=[-26+1.5*i for i in range(17)]; TURN=[(i,YAWS[i]) for i in range(2,15)]
if mode=="test":
    e,y=(A+[0,-14])[:2] if len(A)==2 else (A[0] if A else 0,-14)
    k.studio(**V,res=(1000,750) if not e else (960,840),samples=10); k.fit((y,),e); k.pose(e,y); t=time.time(); k.shot(out+"_test.png"); print("T",time.time()-t)
if mode in("still","turn"):
    big=mode=="still"; k.studio(**V,res=(1600,1200) if big else (1200,900),samples=40 if big else 8); k.fit(YAWS)
    for i,y in ([(8,-14)] if big else TURN):
        f=f"{out}/{mode}_{i:02d}.png"
        if os.path.exists(f): continue
        k.pose(0,y); t=time.time(); k.shot(f); print("T",mode,i,time.time()-t,flush=True)
if mode=="apart":
    k.studio(**V,res=(960,840),samples=8); k.fit((-22,),1); N=11
    for i in range(N):
        f=f"{out}/apart_{i:02d}.png"
        if os.path.exists(f): continue
        k.pose(i/(N-1),-22); t=time.time(); k.shot(f); print("T",mode,i,time.time()-t,flush=True)
