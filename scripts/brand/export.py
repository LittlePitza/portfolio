"""Writes the icons from src/brand/mark.ts, the one copy of the mark.

    pip install resvg_py pillow
    python scripts/brand/export.py

The tab's icon has no background and turns light where the browser is dark; the .ico, which cannot,
sits on the mark's yellow like the icon of an app.
"""
import io, pathlib, re
import resvg_py
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
source = (ROOT / "src/brand/mark.ts").read_text()


def block(name):
    body = source[source.index(f"\n  {name}: {{") :]
    tile = re.search(r"tile: \{ x: (-?[\d.]+), y: (-?[\d.]+), size: ([\d.]+) \}", body).groups()
    paths = dict(re.findall(r'(skin|ink): "(M[^"]+)"', body[: body.index("tile: {")]))
    return paths, [float(value) for value in tile]


colors = dict(re.findall(r'(\w+): "(#[0-9a-f]{6})"', source))


def on_tile(radius):
    paths, (x, y, size) = block("small")
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x:g} {y:g} {size:g} {size:g}">'
        f'<rect x="{x:g}" y="{y:g}" width="{size:g}" height="{size:g}" rx="{size * radius:g}" fill="{colors["tile"]}"/>'
        f'<path d="{paths["skin"]}" fill="{colors["skin"]}"/><path d="{paths["ink"]}" fill="{colors["ink"]}" fill-rule="evenodd"/></svg>'
    )


def alone():
    paths, (x, y, size) = block("tab")
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x:g} {y:g} {size:g} {size:g}">'
        f'<style>path{{fill:{colors["ink"]}}}@media(prefers-color-scheme:dark){{path{{fill:{colors["skin"]}}}}}</style>'
        f'<path d="{paths["ink"]}" fill-rule="evenodd"/></svg>\n'
    )


def picture(svg, width):
    return Image.open(io.BytesIO(bytes(resvg_py.svg_to_bytes(svg_string=svg, width=width))))


def flat(image):
    """On the tile's own colour, so that no edge is left half transparent."""
    under = Image.new("RGBA", image.size, colors["tile"])
    under.alpha_composite(image)
    return under.convert("RGB")


app = ROOT / "src/app"
(app / "icon.svg").write_text(alone())
flat(picture(on_tile(0), 180)).save(app / "apple-icon.png", optimize=True)
picture(on_tile(0.2), 256).save(app / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
