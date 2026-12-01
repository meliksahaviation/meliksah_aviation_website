"""Export the approved logo as transparent, search-compatible favicons.
Run with Python and Pillow when the approved logo changes.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
logo = Image.open(ROOT / 'assets/meliksah-logo-transparent.png').convert('RGBA')
# Preserve the approved mark's original color, spacing and transparency.
def icon(size):
    return logo.resize((size, size), Image.Resampling.LANCZOS)

icon(192).save(ROOT / 'assets/favicon-192.png')
icon(180).save(ROOT / 'assets/apple-touch-icon.png')
icon(48).save(ROOT / 'favicon.ico', sizes=[(16,16),(32,32),(48,48)])
print('Transparent PNG and ICO favicons exported.')
