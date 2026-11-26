"""Package the already-transparent official website mark into Chrome icon sizes.

The authoritative file is downloaded unchanged from the PGB website. Only empty
transparent margins are trimmed for legibility; geometry, aspect ratio and color
are unchanged. Pillow is an optional build-time asset tool, not a runtime dependency.
"""
from pathlib import Path
import base64
import shutil
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'release/brand/site-official-logo.png'
image = Image.open(SOURCE).convert('RGBA')
assert image.getchannel('A').getextrema() == (0, 255)
# Preserve the complete nontransparent mark and a small transparent safety margin.
mark = image.crop(image.getchannel('A').getbbox())
public = ROOT / 'packages/extension/public'
for size in (16, 32, 48, 64, 128, 256, 512):
    inset = max(1, round(size * 0.06))
    content = ImageOps.contain(mark, (size - inset * 2, size - inset * 2), Image.Resampling.LANCZOS)
    canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    canvas.alpha_composite(content, ((size-content.width)//2, (size-content.height)//2))
    target = ROOT / f'release/brand/pgb-signer-{size}.png'
    canvas.save(target, optimize=True)
    if size in (16, 32, 48, 64, 128):
        shutil.copyfile(target, public / f'images/icon-{size}.png')
Image.open(ROOT / 'release/brand/pgb-signer-256.png').save(public / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
encoded = base64.b64encode((ROOT / 'release/brand/pgb-signer-512.png').read_bytes()).decode()
svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="PGB Signer"><image width="512" height="512" href="data:image/png;base64,{encoded}"/></svg>\n'
for target in (public / 'images/pjs.svg', ROOT / 'packages/extension-ui/src/assets/pjs.svg'):
    target.write_text(svg)
