"""Writes the outlines of the version whose face is an H and an L: src/components/character/initials.paths.ts"""
import pathlib,re
import initials as q
from geo import *
SRC=pathlib.Path(__file__).resolve().parents[2]/"src"
a,t,n=q.torso()
bars=[f"M{x:g} 0h5.75v-{h}h-5.75Z" for x,h in zip([(q.WD-3*5.75-2*2.15)/2-1.6+i*7.9 for i in range(3)],(7,11,15))]
small=re.findall(r'd="([^"]+)" fill="([^"]+)"',q.small("K","W","L"))
join=lambda c:"".join(d for d,f in small if f==c)
o=f'''/** The outlines of Initials, in units from the top left of the H. Drawn by scripts/brand. */
export const initials = {{
  width: {q.WD:g},
  bars: ["{'", "'.join(bars)}"],
  hairline: {-q.G},
  skin: "{Sh().rect(q.S5-.3,0,q.WD-q.S5+.3,q.UP+1).add(q.mouth()).d()}",
  letterH: "{q.H_().d()}",
  letterL: "{q.L_().d()}",
  beard: "{q.beard().d()}",
  brow: "{q.brow().d()}",
  shirt: "{a.d()}",
  tee: "{t.d()}",
  neck: "{n.d()}",
  small: {{ skin: "{join('W')}", ink: "{join('K')}", letterL: "{join('L')}" }},
}} as const;
'''
(SRC/"components/character/initials.paths.ts").write_text(o)
