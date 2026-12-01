"""Export the approved logo as transparent, search-compatible favicons.
Run with Python and Pillow when the approved logo changes.
"""
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
logo = Image.open(ROOT / 'assets/meliksah-logo-transparent.png').convert('RGBA')
# Ignore barely visible edge pixels when sizing the mark.
box = logo.getchannel('A').point(lambda a: 255 if a > 32 else 0).getbbox()
logo = logo.crop(box)

def icon(size):
    mark = logo.copy()
    mark.thumbnail((round(size * .88), round(size * .88)), Image.Resampling.LANCZOS)
    canvas = Image.new('RGBA', (size, size))
    canvas.alpha_composite(mark, ((size-mark.width)//2, (size-mark.height)//2))
    # A narrow pale outline preserves contrast on dark browser/search surfaces.
    alpha = canvas.getchannel('A')
    radius = max(1, round(size / 192))
    outline = Image.new('RGBA', (size, size), '#e8eef6')
    outline.putalpha(alpha.filter(ImageFilter.MaxFilter(radius * 2 + 1)))
    outline.alpha_composite(canvas)
    return outline

icon(192).save(ROOT / 'assets/favicon-192.png')
icon(180).save(ROOT / 'assets/apple-touch-icon.png')
icon(48).save(ROOT / 'favicon.ico', sizes=[(16,16),(32,32),(48,48)])
print('Transparent PNG and ICO favicons exported.')
