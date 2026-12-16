"""Cut the style guide's scene strips into single WebP scenes.

Usage: python3 -I scripts/extract_art.py <dir with img-000.jpg ... img-007.jpg> <out dir>
"""
import sys, os
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
themes = ["cozy-cats", "gingerbread-bakery", "forest-friends", "santas-workshop"]
for i, t in enumerate(themes):
    d = os.path.join(out, t)
    os.makedirs(d, exist_ok=True)
    Image.open(os.path.join(src, f"img-{i:03d}.jpg")).convert("RGB").save(os.path.join(d, "cover.webp"), quality=82)
    strip = Image.open(os.path.join(src, f"img-{i + 4:03d}.jpg")).convert("RGB")
    w, h = strip.size
    for k in range(3):
        inset = 6  # trim the thin paper-colored seams between scenes in the guide
        scene = strip.crop((round(k * w / 3) + inset, inset, round((k + 1) * w / 3) - inset, h - inset))
        scene.save(os.path.join(d, f"scene-{k + 1}.webp"), quality=82)
        print(t, k + 1, scene.size)
