"""Writes everything the site takes from the symbol: its outlines, the icons and the picture of the social card.

pip install skia-pathops resvg-py pillow, then python scripts/brand/export.py
"""
import perilla as p
import pathlib
from geo import *
SRC=pathlib.Path(__file__).resolve().parents[2]/"src"
t=p.torso
def parts():
    import re
    d=[re.search(r'd="([^"]+)"',x).group(1) for x in t().split("/>") if x]
    return d
a,sh,n=parts()
sm=Sh().add(circ(0,0,p.R)).add(p.quiff()).cut(circ(0,p.FY,p.FR).cut(p.fringe()))
o=f'''/** Perilla's outlines, in units from the middle of the head (docs/06-marca.md). Drawn by scripts/brand. */
export const paths = {{
  head: "{p.body().d()}",
  small: "{sm.d()}",
  skin: "{circ(0,p.FY,p.FR+.4).d()}",
  nose: "{pill(-1.05,-5.0,1.05,.7).d()}",
  shirt: "{a}",
  tee: "{sh}",
  neck: "{n}",
}} as const;
'''
open(SRC/"components/character/perilla.paths.ts","w").write(o)
import io
from PIL import Image
def svg(q,vb,bg=None,r=0):
    x,y,w,h=vb; b=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{bg}"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}">{b}{q}</svg>'
def png(v,w): return Image.open(io.BytesIO(bytes(resvg_py.svg_to_bytes(svg_string=v,width=w))))
IC=(-23.5,-29.5,48,48)
if __name__=="__main__":
    open(SRC/"app/icon.svg","w").write(svg(p.small(),IC,Y,11)+"\n")
    png(svg(p.small(),IC,Y),180).convert("RGB").save(SRC/"app/apple-icon.png")
    im=png(svg(p.small(),IC,Y,11),256); im.save(SRC/"app/favicon.ico",sizes=[(16,16),(32,32),(48,48),(256,256)])
    png(svg(p.symbol(),(-24,-31,48,48)),1120).save(SRC/"assets/og/perilla.png",optimize=True)
